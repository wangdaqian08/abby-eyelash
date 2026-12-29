// Shared UI copy (header, footer, home page) in EN + natively written Simplified Chinese,
// plus small pure formatters. Only type imports here so `node --test` can load this file directly.
import { headline, priceText, wasText, type Lang, type Service } from '../data/services.ts';
import type { Site } from '../data/site';
import { byLang } from '../lib/hant.ts';
import { INTL } from '../lib/i18n.ts';

const en = {
  nav: {
    services: 'Services',
    about: 'About',
    gallery: 'Gallery',
    reviews: 'Reviews',
    faq: 'FAQ',
    contact: 'Contact',
    book: 'Book now',
    bookShort: 'Book', // phone header: next to the menu button
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    main: 'Main',
    home: 'Abby Eyelashes home',
    tagline: 'Lash & Nail Studio',
    language: 'Language',
  },
  footer: {
    visit: 'Visit',
    services: 'Services',
    hours: 'Opening hours',
    contact: 'Contact',
    follow: 'Follow',
    bookOnline: 'Book online',
    wechat: 'WeChat ID',
    copied: 'Copied',
    copyWechat: 'Copy WeChat ID',
    rights: 'All rights reserved.',
    cookieSettings: 'Cookie settings',
    privacy: 'Privacy',
  },
  cookies: {
    label: 'Cookie choice',
    body: 'We use cookies to run the site and, with your OK, to see which pages help. We never sell your data.',
    necessary: 'Necessary only',
    all: 'Accept all',
    privacy: 'Privacy policy',
  },
  hero: {
    eyebrow: 'Burwood, Sydney',
    titleA: 'Eyelash extensions,',
    accent: 'one lash at a time',
    titleB: 'in Burwood.',
    // {name} {suburb} {region} {postcode} {owner} are filled from site.ts
    body: '{name} is {owner}’s lash studio in {suburb} {region} {postcode}, Sydney. Japanese classic and hybrid eyelash extensions, keratin lash lifts and infills, plus powder brows and gel nails — every appointment is done by {owner} herself.',
    book: 'Book lashes',
    services: 'Our services',
    rating: 'Google reviews',
  },
  services: {
    eyebrow: 'What we offer',
    title: 'Lashes first,',
    accent: 'brows and nails too.',
    intro: 'Eyelash extensions and lash lifts are the heart of the studio; brows and nails get the same hands and the same care. Prices and times below are the starting point — your exact quote depends on the look you choose.',
    details: 'Prices & details',
    ctaTitle: 'Know what you want?',
    ctaBody: 'Pick a service, a day and a time online in under a minute.',
    ctaLink: 'Book online',
  },
  lashLooks: {
    eyebrow: 'Lash looks',
    title: 'Pick a look,',
    accent: 'book it in one tap.',
    intro: 'Prices and times here are live from our booking menu, so what you see is what you book.',
    bookThis: 'Book this look',
  },
  about: {
    eyebrow: 'Meet Abby',
    title: 'One artist,',
    accent: 'every appointment.',
    p1: '{name} is {owner}’s own studio in {suburb}. There are no juniors and no hand-offs: the person you talk to when you book is the person who does your lashes or nails.',
    years: '{n} years of experience in lash and nail work.',
    certifications: 'Training & certifications:',
    products: 'Products used:',
    statYears: 'Years experience',
    statServices: 'Services',
    statDays: 'Days open a week',
    photo1: 'Lash artist applying eyelash extensions to a client lying on a treatment bed',
    photo2: 'Fine tweezers resting on a tray of lash extension strips',
    photo3: 'Client’s hand on a towel during a manicure appointment',
  },
  gallery: {
    eyebrow: 'Abby’s work',
    title: 'Lashes, nails and brows,',
    accent: 'all by Abby.',
    more: 'See more on Instagram',
    lashes: 'Lashes',
    nails: 'Nails',
    brows: 'Brows',
    showAll: 'Show all {n}', // {n} = photos in that part
    showLess: 'Show fewer',
    bookLashes: 'Book lashes →',
    bookNails: 'Book nails →',
    bookBrows: 'Book brows →',
    playVideo: 'Play video',
  },
  reviews: {
    eyebrow: 'Client love',
    title: 'Kind words',
    accent: 'from clients.',
    readAll: 'Read all reviews on Google',
    leave: 'Leave us a review on Google',
    google: 'Google review',
    sample: 'Sample reviews for the website preview — to be replaced with real Google reviews.',
  },
  faq: {
    eyebrow: 'Good to know',
    title: 'Questions,',
    accent: 'answered.',
    intro: 'Short answers to what clients ask most. Anything else — just ask when you book.',
  },
  offers: {
    eyebrow: 'Offers',
    title: 'A little',
    accent: 'thank you.',
    items: [
      { h: 'Birthday month', p: '20% off eyelash extensions and lash lifts during your birthday month.' },
      { h: 'Refer a friend', p: 'Your friend gets $5 off their first visit, and you get a scratch card once they’ve had their appointment.' },
    ],
    note: 'Offers apply once the service is completed.',
  },
  contact: {
    eyebrow: 'Hours & contact',
    title: 'When to',
    accent: 'visit.',
    address: 'Address',
    phone: 'SMS / WhatsApp',
    email: 'Email',
    // Walk distance: OSRM foot route on OSM data, 355 m, read 2026-12-11.
    findUs: 'About 350 m (a 5-minute walk) from Burwood station: walk south along Burwood Rd, turn right into Belmore St, and the building is on your right. The exact address is sent when your booking is confirmed.',
    byAppointment: 'By appointment only — Abby works on her own, so please book ahead. Please text rather than call (SMS or WhatsApp): if a call goes unanswered, she’s with a client and will text you back as soon as she can.',
    lastStart: 'Hours are booking times: the last appointment starts at {time}.',
    openMaps: 'Open in Google Maps',
    mapTitle: 'Map showing Abby Eyelashes in Burwood',
    bookOnline: 'Book your appointment online',
    call: 'WhatsApp to book',
  },
  closed: 'Closed',
};

