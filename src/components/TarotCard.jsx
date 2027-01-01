import { useRef } from 'react';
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
  const cardRef = useRef(null);
  const showFrontContent = Boolean(card && (flipped || eager));

  const handlePointerMove = (e) => {
    if (decorative || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 11).toFixed(2);
    const ry = ((px - 0.5) * 13).toFixed(2);
    el.style.setProperty('--tilt-x', `${rx}deg`);
    el.style.setProperty('--tilt-y', `${ry}deg`);
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-o', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-o', '0');
  };

  const interactiveProps = decorative
    ? {}
    : {
        onClick,
        onPointerMove: handlePointerMove,
        onPointerLeave: handlePointerLeave,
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
        ref={cardRef}
        className={`tarot-card-3d size-${size} ${flipped ? 'flipped' : ''} ${selected ? 'selected' : ''}`}
        {...interactiveProps}
      >
        <div className="tarot-card-inner">
          {/* Face-down Back (Generated vintage engraving) */}
          <div className="tarot-card-face tarot-card-back">
            <img src={cardBackImg} alt="Engraved tarot card back" />
            <div className="card-foil-shimmer" aria-hidden="true" />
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
                  <CardArtwork card={card} eager={eager || flipped} isReversed={isReversed} />
                </div>
                <div className="plate-footer">
                  <div className="plate-title" title={card.name}>
                    {card.name}
                  </div>
                  {isReversed && <span className="plate-reversed-stamp">Reversed</span>}
                </div>
                <div className="card-foil-shimmer" aria-hidden="true" />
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
