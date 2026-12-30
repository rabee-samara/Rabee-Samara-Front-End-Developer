export const CV_URL = '/cv.pdf' // بدّل الملف داخل public لاحقاً
export const ids = ['about', 'projects', 'skills', 'contact']
// يعزل الأسماء الإنكليزية داخل الجمل العربية حتى تظهر بترتيبها الصحيح (مثل shadcn/ui)
const isolate = (v) =>
  typeof v === 'string' ? v.replace(/[A-Za-z][A-Za-z0-9./]*(?: [A-Za-z][A-Za-z0-9./]*)*/g, (m) => '\u2066' + m.replace(/\.$/, '') + '\u2069' + (m.endsWith('.') ? '.' : ''))
    : Array.isArray(v) ? v.map(isolate)
    : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, isolate(x)]))
export const content = {
  ar: isolate({
 stats: { projects: "مشاريع منشورة", tools: "تقنيات وأدوات", langs: "لغات الواجهات", years: "سنوات الخبرة في الواجهات", months: "أشهر في تطوير الواجهات" },
 "nav": [
  "نبذة عني",
  "المشاريع",
  "المهارات",
  "التواصل"
 ],
 "status": "متاح للعمل",
 "name": "ربيع سماره",
 "tag": "أبني واجهات ويب سريعة ومتجاوبة باستخدام مكتبة React وإطار Tailwind CSS، باللغتين العربية والإنكليزية.",
 "work": "استعرض مشاريعي",
 "contact": "تواصل معي",
 "cv": "تحميل السيرة الذاتية",
 "light": "فاتح",
 "dark": "داكن",
 "other": "EN",
 "menu": "القائمة",
 "aboutT": "نبذة عني",
 "about": "أنا مطوّر واجهات أمامية، حاصل على دبلوم في هندسة البرمجيات. أبني تجارب ويب حديثة وسهلة الاستخدام، تتجاوب مع مختلف الشاشات. التقنيات التي أعمل بها: HTML، CSS، JavaScript، React، Tailwind CSS، shadcn/ui، Material UI، Bootstrap. وأستخدم أداة Git ومنصة GitHub لإدارة الشيفرة البرمجية.",
 "expT": "الدراسة والخبرة",
 "exp": [
  [
   "موظف إدخال بيانات ومساعد دعم الفرع",
   "دائرة التمويل الصغير في الأونروا، السويداء",
   "حزيران 2022 - حتى الآن"
  ],
  [
   "موظف إدخال بيانات",
   "الهلال الأحمر العربي السوري، السويداء",
   "شباط 2021 - حزيران 2022"
  ],
  [
   "دبلوم تقني في هندسة البرمجيات",
   "المعهد التقني الصناعي، سوريا",
   "2012 - 2014"
  ]
 ],
 "doT": "ماذا أقدّم؟",
 "do": [
  "صفحات هبوط ومواقع تعريفية للشركات والمشاريع الصغيرة",
  "واجهات متاجر إلكترونية لعرض المنتجات وتصفّحها",
  "واجهات متجاوبة مع الهواتف والحواسيب",
  "مواقع باللغتين العربية والإنكليزية، بتخطيط يناسب اتجاه كل لغة",
  "بناء الواجهات باستخدام مكتبة React وإطار Tailwind CSS ومكتبات المكوّنات"
 ],
 "projT": "أبرز المشاريع",
 "live": "الموقع المباشر",
 "desc": [
  "منصة تعليمية متعددة الصفحات، تتضمّن صفحة تفاصيل لكل دورة، مع البحث والتصفية والترتيب.",
  "واجهة متجر لمستحضرات التجميل، تتضمّن الأقسام والعلامات التجارية والأسئلة الشائعة.",
  "تصميم غير رسمي للتقرير السنوي لأحد المصارف، يتضمّن أقسامًا مالية وشهادات وعرضًا متحركًا للجوائز.",
  "موقع تعريفي لشركة عقارية، يعرض العقارات والخدمات ووسائل التواصل.",
  "صفحة هبوط عربية لمتجر حلويات."
 ],
 "skillsT": "المهارات",
 "groups": [
  "الأساسية",
  "مكتبات الواجهات",
  "الأدوات"
 ],
 "contactT": "هل لديك فكرة؟ لنبنِها معًا",
 "email": "البريد الإلكتروني",
 "copy": "نسخ البريد",
 "copied": "تم النسخ",
 "wa": "راسلني عبر واتساب",
 "fname": "الاسم",
 "msg": "رسالتك",
 "send": "إرسال",
 "sending": "جارٍ الإرسال…",
 "sent": "وصلت رسالتك، شكرًا لك.",
 "failed": "تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلني عبر البريد الإلكتروني."
}),
  en: {
    stats: { projects: 'Live projects', tools: 'Technologies and tools', langs: 'Interface languages', years: 'Years of front-end experience', months: 'Months in front-end' },
    nav: ['About', 'Projects', 'Skills', 'Contact'], status: 'Available for work', name: 'Rabee Samara', tag: 'I build fast, responsive interfaces with React and Tailwind CSS, in Arabic and English.', work: 'View my projects', contact: 'Contact me', cv: 'Download CV', light: 'Light', dark: 'Dark', other: 'ع', menu: 'Menu',
    aboutT: 'About me', about: 'I am a front-end developer with a diploma in software engineering. I build modern, responsive and easy-to-use web experiences. I work with HTML, CSS, JavaScript, React, Tailwind CSS, shadcn/ui, Material UI and Bootstrap, and use Git and GitHub to manage code.',
    expT: 'Education and experience', exp: [['Data Operator and Branch Support Assistant', 'UNRWA Microfinance Department, Swaida', 'June 2022 - Present'], ['Data Operator', 'Syrian Arab Red Crescent, Swaida', 'February 2021 - June 2022'], ['Technical Diploma in Software Engineering', 'Industrial Technical Institute, Syria', '2012 - 2014']],
    doT: 'What I do', do: ['Landing pages and company websites for businesses', 'Online store interfaces for browsing products', 'Responsive interfaces for mobile and desktop', 'Arabic and English websites with right-to-left and left-to-right layouts', 'React interfaces with Tailwind CSS and UI libraries'],
    projT: 'Selected projects', live: 'Live site', desc: ['A multi-page e-learning platform with course details, search, filtering and sorting.', 'A cosmetics store interface with categories, brands and FAQ.', 'An unofficial annual report design for a bank, with financials, certifications and an awards carousel.', 'A real estate company website with properties, services and contact.', 'An Arabic landing page for a sweets shop.'],
    skillsT: 'Skills', groups: ['Core', 'UI libraries', 'Tools'],
    contactT: 'Have an idea? Let’s build it together', email: 'Email', copy: 'Copy email', copied: 'Copied', wa: 'Message me on WhatsApp', fname: 'Name', msg: 'Your message', send: 'Send', sending: 'Sending…', sent: 'Message sent. Thank you.', failed: 'The message was not sent. Try again or email me.',
  },
}
