// رسومات أصلية لقسم «ماذا أقدّم»، تأخذ ألوان المظهر
const art = [
  // صفحة هبوط
  <><rect x="40" y="14" width="160" height="92" rx="10" /><path d="M40 34H200M60 54H130M60 68H112" /><rect x="60" y="80" width="42" height="14" rx="7" className="fill-acc" /><path d="M140 94l20-32 14 20 8-10 8 22z" /></>,
  // متجر إلكتروني
  <><path d="M70 42h62l-6 62H76z" /><path d="M86 46V34a15 15 0 0 1 30 0v12" /><rect x="146" y="30" width="44" height="36" rx="8" className="fill-acc/20" /><path d="M146 80h44M146 94h30" /><circle cx="168" cy="48" r="8" className="stroke-ok" /></>,
  // واجهات متجاوبة
  <><rect x="34" y="20" width="126" height="78" rx="8" /><path d="M76 108h42M97 98v10M50 40h60M50 54h90" /><rect x="152" y="38" width="44" height="72" rx="9" className="fill-bg" /><path d="M164 100h20M162 54h24M162 66h16" /></>,
  // لغتان
  <><rect x="34" y="22" width="84" height="58" rx="12" className="fill-acc/20" /><text x="76" y="62" textAnchor="middle" fontSize="34" className="fill-fg stroke-none">ع</text><rect x="122" y="42" width="84" height="58" rx="12" /><text x="164" y="83" textAnchor="middle" fontSize="34" className="fill-fg stroke-none">A</text><path d="M128 22h34l-8-8M112 102H78l8 8" className="stroke-ok" /></>,
  // مكوّنات React
  <><g transform="translate(120 60)"><ellipse rx="54" ry="20" /><ellipse rx="54" ry="20" transform="rotate(60)" /><ellipse rx="54" ry="20" transform="rotate(120)" /><circle r="8" className="fill-acc" /></g><rect x="28" y="18" width="28" height="28" rx="6" /><rect x="184" y="74" width="28" height="28" rx="6" className="stroke-ok" /></>,
]
export default function Art({ i }) {
  return (
    <svg viewBox="0 0 240 120" aria-hidden="true" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      className="w-full stroke-acc transition duration-500 group-hover:scale-110 [mask-image:radial-gradient(closest-side,#000_70%,transparent_115%)]">
      {art[i]}
    </svg>
  )
}
