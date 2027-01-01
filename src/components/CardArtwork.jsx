// Heirloom dark feminine botanical Rider-Waite-Smith plates for all 78 cards.
// - All 22 Major Arcana use bespoke full-bleed dark botanical gold-foil illustrations.
// - All 56 Minor Arcana layer gilded RWS scenic emblems, pips, and court medallions
//   over bespoke botanical suit border plates (Wands, Cups, Swords, Pentacles).

const cardModules = import.meta.glob('../assets/cards/*.webp', {
  eager: true,
  import: 'default',
});

function getPlateSrc(key) {
  return cardModules[`../assets/cards/${key}.webp`] || null;
}

const GOLD = '#d7b46d';
const GOLD_DIM = '#8d723f';
const CHAMPAGNE = '#f5e7c4';
const ROSE = '#c6838b';
const ROSE_DEEP = '#7e434b';
const SAGE = '#7e9c7f';
const SILVER = '#cad3d8';
const BG_DEEP = '#110d11';
const WATER = '#4d7179';

function RoseBud({ cx, cy, r = 3.2, color = ROSE }) {
  return (
    <g transform={`translate(${cx},${cy})`}>
      <circle r={r} fill={color} stroke={BG_DEEP} strokeWidth="0.4" />
      <circle r={r * 0.4} fill={CHAMPAGNE} opacity="0.7" />
    </g>
  );
}

function SuitGlyph({ suit, cx, cy, size = 1 }) {
  const s = size;
  if (suit === 'wands') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M-1.5,-13.5 L1.5,-13.5 L1.9,13.5 L-1.9,13.5 Z" fill="#8b6533" stroke={BG_DEEP} strokeWidth="0.6" />
        <line x1="-0.45" y1="-12" x2="-0.45" y2="12" stroke={GOLD} strokeWidth="0.95" opacity="0.85" />
        <line x1="0.8" y1="-10" x2="0.8" y2="10" stroke="#4c3318" strokeWidth="0.5" opacity="0.7" />
        <path d="M-1.2,-4.5 Q-6.5,-8.5 -8.2,-4.2 Q-5.2,-2.2 -1.2,-4.5 Z" fill="#526c53" stroke={GOLD_DIM} strokeWidth="0.45" />
        <path d="M1.2,2.2 Q6.5,-1.5 8.2,2.8 Q5.2,4.6 1.2,2.2 Z" fill="#526c53" stroke={GOLD_DIM} strokeWidth="0.45" />
        <path d="M-1.2,7.2 Q-5.5,4.2 -6.8,7.6 Q-4.5,9.1 -1.2,7.2 Z" fill="#3f5741" stroke={GOLD_DIM} strokeWidth="0.4" />
        <circle cx="0" cy="-13.6" r="2.6" fill={ROSE_DEEP} stroke={GOLD} strokeWidth="0.6" />
        <circle cx="-0.4" cy="-14" r="1.1" fill={ROSE} opacity="0.9" />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M-8.8,-9.5 L8.8,-9.5 C8.2,1.8 4.1,5.2 0,5.2 C-4.1,5.2 -8.2,1.8 -8.8,-9.5 Z" fill="#a88444" stroke={BG_DEEP} strokeWidth="0.7" />
        <path d="M-6.4,-8.2 L6.4,-8.2 C5.8,0.6 2.8,3.2 -0.2,3.2 C-2.8,3.2 -5.4,0.8 -6.4,-8.2 Z" fill={GOLD} opacity="0.65" />
        <path d="M-7,-7.6 L7,-7.6" stroke={CHAMPAGNE} strokeWidth="0.55" opacity="0.75" />
        <path d="M-5.2,-2.8 Q0,1.6 5.2,-2.8" fill="none" stroke={BG_DEEP} strokeWidth="0.65" opacity="0.55" />
        <line x1="0" y1="5.2" x2="0" y2="11.2" stroke={GOLD} strokeWidth="2.1" />
        <circle cx="0" cy="8" r="1.5" fill={GOLD_DIM} stroke={CHAMPAGNE} strokeWidth="0.4" />
        <ellipse cx="0" cy="11.9" rx="6.4" ry="2.1" fill="#8d6c32" stroke={GOLD} strokeWidth="0.5" />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M0,-15.5 L2.9,-9.5 L2.3,5.2 L-2.3,5.2 L-2.9,-9.5 Z" fill="#9ca8ae" stroke={BG_DEEP} strokeWidth="0.55" />
        <path d="M0,-14.8 L2.1,-9.5 L1.6,4.8 L0,4.8 Z" fill={SILVER} opacity="0.88" />
        <line x1="0" y1="-12.5" x2="0" y2="4.5" stroke={BG_DEEP} strokeWidth="0.55" opacity="0.55" />
        <path d="M-8,5.8 Q0,4.1 8,5.8" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="0" y1="5.8" x2="0" y2="12.2" stroke={ROSE_DEEP} strokeWidth="2.3" />
        <circle cx="0" cy="13.4" r="2.2" fill={GOLD_DIM} stroke={GOLD} strokeWidth="0.5" />
      </g>
    );
  }
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <circle cx="0" cy="0" r="11.2" fill="#1b1418" stroke={GOLD} strokeWidth="1.4" />
      <circle cx="0" cy="0" r="8.8" fill="none" stroke={GOLD_DIM} strokeWidth="0.65" strokeDasharray="1.8 1.3" />
      <polygon
        points="0,-8.2 2.2,-2.2 8.2,-2.2 3.3,1.4 5.1,7.3 0,3.6 -5.1,7.3 -3.3,1.4 -8.2,-2.2 -2.2,-2.2"
        fill="#a88444"
        stroke={CHAMPAGNE}
        strokeWidth="0.45"
      />
      <circle cx="0" cy="0.2" r="2.1" fill={BG_DEEP} stroke={GOLD} strokeWidth="0.45" />
    </g>
  );
}

