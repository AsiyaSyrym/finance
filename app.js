/* finance — личный учёт финансов / personal finance (PWA, данные хранятся в браузере / data stays in the browser) */
'use strict';

const KEY = 'finance.v1';
const LANG_KEY = 'finance.lang';
const VERSION = '2.3.0';

/* =====================================================================
   ЯЗЫКИ / LANGUAGES
   Любой новый текст добавляй сразу в оба словаря: ru и en.
   Add every new text to BOTH dictionaries: ru and en.
   ===================================================================== */
const I18N = {
  ru: {
    install: 'Установить', settings: 'Настройки', switchLang: 'Switch to English', close: 'Закрыть',
    prevMonth: 'Предыдущий месяц', nextMonth: 'Следующий месяц', allTime: 'Всё время', periodHint: 'Нажми, чтобы переключить месяц / всё время',
    income: 'Доходы', expenses: 'Расходы', net: 'Итого',
    wallets: 'Счета', depTag: 'деп.', addWalletsHint: 'Добавь счета в настройках',
    onAccounts: 'на счетах {a}', onDeposits: 'на депозитах {a}', totalWithout: 'без {names}: {a}', totalWith: 'всего: {a}',
    kindPassive: 'пассивный', passiveTag: 'пасс.',
    tabAll: 'Все', tabIncome: 'Доходы', tabExpense: 'Расходы', tabTransfer: 'Переводы', tabDeposit: 'Депозиты', tabStats: 'Статистика',
    searchPh: 'Поиск по названию, месту, комментарию', filterWallet: 'Фильтр по счёту', filterCategory: 'Фильтр по категории',
    allWallets: 'Все счета', allCategories: 'Все категории', allSources: 'Все источники',
    addOp: 'Добавить операцию', newOp: 'Новая операция', editOp: 'Редактировать',
    typeExpense: 'Расход', typeIncome: 'Доход', typeTransfer: 'Перевод',
    fName: 'Название', fNamePh: 'например, чпок', fDatetime: 'Дата и время',
    fFromAccount: 'Со счёта', fToAccount: 'На счёт', fVia: 'Куда (через что)',
    fCategory: 'Категория (type)', fPlace: 'Где / кому', fFood: 'Где еда (type of food)',
    fSplit: 'Скинулись с', fSplitPh: 'необязательно: Aysha, Nurali…', fSource: 'От кого / откуда', fNote: 'Комментарий',
    newValue: '＋ добавить…', newValuePrompt: 'Новое значение', none: '—', deposit: 'депозит',
    delete: 'Удалить', repeat: 'Повторить', save: 'Сохранить',
    errAmount: 'Введи сумму больше нуля', errDate: 'Укажи дату и время', errWallet: 'Выбери счёт',
    errBoth: 'Выбери оба счёта', errSame: 'Счета «откуда» и «куда» должны отличаться',
    saved: 'Сохранено', added: 'Добавлено', deleted: 'Удалено', confirmDelete: 'Удалить операцию?',
    emptyFiltered: 'Здесь пока пусто.<br>Поменяй месяц, вкладку или фильтр.',
    emptyAll: 'Операций пока нет.<br>Нажми <b>+</b>, чтобы добавить первую,<br>или импортируй таблицу из Notion в настройках.',
    opsCount: '{n} операц.', chippedWith: 'скинулись', noCategory: 'без категории', noData: 'Нет данных за период',
    avgPerDay: 'В среднем в день: {a}',
    stByCategory: 'Расходы по категориям (type)', stFood: 'Еда: где', stPlaces: 'Где / кому тратишь больше всего',
    stSplit: 'Скинулись с', stSplitOps: 'раз скидывались', stSplitSum: 'сумма этих трат', stSplitPeople: 'людей',
    stTimes: '{n} раз', stBySource: 'Доходы по источникам', stByWallet: 'Расходы по счетам', stByVia: 'Расходы: куда (через что)',
    setWallets: 'Счета и депозиты', setWalletsHint: '«Начальный остаток» — сколько денег было на счёте до первой записи. Текущий баланс считается автоматически. «Пассивный» — счёт, которым ты не пользуешься каждый день (например, otbasy): общая сумма вверху показывается и без него, и с ним.',
    colName: 'Название', colKind: 'Тип', colInitial: 'Нач. остаток', kindAccount: 'счёт', kindDeposit: 'депозит',
    newWalletPh: 'Новый счёт или депозит', addAccount: '+ счёт', addDeposit: '+ депозит', nowBalance: 'Сейчас: {a}',
    setCategories: 'Категории расходов (type)', setPlaces: 'Где / кому', setFoods: 'Где еда (type of food)',
    setSources: 'От кого / откуда (доходы)', setDestinations: 'Куда (через что) при расходе',
    newItemPh: 'Новое значение', add: 'Добавить',
    setData: 'Данные', setDataHint: 'Всё хранится только в этом браузере на этом устройстве. Делай резервную копию (JSON) и переноси её между телефоном и ноутбуком через «Загрузить копию».',
    exportJson: 'Скачать копию (JSON)', importJson: 'Загрузить копию (JSON)', importCsv: 'Импорт из Notion (CSV)', exportCsv: 'Экспорт в CSV', wipe: 'Удалить всё',
    theme: 'Тема', themeAuto: 'Как в системе', themeLight: 'Светлая', themeDark: 'Тёмная', switchTheme: 'Сменить тему',
    language: 'Язык', opsTotal: 'операций: {n}',
    confirmDelWallet: 'Этот счёт используется в {n} операциях. Удалить счёт? (Операции останутся, но без счёта)',
    confirmWipe: 'Удалить ВСЕ операции и настройки? Сначала лучше скачай копию.',
    notBackup: 'Это не файл копии finance',
    confirmReplace: 'Заменить текущие данные ({a} операций) данными из файла ({b} операций)?',
    backupLoaded: 'Копия загружена', saveFailed: 'Не удалось сохранить данные: ', error: 'Ошибка: ',
    csvNoRows: 'В файле нет строк', csvNoAmount: 'Не нашла колонку amount / Сумма',
    importDone: 'Импорт завершён.\nДобавлено: {a}\nПропущено (уже есть): {s}\nНе распознано: {b}\n\nПроверь счета и начальные остатки в настройках.',
    depActive: 'Открытые депозиты', depArchive: 'Архив депозитов', depNone: 'Депозитов пока нет. Добавь депозит в Настройках (+ депозит).',
    depNoActive: 'Открытых депозитов нет', depOpened: 'открыт', depClosed: 'закрыт', depIn: 'Положила', depOut: 'Сняла',
    depInterest: 'Проценты', depSpent: 'Траты с депозита', depBalance: 'Остаток', depCameFrom: 'Откуда пришли деньги', depWentTo: 'Куда ушли деньги',
    depArchiveBtn: 'В архив', depRestoreBtn: 'Вернуть из архива', depPurposeBtn: 'Цель', depShowOps: 'Операции',
    depPurposePrompt: 'Зачем этот депозит? (например: на пирсинг, на подарок маме)', depNoPurpose: 'цель не указана',
    depConfirmArchive: 'На депозите ещё {a}. Всё равно отправить в архив?', depArchived: 'Депозит в архиве', depRestored: 'Депозит возвращён',
    depOps: '{n} операц.', archivedTag: 'архив', depNoOps: 'операций нет',
    csvHead: ['Название', 'Тип', 'Сумма', 'Дата и время', 'Откуда', 'Куда', 'Категория', 'Где/кому', 'Тип еды', 'От кого', 'Скинулись', 'Комментарий'],
  },
  en: {
    install: 'Install', settings: 'Settings', switchLang: 'Переключить на русский', close: 'Close',
    prevMonth: 'Previous month', nextMonth: 'Next month', allTime: 'All time', periodHint: 'Click to switch between month / all time',
    income: 'Income', expenses: 'Expenses', net: 'Net',
    wallets: 'Accounts', depTag: 'dep.', addWalletsHint: 'Add accounts in settings',
    onAccounts: 'on accounts {a}', onDeposits: 'on deposits {a}', totalWithout: 'without {names}: {a}', totalWith: 'total: {a}',
    kindPassive: 'passive', passiveTag: 'passive',
    tabAll: 'All', tabIncome: 'Income', tabExpense: 'Expenses', tabTransfer: 'Transfers', tabDeposit: 'Deposits', tabStats: 'Statistics',
    searchPh: 'Search by name, place, comment', filterWallet: 'Filter by account', filterCategory: 'Filter by category',
    allWallets: 'All accounts', allCategories: 'All categories', allSources: 'All sources',
    addOp: 'Add operation', newOp: 'New operation', editOp: 'Edit',
    typeExpense: 'Expense', typeIncome: 'Income', typeTransfer: 'Transfer',
    fName: 'Name', fNamePh: 'e.g. lunch', fDatetime: 'Date and time',
    fFromAccount: 'From account', fToAccount: 'To account', fVia: 'To (paid via)',
    fCategory: 'Category (type)', fPlace: 'Where / to whom', fFood: 'Type of food (where)',
    fSplit: 'Chipped in with', fSplitPh: 'optional: Aysha, Nurali…', fSource: 'From whom / where', fNote: 'Comment',
    newValue: '＋ add…', newValuePrompt: 'New value', none: '—', deposit: 'deposit',
    delete: 'Delete', repeat: 'Repeat', save: 'Save',
    errAmount: 'Enter an amount greater than zero', errDate: 'Set the date and time', errWallet: 'Choose an account',
    errBoth: 'Choose both accounts', errSame: '"From" and "to" accounts must be different',
    saved: 'Saved', added: 'Added', deleted: 'Deleted', confirmDelete: 'Delete this operation?',
    emptyFiltered: 'Nothing here yet.<br>Change the month, tab or filter.',
    emptyAll: 'No operations yet.<br>Press <b>+</b> to add the first one,<br>or import your Notion table in settings.',
    opsCount: '{n} ops', chippedWith: 'chipped in', noCategory: 'no category', noData: 'No data for this period',
    avgPerDay: 'Average per day: {a}',
    stByCategory: 'Expenses by category (type)', stFood: 'Food: where', stPlaces: 'Where / to whom you spend most',
    stSplit: 'Chipped in with', stSplitOps: 'times chipped in', stSplitSum: 'total of these expenses', stSplitPeople: 'people',
    stTimes: '{n}×', stBySource: 'Income by source', stByWallet: 'Expenses by account', stByVia: 'Expenses: paid via',
    setWallets: 'Accounts and deposits', setWalletsHint: '"Initial balance" is how much money the account had before the first record. The current balance is calculated automatically. "Passive" is an account you do not use day to day (e.g. otbasy): the total at the top is shown both without and with it.',
    colName: 'Name', colKind: 'Kind', colInitial: 'Initial', kindAccount: 'account', kindDeposit: 'deposit',
    newWalletPh: 'New account or deposit', addAccount: '+ account', addDeposit: '+ deposit', nowBalance: 'Now: {a}',
    setCategories: 'Expense categories (type)', setPlaces: 'Where / to whom', setFoods: 'Type of food (where)',
    setSources: 'From whom / where (income)', setDestinations: 'To (paid via) for expenses',
    newItemPh: 'New value', add: 'Add',
    setData: 'Data', setDataHint: 'Everything is stored only in this browser on this device. Make a backup (JSON) and move it between phone and laptop with "Load backup".',
    exportJson: 'Download backup (JSON)', importJson: 'Load backup (JSON)', importCsv: 'Import from Notion (CSV)', exportCsv: 'Export to CSV', wipe: 'Delete everything',
    theme: 'Theme', themeAuto: 'System', themeLight: 'Light', themeDark: 'Dark', switchTheme: 'Switch theme',
    language: 'Language', opsTotal: 'operations: {n}',
    confirmDelWallet: 'This account is used in {n} operations. Delete it? (Operations stay, but without the account)',
    confirmWipe: 'Delete ALL operations and settings? Better download a backup first.',
    notBackup: 'This is not a finance backup file',
    confirmReplace: 'Replace current data ({a} operations) with data from the file ({b} operations)?',
    backupLoaded: 'Backup loaded', saveFailed: 'Could not save data: ', error: 'Error: ',
    csvNoRows: 'The file has no rows', csvNoAmount: 'Could not find the amount column',
    importDone: 'Import finished.\nAdded: {a}\nSkipped (already there): {s}\nNot recognised: {b}\n\nCheck accounts and initial balances in settings.',
    depActive: 'Open deposits', depArchive: 'Deposit archive', depNone: 'No deposits yet. Add one in Settings (+ deposit).',
    depNoActive: 'No open deposits', depOpened: 'opened', depClosed: 'closed', depIn: 'Put in', depOut: 'Taken out',
    depInterest: 'Interest', depSpent: 'Spent from deposit', depBalance: 'Balance', depCameFrom: 'Where the money came from', depWentTo: 'Where the money went',
    depArchiveBtn: 'Archive', depRestoreBtn: 'Restore from archive', depPurposeBtn: 'Purpose', depShowOps: 'Operations',
    depPurposePrompt: 'What is this deposit for? (e.g. piercing, a gift for mum)', depNoPurpose: 'no purpose set',
    depConfirmArchive: 'The deposit still holds {a}. Archive it anyway?', depArchived: 'Deposit archived', depRestored: 'Deposit restored',
    depOps: '{n} ops', archivedTag: 'archive', depNoOps: 'no operations',
    csvHead: ['name', 'action', 'amount', 'date and time', 'from', 'to', 'type', 'to who/where', 'type of food', 'from who/where', 'chip in', 'note'],
  },
};