type Strings = typeof en;

const zh: Strings = {
  nav: {
    services: '服务项目',
    about: '关于 Abby',
    gallery: '作品',
    reviews: '顾客评价',
    faq: '常见问题',
    contact: '联系我们',
    book: '立即预约',
    bookShort: '预约',
    menu: '菜单',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    main: '主导航',
    home: 'Abby Eyelashes 首页',
    tagline: '美睫 · 美甲工作室',
    language: '语言',
  },
  footer: {
    visit: '店铺地址',
    services: '服务项目',
    hours: '营业时间',
    contact: '联系方式',
    follow: '关注我们',
    bookOnline: '在线预约',
    wechat: '微信号',
    copied: '已复制',
    copyWechat: '复制微信号',
    rights: '版权所有。',
    cookieSettings: 'Cookie 设置',
    privacy: '隐私政策',
  },
  cookies: {
    label: 'Cookie 选择',
    body: '我们用 Cookie 保证网站运行；经你同意，也用来了解哪些页面有用。我们绝不出售你的数据。',
    necessary: '仅必要',
    all: '全部接受',
    privacy: '隐私政策',
  },
  hero: {
    eyebrow: '悉尼 · 宝活 Burwood',
    titleA: '嫁接睫毛，',
    accent: '一根一根',
    titleB: '手作于宝活。',
    body: '{name} 是 {owner} 在悉尼宝活（{suburb} {region} {postcode}）的美睫工作室。日式单根与开花嫁接睫毛、角蛋白翘睫与回补，另有半永久雾眉和凝胶美甲，每一位顾客都由 {owner} 亲手完成。',
    book: '预约睫毛',
    services: '查看服务',
    rating: 'Google 评价',
  },
  services: {
    eyebrow: '服务项目',
    title: '睫毛为主，',
    accent: '眉与甲同样用心。',
    intro: '嫁接睫毛和翘睫是工作室的主项，雾眉与美甲同样由 Abby 亲手完成。下方是起步价格与所需时间，最终价格以你选择的款式为准。',
    details: '价格与详情',
    ctaTitle: '已经想好做什么？',
    ctaBody: '在线选择项目、日期和时间，一分钟就能约好。',
    ctaLink: '在线预约',
  },
  lashLooks: {
    eyebrow: '睫毛款式',
    title: '选一款，',
    accent: '直接约。',
    intro: '价格与时长直接来自预约菜单，所见即所约。',
    bookThis: '约这款',
  },
  about: {
    eyebrow: '认识 Abby',
    title: '一位美睫师，',
    accent: '全程亲手服务。',
    p1: '{name} 是 {owner} 在{suburb}的个人工作室。没有学徒，也不会中途换人：预约时和你沟通的是她，为你做睫毛和美甲的也是她。',
    years: '{n} 年美睫与美甲从业经验。',
    certifications: '培训与资质：',
    products: '使用产品：',
    statYears: '年从业经验',
    statServices: '项服务',
    statDays: '每周营业天数',
    photo1: '美睫师为躺在美容床上的顾客嫁接睫毛',
    photo2: '细镊子放在一排嫁接睫毛的托盘上',
    photo3: '美甲时顾客的手放在毛巾上',
  },
  gallery: {
    eyebrow: 'Abby 的作品',
    title: '睫毛、美甲与眉毛，',
    accent: '都出自 Abby 之手。',
    more: '在 Instagram 查看更多',
    lashes: '睫毛作品',
    nails: '指甲作品',
    brows: '眉毛作品',
    showAll: '看全部 {n} 款',
    showLess: '收起',
    bookLashes: '约睫毛 →',
    bookNails: '约美甲 →',
    bookBrows: '约雾眉 →',
    playVideo: '播放视频',
  },
  reviews: {
    eyebrow: '顾客口碑',
    title: '听听顾客',
    accent: '怎么说。',
    readAll: '在 Google 查看全部评价',
    leave: '在 Google 给我们写评价',
    google: 'Google 评价',
    sample: '以下为网站预览用的示例评价，上线前将替换为真实的 Google 评价。',
  },
  faq: {
    eyebrow: '预约须知',
    title: '常见问题，',
    accent: '一次说清。',
    intro: '整理了顾客最常问的问题。还有其他疑问，预约时直接问 Abby 就好。',
  },
  offers: {
    eyebrow: '优惠活动',
    title: '一点',
    accent: '小心意。',
    items: [
      { h: '生日当月', p: '生日当月做嫁接睫毛或翘睫，享 8 折优惠。' },
      { h: '介绍朋友', p: '被介绍的新朋友首次到店减 $5，朋友做完服务后，介绍人可获得一张刮刮卡。' },
    ],
    note: '优惠在服务完成后结算。',
  },
  contact: {
    eyebrow: '营业时间与联系方式',
    title: '欢迎',
    accent: '到店。',
    address: '地址',
    phone: '短信 / WhatsApp',
    email: '邮箱',
    findUs: '距宝活火车站（Burwood station）约 350 米，步行约 5 分钟：沿 Burwood Rd 向南走，右转进入 Belmore St，大楼在右手边。确认预约时会把详细地址发给你。',
    byAppointment: '仅限预约 —— Abby 一人工作，请提前预约。联系请尽量发短信或 WhatsApp，不要直接打电话；如果来电没有接听，多半是正在为客人服务，她会稍后用短信回复你。',
    lastStart: '以上为可预约时间，最晚 {time} 开始。',
    openMaps: '在 Google 地图中打开',
    mapTitle: 'Abby Eyelashes 在宝活的位置地图',
    bookOnline: '在线预约',
    call: 'WhatsApp 预约',
  },
  closed: '休息',
};