function AceOverlay({ suit }) {
  if (suit === 'wands') {
    return (
      <g>
        <circle cx="50" cy="68" r="24" fill={ROSE_DEEP} opacity="0.16" />
        <line x1="50" y1="30" x2="50" y2="108" stroke={GOLD} strokeWidth="4.4" strokeLinecap="round" />
        <line x1="49" y1="33" x2="49" y2="105" stroke={CHAMPAGNE} strokeWidth="0.85" opacity="0.7" />
        <ellipse cx="42" cy="54" rx="7" ry="2.8" fill={SAGE} transform="rotate(-28 42 54)" />
        <ellipse cx="58" cy="68" rx="7" ry="2.8" fill={SAGE} transform="rotate(28 58 68)" />
        <ellipse cx="42" cy="84" rx="6" ry="2.5" fill={SAGE} transform="rotate(-22 42 84)" />
        <RoseBud cx={50} cy={30} r={5.4} color={ROSE} />
        <RoseBud cx={37} cy={47} r={3.2} color={CHAMPAGNE} />
        <RoseBud cx={63} cy={61} r={3.2} color={ROSE} />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g>
        <circle cx="50" cy="68" r="25" fill={WATER} opacity="0.22" />
        <path d="M36 37 Q45 29 50 38 Q55 29 64 37 Q55 41 50 45 Q45 41 36 37 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.6" />
        <SuitGlyph suit="cups" cx={50} cy={70} size={2.05} />
        {[-10, -5, 0, 5, 10].map((dx, i) => (
          <path key={i} d={`M ${50 + dx * 0.55} 52 Q ${50 + dx * 1.9} 76 ${50 + dx * 2.1} 104`} fill="none" stroke={CHAMPAGNE} strokeWidth="0.8" opacity="0.65" />
        ))}
        <RoseBud cx={34} cy={104} r={3.5} color={ROSE} />
        <RoseBud cx={66} cy={104} r={3.5} color={CHAMPAGNE} />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g>
        <circle cx="50" cy="48" r="18" fill={SILVER} opacity="0.1" />
        <path d="M36 44 L41 33 L50 40 L59 33 L64 44 Z" fill="none" stroke={GOLD} strokeWidth="1.5" />
        <SuitGlyph suit="swords" cx={50} cy={74} size={2.25} />
        <path d="M35 44 Q31 54 36 62 M65 44 Q69 54 64 62" fill="none" stroke={SAGE} strokeWidth="1.6" />
        <RoseBud cx={36} cy={43} r={2.8} color={CHAMPAGNE} />
        <RoseBud cx={64} cy={43} r={2.8} color={CHAMPAGNE} />
      </g>
    );
  }
  return (
    <g>
      <circle cx="50" cy="64" r="24" fill={GOLD} opacity="0.12" />
      <path d="M27 108 L27 80 A 23 23 0 0 1 73 80 L73 108" fill="none" stroke={SAGE} strokeWidth="1.9" />
      <RoseBud cx={28} cy={80} r={3.2} color={ROSE} />
      <RoseBud cx={50} cy={57} r={3} color={CHAMPAGNE} />
      <RoseBud cx={72} cy={80} r={3.2} color={ROSE} />
      <SuitGlyph suit="pentacles" cx={50} cy={72} size={1.95} />
    </g>
  );
}

