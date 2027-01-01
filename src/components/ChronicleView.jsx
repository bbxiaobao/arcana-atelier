import { ArrowRight, Check, Heart, ScrollText, Sparkles } from 'lucide-react';
import { QUERENTS, TRAIT_META } from '../data/stories.js';
import { SPREADS } from '../data/spreads.js';
import { CHAPTER_CONTENT_TAGS } from '../data/keepsakes.js';
import { OrnamentDivider } from './OrnamentDivider.jsx';

export function ChronicleView({ chronicleState, traits, onStartChapter, onCheckIn }) {
  const totalChapters = QUERENTS.reduce((acc, q) => acc + q.chapters.length, 0);
  const completedTotal = QUERENTS.reduce(
    (acc, q) => acc + (chronicleState[q.id]?.chaptersCompleted || 0),
    0
  );

  return (
    <section className="fade-in">
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.25rem' }}>
        <div className="eyebrow">Story Chronicle · {completedTotal} of {totalChapters} Chapters Sealed</div>
        <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
          The Parlor Ledger
        </h1>
        <p className="italic-lead" style={{ margin: '0.5rem 0 0', fontSize: '1.1rem' }}>
          Four recurring visitors return across the changing seasons. Pull a quick 1-card check-in
          or play a full chapter whenever the mood strikes.
        </p>
        <OrnamentDivider compact />
      </div>

      {/* Querents Grid — characters right up front! */}
      <div className="querent-grid">
        {QUERENTS.map((querent) => {
          const progress = chronicleState[querent.id] || { trust: 0, chaptersCompleted: 0, choices: [] };
          const nextIdx = Math.min(progress.chaptersCompleted, querent.chapters.length - 1);
          const allDone = progress.chaptersCompleted >= querent.chapters.length;
          const chapterData = querent.chapters[nextIdx];
          const spread = SPREADS[chapterData.spreadId];
          const lastChoice = progress.choices?.[progress.choices.length - 1];
          const bond = progress.trust || 0;
          const contentTag = !allDone ? CHAPTER_CONTENT_TAGS[`${querent.id}-${chapterData.chapter}`] : null;

          return (
            <article className="querent-card" key={querent.id}>
              <div className="querent-portrait-frame">
                <img src={querent.portrait} alt={`Etched portrait of ${querent.name}`} />
              </div>

              <div className="querent-card-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <div className="eyebrow" style={{ fontSize: '0.62rem' }}>
                    {querent.motif}
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    {contentTag && (
                      <span className="content-note-pill" title="Gentle theme notice">
                        {contentTag}
                      </span>
                    )}
                    {bond > 0 && (
                      <span className="querent-bond-pill" title={`Parlor warmth: ${bond}`}>
                        <Heart size={10} fill="currentColor" /> Bond {bond}
                      </span>
                    )}
                  </div>
                </div>
                <h3>{querent.name}</h3>
                <div style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                  {querent.role}
                </div>

                <div className="chapter-dots" aria-label="Chapter progress">
                  {querent.chapters.map((ch, idx) => {
                    const isDone = idx < progress.chaptersCompleted;
                    const isCurrent = idx === progress.chaptersCompleted;
                    return (
                      <span
                        key={ch.chapter}
                        className={`chapter-dot ${isDone ? 'done' : isCurrent ? 'current' : ''}`}
                        title={`Chapter ${ch.chapter}: ${ch.title}`}
                      >
                        {isDone ? <Check size={12} /> : ch.chapter}
                      </span>
                    );
                  })}
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginLeft: '0.25rem' }}>
                    {allDone ? 'Arc Complete' : `Ch. ${chapterData.chapter}: ${chapterData.title}`}
                  </span>
                </div>

                {lastChoice ? (
                  <p
                    style={{
                      margin: '0.2rem 0 0.5rem',
                      fontSize: '0.9rem',
                      color: 'var(--ink-secondary)',
                      lineHeight: 1.4,
                      borderLeft: '2px solid var(--rule-gold)',
                      paddingLeft: '0.55rem',
                    }}
                  >
                    {lastChoice.outcomeSummary}
                  </p>
                ) : (
                  <p style={{ margin: '0.2rem 0 0.5rem', fontSize: '0.92rem', color: 'var(--ink-secondary)', lineHeight: 1.4 }}>
                    {querent.temperament}
                  </p>
                )}

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                    <ScrollText size={11} style={{ verticalAlign: '-1px', marginRight: '0.25rem' }} />
                    {spread.name}
                  </span>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onCheckIn?.(querent, chapterData)}
                    >
                      <Sparkles size={12} /> 1-Card Check-In
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${allDone ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => onStartChapter(querent, chapterData)}
                    >
                      {allDone ? 'Revisit Ch. III' : `Ch. ${chapterData.chapter}`}{' '}
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Trait Ledger tucked gracefully below characters */}
      <div className="trait-strip" style={{ marginTop: '1.5rem' }}>
        {Object.entries(TRAIT_META).map(([key, meta]) => {
          const val = traits[key] || 0;
          const pct = Math.min(100, val * 12.5);
          return (
            <div className="trait-cell" key={key} title={meta.desc}>
              <div className="trait-head">
                <span className="trait-name">{meta.label}</span>
                <span className="trait-score">{val}</span>
              </div>
              <div className="trait-bar">
                <div className="trait-bar-fill" style={{ width: `${Math.max(val ? 12 : 0, pct)}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