// Как показывать стандартные значения (категории, люди, счета) на каждом языке.
// How built-in values (categories, people, accounts) are shown in each language.
// Хранятся они всегда по-английски / They are always stored in English.
const VALUE_LABELS = {
  ru: {
    payment: 'оплата', gifts: 'подарки', health: 'здоровье', entertainment: 'развлечения', food: 'еда',
    transport: 'транспорт', household: 'быт', shopping: 'покупки', 'beauty/self-care': 'красота/уход',
    subscriptions: 'подписки', cashing: 'обналичивание', return: 'возврат',
    scholarship: 'стипендия', bank: 'банк', person: 'человек', mama: 'мама', papa: 'папа',
    cash: 'наличные', supermarket: 'супермаркет', platform: 'платформа',
  },
  en: {},
};

let lang = localStorage.getItem(LANG_KEY) || (/^(ru|kk|uk|be)/i.test(navigator.language || '') ? 'ru' : 'en');
if (!I18N[lang]) lang = 'ru';
const LOCALE = () => (lang === 'ru' ? 'ru-RU' : 'en-US');

function t(key, vars) {
  let s = I18N[lang][key] ?? I18N.ru[key] ?? key;
  if (vars && typeof s === 'string') for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
  return s;
}
const lbl = (v) => (v ? VALUE_LABELS[lang][String(v).toLowerCase()] || v : '');

function applyI18n() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); el.title = t(el.dataset.i18nAria); });
  $('#langBtn').textContent = lang === 'ru' ? 'EN' : 'RU';
  $('#periodLabel').title = t('periodHint');
}
function setLang(l) {
  lang = l;
  localStorage.setItem(LANG_KEY, l);
  applyI18n();
  render();
  if ($('#settingsDialog').open) renderSettings();
}

/* =====================================================================
   ТЕМА / THEME: auto (как в системе / follow system), light, dark
   ===================================================================== */
const THEME_KEY = 'finance.theme';
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
let theme = localStorage.getItem(THEME_KEY) || 'auto';
const resolvedTheme = () => (theme === 'auto' ? (darkMQ.matches ? 'dark' : 'light') : theme);
function applyTheme() {
  const r = resolvedTheme();
  document.documentElement.dataset.theme = r;
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg || (r === 'dark' ? '#0a0a0a' : '#f5f5f5'));
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = r === 'dark' ? '☀' : '☾';
}
function setTheme(v) {
  theme = v;
  localStorage.setItem(THEME_KEY, v);
  applyTheme();
  if ($('#settingsDialog').open) renderSettings();
}
darkMQ.addEventListener?.('change', () => theme === 'auto' && applyTheme());

