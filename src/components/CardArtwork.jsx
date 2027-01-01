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
        <line x1="0" y1="-13" x2="0" y2="13" stroke={GOLD} strokeWidth="2.8" strokeLinecap="round" />
        <line x1="-0.6" y1="-11" x2="-0.6" y2="11" stroke={CHAMPAGNE} strokeWidth="0.65" opacity="0.7" />
        <ellipse cx="-4.2" cy="-4.5" rx="3.4" ry="1.5" fill={SAGE} stroke={BG_DEEP} strokeWidth="0.45" transform="rotate(-30 -4.2 -4.5)" />
        <ellipse cx="4.2" cy="2.5" rx="3.4" ry="1.5" fill={SAGE} stroke={BG_DEEP} strokeWidth="0.45" transform="rotate(30 4.2 2.5)" />
        <ellipse cx="-3.6" cy="6.5" rx="2.6" ry="1.2" fill={SAGE} stroke={BG_DEEP} strokeWidth="0.4" transform="rotate(-24 -3.6 6.5)" />
        <circle cx="0" cy="-13" r="2.4" fill={ROSE} stroke={CHAMPAGNE} strokeWidth="0.55" />
      </g>
    );
  }
  if (suit === 'cups') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M-8.5,-9.5 L8.5,-9.5 C8,2 3.8,5.2 0,5.2 C-3.8,5.2 -8,2 -8.5,-9.5 Z" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.95" />
        <path d="M-6.2,-7.8 L6.2,-7.8" stroke={GOLD_DIM} strokeWidth="0.6" />
        <path d="M-5.5,-3 Q0,1.5 5.5,-3" fill="none" stroke={GOLD_DIM} strokeWidth="0.6" opacity="0.7" />
        <line x1="0" y1="5.2" x2="0" y2="11.2" stroke={GOLD} strokeWidth="1.9" />
        <circle cx="0" cy="8" r="1.4" fill={CHAMPAGNE} stroke={GOLD} strokeWidth="0.45" />
        <ellipse cx="0" cy="11.8" rx="6" ry="1.9" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.4" />
      </g>
    );
  }
  if (suit === 'swords') {
    return (
      <g transform={`translate(${cx},${cy}) scale(${s})`}>
        <path d="M0,-15 L2.7,-9.5 L2.2,5 L-2.2,5 L-2.7,-9.5 Z" fill={SILVER} stroke={CHAMPAGNE} strokeWidth="0.45" />
        <line x1="0" y1="-12" x2="0" y2="4.5" stroke={BG_DEEP} strokeWidth="0.5" opacity="0.55" />
        <path d="M-7.5,5.5 Q0,4 7.5,5.5" fill="none" stroke={GOLD} strokeWidth="2.3" strokeLinecap="round" />
        <line x1="0" y1="5.5" x2="0" y2="12.2" stroke={ROSE_DEEP} strokeWidth="2.2" />
        <circle cx="0" cy="13.2" r="2.1" fill={GOLD} stroke={CHAMPAGNE} strokeWidth="0.4" />
      </g>
    );
  }
  return (
    <g transform={`translate(${cx},${cy}) scale(${s})`}>
      <circle cx="0" cy="0" r="10.8" fill={BG_DEEP} stroke={GOLD} strokeWidth="1.3" />
      <circle cx="0" cy="0" r="8.8" fill="none" stroke={GOLD_DIM} strokeWidth="0.55" strokeDasharray="1.8 1.4" />
      <polygon
        points="0,-8.1 2.2,-2.2 8.1,-2.2 3.3,1.4 5,7.2 0,3.6 -5,7.2 -3.3,1.4 -8.1,-2.2 -2.2,-2.2"
        fill={GOLD}
        stroke={CHAMPAGNE}
        strokeWidth="0.45"
      />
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

function CourtOverlay({ suit, number }) {
  const rankMap = { 11: 'PAGE', 12: 'KNIGHT', 13: 'QUEEN', 14: 'KING' };
  const rank = rankMap[number] || 'COURT';

  return (
    <g>
      {/* Ornate Cameo Medallion */}
      <ellipse cx="50" cy="64" rx="23" ry="31" fill={BG_DEEP} fillOpacity="0.78" stroke={GOLD} strokeWidth="1.05" />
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

      <SuitGlyph suit={suit} cx={50} cy={68} size={1.48} />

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
  );
}

export function CardArtwork({ card, className = 'plate-artwork-svg', eager = false }) {
  if (!card) return null;

  const imgLoading = eager ? 'eager' : 'lazy';
  const imgDecoding = eager ? 'sync' : 'async';
  const altText = card.imagery
    ? `${card.name} — ${card.imagery}`
    : `${card.name} gilded botanical tarot illustration`;

  if (card.arcana === 'major') {
    const src = getPlateSrc(card.id);
    if (src) {
      return (
        <div className="card-art-layer">
          <img
            src={src}
            alt={altText}
            className="plate-artwork-img"
            loading={imgLoading}
            decoding={imgDecoding}
          />
        </div>
      );
    }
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
        {card.number === 1 ? (
          <AceOverlay suit={card.suit} />
        ) : card.number >= 11 ? (
          <CourtOverlay suit={card.suit} number={card.number} />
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
