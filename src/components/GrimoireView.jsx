import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCw, Search, X } from 'lucide-react';
import { FULL_DECK, getCardById, getSuitLabel } from '../data/deck.js';
import { CardArtwork } from './CardArtwork.jsx';
import { TarotCard } from './TarotCard.jsx';
import { OrnamentDivider } from './OrnamentDivider.jsx';
import { RichText } from './RichText.jsx';

const FILTERS = [
  ['all', 'All 78'],
  ['major', 'Major (22)'],
  ['wands', 'Wands'],
  ['cups', 'Cups'],
  ['swords', 'Swords'],
  ['pentacles', 'Pentacles'],
];

const STAGE_FILTERS = [
  ['all', 'All Ranks'],
  ['1', 'Aces (Seed)'],
  ['2', 'Twos (Choice)'],
  ['3', 'Threes (Bloom)'],
  ['4', 'Fours (Walls)'],
  ['5', 'Fives (Disruption)'],
  ['6', 'Sixes (Ease)'],
  ['7', 'Sevens (Test)'],
  ['8', 'Eights (Motion)'],
  ['9', 'Nines (Threshold)'],
  ['10', 'Tens (Overflow)'],
  ['11', 'Pages (Beginner)'],
  ['12', 'Knights (Motion)'],
  ['13', 'Queens (Inward)'],
  ['14', 'Kings (Outward)'],
];

