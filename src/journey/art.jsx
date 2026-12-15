// Original illustrations, drawn as inline SVG so they need no downloads.
// Cartoon, literal, and friendly on purpose: easiest to read without words.

export const characters = [
  { id: "amina", name: "Amina", skin: "#8d5a3b", hair: "hijab", hairColor: "#3f6fb5", top: "#e8a33d" },
  { id: "mateo", name: "Mateo", skin: "#c98f62", hair: "short", hairColor: "#2b211d", top: "#2f8f6f" },
  { id: "grace", name: "Grace", skin: "#6b4028", hair: "afro", hairColor: "#231815", top: "#c94f5d" },
  { id: "jean", name: "Jean", skin: "#5a3623", hair: "fade", hairColor: "#1c1411", top: "#4b69c6" },
  { id: "olena", name: "Olena", skin: "#f0c8a4", hair: "long", hairColor: "#b9803f", top: "#7a56a8" },
  { id: "omar", name: "Omar", skin: "#b67d52", hair: "beard", hairColor: "#54504d", top: "#3b7f93" },
];

const helpers = {
  doctor: { skin: "#a66f48", hair: "long", hairColor: "#2b211d", top: "#fff", extra: "doctor" },
  teacher: { skin: "#f0c8a4", hair: "short", hairColor: "#8a5a35", top: "#c94f5d" },
  banker: { skin: "#6b4028", hair: "fade", hairColor: "#231815", top: "#31456b", extra: "tie" },
  boss: { skin: "#d8a277", hair: "short", hairColor: "#45403d", top: "#b96b2c", extra: "tie" },
  landlord: { skin: "#e6b993", hair: "long", hairColor: "#8e8e8e", top: "#4c8a61" },
  officer: { skin: "#8d5a3b", hair: "short", hairColor: "#231815", top: "#27406b", extra: "headset" },
  stranger: { skin: "#d8c3ae", hair: "hood", hairColor: "#4a4a55", top: "#4a4a55" },
};

export function getCharacter(id) {
  return characters.find((c) => c.id === id) || characters[0];
}

const DARK = "#26322f";

