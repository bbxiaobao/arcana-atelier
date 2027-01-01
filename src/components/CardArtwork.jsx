// Dark feminine botanical Rider-Waite-Smith (RWS) gilded foil SVG plates for all 78 cards.
// Designed to harmonize with the obsidian-plum, antique gold, dusty rose, and sage fern card back.

const BG = '#171216';
const BG_DEEP = '#0f0c0f';
const GOLD = '#d4b16a';
const GOLD_DIM = '#8d723f';
const CHAMPAGNE = '#f2e3bf';
const ROSE = '#bc7a82';
const ROSE_DEEP = '#7b434b';
const SAGE = '#749074';
const SAGE_DIM = '#455c47';
const SILVER = '#c2cacf';
const WATER = '#4a6b73';
const PLUM = '#352230';

const SUIT_BG = {
  major: ['#261822', '#171216', '#161b18'],
  wands: ['#2e171b', '#1b1113', '#140e0f'],
  cups: ['#132329', '#12191d', '#0f1417'],
  swords: ['#1e1b2a', '#161520', '#100f16'],
  pentacles: ['#152319', '#121a14', '#0e130f'],
};

function BotanicalFrame({ accent = GOLD }) {
  return (
    <g fill="none" stroke={accent} strokeWidth="0.65" opacity="0.72">
      <rect x="4.5" y="4.5" width="91" height="131" rx="3" strokeOpacity="0.5" />
      {/* Victorian arched corner flourishes with tiny fern leaves */}
      <path d="M9 22 C9 12 12 9 22 9" />
      <path d="M91 22 C91 12 88 9 78 9" />
      <path d="M9 118 C9 128 12 131 22 131" />
      <path d="M91 118 C91 128 88 131 78 131" />
      {/* Corner stars / buds */}
      <circle cx="9.5" cy="9.5" r="1.2" fill={CHAMPAGNE} stroke="none" />
      <circle cx="90.5" cy="9.5" r="1.2" fill={CHAMPAGNE} stroke="none" />
      <circle cx="9.5" cy="130.5" r="1.2" fill={CHAMPAGNE} stroke="none" />
      <circle cx="90.5" cy="130.5" r="1.2" fill={CHAMPAGNE} stroke="none" />
      {/* Subtle botanical side sprigs */}
      <path d="M7.5 64 C5.5 60 5.5 55 7.5 51 M7.5 76 C5.5 80 5.5 85 7.5 89" stroke={SAGE} strokeWidth="0.6" opacity="0.6" />
      <path d="M92.5 64 C94.5 60 94.5 55 92.5 51 M92.5 76 C94.5 80 94.5 85 92.5 89" stroke={SAGE} strokeWidth="0.6" opacity="0.6" />
    </g>
  );
}

function RoseBloom({ cx, cy, r = 4.2, color = ROSE }) {
  return (
    <g transform={`translate(${cx},${cy})`}>
      <circle cx="0" cy="0" r={r} fill={color} opacity="0.88" stroke={BG_DEEP} strokeWidth="0.4" />
      <path
        d={`M ${-r * 0.55} 0 C ${-r * 0.3} ${-r * 0.7}, ${r * 0.5} ${-r * 0.65}, ${r * 0.45} ${r * 0.05} C ${r * 0.38} ${r * 0.65}, ${-r * 0.35} ${r * 0.55}, ${-r * 0.15} 0`}
        fill="none"
        stroke={CHAMPAGNE}
        strokeWidth="0.45"
        opacity="0.7"
      />
      <circle cx="0" cy="0" r={r * 0.22} fill={CHAMPAGNE} opacity="0.75" />
    </g>
  );
}

function FourPointStar({ cx, cy, r = 2.6, fill = CHAMPAGNE }) {
  return (
    <polygon
      points={`${cx},${cy - r} ${cx + r * 0.28},${cy - r * 0.28} ${cx + r},${cy} ${cx + r * 0.28},${cy + r * 0.28} ${cx},${cy + r} ${cx - r * 0.28},${cy + r * 0.28} ${cx - r},${cy} ${cx - r * 0.28},${cy - r * 0.28}`}
      fill={fill}
    />
  );
}