export const common = byLang<Strings>({ en, zh });

/** Replace `{key}` placeholders. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

/** "from $80 · 50–75 min" · "$480 (was $580) · 120 min" · "$6 / nail" — computed from services.ts (the only price source). */
export function priceLine(s: Service, lang: Lang) {
  const h = headline(s);
  const was = h.wasPrice ? wasText(h.wasPrice, lang) : '';
  const time = h.minutes && `${h.minutes[0] === h.minutes[1] ? h.minutes[0] : `${h.minutes[0]}–${h.minutes[1]}`} ${lang !== 'en' ? '分钟' : 'min'}`;
  return [priceText(h, lang) + was, time].filter(Boolean).join(' · ');
}

/** Postal address on one line — identical text on every page and in both languages (must match GBP). */
export const napAddress = (site: Pick<Site, 'address'>) =>
  `${site.address.street}, ${site.address.locality} ${site.address.region} ${site.address.postcode}`;

// Abby takes texts and WhatsApp only, so contact links never use tel:.
export const smsHref = (phone: string) => `sms:${phone.replace(/\s/g, '')}`;
export const waHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

// Address only: the studio isn't on Google Maps yet, and adding the name sends Google to a business search instead of the street.
export const mapsUrl = (site: Pick<Site, 'address'>) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(napAddress(site))}`;
/** Embedded map of the same address (no API key needed). Replace with site.google.mapsEmbed once the studio has a Google Business Profile. */
export const mapsEmbedUrl = (site: Pick<Site, 'address'>) => `https://maps.google.com/maps?q=${encodeURIComponent(napAddress(site))}&z=15&output=embed`;

