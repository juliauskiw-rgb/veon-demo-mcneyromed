// Content of the homepage: only facts from veon/client.json (ids in comments). Nothing invented.

export const SOON = "Розділ у розробці";

// S-F005, S-F014, socials
export const contacts = {
  phone: "+38 050 509 87 57",
  tel: "tel:+380505098757",
  telegram: "https://t.me/mcneyromed",
  email: "mcneyromed@gmail.com",
  mailto: "mailto:mcneyromed@gmail.com",
  map: "https://maps.app.goo.gl/j8u6nkMzbUrxfYsg9",
  street: "вул. В. Гаджеги, 7а",
  streetOld: "вул. Радіщева",
  city: "Ужгород",
  schedule: [
    { days: "Понеділок — п’ятниця", hours: "09:00–19:00" },
    { days: "Субота", hours: "10:00–15:00" },
    { days: "Неділя", hours: "вихідний" },
  ],
  scheduleShort: "Пн–пт 09:00–19:00, сб 10:00–15:00, нд вихідний",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/mc.neyromed/" },
  { name: "Facebook", href: "https://www.facebook.com/neyromed" },
  { name: "Telegram", href: "https://t.me/mcneyromed" },
  { name: "YouTube", href: "https://www.youtube.com/@mcneyromed" },
];

export const nav = [
  { href: "#paths", label: "З чим звернутися" },
  { href: "#first-step", label: "Як записатися" },
  { href: "#directions", label: "Напрями" },
  { href: "#team", label: "Фахівці" },
  { href: "#prices", label: "Ціни" },
];

export type PathItem = { title: string; text: string };
export type Path = {
  id: string; tab: string; title: string; short: string; lead: string;
  items: PathItem[]; price?: string; note?: string;
};

// S-F002, S-F007, S-F010, products_services, business_lines
export const paths: Path[] = [
  {
    id: "path-self", tab: "self", title: "Для себе", short: "Для себе",
    lead: "Психіатр, психотерапевт чи психолог — і діагностика для дорослих.",
    items: [
      { title: "Психіатр", text: "Первинно-діагностичний прийом — до 50 хвилин розмови з лікарем." },
      { title: "Психотерапевт", text: "КПТ, схема-терапія, EMDR, RTM, гештальт, ДПТ, парна терапія." },
      { title: "Психолог", text: "Психологічне консультування." },
      { title: "Діагностика для дорослих", text: "Оцінка РДУГ, РАС, розладу особистості: понад 40 клінічних шкал і тестів." },
    ],
    price: "Перший прийом психіатра — від 1800 грн",
  },
  {
    id: "path-close", tab: "close", title: "Для близької людини", short: "Для близьких",
    lead: "Можна звернутися за близьку людину без неї.",
    items: [
      { title: "Консультація родичів", text: "Приймаємо особисто і за зверненням родичів." },
      { title: "Нарколог", text: "Алкогольна й наркотична залежність, первинна консультація — 1800 грн." },
      { title: "Виїзд психіатра додому", text: "5000 грн + транспорт." },
    ],
    note: "Консультація нарколога — за передоплатою 50%. Якщо скасувати менш ніж за 24 години або не прийти, передоплата не повертається.",
  },
  {
    id: "path-child", tab: "child", title: "Для дитини", short: "Для дитини",
    lead: "Дитячий психіатр і діагностика розвитку.",
    items: [
      { title: "Дитячий психіатр", text: "Первинний прийом — 1800 грн." },
      { title: "Діагностика РАС", text: "ADOS і ADI-R, пакет — 5500 грн." },
      { title: "Оцінка РДУГ", text: "Для дітей; окремо — оцінка готовності до школи." },
      { title: "Після діагностики", text: "АВА-терапія і сенсорна інтеграція." },
    ],
  },
];

// business_lines (9), S-F002, products_services
export const directions = [
  { name: "Психіатрія", text: "Первинно-діагностичний прийом, повторні консультації, виписка повторного рецепта.", who: "дорослим" },
  { name: "Дитяча психіатрія і психологія", text: "Діагностика РАС і РДУГ, АВА-терапія, сенсорна інтеграція, оцінка готовності до школи.", who: "дітям" },
  { name: "Психотерапія та психологічна допомога", text: "КПТ, схема-терапія, EMDR, RTM, гештальт, ДПТ, парна терапія." },
  { name: "Лікування залежностей", text: "Алкогольна й наркотична залежність: консультації нарколога, звернення родичів." },
  { name: "Психодіагностика", text: "Понад 40 клінічних шкал і тестів: MMPI-2, SCID-5, шкали Векслера.", who: "дорослим і дітям" },
  { name: "Сексологія", text: "Індивідуальні та парні консультації." },
];
export const directionsAlso = [
  { name: "Неврологія", text: "Консультація лікаря-невролога." },
  { name: "Терапія", text: "Прийом терапевта." },
  { name: "Лабораторна та інструментальна діагностика", text: "Зокрема ЕКГ." },
];

// S-F003, S-F008 (names as in client.json)
export const specialties = "психіатр, дитячий психіатр, психолог, психотерапевт, невролог, нарколог, сексолог, терапевт, корекційний педагог, ерготерапевт";
export const doctors = [
  { name: "Романів О. П.", role: "Психіатр, психотерапевт, судово-психіатричний експерт, дитячий психіатр", degree: "Кандидат медичних наук", img: "doc-romaniv" },
  { name: "Софілканич Н. В.", role: "Психіатр, психотерапевт", degree: "Кандидат медичних наук", img: "doc-sofilkanych" },
  { name: "Гойдош К. Ю.", role: "Психіатр, дитячий психіатр", img: "doc-gojdosh" },
  { name: "Боднар Н. Й.", role: "Психолог, діагност аутизму", img: "doc-bodnar" },
];

// S-F007, products_services — only positions without discrepancies (I-001, S-F009)
export const priceGroups = [
  {
    tab: "self", title: "Для себе",
    rows: [
      { name: "Первинний прийом психіатра, до 50 хв", price: "1800" },
      { name: "Первинний прийом психіатра, к.м.н.", price: "2500" },
      { name: "Психотерапія, індивідуальна сесія", price: "1500–2000" },
      { name: "Парна психотерапія", price: "3000" },
      { name: "Оцінка РДУГ у дорослих", price: "4500" },
      { name: "Оцінка РАС у дорослих", price: "6000" },
    ],
  },
  {
    tab: "close", title: "Для близької людини",
    rows: [
      { name: "Первинна консультація нарколога", price: "1800" },
      { name: "Первинна консультація нарколога, к.м.н.", price: "2500" },
      { name: "Виїзд психіатра додому", price: "5000", extra: "+ транспорт" },
    ],
  },
  {
    tab: "child", title: "Для дитини",
    rows: [
      { name: "Первинний прийом дитячого психіатра", price: "1800" },
      { name: "Первинний прийом дитячого психіатра, к.м.н.", price: "2500" },
      { name: "Діагностика РАС: ADOS + ADI-R, пакет", price: "5500" },
    ],
  },
];

export const futureFooter = ["Про центр", "Ліцензія та акредитація", "Пацієнту", "Блог", "Відгуки", "Політика конфіденційності"];
