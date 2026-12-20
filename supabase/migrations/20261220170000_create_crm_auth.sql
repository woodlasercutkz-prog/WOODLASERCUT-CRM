begin;

create table public.crm_customers (
  id uuid primary key,
  phone text not null unique,
  created_at timestamptz not null
);

create table public.crm_auth_requests (
  id uuid primary key,
  phone text not null,
  action text not null check (action in ('register', 'login')),
  status text not null check (status in ('pending', 'sending', 'approved', 'used', 'expired')),
  otp_hash text,
  otp_expires_at timestamptz,
  attempts integer not null default 0 check (attempts >= 0),
  created_at timestamptz not null,
  approved_at timestamptz
);

create index crm_auth_requests_phone_status
  on public.crm_auth_requests (phone, status);
create index crm_auth_requests_status_created
  on public.crm_auth_requests (status, created_at);

create table public.crm_sessions (
  token_hash text primary key,
  user_id text not null,
  role text not null check (role in ('customer', 'seller')),
  expires_at timestamptz not null,
  created_at timestamptz not null
);

create index crm_sessions_expires on public.crm_sessions (expires_at);

create table public.crm_rate_limits (
  key_hash text primary key,
  window_started_at timestamptz not null,
  attempt_count integer not null check (attempt_count > 0)
);

create index crm_rate_limits_window on public.crm_rate_limits (window_started_at);

alter table public.crm_customers enable row level security;
alter table public.crm_auth_requests enable row level security;
alter table public.crm_sessions enable row level security;
alter table public.crm_rate_limits enable row level security;

revoke all on public.crm_customers, public.crm_auth_requests, public.crm_sessions, public.crm_rate_limits
  from anon, authenticated;
grant all on public.crm_customers, public.crm_auth_requests, public.crm_sessions, public.crm_rate_limits
  to service_role;

create or replace function public.crm_consume_rate_limit(
  p_key_hash text,
  p_now timestamptz,
  p_maximum integer,
  p_window_ms bigint
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt_count integer;
begin
  delete from public.crm_rate_limits
  where window_started_at < p_now - interval '1 day';

  insert into public.crm_rate_limits as current_rate_limit (key_hash, window_started_at, attempt_count)
  values (p_key_hash, p_now, 1)
  on conflict (key_hash) do update
  set
    window_started_at = case
      when p_now < current_rate_limit.window_started_at
        or p_now >= current_rate_limit.window_started_at + p_window_ms::double precision * interval '1 millisecond'
        then p_now
      else current_rate_limit.window_started_at
    end,
    attempt_count = case
      when p_now < current_rate_limit.window_started_at
        or p_now >= current_rate_limit.window_started_at + p_window_ms::double precision * interval '1 millisecond'
        then 1
      else least(current_rate_limit.attempt_count + 1, p_maximum + 1)
    end
  returning attempt_count into v_attempt_count;

  return v_attempt_count <= p_maximum;
end;
$function$;

create or replace function public.crm_create_auth_request(
  p_request_id uuid,
  p_phone text,
  p_action text,
  p_created_at timestamptz
)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_phone, 1));

  update public.crm_auth_requests
  set status = 'expired', otp_hash = null, otp_expires_at = null
  where phone = p_phone and status in ('pending', 'approved');

  insert into public.crm_auth_requests (id, phone, action, status, created_at)
  values (p_request_id, p_phone, p_action, 'sending', p_created_at);
end;
$function$;

create or replace function public.crm_verify_customer_otp(
  p_request_id uuid,
  p_otp_hash text,
  p_customer_id uuid,
  p_session_token_hash text,
  p_now timestamptz,
  p_session_expires_at timestamptz,
  p_max_attempts integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_request public.crm_auth_requests%rowtype;
  v_customer_id uuid;
  v_phone text;
begin
  select phone into v_phone
  from public.crm_auth_requests
  where id = p_request_id;

  if not found then
    return jsonb_build_object('error', 'OTP_INVALID');
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_phone, 1));

  select * into v_request
  from public.crm_auth_requests
  where id = p_request_id
  for update;

  if not found or v_request.status <> 'approved' or v_request.otp_hash is null then
    return jsonb_build_object('error', 'OTP_INVALID');
  end if;

  if v_request.otp_expires_at is null or v_request.otp_expires_at <= p_now then
    update public.crm_auth_requests
    set status = 'expired', otp_hash = null
    where id = p_request_id;
    return jsonb_build_object('error', 'OTP_INVALID');
  end if;

  if v_request.otp_hash is distinct from p_otp_hash then
    update public.crm_auth_requests
    set attempts = attempts + 1,
        status = case when attempts + 1 >= p_max_attempts then 'expired' else 'approved' end,
        otp_hash = case when attempts + 1 >= p_max_attempts then null else otp_hash end
    where id = p_request_id;
    return jsonb_build_object('error', 'OTP_INVALID');
  end if;

  select id into v_customer_id
  from public.crm_customers
  where phone = v_request.phone
  for update;

  if (v_request.action = 'register' and v_customer_id is not null)
    or (v_request.action = 'login' and v_customer_id is null) then
    update public.crm_auth_requests
    set status = 'used', otp_hash = null
    where id = p_request_id;
    return jsonb_build_object('error', 'ACCOUNT_FLOW_INVALID');
  end if;

  if v_customer_id is null then
    v_customer_id := p_customer_id;
    insert into public.crm_customers (id, phone, created_at)
    values (v_customer_id, v_request.phone, p_now);
  end if;

  update public.crm_auth_requests
  set status = 'used', otp_hash = null, otp_expires_at = null
  where id = p_request_id;

  delete from public.crm_sessions where expires_at <= p_now;
  insert into public.crm_sessions (token_hash, user_id, role, expires_at, created_at)
  values (p_session_token_hash, v_customer_id::text, 'customer', p_session_expires_at, p_now);

  return jsonb_build_object('userId', v_customer_id, 'phone', v_request.phone);
end;
$function$;

revoke all on function public.crm_consume_rate_limit(text, timestamptz, integer, bigint)
  from public, anon, authenticated;
revoke all on function public.crm_create_auth_request(uuid, text, text, timestamptz)
  from public, anon, authenticated;
revoke all on function public.crm_verify_customer_otp(uuid, text, uuid, text, timestamptz, timestamptz, integer)
  from public, anon, authenticated;

grant execute on function public.crm_consume_rate_limit(text, timestamptz, integer, bigint)
  to service_role;
grant execute on function public.crm_create_auth_request(uuid, text, text, timestamptz)
  to service_role;
grant execute on function public.crm_verify_customer_otp(uuid, text, uuid, text, timestamptz, timestamptz, integer)
  to service_role;

commit;
