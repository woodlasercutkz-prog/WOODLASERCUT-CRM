import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  decodeBase32,
  digest,
  hmacHex,
  normalizePhone,
  parsePasswordHash,
  randomOtp,
  randomToken,
  verifyPassword,
  verifyTotp,
} from "./auth-crypto.ts";

const SESSION_MS = {
  customer: 30 * 24 * 60 * 60 * 1000,
  seller: 8 * 60 * 60 * 1000,
};
const OTP_LIFETIME_MS = 5 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const FUNCTION_PREFIX = "/functions/v1/crm-api";

class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function getSecret(name: string): string {
  return Deno.env.get(name) || "";
}

function requireOtpHashSecret(): string {
  const secret = getSecret("OTP_HASH_SECRET");
  if (secret.length < 32) {
    throw new ApiError(503, "OTP_SERVICE_NOT_CONFIGURED", "One-time-code security is not configured.");
  }
  return secret;
}

function getAdminClient() {
  const supabaseUrl = getSecret("SUPABASE_URL");
  let serviceRoleKey = getSecret("SUPABASE_SERVICE_ROLE_KEY");
  if (!serviceRoleKey) {
    try {
      const secretKeys = JSON.parse(getSecret("SUPABASE_SECRET_KEYS"));
      serviceRoleKey = secretKeys.default;
    } catch (error) {
      console.error("Supabase server-side key configuration is invalid.", error instanceof Error ? error.message : "Invalid JSON");
    }
  }
  if (!supabaseUrl || !serviceRoleKey) {
    throw new ApiError(503, "SUPABASE_NOT_CONFIGURED", "Supabase is not configured.");
  }
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
}

function createCorsHeaders(request: Request): Headers {
  const headers = new Headers({
    "Access-Control-Allow-Headers": "apikey, authorization, content-type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Cache-Control": "no-store",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; form-action 'none'",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Referrer-Policy": "no-referrer",
    "Vary": "Origin",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
  });
  const origin = request.headers.get("Origin");
  const allowedOrigins = new Set(
    getSecret("FRONTEND_ORIGINS").split(",").map((value) => value.trim()).filter(Boolean),
  );
  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  } else if (origin) {
    throw new ApiError(403, "ORIGIN_NOT_ALLOWED", "This origin is not allowed.");
  }
  return headers;
}

function jsonResponse(body: unknown, status: number, headers: Headers): Response {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { status, headers: responseHeaders });
}

function emptyResponse(status: number, headers: Headers): Response {
  return new Response(null, { status, headers });
}

function apiError(error: unknown, headers: Headers): Response {
  if (error instanceof ApiError) {
    return jsonResponse({ error: { code: error.code, message: error.message } }, error.status, headers);
  }
  console.error("CRM Edge Function request failed.", error instanceof Error ? error.message : "Unknown error");
  return jsonResponse({
    error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." },
  }, 500, headers);
}

function throwDatabaseError(error: { message?: string } | null, operation: string): void {
  if (!error) return;
  console.error(`Supabase ${operation} failed.`, error.message || "Unknown database error");
  throw new ApiError(500, "INTERNAL_ERROR", "An unexpected error occurred.");
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  return request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    forwarded ||
    "unknown";
}

async function parseBody(request: Request): Promise<Record<string, unknown>> {
  if (Number(request.headers.get("content-length") || 0) > 4096) {
    throw new ApiError(413, "BODY_TOO_LARGE", "Request body is too large.");
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new ApiError(400, "INVALID_JSON", "Request body must contain valid JSON.");
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > 4096) {
    throw new ApiError(413, "BODY_TOO_LARGE", "Request body is too large.");
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw new ApiError(400, "INVALID_JSON", "Request body must contain valid JSON.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ApiError(400, "INVALID_JSON", "Request body must contain a JSON object.");
  }
  return body as Record<string, unknown>;
}

function validRequestId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f-]{36}$/i.test(value);
}

