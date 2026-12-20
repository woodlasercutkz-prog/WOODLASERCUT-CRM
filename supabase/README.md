# Размещение сайта на GitHub Pages и авторизации в Supabase

Инструкция для Windows и начинающих. Выполняйте шаги по порядку. GitHub Pages будет раздавать файлы сайта, а Supabase — выполнять API авторизации и хранить его данные.

> Важно: на Supabase переносится только авторизация. Заказы, товары, остатки и настройки витрины по-прежнему сохраняются в браузере пользователя, а не в облачной базе. Не храните в них данные, которым требуется серверная защита.

## Что понадобится

- Аккаунт GitHub.
- Аккаунт Supabase.
- Node.js версии 20 или новее — скачать с [nodejs.org](https://nodejs.org/).
- Git for Windows — скачать с [git-scm.com](https://git-scm.com/download/win).
- Supabase CLI. В PowerShell установите [Scoop](https://scoop.sh/), если его ещё нет, затем выполните:

  ```powershell
  scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
  scoop install supabase
  ```

Не добавляйте пароль, номер продавца или серверные секреты в файлы сайта, GitHub или сообщения.

## Шаг 1. Подготовить чистую папку для GitHub

В исходной папке проекта есть другие файлы и материалы, которые сайту не нужны. Не загружайте на GitHub всю папку `CRM-SHOP`. Создайте отдельную папку, куда попадут только сайт и workflow публикации.

1. Откройте PowerShell в исходной папке `CRM-SHOP` (в VS Code: **Terminal → New Terminal**).
2. Выполните команды:

   ```powershell
   New-Item -ItemType Directory -Force .\woodlasercut-deploy\.github\workflows
   Copy-Item .\WOODLASERCUT-CRM .\woodlasercut-deploy\ -Recurse
   Copy-Item .\.github\workflows\deploy-pages.yml .\woodlasercut-deploy\.github\workflows\
   ```

3. Проверьте структуру `woodlasercut-deploy`. Внутри должны быть папки `.github` и `WOODLASERCUT-CRM`. В `WOODLASERCUT-CRM` должны находиться `index.html`, `app.js`, `assets` и `supabase`.
4. Не копируйте в эту папку `.env`, пароли, ключи или другие личные документы. Папка `backend` содержит старую локальную версию Node.js/SQLite; workflow сайта её не публикует.

Все дальнейшие команды выполняйте в указанной ниже папке, а не в исходной `CRM-SHOP`.

## Шаг 2. Создать проект Supabase

1. Откройте [supabase.com](https://supabase.com/), создайте аккаунт и нажмите **New project**.
2. Выберите организацию, задайте имя проекта и придумайте отдельный **Database Password**. Сохраните его в надёжном менеджере паролей. Этот пароль не является паролем продавца.
3. Выберите регион рядом с вашими посетителями и дождитесь создания проекта.
4. Откройте страницу **Project Settings → General** и скопируйте **Project Reference** (короткий идентификатор проекта). Это не секрет.

## Шаг 3. Связать папку проекта с Supabase и создать таблицы

1. В PowerShell перейдите в папку Supabase-проекта внутри подготовленной папки:

   ```powershell
   Set-Location .\woodlasercut-deploy\WOODLASERCUT-CRM
   ```

   Если окно терминала открыто не в `CRM-SHOP`, сначала выполните `cd` к папке, в которую вы скопировали проект.

2. Войдите в Supabase CLI:

   ```powershell
   supabase login
   ```

   Откроется браузер. Подтвердите вход в тот же аккаунт Supabase.

3. Привяжите проект, заменив `<PROJECT_REF>` на Project Reference из шага 2:

   ```powershell
   supabase link --project-ref <PROJECT_REF>
   ```

   Например, если Project Reference — `abc123`, команда будет `supabase link --project-ref abc123`. Если CLI попросит пароль базы данных, введите **Database Password** из шага 2.

4. Создайте таблицы и служебные функции в базе:

   ```powershell
   supabase db push
   ```

   При запросе подтверждения проверьте, что применяется файл из `supabase\migrations`, и подтвердите действие.

## Шаг 4. Подготовить безопасный пароль продавца

Пароль, который уже отправлялся в переписке, считайте раскрытым и больше не используйте. Создайте новый уникальный пароль длиной **не менее 12 символов**. Не используйте короткий цифровой код.

1. Оставаясь в папке `WOODLASERCUT-CRM`, выполните:

   ```powershell
   node .\supabase\scripts\hash-password.js
   ```

2. Введите новый пароль в терминале. При вводе символы не отображаются — это нормально. Нажмите Enter.
3. Скрипт напечатает строку `SELLER_PASSWORD_HASH=...`. Скопируйте её значение после знака `=`. Это хеш пароля, не сам пароль.
4. Позже добавьте хеш в Supabase Secrets под именем `SELLER_PASSWORD_HASH`. Сам пароль в GitHub или Supabase не записывайте.

Если скрипт сообщает, что пароль короче 12 символов, выберите более длинный пароль и повторите шаг.

## Шаг 5. Добавить секреты в Supabase

1. В Supabase откройте свой проект и перейдите в **Edge Functions → Secrets** (в некоторых версиях панели раздел называется **Project Settings → Edge Functions → Secrets**).
2. Добавьте секреты. Для каждого поля укажите имя и значение:

   | Имя | Значение |
   | --- | --- |
   | `FRONTEND_ORIGINS` | Origin сайта GitHub Pages. Пока можно подготовить после шага 7; формат показан ниже. |
   | `SELLER_PHONE_E164` | Ваш номер продавца в международном формате, например с `+` и кодом страны. Храните его только здесь. |
   | `SELLER_PASSWORD_HASH` | Хеш из шага 4, целиком после `=`. |
   | `OTP_HASH_SECRET` | Случайный секрет. Создайте командой ниже. |
   | `SELLER_TOTP_SECRET` | Секрет приложения-аутентификатора; инструкции ниже. |
   | `WHATSAPP_ACCESS_TOKEN` | Токен WhatsApp Cloud API из Meta. |
   | `WHATSAPP_PHONE_NUMBER_ID` | ID номера WhatsApp Cloud API из Meta. |
   | `WHATSAPP_TEMPLATE_NAME` | Имя одобренного шаблона для кода покупателя. |
   | `WHATSAPP_TEMPLATE_LANGUAGE` | Язык этого шаблона, например `en_US` — используйте фактический язык шаблона. |
   | `WHATSAPP_REQUEST_TEMPLATE_NAME` | Имя одобренного шаблона уведомления продавцу о запросе покупателя. |
   | `WHATSAPP_REQUEST_TEMPLATE_LANGUAGE` | Язык шаблона уведомления продавцу. |
   | `WHATSAPP_GRAPH_API_VERSION` | Версия Meta Graph API, например `v22.0`; проверьте актуальную версию своего приложения Meta. |

3. Создайте случайный `OTP_HASH_SECRET` в PowerShell:

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

   Скопируйте выведенную строку в Supabase. Не используйте для этого пароль продавца.

4. Создайте `SELLER_TOTP_SECRET`:

   ```powershell
   node .\backend\scripts\generate-totp-secret.js
   ```

   Скопируйте напечатанный Base32-секрет в Supabase. Добавьте его также в приложение-аутентификатор как временный код: 6 цифр, SHA-1, интервал 30 секунд. Этот код нужен продавцу для одобрения запросов покупателей, но не для входа в кабинет.

5. Сохраните секреты в панели. Если WhatsApp Cloud API и одобренные шаблоны Meta ещё не настроены, покупательская регистрация и отправка кодов работать не будут. Сначала потребуется настроить WhatsApp Business Platform и оба шаблона.

Supabase автоматически предоставляет серверный ключ функции для работы с базой. Не создавайте `SUPABASE_SERVICE_ROLE_KEY` в файлах сайта, GitHub Actions или HTML. Публичный publishable key из следующего шага — другой ключ и предназначен для браузера.

## Шаг 6. Загрузить Edge Function в Supabase

В той же папке `WOODLASERCUT-CRM` выполните:

```powershell
supabase functions deploy crm-api
```

Функция должна появиться в панели Supabase в разделе **Edge Functions**. Её адрес имеет вид:

```text
https://<PROJECT_REF>.supabase.co/functions/v1/crm-api
```

Замените `<PROJECT_REF>` своим Project Reference. Этот URL не является паролем.

## Шаг 7. Создать репозиторий GitHub и опубликовать файлы

1. Откройте [github.com](https://github.com/) и войдите в аккаунт.
2. Нажмите **New repository** и задайте имя, например `woodlasercut-site`. На бесплатном тарифе GitHub Pages может требовать публичный репозиторий; выберите **Public**, если GitHub не разрешает Pages для **Private**. Публикуемый код сайта всё равно доступен посетителям. Не отмечайте добавление README, `.gitignore` или лицензии — локальные файлы уже готовы.
3. Создайте пустой репозиторий и скопируйте его HTTPS-адрес. Он выглядит примерно так: `https://github.com/ВАШ_АККАУНТ/woodlasercut-site.git`.
4. В новом пустом репозитории откройте **Settings → Pages** и выберите **GitHub Actions** как способ публикации. Если GitHub пока не показывает этот вариант, вернитесь к этому шагу после отправки файлов.
5. До первой отправки файлов желательно добавить GitHub Variables из шага 8: тогда сайт сразу соберётся с подключённой авторизацией. Если добавите их позже, после сохранения переменных запустите публикацию ещё раз во вкладке **Actions**.
6. Откройте PowerShell в папке `woodlasercut-deploy` — там рядом находятся `.github` и `WOODLASERCUT-CRM`. Если текущий терминал всё ещё находится внутри `WOODLASERCUT-CRM`, поднимитесь на один уровень:

   ```powershell
   Set-Location ..
   ```

   Если окно терминала открыто не в нужной папке, откройте `woodlasercut-deploy` в Проводнике, щёлкните адресную строку, введите `powershell` и нажмите Enter. Новое окно откроется в этой папке.

7. Инициализируйте Git и отправьте файлы. Подставьте HTTPS-адрес своего пустого репозитория в последнюю команду:

   ```powershell
   git init
   git add .
   git status
   ```

   Перед продолжением проверьте список: там должны быть только `.github\workflows\deploy-pages.yml` и содержимое `WOODLASERCUT-CRM`. Если видите личные файлы или секреты — остановитесь и удалите их из подготовленной папки до отправки.

   Затем выполните:

   ```powershell
   git commit -m "Publish WOODLASERCUT site"
   git branch -M main
   git remote add origin https://github.com/ВАШ_АККАУНТ/woodlasercut-site.git
   git push -u origin main
   ```

   При первом подключении GitHub может открыть окно входа. Убедитесь, что отправляете именно подготовленную папку, а не исходную `CRM-SHOP`.

## Шаг 8. Настроить GitHub Actions и Pages

1. Откройте репозиторий GitHub → **Settings → Secrets and variables → Actions → Variables**.
2. Нажмите **New repository variable** и добавьте:

   | Имя | Значение |
   | --- | --- |
   | `SUPABASE_FUNCTION_URL` | Полный URL функции из шага 6. |
   | `SUPABASE_PUBLISHABLE_KEY` | Публичный publishable key Supabase. Найдите его в настройках API/Keys проекта; обычно он начинается с `sb_publishable_`. Старый ключ `anon` тоже поддерживается. |

   Publishable key разрешено размещать на сайте. **Не вставляйте** сюда `service_role`, secret key, пароль базы данных или пароль продавца.

3. Проверьте в **Settings → Pages**, что способом публикации выбрано **GitHub Actions**.
4. Откройте вкладку **Actions**. Workflow `Deploy WOODLASERCUT to GitHub Pages` должен запуститься после отправки файлов. Дождитесь зелёного статуса. Если он завершился ошибкой, откройте запуск и прочитайте красный шаг.
5. После успешной публикации GitHub покажет ссылку. Обычно она выглядит так:

   ```text
   https://ВАШ_АККАУНТ.github.io/woodlasercut-site/
   ```

   В адресе страницы есть имя репозитория, но для CORS нужен только origin:

   ```text
   https://ВАШ_АККАУНТ.github.io
   ```

6. Вернитесь в Supabase → **Edge Functions → Secrets** и задайте `FRONTEND_ORIGINS` точно равным origin из браузера, без имени репозитория и без завершающего `/`. Если используется собственный домен, укажите его origin, например `https://shop.example.com`.
7. Если меняли `FRONTEND_ORIGINS`, повторно опубликуйте функцию:

   ```powershell
   supabase functions deploy crm-api
   ```

## Шаг 9. Проверить работу

1. Откройте ссылку GitHub Pages в браузере и обновите страницу.
2. Нажмите **Войти / регистрация**. Сначала должна открыться форма покупателя.
3. Введите настроенный в `SELLER_PHONE_E164` номер продавца. Должно появиться поле пароля; введите новый пароль из шага 4.
4. Для проверки входа покупателя нужна рабочая доставка WhatsApp, корректные шаблоны и TOTP-подтверждение продавцом.
5. В Supabase можно посмотреть ошибки функции: **Edge Functions → crm-api → Logs**. В GitHub ошибки публикации находятся во вкладке **Actions**.

## Если что-то не работает

- **Workflow не запускается:** проверьте, что `deploy-pages.yml` находится в `.github/workflows` в корне репозитория и файлы отправлены в ветку `main`.
- **Workflow просит ключ:** проверьте, что обе GitHub Variables написаны точно: `SUPABASE_FUNCTION_URL` и `SUPABASE_PUBLISHABLE_KEY`.
- **Ошибка CORS / доступ запрещён:** `FRONTEND_ORIGINS` должен точно совпадать с origin страницы. Не добавляйте к нему путь `/имя-репозитория/`.
- **Функция сообщает, что Supabase не настроен:** проверьте, что функция развернута в том же проекте, чей адрес внесён в `SUPABASE_FUNCTION_URL`.
- **Номер продавца определяется, но пароль не подходит:** проверьте `SELLER_PHONE_E164` и `SELLER_PASSWORD_HASH` в Supabase Secrets. Хеш нужно получить скриптом именно из `supabase\scripts\hash-password.js`.
- **Не приходят WhatsApp-сообщения:** проверьте Meta-токен, ID номера, имена и язык одобренных шаблонов. Неправильно настроенный Meta API не исправляется настройками GitHub Pages.
- **Изменения не видны:** откройте GitHub Actions и убедитесь, что последний запуск успешен; затем обновите страницу сайта.

## Что важно знать

- На GitHub публикуется только статическая витрина. Миграции и Edge Function не входят в опубликованные файлы сайта.
- Токен сессии хранится в `sessionStorage` текущей вкладки браузера. Это позволяет работать между GitHub Pages и Supabase; не добавляйте на страницу сторонние скрипты, которым не доверяете.
- Заказы, клиенты, товары, остатки и настройки по-прежнему хранятся в `localStorage` браузера. Они не синхронизируются между устройствами.
- Не загружайте секреты и личные документы в GitHub даже в приватный репозиторий. При случайной публикации секрет следует заменить, а не просто удалить из файла.
- Edge Function тесты можно запустить командой `deno test supabase/functions/crm-api/index_test.ts`, если Deno установлен. После применения миграции и перед реальным приёмом заказов проверьте вход и WhatsApp-сценарий в своём Supabase-проекте.