const PIP_LAYOUTS = {
  2: [[50, 48, 1.25], [50, 92, 1.25]],
  3: [[50, 42, 1.05], [35, 92, 1.05], [65, 92, 1.05]],
  4: [[36, 46, 0.96], [64, 46, 0.96], [36, 94, 0.96], [64, 94, 0.96]],
  5: [[35, 42, 0.88], [65, 42, 0.88], [50, 70, 0.88], [35, 98, 0.88], [65, 98, 0.88]],
  6: [[36, 42, 0.82], [64, 42, 0.82], [36, 70, 0.82], [64, 70, 0.82], [36, 98, 0.82], [64, 98, 0.82]],
  7: [[35, 39, 0.76], [65, 39, 0.76], [50, 56, 0.76], [35, 74, 0.76], [65, 74, 0.76], [35, 101, 0.76], [65, 101, 0.76]],
  8: [[36, 36, 0.72], [64, 36, 0.72], [36, 59, 0.72], [64, 59, 0.72], [36, 81, 0.72], [64, 81, 0.72], [36, 104, 0.72], [64, 104, 0.72]],
  9: [[35, 36, 0.68], [65, 36, 0.68], [35, 59, 0.68], [65, 59, 0.68], [50, 70, 0.68], [35, 81, 0.68], [65, 81, 0.68], [35, 104, 0.68], [65, 104, 0.68]],
  10: [[35, 34, 0.63], [65, 34, 0.63], [50, 48, 0.63], [35, 62, 0.63], [65, 62, 0.63], [35, 80, 0.63], [65, 80, 0.63], [50, 92, 0.63], [35, 106, 0.63], [65, 106, 0.63]],
};

function MinorScenicCue({ suit, number }) {
  if (suit === 'cups' && number === 2) {
    return (
      <g stroke={GOLD} fill="none" opacity="0.72">
        <path d="M50 86 L50 56" strokeWidth="1" />
        <path d="M44 76 Q56 69 44 62 M56 76 Q44 69 56 62" strokeWidth="0.75" />
        <RoseBud cx={50} cy={55} r={3.2} color={ROSE} />
      </g>
    );
  }
  if (suit === 'swords' && number === 3) {
    return (
      <g>
        <path d="M50 96 C29 79 27 52 41 48 C46 47 50 53 50 53 C50 53 54 47 59 48 C73 52 71 79 50 96 Z" fill={ROSE_DEEP} stroke={ROSE} strokeWidth="1.2" opacity="0.92" />
        <g stroke={SILVER} strokeWidth="0.5" opacity="0.45">
          {[28, 38, 62, 72].map((rx) => (
            <line key={rx} x1={rx} y1="26" x2={rx - 5} y2="112" />
          ))}
        </g>
      </g>
    );
  }
  if (suit === 'cups' && number === 10) {
    return <path d="M24 72 A 26 26 0 0 1 76 72" fill="none" stroke={ROSE} strokeWidth="2.1" opacity="0.45" />;
  }
  if (suit === 'pentacles' && number === 5) {
    return (
      <g>
        <circle cx="50" cy="48" r="16" fill={GOLD} opacity="0.18" stroke={GOLD} strokeWidth="0.75" />
        <RoseBud cx={50} cy={48} r={4.5} color={GOLD} />
      </g>
    );
  }
  if (suit === 'swords' && number === 10) {
    return <path d="M20 90 Q50 74 80 90 L80 112 L20 112 Z" fill={GOLD} opacity="0.18" />;
  }
  return null;
}

