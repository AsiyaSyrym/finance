# finance

**RU** · Личный учёт финансов: доходы, расходы, переводы между счетами, депозиты, статистика. Интерфейс на двух языках — русском и английском (кнопка EN/RU в шапке или Настройки → Язык).

**EN** · Personal finance tracker: income, expenses, transfers between accounts, deposits, statistics. The interface is bilingual — Russian and English (EN/RU button in the header or Settings → Language). Works offline, installs as an app (PWA), data stays in your browser.
Это PWA: открывается в браузере на телефоне и ставится на ноутбук как отдельное приложение. Работает и без интернета.

Стек: чистые HTML + CSS + JavaScript, без сборки и без зависимостей.

## Файлы

| Файл | Что внутри |
|---|---|
| `index.html` | разметка страницы |
| `style.css` | дизайн (все цвета — переменные в `:root` в начале файла) |
| `app.js` | вся логика: операции, балансы, фильтры, статистика, импорт/экспорт |
| `manifest.webmanifest` | название и иконки для установки как приложения |
| `sw.js` | service worker — работа без интернета |
| `icons/` | иконки приложения |

## Запуск на ноутбуке

**Вариант 1 — XAMPP**
1. Скопируй папку `finance` в `C:\xampp\htdocs\`.
2. Запусти Apache в XAMPP Control Panel.
3. Открой в браузере `http://localhost/finance/`.

**Вариант 2 — VS Code**
1. Открой папку в VS Code (`File → Open Folder`).
2. Поставь расширение **Live Server**, нажми **Go Live** внизу справа.

**Как поставить на ноутбук как приложение:** открой сайт в Chrome или Edge → кнопка «Установить» в приложении (или значок установки в адресной строке). Появится ярлык на рабочем столе и в меню «Пуск».

## На телефоне (GitHub Pages)

Чтобы приложение открывалось на телефоне откуда угодно и его можно было установить, его нужно разместить по https. Бесплатно это делает GitHub Pages:

1. Создай на github.com новый репозиторий, например `finance`.
2. В VS Code: значок **Source Control** → **Publish to GitHub** (или командами ниже).
   ```bash
   git init
   git add .
   git commit -m "finance v1"
   git branch -M main
   git remote add origin https://github.com/<твой-логин>/finance.git
   git push -u origin main
   ```
3. На GitHub: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. Через 1–2 минуты сайт будет по адресу `https://<твой-логин>.github.io/finance/`.
5. На телефоне открой этот адрес:
   - Android (Chrome): меню ⋮ → «Добавить на главный экран» / «Установить приложение».
   - iPhone (Safari): «Поделиться» → «На экран „Домой“».

> Если открыть с телефона через XAMPP по локальному IP (`http://192.168.x.x/finance`), сайт тоже будет работать, но без установки и офлайн-режима: для них браузеру нужен https.

## Где хранятся данные

Данные хранятся **в браузере на каждом устройстве отдельно** (localStorage). Сервер их не видит, а записи с телефона не появятся на ноутбуке сами.

- **Резервная копия:** Настройки → «Скачать копию (JSON)».
- **Перенос между устройствами:** скачай копию на одном устройстве → «Загрузить копию (JSON)» на другом.
- **Импорт из Notion:** в Notion `••• → Export → Markdown & CSV` (или экспорт базы в CSV) → в приложении Настройки → «Импорт из Notion (CSV)». Повторный импорт не создаёт дубликатов.

Автоматическую синхронизацию телефона и ноутбука можно добавить позже: облачная база (Supabase/Firebase) или PHP + MySQL на сервере.

## Два языка / Two languages

Все тексты интерфейса лежат в словаре `I18N` в начале `app.js` — блоки `ru` и `en`. **Любой новый текст добавляй сразу в оба блока.** В `index.html` текст подставляется через атрибуты `data-i18n` (текст), `data-i18n-ph` (placeholder) и `data-i18n-aria` (подсказка).

Категории, люди и счета хранятся по-английски (`food`, `payment`, `cash`…), а в русском режиме показываются по-русски через `VALUE_LABELS`.

*All UI texts live in the `I18N` dictionary at the top of `app.js` (`ru` and `en`). Always add new texts to both. Built-in values are stored in English and shown translated via `VALUE_LABELS`.*

## Счета и списки / Accounts and lists

| Поле / Field | Значения по умолчанию / Defaults |
|---|---|
| Счета / Accounts | kaspi, forte, halyk, otbasy, cash |
| Куда (через что) / To (paid via) | onay, otbasy, cash, halyk, forte, kaspi, platform |
| Категория / Type | payment, gifts, health, entertainment, food, transport, household, shopping, beauty/self-care, subscriptions, cashing, return |
| Где / кому · Where / to whom | almau, Ayzere, Aysha, academy, Nurali, mama, papa, payment, person |
| Где еда / Type of food | academy, almau, CU, supermarket |
| От кого / From whom | Ayzere, Aysha, scholarship, Nurali, mama, papa, person, bank |

Все списки можно дополнять в Настройках или прямо в форме (пункт «＋ добавить…»). «Скинулись с» — отдельный счётчик в Статистике.

*Every list can be extended in Settings or right in the form ("＋ add…"). "Chipped in with" has its own counter in Statistics.*

**Пассивный счёт.** В Настройках у счёта можно выбрать тип «пассивный», так по умолчанию стоит у otbasy. Вверху тогда показываются две суммы: без пассивных счетов (деньги на каждый день) и всего.

*Passive account: set an account's kind to "passive" in Settings (otbasy by default). The top then shows two totals: without passive accounts (everyday money) and the full total.*

## Архив депозитов / Deposit archive

Вкладка «Депозиты» показывает карточку каждого депозита: цель, когда открыт и закрыт, сколько положила и сняла, проценты, откуда пришли деньги и куда ушли. Закрытый депозит отправляется кнопкой «В архив»: он пропадает из счетов и из выбора в форме, но вся история остаётся в «Архиве депозитов». Кнопка «Операции» показывает все операции этого депозита, «Вернуть из архива» — возвращает его.

*The Deposits tab shows a card for each deposit: purpose, opened/closed dates, put in, taken out, interest, where the money came from and where it went. "Archive" hides a closed deposit from accounts and the form, but keeps its full history in the "Deposit archive". "Operations" lists all its operations; "Restore from archive" brings it back.*

## Темы и цвета / Themes and colors

Есть светлая и тёмная тема: кнопка ☾/☀ в шапке или Настройки → Тема (как в системе / светлая / тёмная). Все цвета — переменные в начале `style.css`: блок `[data-theme="light"]` и блок `[data-theme="dark"]`.

*Light and dark themes: the ☾/☀ button in the header or Settings → Theme (system / light / dark). All colors are variables at the top of `style.css`.*

| Роль / Role | Светлая / Light | Тёмная / Dark |
|---|---|---|
| фон / background | `#f5f5f5` | `#0a0a0a` |
| линии / lines | `#d2cfca` | `#33312f` |
| второстепенный текст / secondary text | `#97938d` | `#726e68` |
| текст и кнопки / text and buttons | `#514d47` | `#b7b4ae` |
| акцент / accent (hover, selected) | `#e3cfcf` | `#371e1e` |

## После изменений в коде

Увеличь версию кэша в `sw.js` (`finance-v5` → `finance-v6`), чтобы на телефоне подтянулась новая версия.

*EN: after code changes, bump the cache version in `sw.js` so phones pick up the new version.*