const DAYS = byLang<string[]>({
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
});
const WEEK = [1, 2, 3, 4, 5, 6, 0]; // Monday first (AU)

const time = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const mm = String(m).padStart(2, '0');
  return `${h % 12 || 12}:${mm} ${h < 12 ? 'AM' : 'PM'}`; // one format site-wide, both languages (owner, 2026-11-08)
};

/** "8:00 PM": the latest start time across the week (site.hours `close` is the last start). */
export const lastStartLine = (hours: readonly { close: string }[], lang: Lang) =>
  fill(common[lang].contact.lastStart, { time: time(hours.map((h) => h.close).sort().at(-1)!) });

/** Group consecutive days with identical hours: [{ days: 'Monday – Friday', time: '9:00 AM – 7:00 PM' }, …]. Missing days = closed. */
export function hoursRows(hours: readonly { day: number; open: string; close: string; nth?: number }[], lang: Lang) {
  const groups: { from: number; to: number; key: string; h?: (typeof hours)[number] }[] = [];
  for (const d of WEEK) {
    const h = hours.find((x) => x.day === d);
    const key = h ? `${h.open}-${h.close}-${h.nth ?? ''}` : 'closed';
    const last = groups.at(-1);
    if (last?.key === key) last.to = d;
    else groups.push({ from: d, to: d, key, h });
  }
  return groups.map((g) => ({
    days:
      (g.from === g.to ? DAYS[lang][g.from] : `${DAYS[lang][g.from]}${lang !== 'en' ? '至' : ' – '}${DAYS[lang][g.to]}`) +
      (g.h?.nth ? (lang !== 'en' ? `（仅每月第 ${g.h.nth} 个）` : ` (${['1st', '2nd', '3rd', '4th', '5th'][g.h.nth - 1]} of the month only)`) : ''),
    time: g.h ? `${time(g.h.open)} – ${time(g.h.close)}` : common[lang].closed,
  }));
}

