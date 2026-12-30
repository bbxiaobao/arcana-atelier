import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FULL_DECK, getSuitLabel } from '../data/deck.js';
import { computeMasteryLevel } from '../utils/storage.js';
import { CardArtwork } from './CardArtwork.jsx';
import { TarotCard } from './TarotCard.jsx';
import { OrnamentDivider } from './OrnamentDivider.jsx';

const FILTERS = [
  ['all', 'All 78'],
  ['major', 'Major (22)'],
  ['wands', 'Wands'],
  ['cups', 'Cups'],
  ['swords', 'Swords'],
  ['pentacles', 'Pentacles'],
];

const MASTERY_LABEL = ['Unseen', 'Encountered', 'Familiar', 'Mastered'];

export function GrimoireView({ mastery }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);
  const [previewReversed, setPreviewReversed] = useState(false);

  const masteredCount = FULL_DECK.filter((c) => computeMasteryLevel(mastery[c.id]) === 3).length;
  const seenCount = FULL_DECK.filter((c) => computeMasteryLevel(mastery[c.id]) > 0).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_DECK.filter((card) => {
      if (filter === 'major' && card.arcana !== 'major') return false;
      if (['wands', 'cups', 'swords', 'pentacles'].includes(filter) && card.suit !== filter) return false;
      if (!q) return true;
      return (
        card.name.toLowerCase().includes(q) ||
        card.element.toLowerCase().includes(q) ||
        card.upright.keywords.some((k) => k.toLowerCase().includes(q)) ||
        card.reversed.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section className="fade-in">
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1rem' }}>
        <div className="eyebrow">
          Grimoire Codex · {seenCount}/78 Encountered · {masteredCount} Mastered
        </div>
        <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
          The Seventy-Eight Plates
        </h1>
        <p className="italic-lead" style={{ margin: '0.45rem 0 0', fontSize: '1.08rem' }}>
          Browse the full Rider-Waite-Smith deck, compare upright and reversed currents, and track
          every plate mastered at your table.
        </p>
        <OrnamentDivider compact />
      </div>

      <div className="grimoire-toolbar">
        <div className="filter-pills">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="search-input-wrap">
          <Search size={15} />
          <input
            type="search"
            className="search-input"
            placeholder="Search card or keyword…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search tarot cards"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="sheet" style={{ textAlign: 'center' }}>
          <p className="italic-lead" style={{ margin: 0 }}>
            No plates match “{query}”. Try another keyword, suit, or element.
          </p>
        </div>
      ) : (
        <div className="grimoire-grid">
          {filtered.map((card) => {
            const level = computeMasteryLevel(mastery[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                className="grimoire-tile"
                onClick={() => {
                  setPreviewReversed(false);
                  setSelectedCard(card);
                }}
              >
                <div className="grimoire-mini-card">
                  <div className="plate-header" style={{ fontSize: '0.56rem', padding: '2px 4px' }}>
                    <span>{card.numeral}</span>
                    <span className="plate-element-tag">{card.element}</span>
                  </div>
                  <div style={{ flex: 1, padding: '3px 2px', minHeight: 0 }}>
                    <CardArtwork card={card} />
                  </div>
                  <div className="plate-footer" style={{ padding: '3px 2px 2px' }}>
                    <div className="plate-title" style={{ fontSize: '0.56rem' }}>
                      {card.name}
                    </div>
                  </div>
                </div>
                <div className="mastery-pips" title={`Mastery: ${MASTERY_LABEL[level]}`}>
                  {[1, 2, 3].map((pip) => (
                    <span
                      key={pip}
                      className={`mastery-pip ${level >= pip ? (level === 3 ? 'mastered' : 'filled') : ''}`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Card Inspector Modal */}
      {selectedCard && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.name}
        >
          <div className="sheet modal-sheet" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="icon-btn modal-close-btn"
              onClick={() => setSelectedCard(null)}
              aria-label="Close card details"
            >
              <X size={18} />
            </button>

            <div className="inspector-layout">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                <TarotCard
                  card={selectedCard}
                  isReversed={previewReversed}
                  flipped
                  size="md"
                  onClick={() => setPreviewReversed((r) => !r)}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setPreviewReversed((r) => !r)}
                >
                  Flip to {previewReversed ? 'Upright' : 'Reversed'}
                </button>
              </div>

              <div>
                <div className="eyebrow">
                  {getSuitLabel(selectedCard)} · {selectedCard.element} · {selectedCard.astrology}
                </div>
                <h2 className="display-heading" style={{ fontSize: '1.75rem', marginTop: '0.2rem' }}>
                  {selectedCard.name}
                </h2>
                <div style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                  Mastery:{' '}
                  <strong style={{ color: 'var(--ink-primary)' }}>
                    {MASTERY_LABEL[computeMasteryLevel(mastery[selectedCard.id])]}
                  </strong>{' '}
                  {mastery[selectedCard.id]?.seen
                    ? `(${mastery[selectedCard.id].correct}/${mastery[selectedCard.id].seen} readings matched)`
                    : '(Draw in Chronicle or Salon to record progress)'}
                </div>

                <div className="inspector-meanings">
                  <div className="meaning-box upright">
                    <h4>Upright</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.45rem' }}>
                      {selectedCard.upright.keywords.map((kw) => (
                        <span className="keyword-pill" key={kw}>
                          {kw}
                        </span>
                      ))}
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.96rem' }}>{selectedCard.upright.core}</p>
                    <p style={{ margin: 0, fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                      Shadow: {selectedCard.upright.shadow}
                    </p>
                  </div>

                  <div className="meaning-box reversed">
                    <h4>Reversed</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.45rem' }}>
                      {selectedCard.reversed.keywords.map((kw) => (
                        <span className="keyword-pill" key={kw}>
                          {kw}
                        </span>
                      ))}
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.96rem' }}>{selectedCard.reversed.core}</p>
                    <p style={{ margin: 0, fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                      Advice: {selectedCard.reversed.advice}
                    </p>
                  </div>
                </div>

                <p style={{ margin: '0.5rem 0', fontSize: '0.97rem', color: 'var(--ink-secondary)' }}>
                  <strong>Classic RWS Imagery:</strong> {selectedCard.imagery}
                </p>
                <p
                  style={{
                    margin: '0.5rem 0 0',
                    padding: '0.65rem 0.9rem',
                    borderLeft: '2px solid var(--gold)',
                    background: 'rgba(157, 118, 43, 0.08)',
                    fontStyle: 'italic',
                    fontSize: '0.98rem',
                  }}
                >
                  Journal prompt: “{selectedCard.prompt}”
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
