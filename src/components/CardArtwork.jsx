// Bespoke sepia copperplate woodcut SVG artwork for all 22 Major Arcana and 56 Minor Arcana cards.

const INK = '#2f2318';
const INK_SOFT = '#6e5740';
const GOLD = '#b28b3e';
const GOLD_LIGHT = '#dfca92';
const WASH_WARM = '#eadcc0';
const WASH_SLATE = '#c9d0cc';
const WASH_ROSE = '#dfc5bc';
const WASH_SAGE = '#ccd2bf';

function FrameCorners() {
  return (
    <g stroke={INK_SOFT} strokeWidth="0.7" fill="none" opacity="0.65">
      <path d="M8 18 L8 8 L18 8" />
      <path d="M92 18 L92 8 L82 8" />
      <path d="M8 122 L8 132 L18 132" />
      <path d="M92 122 L92 132 L82 132" />
      <circle cx="11" cy="11" r="1.2" fill={GOLD} stroke="none" />
      <circle cx="89" cy="11" r="1.2" fill={GOLD} stroke="none" />
      <circle cx="11" cy="129" r="1.2" fill={GOLD} stroke="none" />
      <circle cx="89" cy="129" r="1.2" fill={GOLD} stroke="none" />
    </g>
  );
}

function SunRays({ cx = 50, cy = 34, r = 10, count = 12, outer = 20 }) {
  const rays = [];
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    rays.push(
      <line
        key={i}
        x1={cx + Math.cos(a) * (r + 2)}
        y1={cy + Math.sin(a) * (r + 2)}
        x2={cx + Math.cos(a) * (i % 2 === 0 ? outer : outer - 4)}
        y2={cy + Math.sin(a) * (i % 2 === 0 ? outer : outer - 4)}
        stroke={GOLD}
        strokeWidth="1"
      />
    );
  }
  return (
    <g>
      {rays}
      <circle cx={cx} cy={cy} r={r} fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.2" />
    </g>
  );
}