/* ---------- утилиты / utils ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const money = (n) => (n < 0 ? '−' : '') + new Intl.NumberFormat(LOCALE(), { maximumFractionDigits: 2 }).format(Math.abs(Math.round(n * 100) / 100)) + ' ₸';
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const monthTitle = (y, m) => cap(new Intl.DateTimeFormat(LOCALE(), { month: 'long', year: 'numeric' }).format(new Date(y, m, 1)).replace(/\s*г\.$/, ''));
const dayTitle = (dt) => cap(new Intl.DateTimeFormat(LOCALE(), {
  weekday: 'short', day: 'numeric', month: 'long', ...(dt.getFullYear() !== today.getFullYear() ? { year: 'numeric' } : {}),
}).format(dt));

function parseAmount(s) {
  if (typeof s === 'number') return s;
  let x = String(s || '').replace(/[\s ₸]/g, '');
  if (x.includes(',') && x.includes('.')) x = x.replace(/,/g, '');
  else x = x.replace(',', '.');
  const n = Number(x);
  return Number.isFinite(n) ? n : NaN;
}
function nowLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
// "academy(чпок)" → "academy"
const baseName = (v) => String(v || '').replace(/\(.*?\)/g, '').trim().toLowerCase();
// найти значение в списке без учёта регистра и скобок / find a value in a list ignoring case and brackets
const findIn = (list, v) => (v ? list.find((x) => x.toLowerCase() === String(v).trim().toLowerCase()) || list.find((x) => x.toLowerCase() === baseName(v)) : undefined);
const splitPeople = (s) => String(s || '').split(/[,;+&]| и | and /i).map((x) => x.trim()).filter(Boolean);

/* ---------- данные / data ---------- */
const DEFAULT_WALLETS = ['kaspi', 'forte', 'halyk', 'otbasy', 'cash'];
const PASSIVE_BY_DEFAULT = ['otbasy']; // пассивные счета / passive accounts
const DEFAULT_LISTS = {
  categories: ['payment', 'gifts', 'health', 'entertainment', 'food', 'transport', 'household', 'shopping', 'beauty/self-care', 'subscriptions', 'cashing', 'return'],
  places: ['almau', 'Ayzere', 'Aysha', 'academy', 'Nurali', 'mama', 'papa', 'payment', 'person'],
  sources: ['Ayzere', 'Aysha', 'scholarship', 'Nurali', 'mama', 'papa', 'person', 'bank'],
  foods: ['academy', 'almau', 'CU', 'supermarket'],
  destinations: ['onay', 'otbasy', 'cash', 'halyk', 'forte', 'kaspi', 'platform'],
};
const LIST_KEYS = Object.keys(DEFAULT_LISTS);
// старые русские значения из v1 → новые / old Russian v1 values → new ones
const OLD_MAP = {
  'еда': 'food', 'транспорт': 'transport', 'подписки': 'subscriptions', 'подарки': 'gifts',
  'красота/уход': 'beauty/self-care', 'здоровье': 'health', 'одежда': 'shopping',
  'стипендия': 'scholarship', 'мама': 'mama', 'папа': 'papa',
  'houshold': 'household', 'baeuty/self-care': 'beauty/self-care',
};
const OLD_UNUSED_DEFAULTS = ['учёба', 'другое'];

function defaultData() {
  return {
    version: 3,
    wallets: DEFAULT_WALLETS.map((name) => ({ id: uid(), name, kind: PASSIVE_BY_DEFAULT.includes(name) ? 'passive' : 'account', initial: 0 })),
    ...Object.fromEntries(LIST_KEYS.map((k) => [k, [...DEFAULT_LISTS[k]]])),
    ops: [],
  };
}

// Обновляет старые данные до текущей версии / Upgrades old data to the current version
function migrate(d) {
  d.ops ||= [];
  d.wallets ||= [];
  for (const k of LIST_KEYS) d[k] ||= [];
  const remap = (v) => (v && OLD_MAP[String(v).toLowerCase()]) || v;

  if (!(d.version >= 2)) {
    for (const name of ['otbasy', 'cash']) {
      if (!d.wallets.some((w) => w.name.toLowerCase() === name)) d.wallets.push({ id: uid(), name, kind: 'account', initial: 0 });
    }
    for (const o of d.ops) {
      o.category = remap(o.category || '');
      o.source = remap(o.source || '');
      o.food ||= ''; o.via ||= ''; o.place ||= ''; o.split ||= '';
      // флажок «chip in» из Notion импортировался как Yes/No / Notion's "chip in" checkbox came in as Yes/No
      if (/^(no|false|нет)$/i.test(o.split.trim())) o.split = '';
      else if (/^(yes|true|да)$/i.test(o.split.trim())) o.split = 'person';
      // раньше «тип еды» и «где/кому» были в одном поле / "type of food" and "where" used to share one field
      if (o.type === 'expense' && o.place) {
        let parts = o.place.split(/,\s*/).filter(Boolean);
        if (o.category === 'food' && !o.food) {
          const i = parts.findIndex((p) => findIn(DEFAULT_LISTS.foods, p));
          if (i >= 0) { o.food = findIn(DEFAULT_LISTS.foods, parts[i]); parts.splice(i, 1); }
        }
        parts = parts.map((p) => findIn(DEFAULT_LISTS.places, p) || p);
        o.place = parts.join(', ');
      }
    }
    d.categories = d.categories.map(remap).filter((c) => !OLD_UNUSED_DEFAULTS.includes(c) || d.ops.some((o) => o.category === c));
    d.sources = d.sources.map(remap);
    d.version = 2;
  }
  if (d.version < 3) {
    // otbasy — пассивный счёт / otbasy is a passive account
    for (const w of d.wallets) if (w.kind === 'account' && PASSIVE_BY_DEFAULT.includes(w.name.toLowerCase())) w.kind = 'passive';
    d.version = 3;
  }
  // стандартные значения всегда в списках, плюс всё, что встречается в операциях
  // built-in values are always in the lists, plus everything used in operations
  const used = { categories: 'category', places: 'place', sources: 'source', foods: 'food', destinations: 'via' };
  for (const k of LIST_KEYS) {
    const list = [...DEFAULT_LISTS[k]];
    const add = (v) => { if (v && !list.some((x) => x.toLowerCase() === v.toLowerCase())) list.push(v); };
    d[k].forEach(add);
    d.ops.forEach((o) => add(o[used[k]]));
    d[k] = list;
  }
  return d;
}

function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d && Array.isArray(d.ops) && Array.isArray(d.wallets)) return migrate(d);
  } catch (e) { /* повреждённые данные — начнём заново / broken data — start fresh */ }
  return defaultData();
}
let db = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { alert(t('saveFailed') + e.message); }
}
save();

const wallet = (id) => db.wallets.find((w) => w.id === id);
const walletName = (id) => lbl(wallet(id)?.name) || '—';
const isDeposit = (id) => wallet(id)?.kind === 'deposit';
const typeLabel = (type) => t({ income: 'typeIncome', expense: 'typeExpense', transfer: 'typeTransfer' }[type]);

function balances() {
  const map = Object.fromEntries(db.wallets.map((w) => [w.id, Number(w.initial) || 0]));
  for (const o of db.ops) {
    if (o.type === 'income' && o.to in map) map[o.to] += o.amount;
    if (o.type === 'expense' && o.from in map) map[o.from] -= o.amount;
    if (o.type === 'transfer') {
      if (o.from in map) map[o.from] -= o.amount;
      if (o.to in map) map[o.to] += o.amount;
    }
  }
  return map;
}

/* ---------- состояние интерфейса / UI state ---------- */
const today = new Date();
const state = {
  tab: 'all',
  period: { mode: 'month', y: today.getFullYear(), m: today.getMonth() },
  search: '',
  wallet: '',
  category: '',
  editingId: null,
  formType: 'expense',
};

