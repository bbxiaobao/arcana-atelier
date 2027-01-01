import { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { playCardSlide, playShuffle } from '../utils/sound.js';
import cardBackImg from '../assets/card-back.jpg';

export function DeckFan({ count = 13, remainingToDraw, soundEnabled = true, onPickCard, onAutoDraw }) {
  const [drawnIndices, setDrawnIndices] = useState([]);
  const [reshuffleKey, setReshuffleKey] = useState(0);

  const handlePick = (idx) => {
    if (remainingToDraw <= 0 || drawnIndices.includes(idx)) return;
    playCardSlide(soundEnabled);
    setDrawnIndices((prev) => [...prev, idx]);
    onPickCard();
  };

  const handleShuffle = () => {
    playShuffle(soundEnabled);
    setDrawnIndices([]);
    setReshuffleKey((k) => k + 1);
  };

  const spread = count - 1;

  return (
    <div className="deck-fan-wrap fade-in">
      <div className="eyebrow">
        {remainingToDraw === 1
          ? 'Tap any card that calls to you'
          : `Pick ${remainingToDraw} cards from the deck`}
      </div>

      <div
        className={`deck-fan-stage ${reshuffleKey > 0 ? 'fan-riffle' : ''}`}
        key={reshuffleKey}
        aria-label="Fanned tarot deck"
      >
        {Array.from({ length: count }).map((_, idx) => {
          const norm = idx / spread - 0.5; // -0.5 .. +0.5
          const ty = Math.round(Math.abs(norm) * Math.abs(norm) * 56);
          const rot = (norm * 24).toFixed(1);
          const isDrawn = drawnIndices.includes(idx);

          return (
            <button
              key={idx}
              type="button"
              className={`fan-card-btn ${isDrawn ? 'drawn' : ''}`}
              style={{
                '--tx': `calc(${norm.toFixed(4)} * var(--fan-spread, 540px))`,
                '--ty': `${ty}px`,
                '--rot': `${rot}deg`,
                zIndex: idx + 1,
              }}
              onClick={() => handlePick(idx)}
              disabled={isDrawn || remainingToDraw <= 0}
              aria-label={`Pick card ${idx + 1} from deck`}
            >
              <img src={cardBackImg} alt="" />
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleShuffle}>
          <Shuffle size={14} /> Shuffle Deck
        </button>
        {remainingToDraw > 1 && (
          <button type="button" className="btn btn-gold btn-sm" onClick={onAutoDraw}>
            Deal Remaining Spread
          </button>
        )}
      </div>
    </div>
  );
}