function Crescent({ cx = 50, cy = 40, r = 13, fill = GOLD_LIGHT }) {
  return (
    <path
      d={`M ${cx + r * 0.25} ${cy - r} A ${r} ${r} 0 1 0 ${cx + r * 0.25} ${cy + r} A ${r * 0.72} ${r * 0.85} 0 1 1 ${cx + r * 0.25} ${cy - r} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth="1.2"
    />
  );
}

function Lemniscate({ cx = 50, cy = 26, scale = 1 }) {
  return (
    <path
      d={`M ${cx} ${cy} C ${cx - 8 * scale} ${cy - 7 * scale}, ${cx - 16 * scale} ${cy + 7 * scale}, ${cx} ${cy} C ${cx + 8 * scale} ${cy - 7 * scale}, ${cx + 16 * scale} ${cy + 7 * scale}, ${cx} ${cy}`}
      fill="none"
      stroke={GOLD}
      strokeWidth="1.4"
    />
  );
}

function MajorPlate({ number }) {
  switch (number) {
    case 0: // The Fool: Sun, cliff edge, sprouting wand, rising dog star
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.45" />
          <SunRays cx={73} cy={30} r={9} count={12} outer={18} />
          <path d="M10 112 L42 84 L58 84 L66 130 L10 130 Z" fill="#d8c6a6" stroke={INK} strokeWidth="1.2" />
          <path d="M10 100 Q34 78 58 84" fill="none" stroke={INK_SOFT} strokeWidth="0.8" strokeDasharray="2 2" />
          {/* Traveler silhouette & pack */}
          <line x1="48" y1="84" x2="48" y2="56" stroke={INK} strokeWidth="1.4" />
          <circle cx="48" cy="51" r="4.5" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M48 58 L38 66 L32 54" fill="none" stroke={INK} strokeWidth="1.2" />
          <circle cx="31" cy="52" r="4" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          <path d="M48 60 L58 64 L59 57" fill="none" stroke={INK} strokeWidth="1.2" />
          {/* Rose */}
          <circle cx="60" cy="54" r="3" fill="#faf5e8" stroke={INK} strokeWidth="0.9" />
          {/* Small dog silhouette at heels */}
          <ellipse cx="32" cy="96" rx="5" ry="3" fill="#faf5e8" stroke={INK} strokeWidth="1" />
          <circle cx="36" cy="92" r="2.2" fill="#faf5e8" stroke={INK} strokeWidth="0.9" />
          <path d="M27 96 L24 92 M29 99 L29 103 M35 99 L36 103" stroke={INK} strokeWidth="0.9" />
        </g>
      );
    case 1: // The Magician: Infinity, altar table with 4 tools
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.45" />
          <Lemniscate cx={50} cy={27} scale={1.1} />
          <circle cx="50" cy="46" r="6" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M36 86 L42 56 L58 56 L64 86" fill={WASH_ROSE} stroke={INK} strokeWidth="1.2" />
          <path d="M42 56 L29 38" stroke={INK} strokeWidth="1.3" />
          <line x1="29" y1="30" x2="29" y2="42" stroke={GOLD} strokeWidth="2.1" />
          <path d="M58 56 L70 76" stroke={INK} strokeWidth="1.3" />
          {/* Altar table */}
          <rect x="20" y="86" width="60" height="28" fill="#e2d1b2" stroke={INK} strokeWidth="1.2" />
          <line x1="20" y1="92" x2="80" y2="92" stroke={INK_SOFT} strokeWidth="0.9" />
          {/* 4 Elemental symbols */}
          <line x1="30" y1="84" x2="30" y2="75" stroke={GOLD} strokeWidth="1.8" />
          <path d="M40 77 Q43 85 46 77 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="0.9" />
          <line x1="57" y1="84" x2="57" y2="73" stroke={INK} strokeWidth="1.2" />
          <line x1="53" y1="80" x2="61" y2="80" stroke={INK} strokeWidth="1.1" />
          <circle cx="70" cy="80" r="4.5" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 2: // High Priestess: Twin pillars, veil, crescent moon
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.48" />
          {/* Black & White Pillars */}
          <rect x="16" y="20" width="12" height="98" fill={INK} stroke={INK} strokeWidth="1" />
          <text x="22" y="42" textAnchor="middle" fill="#faf5e8" fontSize="9" fontFamily="Cinzel">B</text>
          <rect x="72" y="20" width="12" height="98" fill="#faf5e8" stroke={INK} strokeWidth="1.1" />
          <text x="78" y="42" textAnchor="middle" fill={INK} fontSize="9" fontFamily="Cinzel">J</text>
          {/* Draped veil */}
          <path d="M28 32 Q50 48 72 32 L72 98 L28 98 Z" fill="#dcd2bd" stroke={INK_SOFT} strokeWidth="0.8" />
          {/* Solar-lunar crown & figure */}
          <circle cx="50" cy="48" r="5" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          <path d="M41 44 A 9 9 0 0 0 59 44" fill="none" stroke={GOLD} strokeWidth="1.2" />
          <path d="M36 108 L44 64 L56 64 L64 108 Z" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          {/* Cross emblem */}
          <line x1="50" y1="68" x2="50" y2="86" stroke={INK} strokeWidth="1.2" />
          <line x1="43" y1="76" x2="57" y2="76" stroke={INK} strokeWidth="1.2" />
          <Crescent cx={50} cy={116} r={8} />
        </g>
      );
    case 3: // The Empress: 12 stars, wheat field, Venus shield
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SAGE} opacity="0.45" />
          {/* Crown arc with stars */}
          <path d="M26 42 A 24 24 0 0 1 74 42" fill="none" stroke={GOLD} strokeWidth="0.9" strokeDasharray="1 3" />
          {[29, 36, 44, 56, 64, 71].map((sx, idx) => (
            <circle key={idx} cx={sx} cy={28 + Math.abs(idx - 2.5) * 4.5} r="1.8" fill={GOLD} />
          ))}
          <circle cx="50" cy="22" r="2.2" fill={GOLD} />
          {/* Empress bust / throne */}
          <circle cx="50" cy="48" r="7" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M31 102 L40 60 L60 60 L69 102 Z" fill={WASH_WARM} stroke={INK} strokeWidth="1.2" />
          {/* Heart shield with Venus */}
          <path d="M62 84 C52 84 52 100 62 108 C72 100 72 84 62 84 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
          <circle cx="62" cy="92" r="3" fill="none" stroke={INK} strokeWidth="1" />
          <path d="M62 95 L62 101 M59.5 98.5 L64.5 98.5" stroke={INK} strokeWidth="1" />
          {/* Golden wheat stalks */}
          {[18, 24, 30, 74, 80].map((wx, i) => (
            <g key={i} stroke={GOLD} strokeWidth="1.1">
              <line x1={wx} y1="126" x2={wx + (i % 2 === 0 ? -3 : 3)} y2="96" />
              <ellipse cx={wx + (i % 2 === 0 ? -3 : 3)} cy="94" rx="2" ry="4" fill={GOLD_LIGHT} />
            </g>
          ))}
        </g>
      );
    case 4: // The Emperor: Stark peaks, stone throne, ankh scepter & orb
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_ROSE} opacity="0.48" />
          {/* Mountains */}
          <path d="M10 92 L28 46 L46 84 L68 38 L90 88 L90 126 L10 126 Z" fill="#d3bfad" stroke={INK} strokeWidth="1.1" />
          {/* Stone Throne */}
          <rect x="27" y="38" width="46" height="74" fill="#c9baa4" stroke={INK} strokeWidth="1.4" />
          <circle cx="29" cy="40" r="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          <circle cx="71" cy="40" r="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          {/* Ruler emblem */}
          <path d="M40 38 L45 27 L50 33 L55 27 L60 38 Z" fill={GOLD} stroke={INK} strokeWidth="1" />
          <circle cx="50" cy="48" r="6" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          {/* Ankh scepter */}
          <ellipse cx="36" cy="68" rx="3.2" ry="4.5" fill="none" stroke={GOLD} strokeWidth="1.4" />
          <line x1="36" y1="73" x2="36" y2="98" stroke={GOLD} strokeWidth="1.6" />
          <line x1="31" y1="78" x2="41" y2="78" stroke={GOLD} strokeWidth="1.4" />
          {/* Golden Orb */}
          <circle cx="64" cy="79" r="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.2" />
          <line x1="64" y1="73" x2="64" y2="85" stroke={INK} strokeWidth="0.8" />
          <line x1="58" y1="79" x2="70" y2="79" stroke={INK} strokeWidth="0.8" />
        </g>
      );
    case 5: // The Hierophant: Archway, triple crown, crossed keys
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.5" />
          <rect x="18" y="18" width="10" height="106" fill="#d5c6ac" stroke={INK} strokeWidth="1.1" />
          <rect x="72" y="18" width="10" height="106" fill="#d5c6ac" stroke={INK} strokeWidth="1.1" />
          <path d="M28 40 A 22 22 0 0 1 72 40" fill="none" stroke={INK} strokeWidth="1.1" />
          {/* Triple crown & papal staff */}
          <rect x="44" y="22" width="12" height="18" rx="4" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
          <line x1="42" y1="28" x2="58" y2="28" stroke={INK} strokeWidth="1" />
          <line x1="42" y1="34" x2="58" y2="34" stroke={INK} strokeWidth="1" />
          <line x1="35" y1="32" x2="35" y2="96" stroke={GOLD} strokeWidth="1.8" />
          <line x1="30" y1="38" x2="40" y2="38" stroke={GOLD} strokeWidth="1.3" />
          <line x1="29" y1="45" x2="41" y2="45" stroke={GOLD} strokeWidth="1.3" />
          <line x1="31" y1="52" x2="39" y2="52" stroke={GOLD} strokeWidth="1.3" />
          {/* Crossed keys */}
          <g stroke={GOLD} strokeWidth="1.8" fill="none">
            <line x1="38" y1="112" x2="64" y2="88" />
            <line x1="62" y1="112" x2="36" y2="88" />
            <circle cx="36" cy="114" r="4" />
            <circle cx="64" cy="114" r="4" />
          </g>
        </g>
      );
    case 6: // The Lovers: Radiant sun angel, twin sacred trees, joined ring
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.48" />
          <SunRays cx={50} cy={30} r={9} count={14} outer={21} />
          <path d="M50 38 C32 42 22 50 18 62 C30 56 38 56 50 54 C62 56 70 56 82 62 C78 50 68 42 50 38 Z" fill="#e6d6b5" stroke={INK} strokeWidth="1" />
          {/* Twin Figures */}
          <circle cx="35" cy="76" r="5" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M27 118 L31 84 L39 84 L43 118" fill={WASH_ROSE} stroke={INK} strokeWidth="1.1" />
          <circle cx="65" cy="76" r="5" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M57 118 L61 84 L69 84 L73 118" fill={WASH_SLATE} stroke={INK} strokeWidth="1.1" />
          {/* Mountain & unity heart */}
          <path d="M40 118 L50 96 L60 118 Z" fill="#d5c1a0" stroke={INK} strokeWidth="1" />
          <path d="M50 88 C44 82 44 76 50 80 C56 76 56 82 50 88 Z" fill={GOLD} stroke={INK} strokeWidth="0.9" />
        </g>
      );
    case 7: // The Chariot: Starry canopy, twin pillars, wheel & opposing sphinxes
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.45" />
          {/* Canopy */}
          <rect x="24" y="20" width="52" height="18" fill={INK} stroke={GOLD} strokeWidth="1" />
          {[32, 41, 50, 59, 68].map((x) => (
            <circle key={x} cx={x} cy="29" r="1.5" fill={GOLD_LIGHT} />
          ))}
          <line x1="26" y1="38" x2="26" y2="74" stroke={INK} strokeWidth="1.4" />
          <line x1="74" y1="38" x2="74" y2="74" stroke={INK} strokeWidth="1.4" />
          {/* Chariot body */}
          <rect x="26" y="64" width="48" height="32" fill={WASH_WARM} stroke={INK} strokeWidth="1.3" />
          <circle cx="50" cy="80" r="8" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
          <path d="M37 80 Q50 70 63 80" fill="none" stroke={GOLD} strokeWidth="1.2" />
          {/* Wheels */}
          <circle cx="23" cy="96" r="9" fill="#faf5e8" stroke={INK} strokeWidth="1.3" />
          <circle cx="77" cy="96" r="9" fill="#faf5e8" stroke={INK} strokeWidth="1.3" />
          {/* Twin Sphinxes */}
          <rect x="16" y="106" width="26" height="14" rx="4" fill={INK} />
          <rect x="58" y="106" width="26" height="14" rx="4" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
        </g>
      );
    case 8: // Strength: Infinity, serene crown, lion profile
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.5" />
          <Lemniscate cx={50} cy={26} scale={1.15} />
          <circle cx="50" cy="48" r="7" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M38 112 L42 60 L58 60 L62 112" fill="#faf5e8" stroke={INK} strokeWidth="1.1" />
          {/* Noble Lion face */}
          <circle cx="50" cy="88" r="19" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.3" />
          <circle cx="50" cy="88" r="13" fill="#e9cfa0" stroke={INK} strokeWidth="1" />
          <path d="M44 85 L46 85 M54 85 L56 85 M46 93 Q50 97 54 93" stroke={INK} strokeWidth="1.2" fill="none" />
          <path d="M48 89 L52 89 L50 92 Z" fill={INK} />
          {/* Floral garland */}
          <path d="M32 62 Q50 72 68 62" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 2" />
        </g>
      );
    case 9: // The Hermit: Mountain peak, hood, staff, glowing star lantern
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.5" />
          <path d="M10 124 L36 86 L62 96 L90 124 Z" fill="#c7baa2" stroke={INK} strokeWidth="1.2" />
          {/* Hooded figure */}
          <path d="M40 108 L46 42 Q54 34 62 46 L68 108 Z" fill="#dfd5c2" stroke={INK} strokeWidth="1.3" />
          <path d="M46 46 Q52 40 58 46" fill={INK} opacity="0.2" />
          {/* Staff */}
          <line x1="66" y1="48" x2="72" y2="116" stroke={INK} strokeWidth="1.7" />
          {/* Lantern */}
          <line x1="46" y1="54" x2="29" y2="54" stroke={INK} strokeWidth="1.2" />
          <circle cx="29" cy="64" r="13" fill={GOLD_LIGHT} opacity="0.55" />
          <rect x="23" y="56" width="12" height="16" rx="2" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <polygon points="29,59 31,64 34,64 31,66 32,69 29,67 26,69 27,66 24,64 27,64" fill={GOLD} />
        </g>
      );
    case 10: // Wheel of Fortune: Grand ornate wheel & corner spokes
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.48" />
          {/* Corner stars */}
          {[[22, 24], [78, 24], [22, 116], [78, 116]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5" fill={GOLD_LIGHT} stroke={INK_SOFT} strokeWidth="0.9" />
          ))}
          <circle cx="50" cy="70" r="30" fill="#faf5e8" stroke={INK} strokeWidth="1.6" />
          <circle cx="50" cy="70" r="22" fill={GOLD_LIGHT} opacity="0.45" stroke={GOLD} strokeWidth="1.1" />
          <circle cx="50" cy="70" r="9" fill={WASH_WARM} stroke={INK} strokeWidth="1.2" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={50 + Math.cos((deg * Math.PI) / 180) * -28}
              y1={70 + Math.sin((deg * Math.PI) / 180) * -28}
              x2={50 + Math.cos((deg * Math.PI) / 180) * 28}
              y2={70 + Math.sin((deg * Math.PI) / 180) * 28}
              stroke={INK}
              strokeWidth="1.1"
            />
          ))}
          <path d="M44 36 L50 28 L56 36 Z" fill={GOLD} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 11: // Justice: Upright sword & evenly balanced scales
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_ROSE} opacity="0.42" />
          <rect x="14" y="18" width="9" height="106" fill="#d5c6ac" stroke={INK} strokeWidth="1" />
          <rect x="77" y="18" width="9" height="106" fill="#d5c6ac" stroke={INK} strokeWidth="1" />
          {/* Upright sword */}
          <line x1="50" y1="20" x2="50" y2="112" stroke={INK} strokeWidth="2.4" />
          <path d="M47 28 L50 18 L53 28 Z" fill="#faf5e8" stroke={INK} strokeWidth="1" />
          <line x1="36" y1="84" x2="64" y2="84" stroke={GOLD} strokeWidth="2.4" />
          <circle cx="50" cy="94" r="3" fill={GOLD} stroke={INK} strokeWidth="0.9" />
          {/* Balanced Scales */}
          <line x1="25" y1="54" x2="75" y2="54" stroke={GOLD} strokeWidth="2" />
          <path d="M27 54 L20 74 L34 74 Z" fill="none" stroke={INK} strokeWidth="1" />
          <path d="M20 74 A 7 4 0 0 0 34 74 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          <path d="M73 54 L66 74 L80 74 Z" fill="none" stroke={INK} strokeWidth="1" />
          <path d="M66 74 A 7 4 0 0 0 80 74 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 12: // The Hanged Man: Living T-beam, inverted haloed silhouette
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.45" />
          {/* Living T-cross */}
          <rect x="20" y="24" width="60" height="8" rx="2" fill="#b79b75" stroke={INK} strokeWidth="1.2" />
          <line x1="50" y1="32" x2="50" y2="58" stroke={INK} strokeWidth="1.4" />
          {/* Figure inverted */}
          <circle cx="50" cy="96" r="14" fill={GOLD_LIGHT} opacity="0.7" stroke={GOLD} strokeWidth="1.1" />
          <circle cx="50" cy="96" r="5.5" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <line x1="50" y1="56" x2="50" y2="90" stroke={INK} strokeWidth="1.8" />
          <path d="M50 56 L66 64 L50 74" fill="none" stroke={INK} strokeWidth="1.6" />
          <path d="M40 84 L50 76 L60 84" fill="none" stroke={INK} strokeWidth="1.3" />
          {/* Leaves sprouting */}
          <ellipse cx="18" cy="22" rx="4" ry="2" fill={WASH_SAGE} stroke={INK} strokeWidth="0.9" />
          <ellipse cx="82" cy="22" rx="4" ry="2" fill={WASH_SAGE} stroke={INK} strokeWidth="0.9" />
        </g>
      );
    case 13: // Death: Dark rose banner & rising dawn sun between twin towers
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.4" />
          {/* Rising sun between distant towers */}
          <SunRays cx={50} cy={104} r={10} count={10} outer={20} />
          <rect x="18" y="80" width="14" height="44" fill="#c9baa4" stroke={INK} strokeWidth="1.1" />
          <rect x="68" y="80" width="14" height="44" fill="#c9baa4" stroke={INK} strokeWidth="1.1" />
          {/* Mystic Rose Banner */}
          <line x1="36" y1="18" x2="36" y2="98" stroke={INK} strokeWidth="1.6" />
          <rect x="36" y="22" width="40" height="34" fill={INK} stroke={INK} strokeWidth="1" />
          <circle cx="56" cy="39" r="10" fill="none" stroke="#faf5e8" strokeWidth="1.1" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx={56 + Math.cos((deg * Math.PI) / 180) * 6}
              cy={39 + Math.sin((deg * Math.PI) / 180) * 6}
              r="3.2"
              fill="#faf5e8"
              opacity="0.92"
            />
          ))}
          <circle cx="56" cy="39" r="2.2" fill={GOLD} />
        </g>
      );
    case 14: // Temperance: Twin pouring goblets, angel wings & sunlit path
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.48" />
          {/* Wing curves */}
          <path d="M50 38 C28 30 16 44 18 66 C30 56 42 52 50 48 C58 52 70 56 82 66 C84 44 72 30 50 38 Z" fill="#efe2ca" stroke={INK} strokeWidth="1.1" />
          <circle cx="50" cy="30" r="8" fill={GOLD_LIGHT} opacity="0.7" />
          {/* Twin golden cups pouring water */}
          <path d="M26 66 L36 66 L33 78 L29 78 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
          <path d="M64 84 L74 84 L71 96 L67 96 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
          <path d="M35 72 Q52 72 67 88" fill="none" stroke="#5b7d85" strokeWidth="2.2" />
          {/* Pool at base */}
          <ellipse cx="50" cy="114" rx="34" ry="8" fill={WASH_SLATE} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 15: // The Devil: Inverted pentagram, chains & torch
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill="#d8cab4" opacity="0.7" />
          {/* Pedestal */}
          <rect x="28" y="68" width="44" height="52" fill={INK} opacity="0.88" stroke={INK} strokeWidth="1.2" />
          {/* Inverted Pentagram */}
          <polygon
            points="50,52 43,31 61,44 39,44 57,31"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.3"
          />
          <circle cx="50" cy="40" r="14" fill="none" stroke={INK_SOFT} strokeWidth="0.9" />
          {/* Loose chains */}
          <circle cx="50" cy="84" r="4" fill={GOLD} stroke={INK} strokeWidth="0.9" />
          <path d="M47 87 Q30 98 24 114" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M53 87 Q70 98 76 114" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Loose collars */}
          <ellipse cx="24" cy="116" rx="8" ry="5" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <ellipse cx="76" cy="116" rx="8" ry="5" fill="none" stroke={GOLD_LIGHT} strokeWidth="1.6" />
        </g>
      );
    case 16: // The Tower: Lightning bolt shattering golden crown on spire
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill="#cbc2b2" opacity="0.78" />
          <rect x="34" y="42" width="32" height="82" fill="#b7a48a" stroke={INK} strokeWidth="1.4" />
          <rect x="44" y="62" width="12" height="14" rx="5" fill={INK} />
          <rect x="44" y="90" width="12" height="14" rx="5" fill={INK} />
          {/* Tilted shattered crown */}
          <path d="M36 30 L42 20 L48 28 L55 18 L64 31 Z" fill={GOLD} stroke={INK} strokeWidth="1.2" transform="rotate(18 52 25)" />
          {/* Jagged lightning */}
          <path d="M16 14 L38 36 L29 40 L54 58" fill="none" stroke="#f7e49c" strokeWidth="3.2" />
          <path d="M16 14 L38 36 L29 40 L54 58" fill="none" stroke={INK} strokeWidth="0.9" />
          {/* Falling sparks */}
          {[22, 74, 80, 28, 70].map((sx, i) => (
            <circle key={i} cx={sx} cy={52 + i * 11} r="2" fill={GOLD} />
          ))}
        </g>
      );
    case 17: // The Star: Great 8-point star, 7 smaller stars, twin streams
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.52" />
          {/* Great eight-pointed star */}
          <g transform="translate(50,38)">
            <polygon points="0,-16 3.5,-3.5 16,0 3.5,3.5 0,16 -3.5,3.5 -16,0 -3.5,-3.5" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
            <polygon points="0,-11 2.8,-2.8 11,0 2.8,2.8 0,11 -2.8,2.8 -11,0 -2.8,-2.8" fill={GOLD} transform="rotate(45)" />
          </g>
          {/* Seven smaller stars */}
          {[[22, 26], [32, 18], [68, 18], [78, 26], [24, 52], [76, 52], [50, 14]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.2" fill={GOLD_LIGHT} stroke={INK} strokeWidth="0.6" />
          ))}
          {/* Water pool & poured arcs */}
          <path d="M10 100 Q50 92 90 100 L90 128 L10 128 Z" fill={WASH_SLATE} stroke={INK} strokeWidth="1" />
          <path d="M40 78 Q30 92 26 112" fill="none" stroke={INK_SOFT} strokeWidth="1.3" />
          <path d="M60 78 Q70 92 74 112" fill="none" stroke={INK_SOFT} strokeWidth="1.3" />
          <ellipse cx="40" cy="76" rx="4" ry="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
          <ellipse cx="60" cy="76" rx="4" ry="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 18: // The Moon: Full/crescent moon, twin towers, winding road
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SLATE} opacity="0.58" />
          <circle cx="50" cy="36" r="16" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.2" />
          <Crescent cx={50} cy={36} r={11} fill="#faf5e8" />
          {/* Twin towers */}
          <rect x="14" y="64" width="16" height="40" fill="#c7baa2" stroke={INK} strokeWidth="1.1" />
          <rect x="70" y="64" width="16" height="40" fill="#c7baa2" stroke={INK} strokeWidth="1.1" />
          {/* Winding road */}
          <path d="M46 58 Q58 76 42 94 Q32 108 56 124" fill="none" stroke="#faf5e8" strokeWidth="9" opacity="0.7" />
          <path d="M46 58 Q58 76 42 94 Q32 108 56 124" fill="none" stroke={INK_SOFT} strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Water pool at base */}
          <path d="M10 112 Q50 106 90 112 L90 128 L10 128 Z" fill="#9fb0b5" opacity="0.55" stroke={INK} strokeWidth="0.9" />
        </g>
      );
    case 19: // The Sun: Giant smiling radiant sun & golden sunflowers
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.62" />
          <SunRays cx={50} cy={44} r={16} count={16} outer={32} />
          <circle cx="44" cy="42" r="1.4" fill={INK} />
          <circle cx="56" cy="42" r="1.4" fill={INK} />
          <path d="M44 49 Q50 54 56 49" fill="none" stroke={INK} strokeWidth="1.1" />
          {/* Wall & Sunflowers */}
          <rect x="10" y="88" width="80" height="38" fill="#dfd0b2" stroke={INK} strokeWidth="1.1" />
          {[22, 40, 60, 78].map((fx, i) => (
            <g key={i}>
              <line x1={fx} y1="126" x2={fx} y2="86" stroke="#53684b" strokeWidth="1.8" />
              <circle cx={fx} cy="84" r="7" fill={GOLD} stroke={INK} strokeWidth="0.9" />
              <circle cx={fx} cy="84" r="3.2" fill={INK} />
            </g>
          ))}
        </g>
      );
    case 20: // Judgement: Golden trumpet, crimson banner, rising rays
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_WARM} opacity="0.5" />
          {/* Trumpet & rays */}
          {[20, 32, 44, 56, 68, 80].map((x) => (
            <line key={x} x1="50" y1="22" x2={x} y2="86" stroke={GOLD} strokeWidth="0.8" opacity="0.65" />
          ))}
          <path d="M30 28 L72 48 L66 56 L26 32 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.2" />
          {/* Cross banner */}
          <rect x="42" y="42" width="18" height="22" fill="#faf5e8" stroke={INK} strokeWidth="1.1" />
          <line x1="51" y1="45" x2="51" y2="61" stroke="#8b342e" strokeWidth="2.4" />
          <line x1="45" y1="53" x2="57" y2="53" stroke="#8b342e" strokeWidth="2.4" />
          {/* Rising figures */}
          {[28, 50, 72].map((rx, i) => (
            <g key={i}>
              <circle cx={rx} cy={96 - (i === 1 ? 6 : 0)} r="4" fill="#faf5e8" stroke={INK} strokeWidth="1.1" />
              <path d={`M${rx - 8} 88 L${rx} ${104 - (i === 1 ? 6 : 0)} L${rx + 8} 88`} fill="none" stroke={INK} strokeWidth="1.2" />
              <rect x={rx - 7} y="108" width="14" height="16" fill="#d3c2a4" stroke={INK} strokeWidth="1" />
            </g>
          ))}
        </g>
      );
    case 21: // The World: Oval laurel wreath, ribbons, 4 corner guardians
    default:
      return (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={WASH_SAGE} opacity="0.48" />
          {/* Four corner emblems */}
          {[[20, 22], [80, 22], [20, 118], [80, 118]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6" fill={GOLD_LIGHT} stroke={INK} strokeWidth="0.9" />
          ))}
          {/* Great Laurel Wreath */}
          <ellipse cx="50" cy="70" rx="26" ry="38" fill="none" stroke="#53684b" strokeWidth="5.5" />
          <ellipse cx="50" cy="70" rx="26" ry="38" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="4 3" />
          <path d="M40 33 L50 28 L60 33 M40 107 L50 112 L60 107" fill="none" stroke={GOLD} strokeWidth="2.2" />
          {/* Centered dancing figure motif */}
          <circle cx="50" cy="52" r="5" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
          <path d="M42 64 L58 64 L50 86 Z" fill={WASH_ROSE} stroke={INK} strokeWidth="1.1" />
          <line x1="36" y1="60" x2="46" y2="66" stroke={INK} strokeWidth="1.2" />
          <line x1="64" y1="60" x2="54" y2="66" stroke={INK} strokeWidth="1.2" />
          <line x1="35" y1="54" x2="35" y2="66" stroke={GOLD} strokeWidth="1.8" />
          <line x1="65" y1="54" x2="65" y2="66" stroke={GOLD} strokeWidth="1.8" />
        </g>
      );
  }
}

function SuitGlyph({ suit, cx, cy, size = 1 }) {
  const s = size;
  if (suit === 'wands') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#6f4e28" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="-3.5" cy="-4" rx="3" ry="1.5" fill="#5e734e" stroke={INK} strokeWidth="0.6" transform="rotate(-28 -3.5 -4)" />
        <ellipse cx="3.5" cy="2" rx="3" ry="1.5" fill="#5e734e" stroke={INK} strokeWidth="0.6" transform="rotate(28 3.5 2)" />
        <circle cx="0" cy="-12" r="2.2" fill={GOLD} stroke={INK} strokeWidth="0.6" />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M-8,-9 L8,-9 C7.5,2 3.5,5 0,5 C-3.5,5 -7.5,2 -8,-9 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
        <line x1="0" y1="5" x2="0" y2="11" stroke={INK} strokeWidth="1.8" />
        <ellipse cx="0" cy="11.5" rx="5.5" ry="1.8" fill={GOLD} stroke={INK} strokeWidth="0.9" />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M0,-14 L2.6,-9 L2.2,5 L-2.2,5 L-2.6,-9 Z" fill="#dce2e0" stroke={INK} strokeWidth="1" />
        <line x1="-6.5" y1="5.5" x2="6.5" y2="5.5" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="0" y1="5.5" x2="0" y2="12" stroke="#5b3f28" strokeWidth="2.2" />
        <circle cx="0" cy="12.8" r="1.9" fill={GOLD} stroke={INK} strokeWidth="0.6" />
      </g>
    );
  }
  // pentacles
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <circle cx="0" cy="0" r="10.2" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1.1" />
      <polygon
        points="0,-7.8 2.2,-2.2 8,-2.2 3.2,1.4 4.9,7 0,3.5 -4.9,7 -3.2,1.4 -8,-2.2 -2.2,-2.2"
        fill={GOLD}
        stroke={INK}
        strokeWidth="0.7"
      />
    </g>
  );
}

const PIP_LAYOUTS = {
  1: [[50, 70, 2.0]],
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

function CourtPlate({ suit, number }) {
  const rankMap = { 11: 'PAGE', 12: 'KNIGHT', 13: 'QUEEN', 14: 'KING' };
  const rank = rankMap[number] || 'COURT';
  const wash =
    suit === 'wands' ? WASH_ROSE : suit === 'cups' ? WASH_SLATE : suit === 'swords' ? '#dbe0dc' : WASH_SAGE;

  return (
    <g>
      <rect x="10" y="10" width="80" height="120" fill={wash} opacity="0.52" />
      <ellipse cx="50" cy="64" rx="28" ry="38" fill="#faf5e8" stroke={INK} strokeWidth="1.2" />
      <ellipse cx="50" cy="64" rx="24" ry="34" fill="none" stroke={GOLD} strokeWidth="0.9" strokeDasharray="3 2" />
      {/* Crown/Helm Crest */}
      {number === 14 && (
        <path d="M36 42 L40 31 L46 37 L50 28 L54 37 L60 31 L64 42 Z" fill={GOLD} stroke={INK} strokeWidth="1" />
      )}
      {number === 13 && (
        <path d="M38 42 L43 32 L50 38 L57 32 L62 42 Z" fill={GOLD_LIGHT} stroke={INK} strokeWidth="1" />
      )}
      {number === 12 && (
        <path d="M40 42 Q50 26 60 42 L56 44 L44 44 Z" fill="#c7b8a1" stroke={INK} strokeWidth="1" />
      )}
      {number === 11 && (
        <path d="M41 42 Q50 32 59 42" fill="none" stroke={GOLD} strokeWidth="2.2" />
      )}
      <SuitGlyph suit={suit} cx={50} cy={68} size={1.65} />
      <rect x="20" y="108" width="60" height="14" rx="2" fill="#efe3c9" stroke={INK} strokeWidth="0.9" />
      <text
        x="50"
        y="118.2"
        textAnchor="middle"
        fill={INK}
        fontSize="7.4"
        fontFamily="Cinzel, Georgia, serif"
        letterSpacing="1.6"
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
  const suitWash =
    card.suit === 'wands'
      ? WASH_ROSE
      : card.suit === 'cups'
        ? WASH_SLATE
        : card.suit === 'swords'
          ? '#dde2de'
          : WASH_SAGE;

  return (
    <svg
      className={className}
      viewBox="0 0 100 140"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${card.name} engraving illustration`}
    >
      <rect x="2" y="2" width="96" height="136" rx="3" fill="#faf4e6" stroke={INK_SOFT} strokeWidth="0.9" />
      {isMajor ? (
        <MajorPlate number={card.number} />
      ) : card.number >= 11 ? (
        <CourtPlate suit={card.suit} number={card.number} />
      ) : (
        <g>
          <rect x="10" y="10" width="80" height="120" fill={suitWash} opacity="0.34" />
          <ellipse cx="50" cy="70" rx="33" ry="50" fill="none" stroke={GOLD} strokeWidth="0.6" opacity="0.45" />
          {(PIP_LAYOUTS[card.number] || PIP_LAYOUTS[1]).map(([x, y, s], idx) => (
            <SuitGlyph key={idx} suit={card.suit} cx={x} cy={y} size={s} />
          ))}
        </g>
      )}
      <FrameCorners />
    </svg>
  );
}