function CourtOverlay({ suit, number, isReversed = false }) {
  const rankMap = { 11: 'PAGE', 12: 'KNIGHT', 13: 'QUEEN', 14: 'KING' };
  const rank = rankMap[number] || 'COURT';

  return (
    <g>
      {/* Ornate Cameo Medallion */}
      <ellipse cx="50" cy="64" rx="23.5" ry="31.5" fill={BG_DEEP} fillOpacity="0.86" stroke={GOLD} strokeWidth="1.15" />
      <ellipse cx="50" cy="64" rx="20" ry="27.5" fill="none" stroke={GOLD_DIM} strokeWidth="0.6" strokeDasharray="2.5 2" />

      {/* Rank Crown / Crest */}
      {number === 14 && (
        <path d="M38 46 L42 35 L47 41 L50 32 L53 41 L58 35 L62 46 Z" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.55" />
      )}
      {number === 13 && (
        <path d="M40 46 L44 37 L50 42 L56 37 L60 46 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.65" />
      )}
      {number === 12 && (
        <path d="M41 46 Q50 30 59 46 L55 48 L45 48 Z" fill={SILVER} stroke={GOLD} strokeWidth="0.65" />
      )}
      {number === 11 && (
        <path d="M42 46 Q50 37 58 46" fill="none" stroke={GOLD} strokeWidth="1.9" />
      )}

      <SuitGlyph suit={suit} cx={50} cy={68} size={1.5} />

      <g transform={isReversed ? 'rotate(180 50 106.25)' : undefined}>
        <rect x="26" y="100" width="48" height="12.5" rx="2" fill={BG_DEEP} stroke={GOLD} strokeWidth="0.8" />
        <text
          x="50"
          y="109"
          textAnchor="middle"
          fill={CHAMPAGNE}
          fontSize="6.8"
          fontFamily="Cinzel, Georgia, serif"
          letterSpacing="1.6"
          fontWeight="600"
        >
          {rank}
        </text>
      </g>
    </g>
  );
}

export function CardArtwork({
  card,
  className = 'plate-artwork-svg',
  eager = false,
  isReversed = false,
}) {
  if (!card) return null;

  const imgLoading = eager ? 'eager' : 'lazy';
  const imgDecoding = eager ? 'sync' : 'async';
  const altText = card.imagery
    ? `${card.name} — ${card.imagery}`
    : `${card.name} gilded botanical tarot illustration`;

  // Use bespoke full-bleed painted botanical plate whenever present (all 22 Majors + hero Minors!)
  const bespokeSrc = getPlateSrc(card.id);
  if (bespokeSrc) {
    return (
      <div className="card-art-layer">
        <img
          src={bespokeSrc}
          alt={altText}
          className="plate-artwork-img"
          loading={imgLoading}
          decoding={imgDecoding}
        />
      </div>
    );
  }

  const suitSrc = getPlateSrc(`suit-${card.suit || 'wands'}`);

  return (
    <div className="card-art-layer">
      {suitSrc && (
        <img
          src={suitSrc}
          alt=""
          className="plate-artwork-img"
          aria-hidden="true"
          loading={imgLoading}
          decoding={imgDecoding}
        />
      )}
      <svg
        className={`${className} minor-overlay-svg`}
        viewBox="0 0 100 140"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={altText}
      >
        <defs>
          <radialGradient id={`halo-${card.id}`} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#1b141a" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#140f13" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#110d11" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="70" rx="33" ry="48" fill={`url(#halo-${card.id})`} />
        {card.number === 1 ? (
          <AceOverlay suit={card.suit} />
        ) : card.number >= 11 ? (
          <CourtOverlay suit={card.suit} number={card.number} isReversed={isReversed} />
        ) : (
          <g>
            <MinorScenicCue suit={card.suit} number={card.number} />
            {(PIP_LAYOUTS[card.number] || PIP_LAYOUTS[2]).map(([x, y, s], idx) => (
              <SuitGlyph key={idx} suit={card.suit} cx={x} cy={y} size={s} />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