export function GrimoireView({
  mastery,
  studyNotes = {},
  onSaveNote,
  initialCard = null,
  onClearInitialCard,
}) {
  const [filter, setFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState(initialCard);
  const [previewReversed, setPreviewReversed] = useState(false);
  const [modalTab, setModalTab] = useState('intuition'); // 'intuition' | 'symbols' | 'reversals'

  const [collectionFilter, setCollectionFilter] = useState('all'); // 'all' | 'collected' | 'gilded' | 'veiled'

  const closeModal = useCallback(() => {
    setSelectedCard(null);
    onClearInitialCard?.();
  }, [onClearInitialCard]);

  useEffect(() => {
    if (!selectedCard) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCard, closeModal]);

  const seenCount = FULL_DECK.filter((c) => (mastery[c.id]?.seen || 0) > 0).length;
  const gildedCount = FULL_DECK.filter((c) => (mastery[c.id]?.seen || 0) >= 3).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_DECK.filter((card) => {
      const seen = mastery[card.id]?.seen || 0;
      if (collectionFilter === 'collected' && seen === 0) return false;
      if (collectionFilter === 'gilded' && seen < 3) return false;
      if (collectionFilter === 'veiled' && seen > 0) return false;
      if (filter === 'major' && card.arcana !== 'major') return false;
      if (['wands', 'cups', 'swords', 'pentacles'].includes(filter) && card.suit !== filter) return false;
      if (stageFilter !== 'all') {
        if (card.arcana !== 'minor' || String(card.number) !== stageFilter) return false;
      }
      if (!q) return true;
      return (
        card.name.toLowerCase().includes(q) ||
        card.element.toLowerCase().includes(q) ||
        card.upright.keywords.some((k) => k.toLowerCase().includes(q)) ||
        card.reversed.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (card.reversalLens?.mode || '').toLowerCase().includes(q)
      );
    });
  }, [filter, stageFilter, query, collectionFilter, mastery]);

  const openCard = (card) => {
    setPreviewReversed(false);
    setModalTab('intuition');
    setSelectedCard(card);
  };

  const cousinCard = selectedCard?.contrast?.cardId
    ? getCardById(selectedCard.contrast.cardId)
    : null;

  return (
    <section className="fade-in">
      <div style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 1rem' }}>
        <div className="eyebrow">
          Collector’s Album · {seenCount}/78 Bloomed · {gildedCount} Gilded
        </div>
        <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
          The Seventy-Eight Plates
        </h1>
        <p className="italic-lead" style={{ margin: '0.45rem 0 0', fontSize: '1.08rem' }}>
          Every card rests softly veiled until you pull it—blooming into full color on your first
          meeting, and earning a gilded botanical seal after three. (Tap any card to peek anytime.)
        </p>
        <OrnamentDivider compact />
      </div>

      <div className="album-filter-strip" aria-label="Album progress filter">
        {[
          ['all', `All (78)`],
          ['collected', `Bloomed (${seenCount})`],
          ['gilded', `Gilded (${gildedCount})`],
          ['veiled', `Veiled (${78 - seenCount})`],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`album-pill ${collectionFilter === key ? 'active' : ''}`}
            onClick={() => setCollectionFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grimoire-toolbar">
        <div className="filter-pills">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`filter-pill ${filter === key ? 'active' : ''}`}
              onClick={() => {
                setFilter(key);
                if (key === 'major') setStageFilter('all');
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grimoire-toolbar-right">
          {filter !== 'major' && (
            <select
              className="stage-select"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              aria-label="Filter by number or court stage"
            >
              {STAGE_FILTERS.map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          )}
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="search"
              className="search-input"
              placeholder="Search card, lens, keyword…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search tarot cards"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="sheet" style={{ textAlign: 'center' }}>
          <p className="italic-lead" style={{ margin: 0 }}>
            No plates match that filter yet. Pull a few cards or switch tabs to browse.
          </p>
        </div>
      ) : (
        <div className="grimoire-grid">
          {filtered.map((card) => {
            const seenTimes = mastery[card.id]?.seen || 0;
            const isGilded = seenTimes >= 3;
            const isVeiled = seenTimes === 0;
            const hasNote = Boolean(studyNotes[card.id]?.trim());
            const statusText = isGilded
              ? `Gilded · Met ${seenTimes}×`
              : seenTimes > 0
                ? `Bloomed · Met ${seenTimes}×`
                : 'Veiled · Tap to peek';
            return (
              <button
                key={card.id}
                type="button"
                className={`grimoire-tile ${isVeiled ? 'tile-veiled' : isGilded ? 'tile-gilded' : 'tile-bloomed'}`}
                onClick={() => openCard(card)}
              >
                <div className="grimoire-mini-card">
                  <div className="plate-header" style={{ fontSize: '0.56rem', padding: '2px 4px' }}>
                    <span>{card.numeral}</span>
                    <span className="plate-element-tag">{card.element}</span>
                  </div>
                  <div style={{ flex: 1, padding: '2px', minHeight: 0, position: 'relative' }}>
                    <CardArtwork card={card} />
                    {isVeiled && <div className="tile-linen-veil" aria-hidden="true" />}
                  </div>
                  <div className="plate-footer" style={{ padding: '3px 2px 2px' }}>
                    <div className="plate-title" style={{ fontSize: '0.56rem' }}>
                      {card.name}
                    </div>
                  </div>
                </div>
                <div className="collector-badge-row" title={`${statusText}${hasNote ? ' · Personal note saved' : ''}`}>
                  <span className={`collector-glyph ${isGilded ? 'gilded' : isVeiled ? 'veiled' : 'bloom'}`}>
                    {isGilded ? '✦ Gilded' : isVeiled ? 'Veiled' : `Met ${seenTimes}×`}
                  </span>
                  {hasNote && <span className="note-dot" title="Personal note" />}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Masterclass Card Study Sheet Modal */}
      {selectedCard && (
        <div
          className="modal-backdrop"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.name}
        >
          <div className="sheet modal-sheet masterclass-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="icon-btn modal-close-btn"
              onClick={closeModal}
              aria-label="Close card details"
            >
              <X size={18} />
            </button>

            <div className="inspector-layout">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7rem' }}>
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
                  <RotateCw size={13} /> Flip to {previewReversed ? 'Upright' : 'Reversed'}
                </button>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
                  {mastery[selectedCard.id]?.seen
                    ? `Met ${mastery[selectedCard.id].seen}×`
                    : 'Not yet pulled'}
                </div>
              </div>

              <div style={{ minWidth: 0, width: '100%' }}>
                <div className="eyebrow">
                  {getSuitLabel(selectedCard)} · {selectedCard.element} · {selectedCard.astrology}
                </div>
                <h2 className="display-heading" style={{ fontSize: '1.6rem', marginTop: '0.18rem' }}>
                  {selectedCard.name}
                </h2>

                {/* Modal Tabs */}
                <div className="modal-tabs" role="tablist">
                  {[
                    ['intuition', 'Intuition'],
                    ['symbols', 'Symbols'],
                    ['reversals', 'Reversals'],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={modalTab === key}
                      className={`modal-tab ${modalTab === key ? 'active' : ''}`}
                      onClick={() => setModalTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {modalTab === 'intuition' && (
                  <div className="fade-in">
                    <div className="anchor-item" style={{ marginBottom: '0.65rem' }}>
                      <strong>
                        {selectedCard.arcana === 'minor'
                          ? 'How to Derive It (Formula)'
                          : selectedCard.journey?.actTitle}
                      </strong>
                      <p>
                        {selectedCard.arcana === 'minor'
                          ? `${selectedCard.formula?.numberLens} ${selectedCard.formula?.suitLens}`
                          : `${selectedCard.journey?.lesson} ${selectedCard.journey?.fromPrev}`}
                      </p>
                    </div>

                    <div className="meaning-box" style={{ marginBottom: '0.65rem' }}>
                      <h4 style={{ color: previewReversed ? 'var(--wax)' : 'var(--sage)' }}>
                        {previewReversed ? `Reversed · ${selectedCard.reversalLens?.mode} Lens` : 'Upright Core'}
                      </h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.4rem' }}>
                        {(previewReversed ? selectedCard.reversed : selectedCard.upright).keywords.map((kw) => (
                          <span className="keyword-pill" key={kw}>
                            {kw}
                          </span>
                        ))}
                      </div>
                      <p style={{ margin: 0, fontSize: '0.96rem' }}>
                        <RichText text={(previewReversed ? selectedCard.reversed : selectedCard.upright).core} />
                      </p>
                    </div>

                    <div className="voice-callout compact">
                      <div className="eyebrow" style={{ fontSize: '0.58rem' }}>
                        Speak This Card Aloud ({previewReversed ? 'Reversed' : 'Upright'})
                      </div>
                      <p>
                        <RichText
                          text={
                            previewReversed
                              ? selectedCard.readingVoice?.reversed
                              : selectedCard.readingVoice?.upright
                          }
                        />
                      </p>
                    </div>

                    {selectedCard.energy && (
                      <p style={{ margin: '0.55rem 0 0', fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                        Energy feel: {selectedCard.energy.tempo} · {selectedCard.energy.somatic}
                      </p>
                    )}
                  </div>
                )}

                {modalTab === 'symbols' && (
                  <div className="fade-in">
                    <div className="anchor-list" style={{ marginBottom: '0.7rem' }}>
                      {selectedCard.visualAnchors?.map((a) => (
                        <div className="anchor-item" key={a.symbol}>
                          <strong>{a.symbol}</strong>
                          <p><RichText text={a.lookFor} /></p>
                        </div>
                      ))}
                    </div>
                    <p style={{ margin: '0 0 0.55rem', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                      <strong>Full RWS Scene:</strong> <RichText text={selectedCard.imagery} />
                    </p>
                    <p
                      style={{
                        margin: 0,
                        padding: '0.6rem 0.85rem',
                        borderLeft: '2px solid var(--gold)',
                        background: 'rgba(157, 118, 43, 0.08)',
                        fontStyle: 'italic',
                        fontSize: '0.95rem',
                      }}
                    >
                      Ask the querent: “<RichText text={selectedCard.prompt} />”
                    </p>
                  </div>
                )}

                {modalTab === 'reversals' && (
                  <div className="fade-in">
                    {selectedCard.reversalLens && (
                      <div className="anchor-item" style={{ marginBottom: '0.6rem' }}>
                        <strong>Reversal Lens: {selectedCard.reversalLens.mode}</strong>
                        <p><RichText text={`${selectedCard.reversalLens.cue} ${selectedCard.reversalLens.shift}`} /></p>
                      </div>
                    )}
                    {selectedCard.shadowWatch && (
                      <div className="anchor-item" style={{ marginBottom: '0.6rem', borderLeftColor: 'var(--wax)' }}>
                        <strong>Beginner Trap to Avoid</strong>
                        <p><RichText text={selectedCard.shadowWatch} /></p>
                      </div>
                    )}
                    {selectedCard.contrast && (
                      <div className="anchor-item" style={{ marginBottom: '0.65rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <strong>Contrast with {selectedCard.contrast.cardName}</strong>
                          {cousinCard && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '0.2rem 0.5rem' }}
                              onClick={() => openCard(cousinCard)}
                            >
                              View {cousinCard.name} <ArrowRight size={12} />
                            </button>
                          )}
                        </div>
                        <p><RichText text={selectedCard.contrast.diff} /></p>
                      </div>
                    )}
                    <div>
                      <label className="eyebrow" htmlFor="card-note-input" style={{ display: 'block', marginBottom: '0.25rem' }}>
                        Your Personal Intuitive Note (Saved Locally)
                      </label>
                      <textarea
                        id="card-note-input"
                        className="study-note-area"
                        rows={2}
                        placeholder={`What does ${selectedCard.name} whisper to you in your own readings?`}
                        value={studyNotes[selectedCard.id] || ''}
                        onChange={(e) => onSaveNote?.(selectedCard.id, e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