/** Review dates: "September 2026" / "2026年9月". */
export const monthYear = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(INTL[lang], { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(iso));

/**
 * Home FAQ — answers are always visible (GEO-STRATEGY #2) and each answer stands on its own.
 * `{phone}`, `{address}`, `{deposit}`, `{browDeposit}` and `{hours}` are filled from site.ts / services.ts.
 */
export const homeFaq = byLang<{ q: string; a: string }[]>({
  en: [
    {
      q: 'How do I book, and what is the cancellation policy?',
      a: 'Book online at any time, or text or WhatsApp {phone}; you can book several services for the same visit. After you book, a deposit of ${deposit} per service (${browDeposit} for powder brows) by bank transfer secures your time; Abby sends the bank details when she confirms. Please give at least {hours} hours’ notice to cancel or reschedule; within {hours} hours the deposit is not refunded and the time can’t be changed.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'The deposit (${deposit} per service, ${browDeposit} for powder brows) is paid by bank transfer after you book. The rest is paid in cash at the end of your appointment.',
    },
    {
      q: 'Do you have any offers?',
      a: 'Yes. Eyelash extensions and lash lifts are 20% off during your birthday month. If you refer a friend, they get $5 off their first visit and you get a scratch card once they’ve had their appointment.',
    },
    {
      q: 'Where is the studio?',
      a: 'Abby Eyelashes is a home studio at {address}. About 350 m (a 5-minute walk) from Burwood station: walk south along Burwood Rd, turn right into Belmore St, and the building is on your right. The exact address is sent when your booking is confirmed.',
    },
    {
      q: 'What happens at my first visit?',
      a: 'Abby starts with a short chat about the look you want, your natural lashes or nails, and any allergies or sensitivities. For lash services, please arrive with clean, make-up-free eyes; for nails, remove any old gel or extensions done elsewhere, or mention it when booking.',
    },
    {
      q: 'Do you offer patch tests?',
      a: 'No, Abby doesn’t offer patch tests. If you have sensitive eyes, known allergies or have reacted to lash glue or lifting products before, tell her when you book so she can advise whether the service suits you.',
    },
    {
      q: 'What languages does Abby speak?',
      a: 'Mandarin and English.',
    },
    {
      q: 'How long do lash extensions and lash lifts last?',
      a: 'Lash extensions shed naturally with your own lashes, so most clients book an infill every 2–3 weeks. A keratin lash lift usually lasts 1–2 months, depending on how fast your lashes grow.',
    },
    {
      q: 'How long do gel nails and nail extensions last?',
      a: 'Gel nails and hand-painted designs usually last about 4 weeks before regrowth shows. Tip extensions ($6 per nail, added to any gel or hand-painted design) are usually redone after about 4 weeks.',
    },
  ],
  zh: [
    {
      q: '怎么预约？取消政策是什么？',
      a: '可以随时在线预约，也可以发短信或 WhatsApp 至 {phone}，一次可以预约多个项目。预约后请通过银行转账支付订金确认时间：每个项目 ${deposit}（雾眉 ${browDeposit}），确认预约时 Abby 会发给你账户信息。如需取消或改期，请至少提前 {hours} 小时告知；{hours} 小时以内取消或改期，订金不退，也不能更改时间。',
    },
    {
      q: '可以用哪些方式付款？',
      a: '预约后通过银行转账支付订金（每个项目 ${deposit}，雾眉 ${browDeposit}），其余费用在服务结束后以现金支付。',
    },
    {
      q: '有什么优惠吗？',
      a: '有。生日当月做嫁接睫毛或翘睫享 8 折。介绍朋友来做，新朋友首次到店减 $5，朋友做完服务后，介绍人可获得一张刮刮卡。',
    },
    {
      q: '工作室在哪里？',
      a: 'Abby Eyelashes 是位于 {address} 的家庭工作室。距宝活火车站（Burwood station）约 350 米，步行约 5 分钟：沿 Burwood Rd 向南走，右转进入 Belmore St，大楼在右手边。确认预约时会把详细地址发给你。',
    },
    {
      q: '第一次去需要注意什么？',
      a: 'Abby 会先和你简单沟通想要的效果、自身睫毛或指甲的状况，以及是否有过敏或敏感情况。做睫毛请素颜、保持眼部清洁；做美甲如有在别处做的凝胶甲或延长甲未卸，请在预约时说明。',
    },
    {
      q: '可以先做皮试吗？',
      a: 'Abby 不提供皮试。如果你眼睛敏感、有已知过敏，或以前对睫毛胶、翘睫药水有过反应，预约时请告诉她，她会建议你是否适合做。',
    },
    {
      q: 'Abby 会说哪些语言？',
      a: '国语（普通话）和英语。',
    },
    {
      q: '嫁接睫毛和翘睫能维持多久？',
      a: '嫁接睫毛会随自身睫毛自然脱落，大多数顾客每 2–3 周补一次。角蛋白翘睫可维持 1–2 个月（视个人睫毛生长速度而定）。',
    },
    {
      q: '凝胶美甲和延长甲能维持多久？',
      a: '凝胶美甲和手绘造型一般能维持 4 周左右，之后甲根会露出新长的指甲。甲片延长（每只 $6，可加在任何凝胶或手绘款上）一般约 4 周后重做。',
    },
  ],
});