function Body({ c, mood = "happy" }) {
  const { skin, hair, hairColor: h, top, extra } = c;
  return (
    <>
      {hair === "long" && <path d="M27 42c0-24 46-24 46 0v36H27Z" fill={h} />}
      {hair === "afro" && <circle cx="50" cy="34" r="29" fill={h} />}
      {hair === "hijab" && <path d="M25 44c0-32 50-32 50 0 0 18 6 26 8 38H17c2-12 8-20 8-38Z" fill={h} />}
      {hair === "hood" && <path d="M22 48c0-42 56-42 56 0v34H22Z" fill={h} />}
      <path d="M12 122c0-32 14-44 38-44s38 12 38 44Z" fill={top} stroke={top === "#fff" ? "#c9d4d0" : "none"} />
      {hair !== "hijab" && <path d="M42 64h16v14c0 8-16 8-16 0Z" fill={skin} style={{ filter: "brightness(.88)" }} />}
      {hair === "hijab" && <path d="M27 64c10 20 36 20 46 0 4 18 4 26-23 26s-27-8-23-26Z" fill={h} />}
      <ellipse cx="50" cy="46" rx={hair === "hijab" ? 18 : 20} ry="23" fill={skin} />
      {hair !== "hijab" && hair !== "long" && hair !== "hood" && (
        <g fill={skin}><circle cx="30" cy="48" r="4" /><circle cx="70" cy="48" r="4" /></g>
      )}
      {hair === "beard" && <path d="M30 46c0 34 40 34 40 0-3 10-9 9-20 9s-17 1-20-9Z" fill={h} />}
      {(hair === "short" || hair === "beard") && <path d="M29 42c-2-28 44-28 42 0-4-8-8-11-16-12-9 4-20 2-26 12Z" fill={h} />}
      {hair === "fade" && <path d="M30 40c0-24 40-24 40 0-3-7-7-9-20-9s-17 2-20 9Z" fill={h} />}
      {hair === "long" && <path d="M29 46c-2-32 44-32 42 0-4-12-12-16-20-18-6 8-16 8-22 18Z" fill={h} />}
      {hair === "afro" && <path d="M31 40c4-16 34-16 38 0-4-5-10-7-19-7s-15 2-19 7Z" fill={h} />}
      <g fill={DARK}><circle cx="42" cy="46" r="2.6" /><circle cx="58" cy="46" r="2.6" /></g>
      {mood === "worried" && <path d="m38 41 7-3m17 3-7-3" stroke={DARK} strokeWidth="2" strokeLinecap="round" />}
      <path
        d={mood === "worried" ? "M43 60c4-5 10-5 14 0" : "M42 55c3 8 13 8 16 0Z"}
        fill={mood === "worried" ? "none" : "#fff"} stroke={DARK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
      {extra === "tie" && <path d="m46 82 4-3 4 3-2 5 4 20-6 8-6-8 4-20Z" fill="#c94f5d" />}
      {extra === "doctor" && <path d="M38 80c0 34 24 34 24 0m-12 25v6" fill="none" stroke="#3b7f93" strokeWidth="3" />}
      {extra === "headset" && <path d="M29 46c0-32 42-32 42 0m0 0v8l-13 7" fill="none" stroke="#222" strokeWidth="3.5" />}
    </>
  );
}

export function Person({ who, mood, className = "" }) {
  return (
    <svg className={`person ${className}`} viewBox="0 0 100 122" aria-hidden="true" focusable="false">
      <Body c={helpers[who] || getCharacter(who)} mood={mood} />
    </svg>
  );
}

const s = { stroke: DARK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" };
const Lines = ({ d }) => <path d={d} fill="none" {...s} />;
const building = (color, sign) => (
  <>
    <path d="M14 40h72v50H14Z" fill={color} {...s} />
    <path d="M9 40 18 22h64l9 18Z" fill="#fff" {...s} />
    <path d="M43 66h14v24H43Z" fill="#7a5136" {...s} />
    <path d="M22 52h13v14H22Zm43 0h13v14H65Z" fill="#cfeaf5" {...s} />
    {sign}
  </>
);

const art = {
  phone: <><rect x="28" y="8" width="44" height="84" rx="9" fill={DARK} /><rect x="33" y="18" width="34" height="60" rx="3" fill="#d7efe6" /><circle cx="50" cy="85" r="3" fill="#fff" /><path d="M42 36c-2 10 12 26 22 24l2-7-8-4-4 3c-3-1-5-5-6-8l3-4-4-7Z" fill="#14805f" /></>,
  phone911: <><rect x="24" y="6" width="52" height="88" rx="9" fill={DARK} /><rect x="29" y="16" width="42" height="62" rx="3" fill="#fff" /><text x="50" y="46" textAnchor="middle" fontSize="19" fontWeight="800" fill="#c62f2f" fontFamily="sans-serif">911</text><circle cx="50" cy="62" r="9" fill="#14805f" /><circle cx="50" cy="86" r="3" fill="#fff" /></>,
  ambulance: <><path d="M6 30h56v44H6Z" fill="#fff" {...s} /><path d="M62 42h18l14 18v14H62Z" fill="#fff" {...s} /><path d="M68 48h10l8 11H68Z" fill="#cfeaf5" {...s} /><path d="M6 62h56v6H6Z" fill="#d94b4b" /><path d="M30 36h8v7h7v8h-7v7h-8v-7h-7v-8h7Z" fill="#d94b4b" /><circle cx="24" cy="76" r="9" fill="#555" {...s} /><circle cx="76" cy="76" r="9" fill="#555" {...s} /><path d="M28 22h12v8H28Z" fill="#4b7be0" {...s} /></>,
  ssn: <><rect x="8" y="24" width="84" height="54" rx="6" fill="#e3eefb" {...s} /><path d="M8 38V30q0-6 6-6h72q6 0 6 6v8Z" fill="#4b69c6" /><text x="50" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK} fontFamily="monospace">••• •• ••••</text><Lines d="M28 70h44" /></>,
  card: <><rect x="8" y="22" width="84" height="56" rx="6" fill="#dcefd9" {...s} /><rect x="16" y="34" width="24" height="30" rx="3" fill="#fff" {...s} /><circle cx="28" cy="46" r="6" fill="#b67d52" /><path d="M18 62c2-12 18-12 20 0Z" fill="#4b69c6" /><Lines d="M50 38h32M50 50h26M50 62h30" /></>,
  papers: <><path d="M8 28h30l8 9h46v51H8Z" fill="#e8a33d" {...s} /><path d="M24 18h50v40H24Z" fill="#fff" {...s} /><Lines d="M33 30h32M33 40h32" /><path d="M8 48h84v40H8Z" fill="#f4bd62" {...s} /></>,
  lock: <><path d="M34 46V32c0-22 32-22 32 0v14" fill="none" {...s} strokeWidth="7" /><rect x="22" y="44" width="56" height="44" rx="8" fill="#e8a33d" {...s} /><circle cx="50" cy="62" r="6" fill={DARK} /><path d="M48 64h4v12h-4Z" fill={DARK} /></>,
  house: <><path d="M18 46h64v44H18Z" fill="#f7e3c5" {...s} /><path d="M8 50 50 14l42 36Z" fill="#c94f5d" {...s} /><path d="M42 62h16v28H42Z" fill="#7a5136" {...s} /><path d="M25 58h11v11H25Zm39 0h11v11H64Z" fill="#cfeaf5" {...s} /></>,
  key: <><circle cx="30" cy="50" r="18" fill="#f4bd62" {...s} /><circle cx="26" cy="50" r="6" fill="#fff" {...s} /><path d="M47 45h46v11H84v10H74V56H47Z" fill="#f4bd62" {...s} /></>,
  lease: <><path d="M22 8h42l16 16v68H22Z" fill="#fff" {...s} /><path d="M64 8v16h16" fill="#dfe7e3" {...s} /><Lines d="M32 34h36M32 46h36M32 58h24" /><path d="M32 78c8-14 10 10 18-4 4-6 6 10 12 2" fill="none" stroke="#4b69c6" strokeWidth="3" /></>,
  search: <><circle cx="42" cy="42" r="28" fill="#dff2fa" {...s} strokeWidth="6" /><path d="m63 63 26 26" {...s} strokeWidth="10" /></>,
  cash: <><rect x="8" y="28" width="84" height="46" rx="5" fill="#8cc79a" {...s} /><circle cx="50" cy="51" r="15" fill="#d8f0dc" {...s} /><text x="50" y="59" textAnchor="middle" fontSize="22" fontWeight="800" fill={DARK} fontFamily="sans-serif">$</text></>,
  doctor: <><circle cx="50" cy="50" r="42" fill="#d7efe6" /><g transform="translate(17 8) scale(.66)"><Body c={helpers.doctor} /></g></>,
  hospital: building("#eef5f3", <path d="M45 25h10v5h5v8h-5v5H45v-5h-5v-8h5Z" fill="#d94b4b" />),
  medicine: <><rect x="28" y="28" width="44" height="60" rx="7" fill="#e88b4a" {...s} /><rect x="24" y="12" width="52" height="18" rx="4" fill="#fff" {...s} /><rect x="28" y="46" width="44" height="28" fill="#fff" {...s} /><path d="M46 51h8v5h5v8h-5v5h-8v-5h-5v-8h5Z" fill="#d94b4b" /></>,
  insurance: <><rect x="8" y="22" width="84" height="56" rx="6" fill="#fff" {...s} /><path d="M8 34v-6q0-6 6-6h72q6 0 6 6v6Z" fill="#3b7f93" /><path d="M22 42h10v8h8v10h-8v8H22v-8h-8V50h8Z" fill="#d94b4b" /><Lines d="M50 48h32M50 60h24" /></>,
  food: <><path d="M22 40h56l-5 52H27Z" fill="#c99a68" {...s} /><path d="M30 40c-2-18 12-18 12 0" fill="#8cc79a" {...s} /><circle cx="54" cy="32" r="11" fill="#d94b4b" {...s} /><path d="m66 40 8-32 8 4-6 28Z" fill="#f4bd62" {...s} /></>,
  store: building("#f7e3c5", <path d="M9 40h82v9c-9 7-13 0-16 0-6 7-10 0-13 0-6 7-9 0-12 0-6 7-10 0-13 0-6 7-10 0-13 0-6 7-12 2-15 0Z" fill="#d94b4b" {...s} />),
  school: building("#f2c078", <><path d="M50 22V5" {...s} /><path d="M50 5h18v10H50Z" fill="#d94b4b" {...s} /><circle cx="50" cy="32" r="6" fill="#fff" {...s} /></>),
  child: <><circle cx="50" cy="50" r="42" fill="#fdebc8" /><g transform="translate(20 14) scale(.6)"><Body c={{ skin: "#8d5a3b", hair: "afro", hairColor: "#231815", top: "#e8a33d" }} /></g><path d="M68 62h18v26H68Z" fill="#4b69c6" {...s} /></>,
  bus: <><rect x="6" y="24" width="88" height="52" rx="8" fill="#f4bd62" {...s} /><path d="M14 34h16v18H14Zm21 0h16v18H35Zm21 0h16v18H56Zm21 0h12v18H77Z" fill="#cfeaf5" {...s} /><Lines d="M6 62h88" /><circle cx="28" cy="78" r="9" fill="#555" {...s} /><circle cx="72" cy="78" r="9" fill="#555" {...s} /></>,
  book: <><path d="M50 26C38 16 22 16 8 20v58c14-4 30-4 42 6 12-10 28-10 42-6V20c-14-4-30-4-42 6Z" fill="#fff" {...s} /><Lines d="M50 26v58M18 34c8-2 16-1 22 3M18 48c8-2 16-1 22 3M60 37c6-4 14-5 22-3M60 51c6-4 14-5 22-3" /></>,
  abc: <><path d="M8 14h84v56H8Z" fill="#2f6b58" {...s} /><text x="50" y="53" textAnchor="middle" fontSize="31" fontWeight="700" fill="#fff" fontFamily="sans-serif">ABC</text><Lines d="m28 70-8 22m52-22 8 22" /></>,
  talk: <><path d="M8 12h52v34H32L20 58V46H8Z" fill="#cfeaf5" {...s} /><path d="M40 52h52v28H82v12L68 80H40Z" fill="#dcefd9" {...s} /><Lines d="M18 24h32M18 34h22M50 62h32M50 70h20" /></>,
  interpreter: <><circle cx="50" cy="50" r="42" fill="#dfe8fb" /><g transform="translate(17 10) scale(.66)"><Body c={helpers.officer} /></g><path d="M62 10h30v20H80l-8 9v-9H62Z" fill="#fff" {...s} /><Lines d="M69 20h16" /></>,
  briefcase: <><path d="M36 30V18h28v12" fill="none" {...s} strokeWidth="6" /><rect x="8" y="30" width="84" height="56" rx="7" fill="#a66f48" {...s} /><Lines d="M8 56h84" /><rect x="43" y="49" width="14" height="14" rx="2" fill="#f4bd62" {...s} /></>,
  handshake: <><path d="M4 34 24 30 44 44 34 64 4 66Z" fill="#8d5a3b" {...s} /><path d="M96 34 76 28 46 38c-8 8 0 14 8 10l8-2 20 20 14-2Z" fill="#e6b993" {...s} /><path d="M2 30h12v40H2Z" fill="#4b69c6" {...s} /><path d="M86 30h12v38H86Z" fill="#c94f5d" {...s} /></>,
  paycheck: <><rect x="6" y="24" width="88" height="54" rx="4" fill="#eaf5e6" {...s} /><Lines d="M14 38h34M14 50h44M60 66c6-9 8 6 14-2 4-4 6 4 10 0" /><rect x="64" y="34" width="22" height="16" fill="#fff" {...s} /><text x="75" y="47" textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK} fontFamily="sans-serif">$</text></>,
  bank: <><path d="M8 38 50 12l42 26Z" fill="#dfe7e3" {...s} /><path d="M16 42h12v34H16Zm20 0h12v34H36Zm18 0h12v34H54Zm18 0h12v34H72Z" fill="#fff" {...s} /><path d="M8 76h84v13H8Z" fill="#dfe7e3" {...s} /><text x="50" y="35" textAnchor="middle" fontSize="17" fontWeight="800" fill={DARK} fontFamily="sans-serif">$</text></>,
  savings: <><path d="M22 34h56l-5 56H27Z" fill="#cfeaf5" {...s} /><path d="M18 22h64v12H18Z" fill="#a66f48" {...s} /><g fill="#f4bd62" {...s}><circle cx="40" cy="78" r="9" /><circle cx="58" cy="76" r="9" /><circle cx="48" cy="60" r="9" /></g></>,
  car: <><path d="M6 54h12l12-22h38l14 22h12v22H6Z" fill="#4b69c6" {...s} /><path d="M27 52l8-14h12v14Zm26 0V38h12l8 14Z" fill="#cfeaf5" {...s} /><circle cx="28" cy="77" r="10" fill="#555" {...s} /><circle cx="74" cy="77" r="10" fill="#555" {...s} /></>,
  shield: <><path d="M50 8 84 20v28c0 22-14 36-34 44-20-8-34-22-34-44V20Z" fill="#14805f" {...s} /><path d="m34 50 12 12 22-26" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></>,
  giftcard: <><rect x="8" y="26" width="84" height="54" rx="6" fill="#c94f5d" {...s} /><path d="M44 26h12v54H44Z" fill="#f4bd62" /><path d="M50 30C22 8 24 36 50 30 76 36 78 8 50 30Z" fill="#f4bd62" {...s} /></>,
  stranger: <><circle cx="50" cy="50" r="42" fill="#f6d9d4" /><g transform="translate(17 10) scale(.66)"><Body c={helpers.stranger} mood="worried" /></g></>,
  hangup: <><circle cx="50" cy="50" r="42" fill="#d94b4b" /><path d="M16 58c8-24 60-24 68 0l-6 8-16-6v-8c-8-3-16-3-24 0v8l-16 6Z" fill="#fff" /></>,
  law: <><Lines d="M50 14v70M28 88h44M18 28h64" /><path d="M4 56h32c-4 16-28 16-32 0Zm60 0h32c-4 16-28 16-32 0Z" fill="#f4bd62" {...s} /><Lines d="m20 28-14 28M20 28l14 28M80 28 66 56M80 28l14 28" /></>,
  calendar: <><rect x="12" y="18" width="76" height="70" rx="6" fill="#fff" {...s} /><path d="M12 38V24q0-6 6-6h64q6 0 6 6v14Z" fill="#d94b4b" {...s} /><Lines d="M30 10v16M70 10v16" /><g fill="#b9c8c2"><path d="M22 48h12v10H22Zm22 0h12v10H44Zm22 0h12v10H66ZM22 68h12v10H22Z" /></g><path d="M44 66h13v13H44Z" fill="#14805f" /></>,
  mailbox: <><path d="M46 60h10v34H46Z" fill="#7a5136" {...s} /><path d="M12 60V38c0-22 30-22 30 0v22Z" fill="#8aa6d8" {...s} /><path d="M27 22h44c20 0 20 16 20 38H42V38c0-10-6-16-15-16Z" fill="#4b69c6" {...s} /><path d="M66 44V14h14v12H70" fill="#d94b4b" {...s} /></>,
  heart: <path d="M50 88C18 66 8 52 8 36c0-24 32-30 42-8 10-22 42-16 42 8 0 16-10 30-42 52Z" fill="#e0606c" {...s} />,
  friends: <><g transform="translate(-2 22) scale(.56)"><Body c={helpers.teacher} /></g><g transform="translate(46 22) scale(.56)"><Body c={{ skin: "#5a3623", hair: "afro", hairColor: "#1c1411", top: "#e8a33d" }} /></g><path d="M50 26c-8-6-11-9-11-13 0-6 8-8 11-2 3-6 11-4 11 2 0 4-3 7-11 13Z" fill="#e0606c" /></>,
  sad: <><circle cx="50" cy="50" r="42" fill="#cfd9ee" /><g transform="translate(17 10) scale(.66)"><Body c={{ skin: "#b67d52", hair: "short", hairColor: "#2b211d", top: "#5b7bb5" }} mood="worried" /></g></>,
  gradcap: <><path d="M24 50v22c12 12 40 12 52 0V50Z" fill="#31456b" {...s} /><path d="M50 18 4 42l46 24 46-24Z" fill="#4b69c6" {...s} /><Lines d="M88 46v28" /><circle cx="88" cy="78" r="5" fill="#f4bd62" {...s} /></>,
  college: building("#e7d8f3", <path d="M50 10 34 22h32Z" fill="#7a56a8" {...s} />),
  star: <path d="m50 8 13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4Z" fill="#f4bd62" {...s} />,
  office: <><path d="M18 14h64v76H18Z" fill="#d7dfef" {...s} /><path d="M28 24h12v12H28Zm32 0h12v12H60ZM28 46h12v12H28Zm32 0h12v12H60Z" fill="#cfeaf5" {...s} /><path d="M42 66h16v24H42Z" fill="#7a5136" {...s} /></>,
  jobcenter: building("#d7dfef", <><rect x="40" y="26" width="20" height="13" rx="2" fill="#a66f48" {...s} /><Lines d="M46 26v-5h8v5" /></>),
  library: building("#dcefd9", <path d="M50 25c-5-4-11-4-15-3v13c5-1 10-1 15 2 5-3 10-3 15-2V22c-4-1-10-1-15 3Z" fill="#fff" {...s} />),
  nocash: <><rect x="8" y="28" width="84" height="46" rx="5" fill="#8cc79a" {...s} /><circle cx="50" cy="51" r="15" fill="#d8f0dc" {...s} /><text x="50" y="59" textAnchor="middle" fontSize="22" fontWeight="800" fill={DARK} fontFamily="sans-serif">$</text><path d="m14 12 72 76M86 12 14 88" stroke="#d94b4b" strokeWidth="9" strokeLinecap="round" /></>,
  baby: <><circle cx="50" cy="50" r="42" fill="#fdebc8" /><circle cx="50" cy="46" r="24" fill="#c98f62" {...s} /><circle cx="42" cy="44" r="3" fill={DARK} /><circle cx="58" cy="44" r="3" fill={DARK} /><path d="M42 54c4 6 12 6 16 0" fill="none" {...s} /><path d="M46 22c2-8 10-4 6 2" fill="none" {...s} /><path d="M24 86c4-22 48-22 52 0" fill="#8aa6d8" {...s} /></>,
  seatbelt: <><circle cx="50" cy="50" r="42" fill="#dfe8fb" /><g transform="translate(17 10) scale(.66)"><Body c={{ skin: "#c98f62", hair: "short", hairColor: "#2b211d", top: "#2f8f6f" }} /><path d="m22 86 46 34" stroke="#222" strokeWidth="9" /></g></>,
};

export const artNames = Object.keys(art);

export function Art({ name, className = "" }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}

const skies = ["#dff0ea", "#fdefd6", "#e3ebfa", "#f9e3de"];

// A cartoon scene: the companion, one large object, optionally a second person.
export function Scene({ who, pic, index = 0, mood }) {
  return (
    <div className="scene" style={{ background: skies[index % skies.length] }} aria-hidden="true">
      <div className="scene-ground" />
      <Person who={who} mood={mood} className="scene-person" />
      <Art name={pic} className="scene-art" key={pic} />
    </div>
  );
}