function inPeriod(o) {
  if (state.period.mode === 'all') return true;
  const [y, m] = o.datetime.split('-').map(Number);
  return y === state.period.y && m - 1 === state.period.m;
}
function periodOps() { return db.ops.filter(inPeriod); }

function filteredOps() {
  const q = state.search.trim().toLowerCase();
  return periodOps()
    .filter((o) => {
      if (state.tab === 'income' && o.type !== 'income') return false;
      if (state.tab === 'expense' && o.type !== 'expense') return false;
      if (state.tab === 'transfer' && o.type !== 'transfer') return false;
      if (state.tab === 'deposit' && !(isDeposit(o.from) || isDeposit(o.to))) return false;
      if (state.wallet && o.from !== state.wallet && o.to !== state.wallet) return false;
      if (state.category && o.category !== state.category && o.source !== state.category) return false;
      if (q) {
        const vals = [o.place, o.source, o.category, o.food, o.via];
        const hay = [o.name, o.note, o.split, ...vals, ...vals.map(lbl), walletName(o.from), walletName(o.to)].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.datetime.localeCompare(a.datetime));
}

/* ---------- отрисовка / rendering ---------- */
function render() {
  renderPeriod();
  renderSummary();
  renderBalances();
  renderFilters();
  $$('#tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));
  const stats = state.tab === 'stats';
  $('#list').hidden = stats;
  $('#toolbar').hidden = stats;
  $('#stats').hidden = !stats;
  stats ? renderStats() : renderList();
  renderDatalists();
}

function renderPeriod() {
  const p = state.period;
  $('#periodLabel').textContent = p.mode === 'all' ? t('allTime') : monthTitle(p.y, p.m);
  $('#prevPeriod').style.visibility = $('#nextPeriod').style.visibility = p.mode === 'all' ? 'hidden' : 'visible';
}

function renderSummary() {
  let inc = 0, exp = 0;
  for (const o of periodOps()) {
    if (o.type === 'income') inc += o.amount;
    if (o.type === 'expense') exp += o.amount;
  }
  const diff = inc - exp;
  $('#summary').innerHTML = `
    <div class="card"><div class="label">${t('income')}</div><div class="value">+${money(inc)}</div></div>
    <div class="card"><div class="label">${t('expenses')}</div><div class="value">−${money(exp)}</div></div>
    <div class="card"><div class="label">${t('net')}</div><div class="value">${diff >= 0 ? '+' : '−'}${money(Math.abs(diff))}</div></div>`;
}

function renderBalances() {
  const b = balances();
  let accTotal = 0, passTotal = 0, depTotal = 0;
  const passiveNames = [];
  const html = db.wallets.filter((w) => !w.archived).map((w) => {
    if (w.kind === 'deposit') depTotal += b[w.id];
    else if (w.kind === 'passive') { passTotal += b[w.id]; passiveNames.push(lbl(w.name)); }
    else accTotal += b[w.id];
    const tag = w.kind === 'deposit' ? t('depTag') : w.kind === 'passive' ? t('passiveTag') : '';
    return `<button class="wallet ${w.kind} ${state.wallet === w.id ? 'active' : ''}" data-wallet="${w.id}">
      <div class="w-name">${esc(lbl(w.name))}${tag ? `<span class="tag">${tag}</span>` : ''}</div>
      <div class="w-sum">${money(b[w.id])}</div></button>`;
  }).join('');
  $('#balances').innerHTML = html || `<span class="muted">${t('addWalletsHint')}</span>`;
  // без пассивных и с ними / without passive accounts and with them
  const accText = passiveNames.length
    ? t('totalWithout', { names: passiveNames.join(', '), a: money(accTotal) }) + ' · ' + t('totalWith', { a: money(accTotal + passTotal) })
    : t('onAccounts', { a: money(accTotal) });
  $('#totalBalance').innerHTML = esc(accText).replace(/: ([^·]+₸)/, ': <b>$1</b>') + (depTotal ? ' · ' + esc(t('onDeposits', { a: money(depTotal) })) : '');
}

function renderFilters() {
  const ws = $('#filterWallet');
  ws.innerHTML = `<option value="">${t('allWallets')}</option>` + db.wallets.map((w) => `<option value="${w.id}">${esc(lbl(w.name))}${w.archived ? ` (${t('archivedTag')})` : ''}</option>`).join('');
  ws.value = state.wallet;
  const cs = $('#filterCategory');
  const cats = state.tab === 'income' ? db.sources : db.categories;
  cs.innerHTML = `<option value="">${state.tab === 'income' ? t('allSources') : t('allCategories')}</option>` + cats.map((c) => `<option value="${esc(c)}">${esc(lbl(c))}</option>`).join('');
  if (!cats.includes(state.category)) state.category = '';
  cs.value = state.category;
  cs.hidden = state.tab === 'transfer' || state.tab === 'deposit';
}

function opRowHTML(o) {
  const time = o.datetime.slice(11, 16);
  let meta, sign, title;
  if (o.type === 'income') {
    sign = '+';
    title = o.name || lbl(o.source) || t('typeIncome');
    meta = [lbl(o.source), '→ ' + walletName(o.to)];
  } else if (o.type === 'expense') {
    sign = '−';
    title = o.name || lbl(o.category) || t('typeExpense');
    meta = [lbl(o.category), lbl(o.food), lbl(o.place), walletName(o.from) + (o.via ? ' → ' + lbl(o.via) : ''), o.split ? t('chippedWith') + ': ' + o.split : ''];
  } else {
    sign = '';
    title = o.name || t('typeTransfer');
    meta = [`${walletName(o.from)} → ${walletName(o.to)}`];
  }
  meta.push(time);
  return `<div class="op" data-id="${o.id}">
    <div class="op-main">
      <div class="op-name">${esc(title)}${o.note ? ' <span class="muted">💬</span>' : ''}</div>
      <div class="op-meta">${esc(meta.filter(Boolean).join(' · '))}</div>
    </div>
    <div class="op-sum ${o.type}">${sign}${money(o.amount)}</div>
  </div>`;
}

function renderList() {
  const ops = filteredOps();
  const panel = state.tab === 'deposit' ? depositPanelHTML() : '';
  if (!ops.length) {
    $('#list').innerHTML = panel + (panel && db.wallets.every((w) => w.kind !== 'deposit') ? '' : `<div class="empty">${db.ops.length ? t('emptyFiltered') : t('emptyAll')}</div>`);
    return;
  }
  const groups = new Map();
  for (const o of ops) {
    const d = o.datetime.slice(0, 10);
    if (!groups.has(d)) groups.set(d, []);
    groups.get(d).push(o);
  }
  let total = 0;
  let html = '';
  for (const [d, list] of groups) {
    let dayNet = 0;
    for (const o of list) {
      if (o.type === 'income') dayNet += o.amount;
      if (o.type === 'expense') dayNet -= o.amount;
      total += o.amount;
    }
    const net = dayNet ? `${dayNet > 0 ? '+' : '−'}${money(Math.abs(dayNet))}` : '';
    html += `<div class="day"><div class="day-head"><span>${esc(dayTitle(new Date(d + 'T00:00')))}</span><span>${net}</span></div>`;
    html += list.map(opRowHTML).join('') + '</div>';
  }
  html = panel + html;
  html += `<div class="list-total"><span>${t('opsCount', { n: ops.length })}</span><span>SUM ${money(total)}</span></div>`;
  $('#list').innerHTML = html;
}

/* ---------- депозиты и архив / deposits and archive ---------- */
// Всё по депозиту за всё время / Everything about a deposit over its whole life
function depositInfo(w) {
  const ops = db.ops.filter((o) => o.from === w.id || o.to === w.id).sort((a, b) => a.datetime.localeCompare(b.datetime));
  const r = { ops, put: 0, taken: 0, interest: 0, spent: 0, cameFrom: new Map(), wentTo: new Map() };
  const addTo = (m, k, v) => m.set(k, (m.get(k) || 0) + v);
  for (const o of ops) {
    if (o.type === 'transfer' && o.to === w.id) { r.put += o.amount; addTo(r.cameFrom, walletName(o.from), o.amount); }
    if (o.type === 'transfer' && o.from === w.id) { r.taken += o.amount; addTo(r.wentTo, walletName(o.to), o.amount); }
    if (o.type === 'income' && o.to === w.id) { r.interest += o.amount; addTo(r.cameFrom, lbl(o.source) || t('depInterest'), o.amount); }
    if (o.type === 'expense' && o.from === w.id) { r.spent += o.amount; addTo(r.wentTo, lbl(o.category) || o.name || t('typeExpense'), o.amount); }
  }
  r.opened = ops[0]?.datetime.slice(0, 10) || '';
  r.last = ops[ops.length - 1]?.datetime.slice(0, 10) || '';
  r.balance = balances()[w.id] || 0;
  return r;
}
const shortDate = (d) => (d ? new Intl.DateTimeFormat(LOCALE(), { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d + 'T00:00')) : '—');
const flowText = (m) => [...m].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${esc(k)} ${money(v)}`).join(' · ') || '—';

function depositCardHTML(w) {
  const r = depositInfo(w);
  const dates = `${t('depOpened')} ${shortDate(r.opened)}` + (w.archived ? ` · ${t('depClosed')} ${shortDate(w.closedAt || r.last)}` : '');
  return `<div class="dep-card ${w.archived ? 'archived' : ''} ${state.wallet === w.id ? 'active' : ''}" data-dep="${w.id}">
    <div class="dep-head">
      <div><div class="dep-name">${esc(lbl(w.name))}</div>
        <div class="muted">${esc(w.purpose || t('depNoPurpose'))}</div></div>
      <div class="dep-bal"><div class="muted">${t('depBalance')}</div><b>${money(r.balance)}</b></div>
    </div>
    <div class="muted dep-dates">${dates} · ${r.ops.length ? t('depOps', { n: r.ops.length }) : t('depNoOps')}</div>
    <div class="dep-grid">
      <div><span class="muted">${t('depIn')}</span><b>${money(r.put)}</b></div>
      <div><span class="muted">${t('depOut')}</span><b>${money(r.taken)}</b></div>
      ${r.interest ? `<div><span class="muted">${t('depInterest')}</span><b>+${money(r.interest)}</b></div>` : ''}
      ${r.spent ? `<div><span class="muted">${t('depSpent')}</span><b>${money(r.spent)}</b></div>` : ''}
    </div>
    <div class="dep-flow"><span class="muted">${t('depCameFrom')}:</span> ${flowText(r.cameFrom)}</div>
    <div class="dep-flow"><span class="muted">${t('depWentTo')}:</span> ${flowText(r.wentTo)}</div>
    <div class="dep-actions">
      <button class="btn small" data-dep-ops="${w.id}">${t('depShowOps')}</button>
      <button class="btn small" data-dep-purpose="${w.id}">${t('depPurposeBtn')}</button>
      ${w.archived ? `<button class="btn small" data-dep-restore="${w.id}">${t('depRestoreBtn')}</button>`
        : `<button class="btn small" data-dep-archive="${w.id}">${t('depArchiveBtn')}</button>`}
    </div>
  </div>`;
}
function depositPanelHTML() {
  const deps = db.wallets.filter((w) => w.kind === 'deposit');
  if (!deps.length) return `<div class="empty">${t('depNone')}</div>`;
  const active = deps.filter((w) => !w.archived);
  const archived = deps.filter((w) => w.archived)
    .sort((a, b) => (b.closedAt || '').localeCompare(a.closedAt || ''));
  return `<div class="dep-panel">
    <h3>${t('depActive')}</h3>
    ${active.length ? active.map(depositCardHTML).join('') : `<p class="muted">${t('depNoActive')}</p>`}
    ${archived.length ? `<details class="dep-archive" ${state.archiveOpen ? 'open' : ''}><summary>${t('depArchive')} (${archived.length})</summary>${archived.map(depositCardHTML).join('')}</details>` : ''}
  </div>`;
}
function onDepositClick(e) {
  const b = e.target.closest('button');
  if (!b) return false;
  const id = b.dataset.depOps || b.dataset.depPurpose || b.dataset.depArchive || b.dataset.depRestore;
  if (!id) return false;
  const w = wallet(id);
  if (b.dataset.depOps) {
    state.wallet = state.wallet === id ? '' : id;
    state.period.mode = 'all';
  } else if (b.dataset.depPurpose) {
    const v = prompt(t('depPurposePrompt'), w.purpose || '');
    if (v === null) return true;
    w.purpose = v.trim();
    save();
  } else if (b.dataset.depArchive) {
    const r = depositInfo(w);
    if (Math.abs(r.balance) > 0.009 && !confirm(t('depConfirmArchive', { a: money(r.balance) }))) return true;
    w.archived = true;
    w.closedAt = r.last || nowLocal().slice(0, 10);
    if (state.wallet === id) state.wallet = '';
    save(); toast(t('depArchived'));
  } else if (b.dataset.depRestore) {
    w.archived = false;
    delete w.closedAt;
    save(); toast(t('depRestored'));
  }
  render();
  return true;
}

function barsHTML(entries, counts) {
  if (!entries.length) return `<p class="muted">${t('noData')}</p>`;
  const max = Math.max(...entries.map((e) => e[1]));
  const sum = entries.reduce((s, e) => s + e[1], 0);
  return entries.map(([k, v]) => `<div class="bar-row">
      <span class="bar-label" title="${esc(lbl(k))}">${esc(lbl(k))}</span>
      <div class="bar"><i style="width:${max ? (v / max) * 100 : 0}%"></i></div>
      <span class="bar-val">${money(v)} <span class="muted">${counts ? t('stTimes', { n: counts.get(k) }) : Math.round((v / sum) * 100) + '%'}</span></span>
    </div>`).join('');
}
function groupSum(ops, keyFn) {
  const m = new Map();
  for (const o of ops) {
    const k = keyFn(o) || t('noCategory');
    m.set(k, (m.get(k) || 0) + o.amount);
  }
  return [...m].sort((a, b) => b[1] - a[1]);
}
function renderStats() {
  const ops = periodOps();
  const exp = ops.filter((o) => o.type === 'expense');
  const inc = ops.filter((o) => o.type === 'income');
  const days = state.period.mode === 'month'
    ? (state.period.y === today.getFullYear() && state.period.m === today.getMonth() ? today.getDate() : new Date(state.period.y, state.period.m + 1, 0).getDate())
    : null;
  const expSum = exp.reduce((s, o) => s + o.amount, 0);

  // «Скинулись с» — отдельный счётчик / "Chipped in with" — separate counter
  const split = exp.filter((o) => o.split);
  const splitSum = split.reduce((s, o) => s + o.amount, 0);
  const perPerson = new Map(), perCount = new Map();
  for (const o of split) {
    for (const p of splitPeople(o.split)) {
      const k = findIn([...db.places, ...db.sources], p) || p;
      perPerson.set(k, (perPerson.get(k) || 0) + o.amount);
      perCount.set(k, (perCount.get(k) || 0) + 1);
    }
  }
  const people = [...perPerson].sort((a, b) => perCount.get(b[0]) - perCount.get(a[0]) || b[1] - a[1]);

  $('#stats').innerHTML = `
    ${days ? `<p class="muted">${t('avgPerDay', { a: money(expSum / days) })}</p>` : ''}
    <h3>${t('stByCategory')}</h3>${barsHTML(groupSum(exp, (o) => o.category))}
    <h3>${t('stFood')}</h3>${barsHTML(groupSum(exp.filter((o) => o.food), (o) => o.food))}
    <h3>${t('stPlaces')}</h3>${barsHTML(groupSum(exp.filter((o) => o.place), (o) => o.place).slice(0, 10))}
    <h3>${t('stSplit')}</h3>
    <div class="summary mini">
      <div class="card"><div class="label">${t('stSplitOps')}</div><div class="value">${split.length}</div></div>
      <div class="card"><div class="label">${t('stSplitSum')}</div><div class="value">${money(splitSum)}</div></div>
      <div class="card"><div class="label">${t('stSplitPeople')}</div><div class="value">${people.length}</div></div>
    </div>
    ${barsHTML(people, perCount)}
    <h3>${t('stBySource')}</h3>${barsHTML(groupSum(inc, (o) => o.source))}
    <h3>${t('stByWallet')}</h3>${barsHTML(groupSum(exp, (o) => walletName(o.from)))}
    <h3>${t('stByVia')}</h3>${barsHTML(groupSum(exp.filter((o) => o.via), (o) => o.via))}`;
}

function renderDatalists() {
  const uniq = (arr) => [...new Set(arr.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
  const opt = (arr) => arr.map((v) => `<option value="${esc(v)}">`).join('');
  $('#dlNames').innerHTML = opt(uniq(db.ops.map((o) => o.name)).slice(0, 200));
  const people = [...db.places, ...db.sources].filter((p) => !['payment', 'bank', 'scholarship'].includes(p.toLowerCase()));
  $('#dlPeople').innerHTML = opt(uniq([...people, ...db.ops.map((o) => o.split)]));
}

/* ---------- форма операции / operation form ---------- */
function walletOptions(sel, filter = () => true) {
  return db.wallets.filter((w) => filter(w) && (!w.archived || w.id === sel)).map((w) => `<option value="${w.id}" ${w.id === sel ? 'selected' : ''}>${esc(lbl(w.name))}${w.kind === 'deposit' ? ` (${t('deposit')})` : w.kind === 'passive' ? ` (${t('kindPassive')})` : ''}</option>`).join('');
}
// выпадающий список из db[listKey] с пунктом «+ добавить» / select from db[listKey] with an "+ add" item
function fillListSelect(el, selected) {
  const list = [...db[el.dataset.list]];
  if (selected && !list.includes(selected)) list.push(selected);
  el.innerHTML = `<option value="">${t('none')}</option>` +
    list.map((c) => `<option value="${esc(c)}" ${c === selected ? 'selected' : ''}>${esc(lbl(c))}</option>`).join('') +
    `<option value="__new">${t('newValue')}</option>`;
  el.value = selected || '';
}
function updateFoodField() {
  $('#foodField').hidden = state.formType !== 'expense' || $('#fCategory').value !== 'food';
}
function setFormType(type) {
  state.formType = type;
  $$('#typeSeg button').forEach((b) => b.classList.toggle('active', b.dataset.type === type));
  $$('#opForm [data-show]').forEach((el) => (el.hidden = el.dataset.show !== type));
  updateFoodField();
}
function openOp(o = null, copy = false) {
  state.editingId = o && !copy ? o.id : null;
  const accounts = (w) => w.kind === 'account' && !w.archived;
  const firstAcc = db.wallets.find(accounts)?.id;
  const type = o?.type || (['income', 'expense', 'transfer'].includes(state.tab) ? state.tab : state.tab === 'deposit' ? 'transfer' : 'expense');
  $('#opTitle').textContent = state.editingId ? t('editOp') : t('newOp');
  $('#fAmount').value = o ? String(o.amount).replace('.', ',') : '';
  $('#fName').value = o?.name || '';
  $('#fDatetime').value = o && !copy ? o.datetime : nowLocal();
  $('#fAccountOut').innerHTML = walletOptions(o?.type === 'expense' ? o.from : firstAcc);
  $('#fAccountIn').innerHTML = walletOptions(o?.type === 'income' ? o.to : firstAcc);
  $('#fFrom').innerHTML = walletOptions(o?.type === 'transfer' ? o.from : firstAcc);
  const secondId = db.wallets.find((w) => w.id !== firstAcc && !w.archived)?.id;
  $('#fTo').innerHTML = walletOptions(o?.type === 'transfer' ? o.to : (state.tab === 'deposit' ? db.wallets.find((w) => w.kind === 'deposit' && !w.archived)?.id : secondId));
  fillListSelect($('#fCategory'), o?.category || '');
  fillListSelect($('#fPlace'), o?.place || '');
  fillListSelect($('#fFood'), o?.food || '');
  fillListSelect($('#fVia'), o?.via || '');
  fillListSelect($('#fSource'), o?.source || '');
  $('#fSplit').value = o?.split || '';
  $('#fNote').value = o?.note || '';
  $('#deleteOp').hidden = !state.editingId;
  $('#duplicateOp').hidden = !state.editingId;
  $('#formError').hidden = true;
  setFormType(type);
  $('#opDialog').showModal();
  if (!o) setTimeout(() => $('#fAmount').focus(), 50);
}
function formError(msg) {
  const e = $('#formError');
  e.textContent = msg;
  e.hidden = false;
}
const selVal = (id) => ($(id).value === '__new' ? '' : $(id).value);
function submitOp(ev) {
  ev.preventDefault();
  const amount = parseAmount($('#fAmount').value);
  if (!(amount > 0)) return formError(t('errAmount'));
  const datetime = $('#fDatetime').value;
  if (!datetime) return formError(t('errDate'));
  const type = state.formType;
  const o = {
    id: state.editingId || uid(),
    type,
    amount,
    name: $('#fName').value.trim(),
    datetime: datetime.slice(0, 16),
    note: $('#fNote').value.trim(),
    from: '', to: '', category: '', place: '', food: '', via: '', split: '', source: '',
  };
  if (type === 'expense') {
    o.from = $('#fAccountOut').value;
    o.via = selVal('#fVia');
    o.category = selVal('#fCategory');
    o.place = selVal('#fPlace');
    o.food = o.category === 'food' ? selVal('#fFood') : '';
    o.split = $('#fSplit').value.trim();
    if (!o.from) return formError(t('errWallet'));
  } else if (type === 'income') {
    o.to = $('#fAccountIn').value;
    o.source = selVal('#fSource');
    if (!o.to) return formError(t('errWallet'));
  } else {
    o.from = $('#fFrom').value;
    o.to = $('#fTo').value;
    if (!o.from || !o.to) return formError(t('errBoth'));
    if (o.from === o.to) return formError(t('errSame'));
  }
  const i = db.ops.findIndex((x) => x.id === o.id);
  if (i >= 0) db.ops[i] = { ...db.ops[i], ...o, updatedAt: Date.now() };
  else db.ops.push({ ...o, createdAt: Date.now() });
  save();
  $('#opDialog').close();
  // переключаемся на месяц операции, чтобы её было видно / jump to the operation's month
  if (state.period.mode === 'month') {
    const [y, m] = o.datetime.split('-').map(Number);
    state.period.y = y; state.period.m = m - 1;
  }
  render();
  toast(i >= 0 ? t('saved') : t('added'));
}

/* ---------- настройки / settings ---------- */
function listEditorHTML(key, titleKey) {
  return `<div class="set-section">
      <h4>${t(titleKey)}</h4>
      <div class="chips">${db[key].map((c, i) => `<span class="chip" title="${esc(c)}">${esc(lbl(c))}<button data-del-item="${i}" data-list="${key}" aria-label="${t('delete')}">✕</button></span>`).join('')}</div>
      <div class="add-row"><input data-new-item="${key}" placeholder="${t('newItemPh')}"><button class="btn small" data-add-item="${key}">${t('add')}</button></div>
    </div>`;
}
function renderSettings() {
  const b = balances();
  $('#settingsBody').innerHTML = `
    <div class="set-section">
      <h4>${t('language')}</h4>
      <div class="seg lang-seg">
        <button type="button" data-lang="ru" class="${lang === 'ru' ? 'active' : ''}">Русский</button>
        <button type="button" data-lang="en" class="${lang === 'en' ? 'active' : ''}">English</button>
      </div>
    </div>
    <div class="set-section">
      <h4>${t('theme')}</h4>
      <div class="seg theme-seg">
        ${['auto', 'light', 'dark'].map((v) => `<button type="button" data-theme-set="${v}" class="${theme === v ? 'active' : ''}">${t('theme' + cap(v))}</button>`).join('')}
      </div>
    </div>
    <div class="set-section">
      <h4>${t('setWallets')}</h4>
      <p>${t('setWalletsHint')}</p>
      <div class="w-row muted" style="font-size:12px"><span>${t('colName')}</span><span>${t('colKind')}</span><span>${t('colInitial')}</span><span></span></div>
      ${db.wallets.map((w) => `
        <div class="w-row" data-wid="${w.id}">
          <input data-f="name" value="${esc(w.name)}" aria-label="${t('colName')}"${w.archived ? ` title="${t('archivedTag')}" class="is-archived"` : ''}>
          <select data-f="kind">${['account', 'passive', 'deposit'].map((k) => `<option value="${k}" ${w.kind === k ? 'selected' : ''}>${t('kind' + cap(k))}</option>`).join('')}</select>
          <input data-f="initial" inputmode="decimal" value="${w.initial || ''}" placeholder="0" title="${t('nowBalance', { a: money(b[w.id]) })}">
          <button class="icon-btn" data-del-wallet="${w.id}" aria-label="${t('delete')}">✕</button>
        </div>`).join('')}
      <div class="add-row" style="margin-top:8px">
        <input id="newWallet" placeholder="${t('newWalletPh')}">
        <button class="btn small" data-add-wallet="account">${t('addAccount')}</button>
        <button class="btn small" data-add-wallet="deposit">${t('addDeposit')}</button>
      </div>
    </div>
    ${listEditorHTML('destinations', 'setDestinations')}
    ${listEditorHTML('categories', 'setCategories')}
    ${listEditorHTML('places', 'setPlaces')}
    ${listEditorHTML('foods', 'setFoods')}
    ${listEditorHTML('sources', 'setSources')}
    <div class="set-section">
      <h4>${t('setData')}</h4>
      <p>${t('setDataHint')}</p>
      <div class="btn-grid">
        <button class="btn small" id="exportJson">${t('exportJson')}</button>
        <button class="btn small" id="importJson">${t('importJson')}</button>
        <button class="btn small" id="importCsv">${t('importCsv')}</button>
        <button class="btn small" id="exportCsv">${t('exportCsv')}</button>
        <button class="btn small danger" id="wipe">${t('wipe')}</button>
      </div>
    </div>
    <div class="set-section"><p>finance v${VERSION} · ${t('opsTotal', { n: db.ops.length })}</p></div>`;
}

function onSettingsClick(e) {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.lang) return setLang(b.dataset.lang);
  if (b.dataset.themeSet) return setTheme(b.dataset.themeSet);
  if (b.dataset.addWallet) {
    const name = $('#newWallet').value.trim();
    if (!name) return $('#newWallet').focus();
    db.wallets.push({ id: uid(), name, kind: b.dataset.addWallet, initial: 0 });
  } else if (b.dataset.delWallet) {
    const id = b.dataset.delWallet;
    const used = db.ops.filter((o) => o.from === id || o.to === id).length;
    if (used && !confirm(t('confirmDelWallet', { n: used }))) return;
    db.wallets = db.wallets.filter((w) => w.id !== id);
  } else if (b.dataset.delItem) {
    db[b.dataset.list].splice(Number(b.dataset.delItem), 1);
  } else if (b.dataset.addItem) {
    const key = b.dataset.addItem;
    const input = $(`[data-new-item="${key}"]`);
    const v = input.value.trim();
    if (!v) return input.focus();
    if (!findIn(db[key], v) || findIn(db[key], v).toLowerCase() !== v.toLowerCase()) db[key].push(v);
  } else if (b.id === 'exportJson') {
    const d = new Date();
    return download(`finance-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`, JSON.stringify(db, null, 2), 'application/json');
  } else if (b.id === 'importJson') {
    return $('#fileJson').click();
  } else if (b.id === 'importCsv') {
    return $('#fileCsv').click();
  } else if (b.id === 'exportCsv') {
    return download('finance.csv', toCSV(), 'text/csv;charset=utf-8');
  } else if (b.id === 'wipe') {
    if (!confirm(t('confirmWipe'))) return;
    db = defaultData();
  } else return;
  save();
  renderSettings();
  render();
}
function onSettingsChange(e) {
  const row = e.target.closest('[data-wid]');
  if (!row) return;
  const w = wallet(row.dataset.wid);
  const f = e.target.dataset.f;
  if (f === 'name') w.name = e.target.value.trim() || w.name;
  if (f === 'kind') w.kind = e.target.value;
  if (f === 'initial') w.initial = parseAmount(e.target.value) || 0;
  save();
  render();
}

/* ---------- CSV ---------- */
function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
// Колонки совпадают с Notion, поэтому файл можно загрузить обратно через «Импорт».
// Columns match Notion, so the file can be loaded back with "Import".
function toCSV() {
  const rows = [...db.ops].sort((a, b) => a.datetime.localeCompare(b.datetime)).map((o) => [
    o.name, typeLabel(o.type), o.amount, o.datetime.replace('T', ' '),
    o.from ? wallet(o.from)?.name || '' : '', o.type === 'expense' ? o.via : (o.to ? wallet(o.to)?.name || '' : ''),
    o.category, o.place, o.food, o.source, o.split, o.note,
  ]);
  return '﻿' + [t('csvHead'), ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
}
function parseCSV(text) {
  text = text.replace(/^﻿/, '');
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}
const EN_MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function parseNotionDate(dateStr, timeStr) {
  let y, mo, d, h = 0, mi = 0, hasTime = false;
  const s = (dateStr || '').trim();
  let m = s.match(/([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})(?:\s+(\d{1,2}):(\d{2})\s*(AM|PM)?)?/i);
  if (m) {
    mo = EN_MONTHS[m[1].slice(0, 3).toLowerCase()]; d = +m[2]; y = +m[3];
    if (m[4]) { h = +m[4]; mi = +m[5]; hasTime = true; if (m[6]) { const pm = m[6].toUpperCase() === 'PM'; if (h === 12) h = pm ? 12 : 0; else if (pm) h += 12; } }
  } else if ((m = s.match(/(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/))) {
    y = +m[1]; mo = +m[2]; d = +m[3];
    if (m[4]) { h = +m[4]; mi = +m[5]; hasTime = true; }
  } else if ((m = s.match(/(\d{1,2})[./](\d{1,2})[./](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/))) {
    d = +m[1]; mo = +m[2]; y = +m[3];
    if (m[4]) { h = +m[4]; mi = +m[5]; hasTime = true; }
  } else return null;
  if (!hasTime && timeStr) {
    const x = String(timeStr).replace(/\D/g, '');
    if (x) { const p4 = x.padStart(4, '0').slice(-4); h = +p4.slice(0, 2); mi = +p4.slice(2); }
  }
  if (!y || !mo || !d) return null;
  return `${y}-${pad(mo)}-${pad(d)}T${pad(Math.min(h, 23))}:${pad(Math.min(mi, 59))}`;
}
function importNotionCSV(text) {
  const rows = parseCSV(text);
  if (rows.length < 2) throw new Error(t('csvNoRows'));
  const head = rows[0].map((h) => h.trim().toLowerCase());
  // точное совпадение, потом «начинается с» / exact match first, then "starts with"
  const col = (...names) => {
    const i = head.findIndex((h) => names.includes(h));
    return i >= 0 ? i : head.findIndex((h) => names.some((n) => h.startsWith(n)));
  };
  const C = {
    name: col('name', 'название'), amount: col('amount', 'сумма'), action: col('action', 'тип'),
    dt: col('date and time', 'дата и время'), note: col('note', 'comment', 'комментарий'),
    toWho: col('to who/where', 'to who', 'где/кому'), fromWho: col('from who/where', 'from who', 'от кого'),
    chip: col('chip in', 'chip', 'скинулись'), type: col('type', 'категория'),
    food: head.findIndex((h) => h.includes('of food') || h === 'тип еды'),
    from: head.findIndex((h) => h === 'from' || h === 'откуда'),
    to: head.findIndex((h) => h === 'to' || h === 'куда'),
    date: head.findIndex((h) => h === 'date' || h === 'дата'),
    time: head.findIndex((h) => h === 'time'),
    deposit: head.findIndex((h) => h === 'deposit' || h === 'депозит'),
  };
  if (C.type === C.food) C.type = head.findIndex((h) => h === 'type' || h === 'категория');
  if (C.amount < 0) throw new Error(t('csvNoAmount'));

  const get = (r, i) => (i >= 0 ? (r[i] || '').trim() : '');
  const byName = (n) => db.wallets.find((w) => w.name.toLowerCase() === n.toLowerCase());
  const ensureWallet = (n, kind = 'account') => {
    if (!n) return '';
    let w = byName(n);
    if (!w) { w = { id: uid(), name: n, kind, initial: 0 }; db.wallets.push(w); }
    else if (kind === 'deposit') w.kind = 'deposit';
    return w.id;
  };
  // значение из списка (или добавить новое) / value from a list (or add a new one)
  const inList = (key, v) => {
    if (!v) return '';
    const found = findIn(db[key], v);
    if (found) return found;
    db[key].push(v);
    return v;
  };
  const chipValue = (v) => (/^(no|false|нет)$/i.test(v) ? '' : /^(yes|true|да)$/i.test(v) ? 'person' : v);

  const existing = new Set(db.ops.map((o) => [o.type, o.amount, o.datetime, o.name].join('|')));
  let added = 0, skipped = 0, bad = 0;
  for (const r of rows.slice(1)) {
    const amount = parseAmount(get(r, C.amount));
    const datetime = parseNotionDate(get(r, C.dt) || get(r, C.date), get(r, C.time)) || parseNotionDate(get(r, C.date), get(r, C.time));
    const act = get(r, C.action).toLowerCase();
    const type = /income|доход/.test(act) ? 'income' : /transfer|перевод/.test(act) ? 'transfer' : /expens|расход/.test(act) ? 'expense' : null;
    if (!(amount > 0) || !datetime || !type) { bad++; continue; }
    const name = get(r, C.name);
    const fromN = get(r, C.from), toN = get(r, C.to), dep = get(r, C.deposit);
    const o = { id: uid(), type, amount, datetime, name, note: get(r, C.note), from: '', to: '', category: '', place: '', food: '', via: '', split: '', source: '', createdAt: Date.now() };
    if (type === 'income') {
      o.to = ensureWallet(toN || fromN);
      o.source = inList('sources', get(r, C.fromWho));
    } else if (type === 'expense') {
      o.from = ensureWallet(fromN || toN);
      o.via = inList('destinations', toN);
      o.category = inList('categories', get(r, C.type));
      o.place = inList('places', get(r, C.toWho));
      o.food = inList('foods', get(r, C.food));
      o.split = chipValue(get(r, C.chip));
    } else {
      if (dep) {
        const depId = ensureWallet(dep, 'deposit');
        if (/from deposit|с депозита|из депозита/i.test(name)) { o.from = depId; o.to = ensureWallet(toN || fromN); }
        else { o.from = ensureWallet(fromN || toN); o.to = depId; }
      } else {
        o.from = ensureWallet(fromN);
        o.to = ensureWallet(toN || 'deposit', toN ? 'account' : 'deposit');
      }
    }
    const key = [o.type, o.amount, o.datetime, o.name].join('|');
    if (existing.has(key)) { skipped++; continue; }
    existing.add(key);
    db.ops.push(o);
    added++;
  }
  save();
  return { added, skipped, bad };
}

function readFile(input, cb) {
  const f = input.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => { try { cb(String(r.result)); } catch (e) { alert(t('error') + e.message); } input.value = ''; };
  r.readAsText(f, 'utf-8');
}

/* ---------- события / events ---------- */
function bind() {
  $('#addBtn').onclick = () => openOp();
  $('#themeBtn').onclick = () => setTheme(resolvedTheme() === 'dark' ? 'light' : 'dark');
  $('#langBtn').onclick = () => setLang(lang === 'ru' ? 'en' : 'ru');
  $('#opForm').addEventListener('submit', submitOp);
  $$('#typeSeg button').forEach((b) => (b.onclick = () => setFormType(b.dataset.type)));
  $$('#opForm select[data-list]').forEach((el) => {
    el.addEventListener('change', () => {
      if (el.value === '__new') {
        const v = (prompt(t('newValuePrompt')) || '').trim();
        const list = db[el.dataset.list];
        const value = v ? findIn(list, v) && findIn(list, v).toLowerCase() === v.toLowerCase() ? findIn(list, v) : (list.push(v), save(), v) : '';
        fillListSelect(el, value);
      }
      if (el.id === 'fCategory') updateFoodField();
    });
  });
  $('#deleteOp').onclick = () => {
    if (!confirm(t('confirmDelete'))) return;
    db.ops = db.ops.filter((o) => o.id !== state.editingId);
    save(); $('#opDialog').close(); render(); toast(t('deleted'));
  };
  $('#duplicateOp').onclick = () => {
    const o = db.ops.find((x) => x.id === state.editingId);
    $('#opDialog').close();
    openOp(o, true);
  };
  $$('[data-close]').forEach((b) => (b.onclick = () => b.closest('dialog').close()));
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

  $('#list').addEventListener('toggle', (e) => { if (e.target.matches('.dep-archive')) state.archiveOpen = e.target.open; }, true);
  $('#list').onclick = (e) => {
    if (onDepositClick(e)) return;
    const row = e.target.closest('.op');
    if (row) openOp(db.ops.find((o) => o.id === row.dataset.id));
  };
  $('#tabs').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.tab = b.dataset.tab;
    render();
  };
  $('#balances').onclick = (e) => {
    const b = e.target.closest('[data-wallet]');
    if (!b) return;
    state.wallet = state.wallet === b.dataset.wallet ? '' : b.dataset.wallet;
    if (state.tab === 'stats') state.tab = 'all';
    render();
  };
  $('#search').oninput = (e) => { state.search = e.target.value; renderList(); };
  $('#filterWallet').onchange = (e) => { state.wallet = e.target.value; render(); };
  $('#filterCategory').onchange = (e) => { state.category = e.target.value; renderList(); };

  const shift = (d) => {
    const p = state.period;
    p.m += d;
    if (p.m < 0) { p.m = 11; p.y--; }
    if (p.m > 11) { p.m = 0; p.y++; }
    render();
  };
  $('#prevPeriod').onclick = () => shift(-1);
  $('#nextPeriod').onclick = () => shift(1);
  $('#periodLabel').onclick = () => {
    state.period.mode = state.period.mode === 'all' ? 'month' : 'all';
    render();
  };

  $('#settingsBtn').onclick = () => { renderSettings(); $('#settingsDialog').showModal(); };
  $('#settingsBody').addEventListener('click', onSettingsClick);
  $('#settingsBody').addEventListener('change', onSettingsChange);
  $('#settingsBody').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.dataset.newItem) { e.preventDefault(); $(`[data-add-item="${e.target.dataset.newItem}"]`).click(); }
  });

  $('#fileJson').onchange = (e) => readFile(e.target, (text) => {
    const d = JSON.parse(text);
    if (!d || !Array.isArray(d.ops) || !Array.isArray(d.wallets)) throw new Error(t('notBackup'));
    if (!confirm(t('confirmReplace', { a: db.ops.length, b: d.ops.length }))) return;
    db = migrate(d);
    save(); renderSettings(); render(); toast(t('backupLoaded'));
  });
  $('#fileCsv').onchange = (e) => readFile(e.target, (text) => {
    const r = importNotionCSV(text);
    state.period.mode = 'all';
    renderSettings(); render();
    alert(t('importDone', { a: r.added, s: r.skipped, b: r.bad }));
  });

  // горячая клавиша N — новая операция / hotkey N — new operation
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !document.querySelector('dialog[open]') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault(); openOp();
    }
  });
}

/* ---------- PWA: установка и офлайн / install and offline ---------- */
let installEvent = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  $('#installBtn').hidden = false;
});
$('#installBtn').onclick = async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  $('#installBtn').hidden = true;
};
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});

bind();
applyTheme();
applyI18n();
render();
