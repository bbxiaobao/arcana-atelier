import { CardArtwork } from './CardArtwork.jsx';
import cardBackImg from '../assets/card-back.jpg';

export function TarotCard({
  card,
  isReversed = false,
  flipped = true,
  size = 'md',
  positionLabel = '',
  selected = false,
  status = null, // 'correct' | 'partial' | 'miss' | null
  showRevealHint = false,
  revealHintText = 'Tap to Reveal',
  eager = false,
  decorative = false,
  onClick,
}) {
  const showFrontContent = Boolean(card && (flipped || eager));
  const interactiveProps = decorative
    ? {}
    : {
        onClick,
        role: 'button',
        tabIndex: 0,
        'aria-label':
          flipped && card
            ? `${card.name}${isReversed ? ' (Reversed)' : ' (Upright)'}${positionLabel ? ` — ${positionLabel}` : ''}`
            : `Face-down tarot card${positionLabel ? ` for ${positionLabel}` : ''}`,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.();
          }
        },
      };

  return (
    <div className="tarot-card-slot">
      <div
        className={`tarot-card-3d size-${size} ${flipped ? 'flipped' : ''} ${selected ? 'selected' : ''}`}
        {...interactiveProps}
      >
        <div className="tarot-card-inner">
          {/* Face-down Back (Generated vintage engraving) */}
          <div className="tarot-card-face tarot-card-back">
            <img src={cardBackImg} alt="Engraved tarot card back" />
            {showRevealHint && !flipped && (
              <div className="tarot-card-back-overlay">
                <span className="tap-to-reveal-pill">{revealHintText}</span>
              </div>
            )}
          </div>

          {/* Face-up Front Plate */}
          <div
            className="tarot-card-face tarot-card-front"
            aria-hidden={!flipped}
          >
            {showFrontContent && (
              <div className={`tarot-card-plate ${isReversed ? 'reversed-art' : ''}`}>
                <div className="plate-header">
                  <span>{card.numeral}</span>
                  <span className="plate-element-tag">{card.element}</span>
                </div>
                <div className="plate-artwork-wrap">
                  <CardArtwork card={card} eager={eager || flipped} />
                </div>
                <div className="plate-footer">
                  <div className="plate-title" title={card.name}>
                    {card.name}
                  </div>
                  {isReversed && <span className="plate-reversed-stamp">Reversed</span>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {positionLabel && (
        <div className="tarot-card-slot-label">
          {status && <span className={`slot-status-dot ${status}`} />}
          {positionLabel}
        </div>
      )}
    </div>
  );
}
