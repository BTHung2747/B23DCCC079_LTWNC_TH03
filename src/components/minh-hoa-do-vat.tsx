import type { Category } from '@/kieu-du-lieu';

function DoVat({ category }: { category: Category }) {
  switch (category) {
    case 'Thẻ sinh viên':
      return <g transform="rotate(-9 160 120)">
        <path d="M171 37v33" stroke="#bb3144" strokeWidth="12" />
        <rect x="62" y="65" width="196" height="120" rx="12" fill="#fff" stroke="#d1d3d9" strokeWidth="2" />
        <path d="M74 65h172a12 12 0 0 1 12 12v17H62V77a12 12 0 0 1 12-12Z" fill="#b22c40" />
        <text x="78" y="84" fill="#fff" fontFamily="sans-serif" fontWeight="700" fontSize="12">PTIT</text>
        <circle cx="105" cy="130" r="22" fill="#f7e4e7" />
        <circle cx="105" cy="125" r="8" fill="#bc7c86" />
        <path d="M91 147a14 14 0 0 1 28 0" fill="#bc7c86" />
        <text x="144" y="121" fill="#5f5660" fontFamily="sans-serif" fontSize="12" fontWeight="700">SINH VIÊN</text>
        <path d="M144 136h86m-86 12h63M82 167h149" stroke="#cdd1d7" strokeWidth="5" strokeLinecap="round" />
      </g>;
    case 'Ví – giấy tờ':
      return <g transform="rotate(8 160 120)">
        <rect x="91" y="49" width="126" height="77" rx="7" fill="#fff" stroke="#cbd0d4" strokeWidth="2" />
        <path d="M109 68h73m-73 13h92" stroke="#d4d9dd" strokeWidth="5" strokeLinecap="round" />
        <rect x="62" y="84" width="194" height="113" rx="17" fill="#b08a72" stroke="#805f4e" strokeWidth="2" />
        <path d="M77 99h165v82H77V99Z" fill="none" stroke="#d9bda8" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M211 122h48v36h-48a13 13 0 0 1-13-13v-10a13 13 0 0 1 13-13Z" fill="#8e6b56" stroke="#805f4e" strokeWidth="2" />
        <circle cx="218" cy="140" r="5" fill="#e9cb8e" />
      </g>;
    case 'Điện thoại':
      return <g transform="rotate(9 160 120)">
        <rect x="105" y="24" width="110" height="195" rx="22" fill="#373b40" />
        <rect x="112" y="31" width="96" height="181" rx="17" fill="#cbdedb" />
        <path d="M113 159 208 75v119a17 17 0 0 1-17 17h-62a17 17 0 0 1-17-17Z" fill="#afcac5" />
        <rect x="137" y="37" width="46" height="12" rx="6" fill="#373b40" />
        <path d="M148 197h25" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <rect x="130" y="84" width="60" height="51" rx="12" fill="#edf5f2" />
        <path d="m148 107 8 8 16-18" fill="none" stroke="#527e72" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>;
    case 'Chìa khóa':
      return <g transform="rotate(-10 160 120)">
        <circle cx="108" cy="80" r="29" fill="none" stroke="#7f8990" strokeWidth="7" />
        <path d="m135 101 94 94 19-19-16-16-13 9-14-14 10-13-21-21-13 9-27-27Z" fill="#d9b66a" stroke="#ac884b" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="139" cy="104" r="38" fill="#e9ca85" stroke="#ac884b" strokeWidth="2" />
        <circle cx="136" cy="93" r="13" fill="#faf2db" stroke="#b28c4c" strokeWidth="2" />
        <path d="m163 130 63 64" stroke="#f6dfa8" strokeWidth="5" strokeLinecap="round" />
      </g>;
    case 'Khác':
      return <g transform="rotate(-8 160 120)">
        <path d="M82 145v-38a78 78 0 0 1 156 0v38" fill="none" stroke="#405d5a" strokeWidth="18" />
        <path d="M94 111a66 66 0 0 1 132 0" fill="none" stroke="#9dbcb4" strokeWidth="10" />
        <rect x="69" y="118" width="42" height="70" rx="16" fill="#72968c" stroke="#405d5a" strokeWidth="2" />
        <rect x="209" y="118" width="42" height="70" rx="16" fill="#72968c" stroke="#405d5a" strokeWidth="2" />
        <path d="M90 129v47m140-47v47" stroke="#a6c4bb" strokeWidth="5" strokeLinecap="round" />
      </g>;
  }
}

export default function MinhHoaDoVat({ category = 'Thẻ sinh viên', scene = false }: { category?: Category; scene?: boolean }) {
  if (!scene) return <svg aria-hidden="true" viewBox="0 0 320 240" className="object-illustration"><DoVat category={category} /></svg>;
  return <svg aria-hidden="true" viewBox="0 0 400 340" className="belongings-scene">
    <rect x="30" y="29" width="338" height="284" rx="100" fill="#f3e7e5" />
    <g transform="translate(-13 -2) scale(.83)"><DoVat category="Thẻ sinh viên" /></g>
    <g transform="translate(197 -6) scale(.63)"><DoVat category="Điện thoại" /></g>
    <g transform="translate(-13 153) scale(.7)"><DoVat category="Ví – giấy tờ" /></g>
    <g transform="translate(179 151) scale(.65)"><DoVat category="Chìa khóa" /></g>
    <g transform="rotate(-8 205 172)"><rect x="143" y="149" width="132" height="45" rx="8" fill="#fff" stroke="#e2d4d4" /><text x="209" y="177" textAnchor="middle" fill="#ac2335" fontFamily="sans-serif" fontSize="16" fontWeight="600">PTIT Found</text></g>
    <path d="m48 168 7 7m-7 0 7-7m292 34 6 6m-6 0 6-6" stroke="#b57c82" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}