async function consumeRateLimit(
  db: ReturnType<typeof createClient>,
  bucket: string,
  subject: string,
  maximum: number,
  windowMs: number,
): Promise<void> {
  const secret = requireOtpHashSecret();
  const keyHash = await hmacHex(secret, `${bucket}\n${subject}`);
  const { data, error } = await db.rpc("crm_consume_rate_limit", {
    p_key_hash: keyHash,
    p_now: new Date().toISOString(),
    p_maximum: maximum,
    p_window_ms: windowMs,
  });
  throwDatabaseError(error, "rate-limit operation");
  if (data !== true) {
    throw new ApiError(429, "RATE_LIMITED", "Too many attempts. Please wait and try again.");
  }
}

function requireSellerAuthConfig(): { passwordHash: string; sellerPhone: string } {
  const passwordHash = getSecret("SELLER_PASSWORD_HASH");
  const sellerPhone = normalizePhone(getSecret("SELLER_PHONE_E164"));
  if (!parsePasswordHash(passwordHash) || !sellerPhone) {
    throw new ApiError(503, "SELLER_AUTH_NOT_CONFIGURED", "Seller authentication is not configured.");
  }
  return { passwordHash, sellerPhone };
}

function requireSellerTotpConfig(): string {
  const secret = getSecret("SELLER_TOTP_SECRET");
  const decoded = decodeBase32(secret);
  if (!decoded || decoded.length < 10) {
    throw new ApiError(503, "SELLER_AUTH_NOT_CONFIGURED", "Seller request approval is not configured.");
  }
  return secret;
}

function whatsappConfiguration(templateType: "otp" | "request") {
  const templateNames = templateType === "request"
    ? ["WHATSAPP_REQUEST_TEMPLATE_NAME", "WHATSAPP_REQUEST_TEMPLATE_LANGUAGE"]
    : ["WHATSAPP_TEMPLATE_NAME", "WHATSAPP_TEMPLATE_LANGUAGE"];
  const provider = {
    accessToken: getSecret("WHATSAPP_ACCESS_TOKEN"),
    phoneNumberId: getSecret("WHATSAPP_PHONE_NUMBER_ID"),
    templateName: getSecret(templateNames[0]),
    templateLanguage: getSecret(templateNames[1]),
    graphVersion: getSecret("WHATSAPP_GRAPH_API_VERSION"),
  };
  if (
    !provider.accessToken || !provider.phoneNumberId || !provider.templateName ||
    !provider.templateLanguage || !/^v\d+\.\d+$/.test(provider.graphVersion)
  ) {
    throw new ApiError(503, "WHATSAPP_NOT_CONFIGURED", "WhatsApp Cloud API is not configured.");
  }
  return provider;
}