function FernSprig({ x, y, angle = 0, scale = 1, flip = false }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x},${y}) rotate(${angle}) scale(${sx},${scale})`} stroke={SAGE} fill={SAGE_DIM}>
      <path d="M0 0 Q3 -10 1 -22" fill="none" strokeWidth="0.7" />
      {[[-3, -5], [-4, -10], [-3, -15], [-1.5, -19]].map(([lx, ly], i) => (
        <ellipse key={`l${i}`} cx={lx} cy={ly} rx="3.2" ry="1.2" strokeWidth="0.35" transform={`rotate(-26 ${lx} ${ly})`} />
      ))}
      {[[3.2, -6], [4, -11], [3, -16]].map(([rx, ry], i) => (
        <ellipse key={`r${i}`} cx={rx} cy={ry} rx="3" ry="1.15" strokeWidth="0.35" transform={`rotate(24 ${rx} ${ry})`} />
      ))}
    </g>
  );
}

function GoldenSun({ cx = 50, cy = 34, r = 10, count = 14, outer = 20, face = false }) {
  const rays = [];
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const end = i % 2 === 0 ? outer : outer - 4.5;
    rays.push(
      <line
        key={i}
        x1={cx + Math.cos(a) * (r + 1.5)}
        y1={cy + Math.sin(a) * (r + 1.5)}
        x2={cx + Math.cos(a) * end}
        y2={cy + Math.sin(a) * end}
        stroke={GOLD}
        strokeWidth={i % 2 === 0 ? '0.95' : '0.65'}
        opacity="0.9"
      />
    );
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={outer + 3} fill={GOLD} opacity="0.08" />
      {rays}
      <circle cx={cx} cy={cy} r={r} fill={CHAMPAGNE} stroke={GOLD} strokeWidth="1" />
      {face && (
        <g stroke={BG} fill="none" strokeWidth="0.7" opacity="0.72">
          <circle cx={cx - r * 0.3} cy={cy - r * 0.12} r="0.8" fill={BG} />
          <circle cx={cx + r * 0.3} cy={cy - r * 0.12} r="0.8" fill={BG} />
          <path d={`M ${cx - r * 0.28} ${cy + r * 0.26} Q ${cx} ${cy + r * 0.52} ${cx + r * 0.28} ${cy + r * 0.26}`} />
        </g>
      )}
    </g>
  );
}

function CrescentMoon({ cx = 50, cy = 40, r = 12, fill = CHAMPAGNE, rotate = 0 }) {
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      <path
        d={`M ${cx + r * 0.22} ${cy - r} A ${r} ${r} 0 1 0 ${cx + r * 0.22} ${cy + r} A ${r * 0.72} ${r * 0.88} 0 1 1 ${cx + r * 0.22} ${cy - r} Z`}
        fill={fill}
        stroke={GOLD}
        strokeWidth="0.75"
      />
    </g>
  );
}

function Lemniscate({ cx = 50, cy = 24, scale = 1 }) {
  return (
    <path
      d={`M ${cx} ${cy} C ${cx - 8 * scale} ${cy - 7 * scale}, ${cx - 16 * scale} ${cy + 7 * scale}, ${cx} ${cy} C ${cx + 8 * scale} ${cy - 7 * scale}, ${cx + 16 * scale} ${cy + 7 * scale}, ${cx} ${cy}`}
      fill="none"
      stroke={GOLD}
      strokeWidth="1.25"
    />
  );
}

function LilyStem({ cx, yBottom, h = 16 }) {
  return (
    <g stroke={SAGE} strokeWidth="0.7" fill="none">
      <path d={`M ${cx} ${yBottom} Q ${cx + 1.5} ${yBottom - h * 0.5} ${cx} ${yBottom - h}`} />
      <path
        d={`M ${cx} ${yBottom - h} C ${cx - 4} ${yBottom - h - 2}, ${cx - 5} ${yBottom - h - 5}, ${cx} ${yBottom - h - 7} C ${cx + 5} ${yBottom - h - 5}, ${cx + 4} ${yBottom - h - 2}, ${cx} ${yBottom - h}`}
        fill={CHAMPAGNE}
        stroke={GOLD}
        strokeWidth="0.45"
      />
    </g>
  );
}

/* =====================================================================
   22 MAJOR ARCANA — Classic RWS Narrative Details in Dark Botanical Foil
   ===================================================================== */
function MajorPlate({ number }) {
  switch (number) {
    case 0: // The Fool: cliff, mountains, smiling sun, bindle & feather, white rose, white dog
      return (
        <g>
          <GoldenSun cx={74} cy={27} r={8.5} count={12} outer={16} face />
          {/* Distant peaks */}
          <path d="M9 90 L24 62 L38 78 L54 56 L72 80 L91 66 L91 128 L9 128 Z" fill="#212826" stroke={GOLD_DIM} strokeWidth="0.7" />
          {/* Cliff ledge with botanical fern edge */}
          <path d="M9 108 L36 86 L55 86 L64 130 L9 130 Z" fill="#251d20" stroke={GOLD} strokeWidth="1" />
          <FernSprig x={16} y={128} angle={-10} scale={0.9} />
          <RoseBloom cx={24} cy={112} r={3} color={ROSE_DEEP} />
          {/* Traveler stepping toward edge */}
          <path d="M46 86 L46 57" stroke={CHAMPAGNE} strokeWidth="1.5" />
          <path d="M46 62 L38 74 L43 86 M46 62 L52 74 L50 86" stroke={GOLD} strokeWidth="1" fill="none" />
          <path d="M46 58 L38 80 L55 80 Z" fill={PLUM} stroke={GOLD} strokeWidth="0.8" />
          <circle cx="46" cy="51" r="4.2" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          {/* Feather in cap */}
          <path d="M43 47 Q38 40 35 42" fill="none" stroke={ROSE} strokeWidth="1.2" />
          {/* Staff & bindle pack */}
          <line x1="27" y1="47" x2="54" y2="66" stroke={GOLD} strokeWidth="1" />
          <path d="M27 47 C23 50 23 57 29 58 C34 57 34 50 27 47 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.7" />
          {/* White rose in outstretched hand */}
          <path d="M47 61 L59 56" stroke={CHAMPAGNE} strokeWidth="1" />
          <RoseBloom cx={61} cy={54} r={2.8} color={CHAMPAGNE} />
          {/* Leaping white dog */}
          <g transform="translate(31,94)">
            <ellipse cx="0" cy="0" rx="5" ry="2.6" fill={CHAMPAGNE} stroke={GOLD_DIM} strokeWidth="0.5" transform="rotate(-18)" />
            <circle cx="4" cy="-3.5" r="2.1" fill={CHAMPAGNE} />
            <path d="M-4 1 L-7 -2 M-2 2 L-3 6 M3 1 L5 5" stroke={CHAMPAGNE} strokeWidth="0.85" />
          </g>
        </g>
      );

    case 1: // The Magician: infinity, as above so below, altar with 4 suits, roses & lilies garden
      return (
        <g>
          <Lemniscate cx={50} cy={22} scale={1.08} />
          {/* Overhead rose arch */}
          <path d="M16 32 Q50 10 84 32" fill="none" stroke={SAGE} strokeWidth="0.9" />
          <RoseBloom cx={21} cy={26} r={3.2} />
          <RoseBloom cx={79} cy={26} r={3.2} />
          {/* Figure: one hand raised with wand, one pointing to earth */}
          <circle cx="50" cy="41" r="5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          <path d="M38 80 L43 49 L57 49 L62 80 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.9" />
          <path d="M43 52 L31 35" stroke={CHAMPAGNE} strokeWidth="1.2" />
          <line x1="30" y1="26" x2="30" y2="39" stroke={CHAMPAGNE} strokeWidth="1.8" />
          <circle cx="30" cy="25" r="1.4" fill={GOLD} />
          <path d="M57 52 L67 74" stroke={CHAMPAGNE} strokeWidth="1.2" />
          {/* Altar table */}
          <rect x="19" y="80" width="62" height="19" fill="#2b2022" stroke={GOLD} strokeWidth="1" />
          <line x1="19" y1="84" x2="81" y2="84" stroke={GOLD_DIM} strokeWidth="0.6" />
          {/* 4 Elemental tools */}
          <line x1="29" y1="78" x2="29" y2="69" stroke={GOLD} strokeWidth="1.6" />
          <path d="M38 71 Q41.5 79 45 71 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.6" />
          <line x1="56" y1="78" x2="56" y2="67" stroke={SILVER} strokeWidth="1.1" />
          <line x1="52" y1="74" x2="60" y2="74" stroke={GOLD} strokeWidth="1" />
          <circle cx="70" cy="74" r="4.2" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          {/* Foreground garden: red roses & white lilies */}
          <LilyStem cx={24} yBottom={128} h={16} />
          <LilyStem cx={76} yBottom={128} h={16} />
          <RoseBloom cx={38} cy={118} r={4.2} />
          <RoseBloom cx={50} cy={121} r={4.6} color={ROSE_DEEP} />
          <RoseBloom cx={62} cy={118} r={4.2} />
        </g>
      );

    case 2: // High Priestess: B & J pillars, pomegranate veil, horned crown, scroll, crescent moon
      return (
        <g>
          {/* Twin pillars Boaz (dark) & Jachin (ivory) */}
          <rect x="14" y="16" width="12" height="106" fill={BG_DEEP} stroke={GOLD} strokeWidth="0.9" />
          <text x="20" y="38" textAnchor="middle" fill={CHAMPAGNE} fontSize="8.5" fontFamily="Cinzel">B</text>
          <rect x="74" y="16" width="12" height="106" fill="#2c272c" stroke={CHAMPAGNE} strokeWidth="0.9" />
          <text x="80" y="38" textAnchor="middle" fill={GOLD} fontSize="8.5" fontFamily="Cinzel">J</text>
          {/* Pomegranate veil */}
          <path d="M26 24 Q50 38 74 24 L74 96 L26 96 Z" fill={PLUM} stroke={GOLD_DIM} strokeWidth="0.7" />
          {[[34, 42], [44, 50], [56, 46], [65, 56], [35, 68], [64, 72]].map(([px, py], i) => (
            <RoseBloom key={i} cx={px} cy={py} r={2.3} color={ROSE_DEEP} />
          ))}
          {/* Crescent water shimmer behind veil */}
          <path d="M26 96 Q50 88 74 96 L74 114 L26 114 Z" fill={WATER} opacity="0.35" />
          {/* Horned Isis crown */}
          <path d="M40 38 A 10 9 0 0 0 60 38" fill="none" stroke={GOLD} strokeWidth="1.2" />
          <circle cx="50" cy="37" r="3.4" fill={CHAMPAGNE} />
          <circle cx="50" cy="48" r="5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
          {/* Robe & Solar cross */}
          <path d="M35 110 L43 56 L57 56 L65 110 Z" fill="#1e2a30" stroke={GOLD} strokeWidth="0.9" />
          <line x1="50" y1="62" x2="50" y2="79" stroke={GOLD} strokeWidth="1.1" />
          <line x1="43" y1="70" x2="57" y2="70" stroke={GOLD} strokeWidth="1.1" />
          {/* Scroll TORA in lap */}
          <rect x="42" y="83" width="16" height="8" rx="1.5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.6" />
          <text x="50" y="89" textAnchor="middle" fill={BG} fontSize="4.5" fontFamily="Cinzel" fontWeight="700">TORA</text>
          <CrescentMoon cx={50} cy={118} r={7.5} rotate={-90} />
        </g>
      );

    case 3: // The Empress: 12-star crown, cypress/river, wheat field, heart Venus shield
      return (
        <g>
          {/* Halo of 12 tiny golden stars */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = Math.PI + (i / 11) * Math.PI;
            return (
              <FourPointStar
                key={i}
                cx={50 + Math.cos(a) * 23}
                cy={44 + Math.sin(a) * 21}
                r={i % 2 === 0 ? 2.2 : 1.5}
                fill={GOLD}
              />
            );
          })}
          {/* Distant dark cypress trees & winding stream */}
          <ellipse cx="22" cy="70" rx="5" ry="18" fill={SAGE_DIM} />
          <ellipse cx="78" cy="68" rx="5" ry="20" fill={SAGE_DIM} />
          <path d="M12 104 Q38 92 50 100 T88 94 L88 112 L12 112 Z" fill={WATER} opacity="0.45" />
          {/* Throne & pomegranate gown */}
          <circle cx="50" cy="48" r="6" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          <path d="M30 104 L41 58 L59 58 L70 104 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.9" />
          <RoseBloom cx={43} cy={76} r={2.4} />
          <RoseBloom cx={55} cy={86} r={2.5} />
          {/* Scepter */}
          <line x1="36" y1="68" x2="31" y2="48" stroke={GOLD} strokeWidth="1.2" />
          <circle cx="31" cy="47" r="2.6" fill={CHAMPAGNE} />
          {/* Heart shield with Venus glyph */}
          <path d="M64 80 C55 80 55 95 64 103 C73 95 73 80 64 80 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.9" />
          <circle cx="64" cy="88" r="2.7" fill="none" stroke={BG} strokeWidth="0.9" />
          <path d="M64 90.7 L64 96 M61.5 93.5 L66.5 93.5" stroke={BG} strokeWidth="0.9" />
          {/* Golden wheat foreground */}
          {[16, 22, 28, 72, 78, 84].map((wx, i) => (
            <g key={i} stroke={GOLD} strokeWidth="0.85">
              <line x1={wx} y1="128" x2={wx + (i % 2 === 0 ? -2.5 : 2.5)} y2="100" />
              <ellipse cx={wx + (i % 2 === 0 ? -2.5 : 2.5)} cy="98" rx="2" ry="4" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.5" />
            </g>
          ))}
        </g>
      );

    case 4: // The Emperor: stark crag peaks, stone ram-head throne, ankh scepter & golden orb
      return (
        <g>
          <path d="M9 84 L26 42 L44 74 L66 34 L91 80 L91 128 L9 128 Z" fill="#2b1b20" stroke={ROSE_DEEP} strokeWidth="0.9" />
          {/* Carved stone throne with 4 ram horns */}
          <rect x="26" y="34" width="48" height="78" fill="#241c20" stroke={GOLD} strokeWidth="1.2" />
          {[[26, 36], [74, 36], [26, 78], [74, 78]].map(([rx, ry], i) => (
            <g key={i}>
              <circle cx={rx} cy={ry} r="5.2" fill={GOLD_DIM} stroke={GOLD} strokeWidth="0.8" />
              <path d={`M ${rx - 3} ${ry} Q ${rx} ${ry - 3.5} ${rx + 3} ${ry}`} fill="none" stroke={CHAMPAGNE} strokeWidth="0.6" />
            </g>
          ))}
          {/* Crown & head */}
          <path d="M40 34 L44 23 L50 29 L56 23 L60 34 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          <circle cx="50" cy="46" r="5.5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          {/* Armored silhouette */}
          <path d="M36 106 L41 56 L59 56 L64 106 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.9" />
          {/* Ankh scepter */}
          <ellipse cx="35" cy="64" rx="2.8" ry="4" fill="none" stroke={CHAMPAGNE} strokeWidth="1.2" />
          <line x1="35" y1="68" x2="35" y2="92" stroke={CHAMPAGNE} strokeWidth="1.3" />
          <line x1="30.5" y1="73" x2="39.5" y2="73" stroke={CHAMPAGNE} strokeWidth="1.2" />
          {/* Golden orb */}
          <circle cx="65" cy="74" r="5.2" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.7" />
          <line x1="65" y1="69" x2="65" y2="79" stroke={BG} strokeWidth="0.6" />
          <line x1="60" y1="74" x2="70" y2="74" stroke={BG} strokeWidth="0.6" />
          <FernSprig x={16} y={128} angle={-8} scale={0.85} />
          <FernSprig x={84} y={128} angle={8} scale={0.85} flip />
        </g>
      );

    case 5: // The Hierophant: pillars, triple crown, papal cross, crossed keys, lilies
      return (
        <g>
          <rect x="15" y="16" width="10" height="108" fill="#231c21" stroke={GOLD_DIM} strokeWidth="0.9" />
          <rect x="75" y="16" width="10" height="108" fill="#231c21" stroke={GOLD_DIM} strokeWidth="0.9" />
          <path d="M25 36 A 25 22 0 0 1 75 36" fill="none" stroke={GOLD} strokeWidth="0.8" />
          {/* Triple crown */}
          <rect x="44" y="19" width="12" height="18" rx="4" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.7" />
          <line x1="42" y1="25" x2="58" y2="25" stroke={BG} strokeWidth="0.8" />
          <line x1="42" y1="31" x2="58" y2="31" stroke={BG} strokeWidth="0.8" />
          <circle cx="50" cy="46" r="5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
          {/* Robes & triple cross staff */}
          <path d="M36 90 L42 54 L58 54 L64 90 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.9" />
          <line x1="34" y1="30" x2="34" y2="86" stroke={CHAMPAGNE} strokeWidth="1.4" />
          <line x1="29" y1="36" x2="39" y2="36" stroke={CHAMPAGNE} strokeWidth="1" />
          <line x1="28" y1="42" x2="40" y2="42" stroke={CHAMPAGNE} strokeWidth="1" />
          <line x1="30" y1="48" x2="38" y2="48" stroke={CHAMPAGNE} strokeWidth="1" />
          {/* Crossed keys of heaven & earth */}
          <g stroke={GOLD} strokeWidth="1.6" fill="none">
            <line x1="37" y1="112" x2="63" y2="90" />
            <line x1="63" y1="112" x2="37" y2="90" />
            <circle cx="35" cy="114" r="3.6" />
            <circle cx="65" cy="114" r="3.6" />
          </g>
          <LilyStem cx={24} yBottom={128} h={14} />
          <LilyStem cx={76} yBottom={128} h={14} />
        </g>
      );

    case 6: // The Lovers: radiant angel Raphael, twin sacred trees (apple/serpent & flame), peak
      return (
        <g>
          <GoldenSun cx={50} cy={27} r={8.5} count={14} outer={18} />
          {/* Angel wings */}
          <path d="M50 35 C30 34 18 46 16 60 C29 52 38 51 50 49 C62 51 71 52 84 60 C82 46 70 34 50 35 Z" fill={PLUM} stroke={GOLD} strokeWidth="0.9" />
          {/* Twin sacred trees */}
          <line x1="17" y1="126" x2="17" y2="70" stroke={GOLD_DIM} strokeWidth="1.8" />
          <circle cx="17" cy="68" r="7.5" fill={SAGE_DIM} stroke={SAGE} strokeWidth="0.7" />
          <RoseBloom cx={14} cy="66" r={2} />
          <RoseBloom cx={20} cy="71" r={2} />
          <line x1="83" y1="126" x2="83" y2="70" stroke={GOLD_DIM} strokeWidth="1.8" />
          <path d="M83 56 Q90 66 83 76 Q76 66 83 56 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.7" />
          {/* Distant mountain */}
          <path d="M38 124 L50 96 L62 124 Z" fill="#231c24" stroke={GOLD_DIM} strokeWidth="0.7" />
          {/* Two standing figures */}
          <circle cx="34" cy="78" r="4.6" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.6" />
          <path d="M26 122 L30 85 L38 85 L42 122" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.8" />
          <circle cx="66" cy="78" r="4.6" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.6" />
          <path d="M58 122 L62 85 L70 85 L74 122" fill={WATER} stroke={GOLD} strokeWidth="0.8" />
          <RoseBloom cx={50} cy={88} r={3.6} color={ROSE} />
        </g>
      );

    case 7: // The Chariot: starry canopy, 4 pillars, winged solar disk, black & white sphinxes
      return (
        <g>
          {/* Starry canopy */}
          <rect x="20" y="16" width="60" height="19" fill={BG_DEEP} stroke={GOLD} strokeWidth="1" />
          {[28, 39, 50, 61, 72].map((sx, i) => (
            <FourPointStar key={i} cx={sx} cy={25} r={i === 2 ? 2.8 : 1.9} fill={CHAMPAGNE} />
          ))}
          <line x1="23" y1="35" x2="23" y2="66" stroke={GOLD} strokeWidth="1.2" />
          <line x1="77" y1="35" x2="77" y2="66" stroke={GOLD} strokeWidth="1.2" />
          {/* Crowned driver */}
          <circle cx="50" cy="48" r="5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
          <FourPointStar cx={50} cy={40} r={3} fill={GOLD} />
          <CrescentMoon cx={39} cy={56} r={3.2} rotate={-45} />
          <CrescentMoon cx={61} cy={56} r={3.2} rotate={45} />
          {/* Chariot stone box + winged disk */}
          <rect x="24" y="64" width="52" height="30" fill="#231c24" stroke={GOLD} strokeWidth="1.1" />
          <path d="M32 79 Q41 72 50 79 Q59 72 68 79" fill="none" stroke={GOLD} strokeWidth="1.2" />
          <circle cx="50" cy="79" r="5.5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
          {/* Wheels */}
          <circle cx="20" cy="94" r="8" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.2" />
          <circle cx="80" cy="94" r="8" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.2" />
          {/* Twin opposing sphinxes */}
          <rect x="13" y="106" width="30" height="14" rx="4" fill={BG_DEEP} stroke={GOLD_DIM} strokeWidth="0.9" />
          <rect x="57" y="106" width="30" height="14" rx="4" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.9" />
        </g>
      );

    case 8: // Strength: infinity halo, floral garland, maiden gently calming golden lion
      return (
        <g>
          <Lemniscate cx={50} cy={22} scale={1.12} />
          {/* Distant hill & blooming arch */}
          <path d="M9 94 Q50 72 91 94 L91 128 L9 128 Z" fill="#1d261f" stroke={SAGE_DIM} strokeWidth="0.8" />
          <circle cx="50" cy="44" r="5.8" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          {/* Flowing gown */}
          <path d="M37 96 L43 53 L57 53 L63 96 Z" fill="#e9dec8" stroke={GOLD} strokeWidth="0.9" opacity="0.88" />
          {/* Floral garland */}
          <path d="M31 58 Q50 69 69 58" fill="none" stroke={SAGE} strokeWidth="1.2" />
          <RoseBloom cx={36} cy={61} r={2.6} />
          <RoseBloom cx={50} cy={65} r={2.8} />
          <RoseBloom cx={64} cy={61} r={2.6} />
          {/* Noble Lion head */}
          <circle cx="50" cy="92" r="19" fill="#4f3923" stroke={GOLD} strokeWidth="1.1" />
          <circle cx="50" cy="92" r="12.5" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" opacity="0.92" />
          <path d="M44 89 L46.5 89 M53.5 89 L56 89 M46 97 Q50 100.5 54 97" stroke={BG_DEEP} strokeWidth="1.1" fill="none" />
          <path d="M48 93 L52 93 L50 96 Z" fill={BG_DEEP} />
          <FernSprig x={15} y={128} angle={-12} scale={0.9} />
          <FernSprig x={85} y={128} angle={12} scale={0.9} flip />
        </g>
      );

    case 9: // The Hermit: snowy ridge, hooded sage, staff, glowing 6-point star lantern
      return (
        <g>
          {/* Star-pricked night sky */}
          {[[20, 22], [78, 20], [64, 34], [28, 38], [84, 48]].map(([sx, sy], i) => (
            <FourPointStar key={i} cx={sx} cy={sy} r={1.8} fill={SILVER} />
          ))}
          <path d="M9 124 L36 86 L62 96 L91 124 L91 128 L9 128 Z" fill="#232429" stroke={SILVER} strokeWidth="0.8" />
          {/* Hooded sage silhouette */}
          <path d="M39 108 L47 38 Q56 29 65 44 L71 108 Z" fill="#292428" stroke={GOLD} strokeWidth="1" />
          <line x1="69" y1="45" x2="74" y2="118" stroke={GOLD} strokeWidth="1.5" />
          {/* Outstretched hand holding glowing lantern */}
          <line x1="46" y1="52" x2="30" y2="52" stroke={CHAMPAGNE} strokeWidth="1.1" />
          <circle cx="30" cy="63" r="15" fill={CHAMPAGNE} opacity="0.16" />
          <rect x="23" y="54" width="14" height="18" rx="2" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.1" />
          {/* Hexagram / 6-point star inside lantern */}
          <polygon points="30,57 34,65 26,65" fill="none" stroke={CHAMPAGNE} strokeWidth="0.8" />
          <polygon points="30,68 34,60 26,60" fill="none" stroke={GOLD} strokeWidth="0.8" />
          <FernSprig x={15} y={128} angle={-6} scale={0.75} />
        </g>
      );

    case 10: // Wheel of Fortune: T-A-R-O wheel, sphinx atop, serpent, Anubis, 4 corner guardians
      return (
        <g>
          {/* 4 winged corner guardians reading */}
          {[[19, 23], [81, 23], [19, 117], [81, 117]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="7.5" fill={PLUM} stroke={GOLD_DIM} strokeWidth="0.7" />
              <FourPointStar cx={cx} cy={cy} r={3.6} fill={GOLD} />
            </g>
          ))}
          {/* Outer & inner wheel rings */}
          <circle cx="50" cy="70" r="30" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.4" />
          <circle cx="50" cy="70" r="21" fill={PLUM} opacity="0.7" stroke={GOLD_DIM} strokeWidth="0.8" />
          <circle cx="50" cy="70" r="8.5" fill={BG} stroke={CHAMPAGNE} strokeWidth="0.9" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={50 + Math.cos((deg * Math.PI) / 180) * -21}
              y1={70 + Math.sin((deg * Math.PI) / 180) * -21}
              x2={50 + Math.cos((deg * Math.PI) / 180) * 21}
              y2={70 + Math.sin((deg * Math.PI) / 180) * 21}
              stroke={GOLD}
              strokeWidth="0.75"
            />
          ))}
          {/* T A R O around rim */}
          <text x="50" y="47" textAnchor="middle" fill={CHAMPAGNE} fontSize="5.4" fontFamily="Cinzel">T</text>
          <text x="74" y="72" textAnchor="middle" fill={CHAMPAGNE} fontSize="5.4" fontFamily="Cinzel">A</text>
          <text x="50" y="97" textAnchor="middle" fill={CHAMPAGNE} fontSize="5.4" fontFamily="Cinzel">R</text>
          <text x="26" y="72" textAnchor="middle" fill={CHAMPAGNE} fontSize="5.4" fontFamily="Cinzel">O</text>
          {/* Sphinx atop */}
          <path d="M42 38 L50 30 L58 38 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          <line x1="58" y1="30" x2="62" y2="23" stroke={SILVER} strokeWidth="1" />
          {/* Serpent descending left */}
          <path d="M16 58 Q13 68 18 76 Q14 84 18 90" fill="none" stroke={SAGE} strokeWidth="1.4" />
        </g>
      );

    case 11: // Justice: pillars, burgundy veil, crown, upright sword & even scales
      return (
        <g>
          <rect x="20" y="20" width="60" height="98" fill={ROSE_DEEP} opacity="0.38" />
          <rect x="13" y="16" width="9" height="108" fill="#231d21" stroke={GOLD_DIM} strokeWidth="0.8" />
          <rect x="78" y="16" width="9" height="108" fill="#231d21" stroke={GOLD_DIM} strokeWidth="0.8" />
          {/* Crown */}
          <path d="M40 30 L45 20 L50 26 L55 20 L60 30 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          {/* Upright steel sword */}
          <line x1="50" y1="32" x2="50" y2="112" stroke={SILVER} strokeWidth="2.2" />
          <polygon points="50,28 53,36 47,36" fill={CHAMPAGNE} />
          <line x1="36" y1="88" x2="64" y2="88" stroke={GOLD} strokeWidth="2" />
          {/* Evenly balanced golden scales */}
          <line x1="23" y1="54" x2="77" y2="54" stroke={GOLD} strokeWidth="1.8" />
          <path d="M26 54 L19 74 L33 74 Z" fill="none" stroke={CHAMPAGNE} strokeWidth="0.7" />
          <path d="M19 74 A 7 4 0 0 0 33 74 Z" fill={GOLD} />
          <path d="M74 54 L67 74 L81 74 Z" fill="none" stroke={CHAMPAGNE} strokeWidth="0.7" />
          <path d="M67 74 A 7 4 0 0 0 81 74 Z" fill={GOLD} />
          <RoseBloom cx={50} cy={120} r={3.6} />
        </g>
      );

    case 12: // The Hanged Man: living wooden T-cross with leaves, figure-four inverted halo
      return (
        <g>
          <rect x="18" y="20" width="64" height="7.5" rx="2" fill="#3a2920" stroke={GOLD} strokeWidth="0.9" />
          <FernSprig x={18} y={24} angle={-50} scale={0.78} />
          <FernSprig x={82} y={24} angle={50} scale={0.78} flip />
          {/* Rope binding ankle */}
          <line x1="50" y1="27.5" x2="50" y2="54" stroke={GOLD} strokeWidth="1.3" />
          {/* Haloed head */}
          <circle cx="50" cy="98" r="14" fill={CHAMPAGNE} opacity="0.18" stroke={GOLD} strokeWidth="0.9" />
          <circle cx="50" cy="98" r="5.5" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
          {/* Body inverted with figure-4 leg */}
          <line x1="50" y1="53" x2="50" y2="92" stroke={ROSE} strokeWidth="2.4" />
          <path d="M50 53 L68 62 L50 72" fill="none" stroke={CHAMPAGNE} strokeWidth="1.7" />
          <path d="M39 87 L50 78 L61 87" fill="none" stroke={GOLD} strokeWidth="1.2" />
          <RoseBloom cx={50} cy={121} r={3} color={ROSE_DEEP} />
        </g>
      );

    case 13: // Death: Mystic 5-petal white rose banner, rising golden sun between twin river towers
      return (
        <g>
          {/* Twin distant towers & sunrise */}
          <GoldenSun cx={50} cy={104} r={10} count={12} outer={20} />
          <rect x="15" y="76" width="14" height="48" fill="#231c22" stroke={GOLD_DIM} strokeWidth="0.8" />
          <rect x="71" y="76" width="14" height="48" fill="#231c22" stroke={GOLD_DIM} strokeWidth="0.8" />
          {/* Banner pole & obsidian flag */}
          <line x1="34" y1="16" x2="34" y2="108" stroke={SILVER} strokeWidth="1.5" />
          <rect x="34" y="20" width="42" height="36" fill={BG_DEEP} stroke={GOLD} strokeWidth="1" />
          {/* 5-petal Mystic White Rose */}
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={55 + Math.cos((deg * Math.PI) / 180) * 6.5}
              cy={38 + Math.sin((deg * Math.PI) / 180) * 6.5}
              r="4"
              fill={CHAMPAGNE}
              opacity="0.95"
            />
          ))}
          <circle cx="55" cy="38" r="3" fill={GOLD} />
          {/* Scattered rose petals below */}
          <RoseBloom cx={24} cy={120} r={3} />
          <RoseBloom cx={76} cy={121} r={3} color={CHAMPAGNE} />
        </g>
      );

    case 14: // Temperance: winged angel, solar brow, pouring diagonal water between twin cups, irises
      return (
        <g>
          <GoldenSun cx={50} cy={23} r={6} count={10} outer={13} />
          {/* Arching angel wings */}
          <path d="M50 38 C28 28 14 44 16 66 C30 56 41 51 50 48 C59 51 70 56 84 66 C86 44 72 28 50 38 Z" fill={PLUM} stroke={GOLD} strokeWidth="0.9" />
          <circle cx="50" cy="40" r="4.5" fill={CHAMPAGNE} />
          {/* Twin golden chalices */}
          <path d="M24 64 L36 64 L32.5 76 L27.5 76 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          <path d="M64 82 L76 82 L72.5 94 L67.5 94 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
          {/* Shimmering water arc */}
          <path d="M35 70 Q52 68 67 87" fill="none" stroke={CHAMPAGNE} strokeWidth="2" opacity="0.85" />
          <path d="M35 72 Q50 74 67 89" fill="none" stroke={WATER} strokeWidth="1.2" />
          {/* Pool & irises */}
          <ellipse cx="50" cy="116" rx="34" ry="8" fill={WATER} opacity="0.45" stroke={SILVER} strokeWidth="0.6" />
          <LilyStem cx={21} yBottom={126} h={16} />
          <LilyStem cx={79} yBottom={126} h={16} />
        </g>
      );

    case 15: // The Devil: pedestal, inverted pentagram, downward torch, loose neck chains
      return (
        <g>
          <rect x="25" y="68" width="50" height="54" fill={BG_DEEP} stroke={GOLD_DIM} strokeWidth="1" />
          {/* Inverted Pentagram glow */}
          <circle cx="50" cy="38" r="15" fill={ROSE_DEEP} opacity="0.22" stroke={GOLD} strokeWidth="0.8" />
          <polygon points="50,51 42,27 63,42 37,42 58,27" fill="none" stroke={ROSE} strokeWidth="1.2" />
          {/* Bat wings silhouette */}
          <path d="M50 56 C30 50 18 58 14 70 C24 64 34 65 40 70 M50 56 C70 50 82 58 86 70 C76 64 66 65 60 70" fill={BG_DEEP} stroke={GOLD_DIM} strokeWidth="0.8" />
          {/* Loose chains & iron collars */}
          <circle cx="50" cy="84" r="3.6" fill={GOLD} />
          <path d="M47 86 Q30 98 22 114" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M53 86 Q70 98 78 114" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="3 2" />
          <ellipse cx="22" cy="116" rx="8" ry="5" fill="none" stroke={CHAMPAGNE} strokeWidth="1.3" />
          <ellipse cx="78" cy="116" rx="8" ry="5" fill="none" stroke={CHAMPAGNE} strokeWidth="1.3" />
          <RoseBloom cx={50} cy={104} r={3.6} color={ROSE_DEEP} />
        </g>
      );

    case 16: // The Tower: crag spire, shattered crown, lightning bolt, falling golden yods
      return (
        <g>
          {/* Storm clouds & jagged bolt */}
          <path d="M12 18 L39 36 L29 41 L55 58" fill="none" stroke={CHAMPAGNE} strokeWidth="2.8" />
          <path d="M12 18 L39 36 L29 41 L55 58" fill="none" stroke={GOLD} strokeWidth="1" />
          {/* Tall stone spire */}
          <rect x="33" y="42" width="34" height="84" fill="#231c22" stroke={GOLD} strokeWidth="1.1" />
          <rect x="44" y="60" width="12" height="14" rx="5" fill={ROSE_DEEP} opacity="0.7" stroke={GOLD} strokeWidth="0.6" />
          <rect x="44" y="88" width="12" height="14" rx="5" fill={ROSE_DEEP} opacity="0.7" stroke={GOLD} strokeWidth="0.6" />
          {/* Shattered golden crown flying off */}
          <path d="M36 28 L42 17 L48 26 L55 16 L64 29 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.7" transform="rotate(20 52 24)" />
          {/* Golden falling droplets / yods */}
          {[[20, 48], [26, 66], [76, 46], [82, 64], [74, 84], [22, 92], [80, 102]].map(([dx, dy], i) => (
            <ellipse key={i} cx={dx} cy={dy} rx="1.6" ry="3.2" fill={CHAMPAGNE} opacity="0.88" />
          ))}
        </g>
      );

    case 17: // The Star: great 8-point star, 7 smaller stars, twin pouring amphorae, pool & ibis
      return (
        <g>
          {/* Great eight-pointed golden star */}
          <g transform="translate(50,36)">
            <circle r="19" fill={CHAMPAGNE} opacity="0.1" />
            <polygon points="0,-16 3.2,-3.2 16,0 3.2,3.2 0,16 -3.2,3.2 -16,0 -3.2,-3.2" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
            <polygon points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD} transform="rotate(45)" />
          </g>
          {/* Seven smaller stars */}
          {[[20, 26], [30, 17], [70, 17], [80, 26], [22, 50], [78, 50], [50, 13]].map(([sx, sy], i) => (
            <FourPointStar key={i} cx={sx} cy={sy} r={2.8} fill={GOLD} />
          ))}
          {/* Distant dark tree */}
          <FernSprig x={80} y={96} angle={-4} scale={1.05} />
          {/* Pool & earth bank */}
          <path d="M9 102 Q50 93 91 102 L91 128 L9 128 Z" fill={WATER} opacity="0.45" stroke={SILVER} strokeWidth="0.6" />
          {/* Twin amphorae pouring streams */}
          <ellipse cx="38" cy="76" rx="4.5" ry="6.2" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" transform="rotate(-18 38 76)" />
          <ellipse cx="62" cy="76" rx="4.5" ry="6.2" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" transform="rotate(18 62 76)" />
          <path d="M36 81 Q28 96 24 114 M64 81 Q72 96 76 114 M50 96 L50 116" fill="none" stroke={CHAMPAGNE} strokeWidth="1.2" opacity="0.85" />
          <RoseBloom cx={19} cy={118} r={3} color={ROSE} />
        </g>
      );

    case 18: // The Moon: full/crescent moon shedding 15 drops, twin towers, road, dog/wolf, crayfish
      return (
        <g>
          <circle cx="50" cy="34" r="16" fill={GOLD} opacity="0.9" stroke={CHAMPAGNE} strokeWidth="0.8" />
          <CrescentMoon cx={50} cy={34} r={11.5} fill={CHAMPAGNE} />
          {/* Golden droplets descending */}
          {[[32, 52], [42, 55], [50, 58], [58, 55], [68, 52], [38, 63], [62, 63]].map(([dx, dy], i) => (
            <ellipse key={i} cx={dx} cy={dy} rx="1.2" ry="2.2" fill={CHAMPAGNE} />
          ))}
          {/* Twin towers */}
          <rect x="13" y="64" width="15" height="38" fill="#231c22" stroke={GOLD_DIM} strokeWidth="0.8" />
          <rect x="72" y="64" width="15" height="38" fill="#231c22" stroke={GOLD_DIM} strokeWidth="0.8" />
          {/* Winding misty path */}
          <path d="M46 66 Q58 80 42 96 Q34 108 55 122" fill="none" stroke={CHAMPAGNE} strokeWidth="7" opacity="0.22" />
          <path d="M46 66 Q58 80 42 96 Q34 108 55 122" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="2 3" />
          {/* Dark pool at bottom + subtle crayfish */}
          <path d="M9 112 Q50 105 91 112 L91 128 L9 128 Z" fill={WATER} opacity="0.58" stroke={SILVER} strokeWidth="0.6" />
          <path d="M45 120 Q50 116 55 120 M47 118 L43 114 M53 118 L57 114" fill="none" stroke={ROSE} strokeWidth="1" />
        </g>
      );

    case 19: // The Sun: radiant smiling sun, stone wall, tall blooming sunflowers
      return (
        <g>
          <GoldenSun cx={50} cy={43} r={16} count={18} outer={33} face />
          {/* Stone garden wall */}
          <rect x="9" y="88" width="82" height="40" fill="#251d1f" stroke={GOLD_DIM} strokeWidth="0.8" />
          {/* Four tall sunflowers */}
          {[20, 40, 60, 80].map((fx, i) => (
            <g key={i}>
              <line x1={fx} y1="126" x2={fx} y2="85" stroke={SAGE} strokeWidth="1.6" />
              <circle cx={fx} cy="83" r="7.5" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.5" />
              <circle cx={fx} cy="83" r="3.4" fill={BG_DEEP} />
            </g>
          ))}
        </g>
      );

    case 20: // Judgement: golden trumpet, crimson-cross banner, musical rays, rising open arms
      return (
        <g>
          {[18, 30, 42, 58, 70, 82].map((x) => (
            <line key={x} x1="50" y1="20" x2={x} y2="86" stroke={GOLD} strokeWidth="0.65" opacity="0.5" />
          ))}
          {/* Trumpet */}
          <path d="M26 24 L74 44 L68 53 L22 29 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.7" />
          {/* Cross banner */}
          <rect x="42" y="38" width="18" height="22" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.8" />
          <line x1="51" y1="41" x2="51" y2="57" stroke={ROSE_DEEP} strokeWidth="2.5" />
          <line x1="45" y1="49" x2="57" y2="49" stroke={ROSE_DEEP} strokeWidth="2.5" />
          {/* Rising figures */}
          {[26, 50, 74].map((rx, i) => (
            <g key={i}>
              <circle cx={rx} cy={95 - (i === 1 ? 6 : 0)} r="3.8" fill={CHAMPAGNE} />
              <path d={`M${rx - 8} 87 L${rx} ${103 - (i === 1 ? 6 : 0)} L${rx + 8} 87`} fill="none" stroke={GOLD} strokeWidth="1.2" />
              <rect x={rx - 7} y="108" width="14" height="16" fill="#231c22" stroke={GOLD_DIM} strokeWidth="0.8" />
            </g>
          ))}
        </g>
      );

    case 21: // The World: blooming laurel wreath, infinity ribbons, twin wands, 4 corner guardians
    default:
      return (
        <g>
          {[[19, 22], [81, 22], [19, 118], [81, 118]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="6.5" fill={PLUM} stroke={GOLD_DIM} strokeWidth="0.7" />
              <FourPointStar cx={cx} cy={cy} r={3.2} fill={CHAMPAGNE} />
            </g>
          ))}
          {/* Laurel wreath */}
          <ellipse cx="50" cy="70" rx="26" ry="38" fill="none" stroke={SAGE} strokeWidth="5" />
          <ellipse cx="50" cy="70" rx="26" ry="38" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="3 3" />
          {/* Rose ribbons top & bottom */}
          <RoseBloom cx={50} cy={31} r={4.2} />
          <RoseBloom cx={50} cy={109} r={4.2} />
          {/* Dancing figure with twin wands */}
          <circle cx="50" cy="51" r="4.8" fill={CHAMPAGNE} />
          <path d="M40 62 Q50 56 60 62 L50 86 Z" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.8" />
          <line x1="35" y1="57" x2="46" y2="63" stroke={CHAMPAGNE} strokeWidth="1.1" />
          <line x1="65" y1="57" x2="54" y2="63" stroke={CHAMPAGNE} strokeWidth="1.1" />
          <line x1="34" y1="49" x2="34" y2="65" stroke={GOLD} strokeWidth="1.8" />
          <line x1="66" y1="49" x2="66" y2="65" stroke={GOLD} strokeWidth="1.8" />
        </g>
      );
  }
}

/* =====================================================================
   SUIT GLYPHS (Gilded Botancial Foil)
   ===================================================================== */
function SuitGlyph({ suit, cx, cy, size = 1 }) {
  const s = size;
  if (suit === 'wands') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <line x1="0" y1="-12" x2="0" y2="12" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="-3.6" cy="-4" rx="3" ry="1.4" fill={SAGE} stroke={BG_DEEP} strokeWidth="0.4" transform="rotate(-28 -3.6 -4)" />
        <ellipse cx="3.6" cy="2" rx="3" ry="1.4" fill={SAGE} stroke={BG_DEEP} strokeWidth="0.4" transform="rotate(28 3.6 2)" />
        <circle cx="0" cy="-12" r="2.2" fill={ROSE} stroke={CHAMPAGNE} strokeWidth="0.5" />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M-8,-9 L8,-9 C7.5,2 3.5,5 0,5 C-3.5,5 -7.5,2 -8,-9 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.9" />
        <line x1="0" y1="5" x2="0" y2="11" stroke={GOLD} strokeWidth="1.7" />
        <ellipse cx="0" cy="11.5" rx="5.5" ry="1.7" fill={GOLD} />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M0,-14 L2.4,-9 L2,5 L-2,5 L-2.4,-9 Z" fill={SILVER} stroke={CHAMPAGNE} strokeWidth="0.4" />
        <line x1="-6.5" y1="5.5" x2="6.5" y2="5.5" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
        <line x1="0" y1="5.5" x2="0" y2="12" stroke={ROSE_DEEP} strokeWidth="2" />
        <circle cx="0" cy="12.8" r="1.8" fill={GOLD} />
      </g>
    );
  }
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <circle cx="0" cy="0" r="10" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.2" />
      <polygon
        points="0,-7.6 2.1,-2.1 7.6,-2.1 3.1,1.3 4.7,6.8 0,3.4 -4.7,6.8 -3.1,1.3 -7.6,-2.1 -2.1,-2.1"
        fill={GOLD}
        stroke={CHAMPAGNE}
        strokeWidth="0.45"
      />
    </g>
  );
}

/* =====================================================================
   SCENIC RWS ACE & KEY MINOR VIGNETTES
   ===================================================================== */
function AcePlate({ suit }) {
  if (suit === 'wands') {
    return (
      <g>
        <circle cx="50" cy="64" r="32" fill={ROSE_DEEP} opacity="0.16" />
        {/* Budding wand with sprouting leaves & distant hills */}
        <path d="M9 112 Q50 92 91 112 L91 128 L9 128 Z" fill="#1d221c" stroke={SAGE_DIM} strokeWidth="0.7" />
        <line x1="50" y1="26" x2="50" y2="112" stroke={GOLD} strokeWidth="4.2" strokeLinecap="round" />
        <FernSprig x={48} y={54} angle={-32} scale={0.95} />
        <FernSprig x={52} y={76} angle={32} scale={0.95} flip />
        <RoseBloom cx={50} cy={26} r={5} />
        <RoseBloom cx={36} cy={44} r={3} color={CHAMPAGNE} />
        <RoseBloom cx={64} cy={62} r={3} color={ROSE} />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g>
        <circle cx="50" cy="60" r="32" fill={WATER} opacity="0.22" />
        {/* Lotus pond below */}
        <path d="M9 102 Q50 96 91 102 L91 128 L9 128 Z" fill={WATER} opacity="0.45" stroke={SILVER} strokeWidth="0.6" />
        <RoseBloom cx={28} cy={112} r={4.5} color={ROSE} />
        <RoseBloom cx={72} cy={112} r={4.5} color={CHAMPAGNE} />
        {/* Descending dove above overflowing chalice */}
        <path d="M36 30 Q46 22 50 32 Q54 22 64 30 Q54 34 50 38 Q46 34 36 30 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.5" />
        <SuitGlyph suit="cups" cx={50} cy={70} size={2.2} />
        {/* Five overflowing streams */}
        {[-12, -6, 0, 6, 12].map((dx, i) => (
          <path key={i} d={`M ${50 + dx * 0.6} 50 Q ${50 + dx * 2.1} 74 ${50 + dx * 2.4} 102`} fill="none" stroke={CHAMPAGNE} strokeWidth="0.85" opacity="0.72" />
        ))}
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g>
        <path d="M9 104 L28 84 L48 98 L68 78 L91 102 L91 128 L9 128 Z" fill="#1e1c28" stroke={SILVER} strokeWidth="0.7" />
        <GoldenSun cx={50} cy={46} r={10} count={12} outer={24} />
        <SuitGlyph suit="swords" cx={50} cy={72} size={2.5} />
        {/* Crown at blade tip with laurel & palm */}
        <path d="M36 42 L41 31 L50 38 L59 31 L64 42 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
        <FernSprig x={37} y={40} angle={-110} scale={0.95} />
        <FernSprig x={63} y={40} angle={110} scale={0.95} flip />
      </g>
    );
  }
  // Ace of Pentacles: arched rose garden gate
  return (
    <g>
      <circle cx="50" cy="58" r="32" fill={GOLD} opacity="0.1" />
      <path d="M22 126 L22 92 A 28 28 0 0 1 78 92 L78 126" fill="none" stroke={SAGE} strokeWidth="2.2" />
      <RoseBloom cx={26} cy={84} r={3.6} />
      <RoseBloom cx={50} cy={66} r={3.4} color={CHAMPAGNE} />
      <RoseBloom cx={74} cy={84} r={3.6} />
      <LilyStem cx={32} yBottom={126} h={15} />
      <LilyStem cx={68} yBottom={126} h={15} />
      <SuitGlyph suit="pentacles" cx={50} cy={56} size={2.2} />
    </g>
  );
}

const PIP_LAYOUTS = {
  2: [[50, 44, 1.35], [50, 96, 1.35]],
  3: [[50, 38, 1.15], [32, 92, 1.15], [68, 92, 1.15]],
  4: [[32, 42, 1.05], [68, 42, 1.05], [32, 96, 1.05], [68, 96, 1.05]],
  5: [[30, 38, 0.95], [70, 38, 0.95], [50, 70, 0.95], [30, 102, 0.95], [70, 102, 0.95]],
  6: [[32, 36, 0.9], [68, 36, 0.9], [32, 70, 0.9], [68, 70, 0.9], [32, 104, 0.9], [68, 104, 0.9]],
  7: [[30, 34, 0.85], [70, 34, 0.85], [50, 52, 0.85], [30, 74, 0.85], [70, 74, 0.85], [30, 106, 0.85], [70, 106, 0.85]],
  8: [[32, 30, 0.78], [68, 30, 0.78], [32, 57, 0.78], [68, 57, 0.78], [32, 83, 0.78], [68, 83, 0.78], [32, 110, 0.78], [68, 110, 0.78]],
  9: [[28, 30, 0.74], [72, 30, 0.74], [28, 57, 0.74], [72, 57, 0.74], [50, 70, 0.74], [28, 84, 0.74], [72, 84, 0.74], [28, 110, 0.74], [72, 110, 0.74]],
  10: [[28, 28, 0.7], [72, 28, 0.7], [50, 44, 0.7], [28, 62, 0.7], [72, 62, 0.7], [28, 86, 0.7], [72, 86, 0.7], [50, 96, 0.7], [28, 113, 0.7], [72, 113, 0.7]],
};

function MinorScenicBackdrop({ suit, number }) {
  // Recognizable classic RWS storytelling silhouettes behind pip layouts
  if (suit === 'cups' && number === 3) {
    return (
      <g>
        <path d="M22 126 Q50 100 78 126" fill="none" stroke={SAGE} strokeWidth="1" opacity="0.55" />
        <RoseBloom cx={50} cy={112} r={4.2} />
        <RoseBloom cx={36} cy={118} r={3.2} color={CHAMPAGNE} />
        <RoseBloom cx={64} cy={118} r={3.2} color={CHAMPAGNE} />
      </g>
    );
  }
  if (suit === 'cups' && number === 2) {
    return (
      <g stroke={GOLD} fill="none" opacity="0.72">
        <path d="M50 86 L50 56" strokeWidth="1" />
        <path d="M44 78 Q56 70 44 62 M56 78 Q44 70 56 62" strokeWidth="0.75" />
        <circle cx="50" cy="54" r="3.5" fill={ROSE} stroke="none" />
      </g>
    );
  }
  if (suit === 'swords' && number === 3) {
    return (
      <g>
        {/* Pierced dusty rose heart beneath rain */}
        <path d="M50 96 C26 78 24 50 40 46 C46 45 50 52 50 52 C50 52 54 45 60 46 C76 50 74 78 50 96 Z" fill={ROSE_DEEP} stroke={ROSE} strokeWidth="1.2" opacity="0.9" />
        <g stroke={SILVER} strokeWidth="0.55" opacity="0.45">
          {[18, 28, 38, 62, 72, 82].map((rx) => (
            <line key={rx} x1={rx} y1="16" x2={rx - 6} y2="124" />
          ))}
        </g>
      </g>
    );
  }
  if (suit === 'cups' && number === 10) {
    return (
      <path d="M16 74 A 34 32 0 0 1 84 74" fill="none" stroke={ROSE} strokeWidth="2.5" opacity="0.4" />
    );
  }
  if (suit === 'pentacles' && number === 5) {
    return (
      <g>
        <circle cx="50" cy="40" r="17" fill={GOLD} opacity="0.16" stroke={GOLD} strokeWidth="0.8" />
        <RoseBloom cx={50} cy={40} r={5.5} color={GOLD} />
      </g>
    );
  }
  if (suit === 'swords' && number === 10) {
    return (
      <path d="M9 94 Q50 72 91 94 L91 128 L9 128 Z" fill={GOLD} opacity="0.14" />
    );
  }
  // Default lush dark botanical filigree halo matching suit
  return (
    <g opacity="0.55">
      <ellipse cx="50" cy="70" rx="34" ry="50" fill="none" stroke={GOLD_DIM} strokeWidth="0.6" strokeDasharray="2 3" />
      <FernSprig x={17} y={122} angle={-10} scale={0.78} />
      <FernSprig x={83} y={122} angle={10} scale={0.78} flip />
      <RoseBloom cx={50} cy={18} r={2.8} color={suit === 'cups' ? CHAMPAGNE : ROSE_DEEP} />
      <RoseBloom cx={50} cy={122} r={2.8} color={suit === 'pentacles' ? GOLD : ROSE} />
    </g>
  );
}

function CourtPlate({ suit, number }) {
  const rankMap = { 11: 'PAGE', 12: 'KNIGHT', 13: 'QUEEN', 14: 'KING' };
  const rank = rankMap[number] || 'COURT';

  return (
    <g>
      <ellipse cx="50" cy="64" rx="30" ry="41" fill={BG_DEEP} opacity="0.72" stroke={GOLD} strokeWidth="1" />
      <ellipse cx="50" cy="64" rx="26" ry="36" fill="none" stroke={GOLD_DIM} strokeWidth="0.7" strokeDasharray="3 2" />
      {/* Botanical crest framing cameo */}
      <FernSprig x={22} y={96} angle={-18} scale={0.92} />
      <FernSprig x={78} y={96} angle={18} scale={0.92} flip />
      <RoseBloom cx={28} cy={40} r={3.4} color={suit === 'cups' ? CHAMPAGNE : ROSE} />
      <RoseBloom cx={72} cy={40} r={3.4} color={suit === 'cups' ? CHAMPAGNE : ROSE} />

      {/* Rank Crown / Helm Crest */}
      {number === 14 && (
        <path d="M36 42 L40 29 L46 36 L50 26 L54 36 L60 29 L64 42 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.6" />
      )}
      {number === 13 && (
        <path d="M38 42 L43 31 L50 37 L57 31 L62 42 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.7" />
      )}
      {number === 12 && (
        <path d="M40 42 Q50 24 60 42 L56 44 L44 44 Z" fill={SILVER} stroke={GOLD} strokeWidth="0.7" />
      )}
      {number === 11 && (
        <path d="M41 42 Q50 31 59 42" fill="none" stroke={GOLD} strokeWidth="2" />
      )}

      {/* Signature RWS suit emblem */}
      <SuitGlyph suit={suit} cx={50} cy={68} size={1.72} />

      {/* Dark plaque banner */}
      <rect x="19" y="109" width="62" height="14" rx="2" fill={BG_DEEP} stroke={GOLD} strokeWidth="0.8" />
      <text
        x="50"
        y="119"
        textAnchor="middle"
        fill={CHAMPAGNE}
        fontSize="7.2"
        fontFamily="Cinzel, Georgia, serif"
        letterSpacing="1.8"
        fontWeight="600"
      >
        {rank}
      </text>
    </g>
  );
}

export function CardArtwork({ card, className = 'plate-artwork-svg' }) {
  if (!card) return null;

  const isMajor = card.arcana === 'major';
  const paletteKey = isMajor ? 'major' : card.suit || 'major';
  const [c1, c2, c3] = SUIT_BG[paletteKey];
  const gradId = `bg-${card.id}`;

  return (
    <svg
      className={className}
      viewBox="0 0 100 140"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${card.name} dark botanical RWS illustration`}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="62%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </radialGradient>
      </defs>

      <rect x="1" y="1" width="98" height="138" rx="4" fill={`url(#${gradId})`} stroke={GOLD_DIM} strokeWidth="0.9" />

      {isMajor ? (
        <MajorPlate number={card.number} />
      ) : card.number === 1 ? (
        <AcePlate suit={card.suit} />
      ) : card.number >= 11 ? (
        <CourtPlate suit={card.suit} number={card.number} />
      ) : (
        <g>
          <MinorScenicBackdrop suit={card.suit} number={card.number} />
          {(PIP_LAYOUTS[card.number] || PIP_LAYOUTS[2]).map(([x, y, s], idx) => (
            <SuitGlyph key={idx} suit={card.suit} cx={x} cy={y} size={s} />
          ))}
        </g>
      )}

      <BotanicalFrame accent={GOLD} />
    </svg>
  );
}