async function sendTemplateMessage(
  phone: string,
  templateType: "otp" | "request",
  parameters: string[],
): Promise<void> {
  const provider = whatsappConfiguration(templateType);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(
      `https://graph.facebook.com/${provider.graphVersion}/${encodeURIComponent(provider.phoneNumberId)}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${provider.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: phone.slice(1),
          type: "template",
          template: {
            name: provider.templateName,
            language: { code: provider.templateLanguage },
            components: [{
              type: "body",
              parameters: parameters.map((value) => ({ type: "text", text: value })),
            }],
          },
        }),
        signal: controller.signal,
      },
    );
    if (!response.ok) {
      throw new ApiError(502, "WHATSAPP_SEND_FAILED", "The WhatsApp message could not be sent.");
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(502, "WHATSAPP_SEND_FAILED", "The WhatsApp message could not be sent.");
  } finally {
    clearTimeout(timeout);
  }
}

type Session = {
  user_id: string;
  role: "customer" | "seller";
};

async function loadSession(request: Request, db: ReturnType<typeof createClient>): Promise<Session | null> {
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (token.length < 32 || token.length > 256) return null;
  const tokenHash = await digest(token);
  const now = new Date().toISOString();
  const { data, error } = await db.from("crm_sessions")
    .select("user_id, role, expires_at")
    .eq("token_hash", tokenHash)
    .maybeSingle();
  throwDatabaseError(error, "session lookup");
  if (!data) return null;
  if (Date.parse(data.expires_at) <= Date.now()) {
    const deletion = await db.from("crm_sessions").delete().eq("token_hash", tokenHash);
    throwDatabaseError(deletion.error, "expired-session cleanup");
    return null;
  }
  return { user_id: data.user_id, role: data.role };
}

async function requireSeller(request: Request, db: ReturnType<typeof createClient>): Promise<Session> {
  const session = await loadSession(request, db);
  if (!session) throw new ApiError(401, "AUTHENTICATION_REQUIRED", "Please sign in first.");
  if (session.role !== "seller") {
    throw new ApiError(403, "ROLE_FORBIDDEN", "This account cannot access this resource.");
  }
  return session;
}

function createSessionToken(): string {
  return randomToken();
}

async function createSellerSession(db: ReturnType<typeof createClient>, token: string): Promise<void> {
  const createdAt = new Date();
  const { error: cleanupError } = await db.from("crm_sessions")
    .delete()
    .lte("expires_at", createdAt.toISOString());
  throwDatabaseError(cleanupError, "expired-session cleanup");
  const { error } = await db.from("crm_sessions").insert({
    token_hash: await digest(token),
    user_id: "seller",
    role: "seller",
    expires_at: new Date(createdAt.getTime() + SESSION_MS.seller).toISOString(),
    created_at: createdAt.toISOString(),
  });
  throwDatabaseError(error, "seller session creation");
}

async function routeRequest(
  request: Request,
  headers: Headers,
  db: ReturnType<typeof createClient>,
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.startsWith(FUNCTION_PREFIX)
    ? url.pathname.slice(FUNCTION_PREFIX.length) || "/"
    : url.pathname.replace(/^\/crm-api/, "") || "/";

  if (request.method === "GET" && path === "/api/auth/me") {
    const session = await loadSession(request, db);
    if (!session) return jsonResponse({ authenticated: false }, 200, headers);
    if (session.role === "seller") {
      return jsonResponse({ authenticated: true, role: "seller" }, 200, headers);
    }
    const { data, error } = await db.from("crm_customers")
      .select("id, phone")
      .eq("id", session.user_id)
      .maybeSingle();
    throwDatabaseError(error, "customer lookup");
    if (!data) return jsonResponse({ authenticated: false }, 200, headers);
    return jsonResponse({ authenticated: true, role: "customer", customer: data }, 200, headers);
  }

  if (request.method === "POST" && path === "/api/auth/identify") {
    await consumeRateLimit(db, "seller-identify-ip", clientIp(request), 30, 15 * 60 * 1000);
    const body = await parseBody(request);
    const phone = normalizePhone(body.phone);
    if (!phone) {
      throw new ApiError(400, "INVALID_REQUEST", "A valid international phone number is required.");
    }
    const sellerPhone = normalizePhone(getSecret("SELLER_PHONE_E164"));
    if (!sellerPhone) {
      throw new ApiError(503, "SELLER_CONTACT_NOT_CONFIGURED", "The seller contact is not configured.");
    }
    return jsonResponse({ role: phone === sellerPhone ? "seller" : "customer" }, 200, headers);
  }

  if (request.method === "POST" && path === "/api/auth/requests") {
    const body = await parseBody(request);
    const phone = normalizePhone(body.phone);
    const action = body.action;
    if (!phone || (action !== "register" && action !== "login")) {
      throw new ApiError(400, "INVALID_REQUEST", "Provide a valid E.164 phone number and action (register or login).");
    }
    const secret = requireOtpHashSecret();
    await consumeRateLimit(db, "auth-request-phone", phone, 5, 60 * 60 * 1000);
    await consumeRateLimit(db, "auth-request-ip", clientIp(request), 20, 60 * 60 * 1000);
    const sellerPhone = normalizePhone(getSecret("SELLER_PHONE_E164"));
    if (!sellerPhone) {
      throw new ApiError(503, "SELLER_CONTACT_NOT_CONFIGURED", "Seller WhatsApp contact is not configured.");
    }
    whatsappConfiguration("request");

    const requestId = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const { error: createError } = await db.rpc("crm_create_auth_request", {
      p_request_id: requestId,
      p_phone: phone,
      p_action: action,
      p_created_at: createdAt,
    });
    throwDatabaseError(createError, "customer request creation");
    try {
      await sendTemplateMessage(sellerPhone, "request", [
        phone.slice(1),
        action === "register" ? "registration" : "sign-in",
      ]);
    } catch (error) {
      const { error: deleteError } = await db.from("crm_auth_requests")
        .delete()
        .eq("id", requestId)
        .eq("status", "sending");
      throwDatabaseError(deleteError, "failed request cleanup");
      if (error instanceof ApiError && error.code === "WHATSAPP_NOT_CONFIGURED") throw error;
      throw new ApiError(502, "WHATSAPP_SEND_FAILED", "The request notification could not be sent.");
    }
    const { data, error: updateError } = await db.from("crm_auth_requests")
      .update({ status: "pending" })
      .eq("id", requestId)
      .eq("status", "sending")
      .select("id")
      .maybeSingle();
    throwDatabaseError(updateError, "customer request update");
    if (!data) throw new ApiError(409, "REQUEST_NOT_PENDING", "This request is no longer pending.");
    return jsonResponse({ requestId, status: "pending" }, 202, headers);
  }

  if (request.method === "POST" && path === "/api/auth/verify") {
    const body = await parseBody(request);
    const requestId = body.requestId;
    const suppliedOtp = body.otp;
    if (!validRequestId(requestId)) {
      throw new ApiError(400, "INVALID_REQUEST", "A valid requestId and four-digit otp are required.");
    }
    await consumeRateLimit(db, "otp-verify-ip", clientIp(request), 30, 15 * 60 * 1000);
    const { data: authRequest, error: requestError } = await db.from("crm_auth_requests")
      .select("phone")
      .eq("id", requestId)
      .maybeSingle();
    throwDatabaseError(requestError, "OTP request lookup");
    if (!authRequest) throw new ApiError(400, "OTP_INVALID", "The request or one-time code is invalid or expired.");
    await consumeRateLimit(db, "otp-verify-phone", authRequest.phone, 10, 15 * 60 * 1000);

    const secret = requireOtpHashSecret();
    const candidate = typeof suppliedOtp === "string" && /^\d{4}$/.test(suppliedOtp)
      ? suppliedOtp
      : "invalid-format";
    const otpHash = await hmacHex(secret, `${requestId}\n${candidate}`);
    const token = createSessionToken();
    const now = new Date();
    const { data, error } = await db.rpc("crm_verify_customer_otp", {
      p_request_id: requestId,
      p_otp_hash: otpHash,
      p_customer_id: crypto.randomUUID(),
      p_session_token_hash: await digest(token),
      p_now: now.toISOString(),
      p_session_expires_at: new Date(now.getTime() + SESSION_MS.customer).toISOString(),
      p_max_attempts: OTP_MAX_ATTEMPTS,
    });
    throwDatabaseError(error, "customer OTP verification");
    if (data?.error === "ACCOUNT_FLOW_INVALID") {
      throw new ApiError(400, "ACCOUNT_FLOW_INVALID", "The request could not be completed for this account.");
    }
    if (data?.error || !data?.userId || !data?.phone) {
      throw new ApiError(400, "OTP_INVALID", "The request or one-time code is invalid or expired.");
    }
    return jsonResponse({
      authenticated: true,
      role: "customer",
      customer: { id: data.userId, phone: data.phone },
      accessToken: token,
    }, 200, headers);
  }

  if (request.method === "POST" && path === "/api/seller/login") {
    await consumeRateLimit(db, "seller-login-ip", clientIp(request), 10, 15 * 60 * 1000);
    await consumeRateLimit(db, "seller-login-global", "seller", 30, 15 * 60 * 1000);
    const body = await parseBody(request);
    const { passwordHash, sellerPhone } = requireSellerAuthConfig();
    const phone = normalizePhone(body.phone);
    const passwordValid = await verifyPassword(body.password, passwordHash);
    if (!passwordValid || phone !== sellerPhone) {
      throw new ApiError(401, "SELLER_CREDENTIALS_INVALID", "Seller credentials are invalid.");
    }
    const token = createSessionToken();
    await createSellerSession(db, token);
    return jsonResponse({ authenticated: true, role: "seller", accessToken: token }, 200, headers);
  }

  if (request.method === "GET" && path === "/api/seller/requests") {
    await requireSeller(request, db);
    const { data, error } = await db.from("crm_auth_requests")
      .select("id, phone, action, status, created_at")
      .eq("status", "pending")
      .order("created_at", { ascending: true })
      .limit(100);
    throwDatabaseError(error, "seller request listing");
    return jsonResponse({
      requests: (data || []).map((row) => ({
        requestId: row.id,
        phone: row.phone,
        action: row.action,
        status: row.status,
        createdAt: new Date(row.created_at).getTime(),
      })),
    }, 200, headers);
  }

  const approvalMatch = request.method === "POST"
    ? path.match(/^\/api\/seller\/requests\/([0-9a-f-]{36})\/approve$/i)
    : null;
  if (approvalMatch) {
    await requireSeller(request, db);
    const requestId = approvalMatch[1];
    await consumeRateLimit(db, "seller-approve-ip", clientIp(request), 30, 15 * 60 * 1000);
    const secret = requireSellerTotpConfig();
    const body = await parseBody(request);
    if (!await verifyTotp(secret, body.totp)) {
      throw new ApiError(401, "SELLER_TOTP_INVALID", "Seller confirmation code is invalid.");
    }
    whatsappConfiguration("otp");
    const { data: requestRow, error: selectError } = await db.from("crm_auth_requests")
      .select("id, phone, status")
      .eq("id", requestId)
      .maybeSingle();
    throwDatabaseError(selectError, "request approval lookup");
    if (!requestRow || requestRow.status !== "pending") {
      throw new ApiError(404, "REQUEST_NOT_FOUND", "No pending request was found.");
    }
    const otp = randomOtp();
    const otpHash = await hmacHex(requireOtpHashSecret(), `${requestId}\n${otp}`);
    const expiresAt = new Date(Date.now() + OTP_LIFETIME_MS);
    const { data: updated, error: markError } = await db.from("crm_auth_requests")
      .update({
        status: "sending",
        otp_hash: otpHash,
        otp_expires_at: expiresAt.toISOString(),
        attempts: 0,
      })
      .eq("id", requestId)
      .eq("status", "pending")
      .select("id")
      .maybeSingle();
    throwDatabaseError(markError, "request approval update");
    if (!updated) throw new ApiError(409, "REQUEST_NOT_PENDING", "This request is no longer pending.");
    try {
      await sendTemplateMessage(requestRow.phone, "otp", [otp]);
    } catch (error) {
      const { error: resetError } = await db.from("crm_auth_requests")
        .update({ status: "pending", otp_hash: null, otp_expires_at: null })
        .eq("id", requestId)
        .eq("status", "sending");
      throwDatabaseError(resetError, "failed OTP delivery reset");
      if (error instanceof ApiError && error.code === "WHATSAPP_NOT_CONFIGURED") throw error;
      throw new ApiError(502, "WHATSAPP_SEND_FAILED", "The WhatsApp message could not be sent.");
    }
    const { data: approved, error: approvedError } = await db.from("crm_auth_requests")
      .update({ status: "approved", approved_at: new Date().toISOString() })
      .eq("id", requestId)
      .eq("status", "sending")
      .select("id")
      .maybeSingle();
    throwDatabaseError(approvedError, "request approval completion");
    if (!approved) throw new ApiError(409, "REQUEST_NOT_PENDING", "This request is no longer pending.");
    return jsonResponse({
      requestId,
      status: "approved",
      otpExpiresAt: expiresAt.getTime(),
    }, 200, headers);
  }

  if (request.method === "POST" && (path === "/api/auth/logout" || path === "/api/seller/logout")) {
    if (path === "/api/seller/logout") await requireSeller(request, db);
    const authorization = request.headers.get("authorization") || "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (token.length >= 32 && token.length <= 256) {
      const { error } = await db.from("crm_sessions").delete().eq("token_hash", await digest(token));
      throwDatabaseError(error, "session logout");
    }
    return emptyResponse(204, headers);
  }

  if (request.method !== "GET" && request.method !== "POST") {
    throw new ApiError(405, "METHOD_NOT_ALLOWED", "This method is not allowed.");
  }
  throw new ApiError(404, "NOT_FOUND", "The requested endpoint was not found.");
}

export async function handleRequest(request: Request): Promise<Response> {
  let headers = new Headers();
  try {
    headers = createCorsHeaders(request);
    if (request.method === "OPTIONS") return emptyResponse(204, headers);
    return await routeRequest(request, headers, getAdminClient());
  } catch (error) {
    return apiError(error, headers);
  }
}

Deno.serve(handleRequest);
