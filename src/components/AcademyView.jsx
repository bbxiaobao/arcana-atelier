import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import {
  ACADEMY_LESSONS,
  COURT_ROLES,
  ELEMENT_COMPASS,
  JOURNEY_ACTS,
  NUMBER_ARC,
  REVERSAL_LENSES,
} from '../data/foundations.js';
import { MAJOR_ARCANA, getCardById } from '../data/deck.js';
import { CardArtwork } from './CardArtwork.jsx';
import { TarotCard } from './TarotCard.jsx';
import { OrnamentDivider } from './OrnamentDivider.jsx';
import { RichText } from './RichText.jsx';

export function AcademyView({
  completedLessons,
  onToggleLessonComplete,
  onOpenCardInGrimoire,
  onJumpToSalon,
}) {
  const [activeLessonId, setActiveLessonId] = useState(ACADEMY_LESSONS[0].id);

  // Interactive lab states
  const [selectedSampleId, setSelectedSampleId] = useState('major-12');
  const [selectedElementSuit, setSelectedElementSuit] = useState('cups');
  const [formulaSuit, setFormulaSuit] = useState('swords');
  const [formulaNum, setFormulaNum] = useState(5);
  const [courtSuit, setCourtSuit] = useState('wands');
  const [courtRank, setCourtRank] = useState(13);
  const [reversalCardId, setReversalCardId] = useState('major-08');
  const [reversalFlipped, setReversalFlipped] = useState(true);
  const [selectedLensOverride, setSelectedLensOverride] = useState(null);
  const [journeyCardId, setJourneyCardId] = useState('major-00');

  const activeIdx = ACADEMY_LESSONS.findIndex((l) => l.id === activeLessonId);
  const lesson = ACADEMY_LESSONS[activeIdx] || ACADEMY_LESSONS[0];
  const isDone = completedLessons.includes(lesson.id);
  const nextLesson = ACADEMY_LESSONS[activeIdx + 1] || null;

  const derivedCard = getCardById(`${formulaSuit}-${String(formulaNum).padStart(2, '0')}`);
  const derivedStage = NUMBER_ARC.find((n) => n.num === formulaNum);
  const derivedElement = ELEMENT_COMPASS.find((e) => e.suit === formulaSuit);

  const courtCard = getCardById(`${courtSuit}-${String(courtRank).padStart(2, '0')}`);
  const courtRole = COURT_ROLES.find((r) => r.num === courtRank);
  const courtElement = ELEMENT_COMPASS.find((e) => e.suit === courtSuit);

  const revCard = getCardById(reversalCardId) || getCardById('major-08');
  const journeyCard = getCardById(journeyCardId) || MAJOR_ARCANA[0];
  const activeElement = ELEMENT_COMPASS.find((e) => e.suit === selectedElementSuit);
  const sampleCard = getCardById(selectedSampleId) || getCardById('major-12');

  return (
    <section className="fade-in">
      <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 1.25rem' }}>
        <div className="eyebrow">
          Intuitive Tarot Academy · {completedLessons.length}/{ACADEMY_LESSONS.length} Lessons Completed
        </div>
        <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
          Learn to Read, Never Memorize
        </h1>
        <p className="italic-lead" style={{ margin: '0.45rem 0 0', fontSize: '1.08rem' }}>
          Seven tactile masterclass lessons training your eye to see story, element, stage, and
          polarity directly inside every illustration.
        </p>
        <OrnamentDivider compact />
      </div>

      {/* Lesson Shelf */}
      <div className="academy-shelf" role="tablist" aria-label="Academy lessons">
        {ACADEMY_LESSONS.map((item) => {
          const done = completedLessons.includes(item.id);
          const active = item.id === lesson.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`lesson-chip ${active ? 'active' : ''} ${done ? 'done' : ''}`}
              onClick={() => setActiveLessonId(item.id)}
            >
              <span className="lesson-chip-num">
                {done ? <CheckCircle2 size={13} /> : item.number}
              </span>
              <span className="lesson-chip-text">
                <strong>{item.subtitle}</strong>
                <small>{item.duration}</small>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Lesson Sheet */}
      <article className="sheet academy-lesson-sheet fade-in" key={lesson.id}>
        <div className="academy-lesson-head">
          <div>
            <div className="eyebrow">
              Lesson {lesson.number} · {lesson.subtitle} · {lesson.duration}
            </div>
            <h2 className="display-heading" style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', marginTop: '0.2rem' }}>
              {lesson.title}
            </h2>
          </div>

          <button
            type="button"
            className={`btn btn-sm ${isDone ? 'btn-outline' : 'btn-gold'}`}
            onClick={() => onToggleLessonComplete(lesson.id)}
          >
            <CheckCircle2 size={14} /> {isDone ? 'Completed' : 'Mark Complete'}
          </button>
        </div>

        <blockquote className="core-rule-quote">{lesson.coreRule}</blockquote>

        <div className="lesson-prose">
          {lesson.paragraphs.map((p, i) => (
            <p key={i}><RichText text={p} /></p>
          ))}
        </div>

        <OrnamentDivider compact />

        {/* === INTERACTIVE LABS === */}
        {lesson.interactiveTool === 'cards' && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
              <Eye size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Practice · Read the Picture First
            </div>
            <div className="filter-pills" style={{ marginBottom: '1rem' }}>
              {lesson.sampleCardIds.map((cid) => {
                const c = getCardById(cid);
                return (
                  <button
                    key={cid}
                    type="button"
                    className={`filter-pill ${selectedSampleId === cid ? 'active' : ''}`}
                    onClick={() => setSelectedSampleId(cid)}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>

            {sampleCard && (
              <div className="lab-split">
                <div className="lab-card-col">
                  <TarotCard
                    card={sampleCard}
                    flipped
                    size="md"
                    onClick={() => onOpenCardInGrimoire(sampleCard)}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onOpenCardInGrimoire(sampleCard)}
                  >
                    <BookOpen size={13} /> Open Full Plate
                  </button>
                </div>
                <div className="lab-detail-col">
                  <div className="eyebrow">First-Glance Visual Anchors</div>
                  <div className="anchor-list">
                    {sampleCard.visualAnchors?.map((a) => (
                      <div className="anchor-item" key={a.symbol}>
                        <strong>{a.symbol}</strong>
                        <p><RichText text={a.lookFor} /></p>
                      </div>
                    ))}
                  </div>
                  <div className="voice-callout">
                    <div className="eyebrow">How to Speak It Aloud</div>
                    <p>{sampleCard.readingVoice?.upright}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {lesson.interactiveTool === 'elements' && activeElement && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
              <Compass size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Lab · Elemental Weather Compass
            </div>
            <div className="filter-pills" style={{ marginBottom: '1rem' }}>
              {ELEMENT_COMPASS.map((el) => (
                <button
                  key={el.suit}
                  type="button"
                  className={`filter-pill ${selectedElementSuit === el.suit ? 'active' : ''}`}
                  onClick={() => setSelectedElementSuit(el.suit)}
                >
                  {el.element} · {el.label}
                </button>
              ))}
            </div>
            <div className="lab-split">
              <div className="lab-card-col">
                <TarotCard
                  card={getCardById(`${activeElement.suit}-01`)}
                  flipped
                  size="md"
                  onClick={() => onOpenCardInGrimoire(getCardById(`${activeElement.suit}-01`))}
                />
              </div>
              <div className="lab-detail-col">
                <h3 className="display-heading" style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>
                  {activeElement.element} — {activeElement.label}
                </h3>
                <p className="italic-lead" style={{ margin: '0 0 0.75rem' }}>
                  {activeElement.theme}
                </p>
                <div className="anchor-list">
                  <div className="anchor-item">
                    <strong>Ask the Spread</strong>
                    <p>{activeElement.question}</p>
                  </div>
                  <div className="anchor-item">
                    <strong>Body &amp; Tempo Feel</strong>
                    <p>{activeElement.feel}</p>
                  </div>
                  <div className="anchor-item">
                    <strong>Too Much vs. Too Little</strong>
                    <p>
                      <em>Excess:</em> {activeElement.over} · <em>Missing:</em> {activeElement.under}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {lesson.interactiveTool === 'matrix' && derivedCard && derivedStage && derivedElement && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Lab · Suit × Stage Formula Decoder
            </div>
            <div className="formula-controls">
              <div className="filter-pills">
                {ELEMENT_COMPASS.map((el) => (
                  <button
                    key={el.suit}
                    type="button"
                    className={`filter-pill ${formulaSuit === el.suit ? 'active' : ''}`}
                    onClick={() => setFormulaSuit(el.suit)}
                  >
                    {el.label} ({el.element})
                  </button>
                ))}
              </div>
              <div className="number-pill-row">
                {NUMBER_ARC.map((n) => (
                  <button
                    key={n.num}
                    type="button"
                    className={`num-btn ${formulaNum === n.num ? 'active' : ''}`}
                    onClick={() => setFormulaNum(n.num)}
                    title={`${n.title}: ${n.stage}`}
                  >
                    {n.num}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-split" style={{ marginTop: '1rem' }}>
              <div className="lab-card-col">
                <TarotCard
                  card={derivedCard}
                  flipped
                  size="md"
                  onClick={() => onOpenCardInGrimoire(derivedCard)}
                />
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onOpenCardInGrimoire(derivedCard)}
                >
                  <BookOpen size={13} /> Inspect Plate
                </button>
              </div>
              <div className="lab-detail-col">
                <div className="formula-equation">
                  <span className="formula-pill">
                    {derivedStage.title} · {derivedStage.stage}
                  </span>
                  <span className="formula-op">+</span>
                  <span className="formula-pill">{derivedElement.element} ({derivedElement.label})</span>
                  <span className="formula-op">=</span>
                  <strong className="formula-result">{derivedCard.name}</strong>
                </div>
                <p style={{ margin: '0.55rem 0', fontSize: '1.02rem' }}>{derivedCard.upright.short}</p>
                <div className="voice-callout">
                  <div className="eyebrow">Speak It Aloud</div>
                  <p>{derivedCard.readingVoice?.upright}</p>
                </div>
                <p style={{ margin: '0.6rem 0 0', fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                  Beginner watch: <RichText text={derivedCard.shadowWatch} />
                </p>
              </div>
            </div>
          </div>
        )}

        {lesson.interactiveTool === 'courts' && courtCard && courtRole && courtElement && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Lab · Court Card Mode Decoder
            </div>
            <div className="formula-controls">
              <div className="filter-pills">
                {ELEMENT_COMPASS.map((el) => (
                  <button
                    key={el.suit}
                    type="button"
                    className={`filter-pill ${courtSuit === el.suit ? 'active' : ''}`}
                    onClick={() => setCourtSuit(el.suit)}
                  >
                    {el.label}
                  </button>
                ))}
              </div>
              <div className="filter-pills">
                {COURT_ROLES.map((r) => (
                  <button
                    key={r.num}
                    type="button"
                    className={`filter-pill ${courtRank === r.num ? 'active' : ''}`}
                    onClick={() => setCourtRank(r.num)}
                  >
                    {r.rank} · {r.mode}
                  </button>
                ))}
              </div>
            </div>
            <div className="lab-split" style={{ marginTop: '1rem' }}>
              <div className="lab-card-col">
                <TarotCard
                  card={courtCard}
                  flipped
                  size="md"
                  onClick={() => onOpenCardInGrimoire(courtCard)}
                />
              </div>
              <div className="lab-detail-col">
                <div className="formula-equation">
                  <span className="formula-pill">{courtRole.mode}</span>
                  <span className="formula-op">×</span>
                  <span className="formula-pill">{courtElement.element}</span>
                  <span className="formula-op">=</span>
                  <strong className="formula-result">{courtCard.name}</strong>
                </div>
                <p style={{ margin: '0.5rem 0', color: 'var(--ink-secondary)' }}>{courtRole.cue}</p>
                <div className="voice-callout">
                  <div className="eyebrow">How It Speaks</div>
                  <p>{courtCard.readingVoice?.upright}</p>
                </div>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.92rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                  Ask: “{courtRole.prompt}”
                </p>
              </div>
            </div>
          </div>
        )}

        {lesson.interactiveTool === 'reversals' && revCard && (() => {
          const activeLensId = selectedLensOverride || revCard.reversalLens?.mode || 'Blocked';
          const activeLensObj = REVERSAL_LENSES.find((l) => l.id === activeLensId) || REVERSAL_LENSES[0];
          const isPrimaryLens = activeLensId === revCard.reversalLens?.mode;
          return (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.55rem' }}>
              <RotateCw size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Lab · Tap Any Lens to Shift {revCard.name}’s Reading
            </div>
            <div className="lens-grid">
              {REVERSAL_LENSES.map((lens) => {
                const isSelected = activeLensId === lens.id;
                const isRecommended = revCard.reversalLens?.mode === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    className={`lens-card ${isSelected ? 'highlighted' : ''}`}
                    onClick={() => {
                      setSelectedLensOverride(lens.id);
                      setReversalFlipped(true);
                    }}
                  >
                    <div className="lens-head">
                      <div className="lens-head-row">
                        <span>{lens.glyph} {lens.label}</span>
                        {isRecommended && (
                          <span className="eyebrow" style={{ fontSize: '0.54rem' }}>Best Fit</span>
                        )}
                      </div>
                    </div>
                    <p style={{ margin: '0.2rem 0 0.28rem', fontWeight: 600, fontSize: '0.9rem' }}>
                      {lens.summary}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      <RichText text={lens.cue} />
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="filter-pills" style={{ margin: '1rem 0' }}>
              {lesson.sampleCardIds.map((cid) => {
                const c = getCardById(cid);
                return (
                  <button
                    key={cid}
                    type="button"
                    className={`filter-pill ${reversalCardId === cid ? 'active' : ''}`}
                    onClick={() => {
                      setReversalCardId(cid);
                      setSelectedLensOverride(null);
                    }}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>

            <div className="lab-split">
              <div className="lab-card-col">
                <TarotCard
                  card={revCard}
                  isReversed={reversalFlipped}
                  flipped
                  size="md"
                  onClick={() => setReversalFlipped((f) => !f)}
                />
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setReversalFlipped((f) => !f)}
                >
                  <RotateCw size={13} /> Flip to {reversalFlipped ? 'Upright' : 'Reversed'}
                </button>
              </div>
              <div className="lab-detail-col">
                <span className={`orientation-badge ${reversalFlipped ? 'reversed' : 'upright'}`}>
                  {reversalFlipped ? `Reversed · ${activeLensObj.label} Lens` : 'Upright'}
                </span>
                <p style={{ margin: '0.55rem 0', fontSize: '1.02rem' }}>
                  <RichText
                    text={
                      reversalFlipped
                        ? isPrimaryLens
                          ? revCard.reversed.core
                          : `Reading ${revCard.name} through the ${activeLensObj.label} lens: ${activeLensObj.summary} ${activeLensObj.cue}`
                        : revCard.upright.core
                    }
                  />
                </p>
                <div className="voice-callout">
                  <div className="eyebrow">
                    {reversalFlipped ? `Spoken via ${activeLensObj.label}` : 'Speak It Aloud'}
                  </div>
                  <p>
                    {reversalFlipped
                      ? isPrimaryLens
                        ? revCard.readingVoice?.reversed
                        : `“Read ${revCard.name} inverted as ${activeLensObj.label.toLowerCase()}: ${activeLensObj.example}”`
                      : revCard.readingVoice?.upright}
                  </p>
                </div>
              </div>
            </div>
          </div>
          );
        })()}

        {lesson.interactiveTool === 'weaving' && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.7rem' }}>
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Live Story Bridge · Watch Three Cards Speak Together
            </div>
            <div className="weave-trio">
              {[
                { id: 'swords-08', pos: 'Past Roots', bridge: 'trapped inside anxious stories' },
                { id: 'major-12', pos: 'Present Verb', bridge: 'choosing to pause and flip perspective' },
                { id: 'major-17', pos: 'Unfolding Shore', bridge: 'open sky and renewed hope returning' },
              ].map((step, idx) => {
                const c = getCardById(step.id);
                return (
                  <div className="weave-step" key={step.id}>
                    <div className="eyebrow" style={{ fontSize: '0.6rem' }}>{step.pos}</div>
                    <button
                      type="button"
                      className="weave-card-btn"
                      onClick={() => onOpenCardInGrimoire(c)}
                    >
                      <div className="critique-mini-thumb" style={{ width: '92px' }}>
                        <CardArtwork card={c} />
                      </div>
                    </button>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.78rem', letterSpacing: '0.07em' }}>
                      {c.name}
                    </strong>
                    <span className="italic-lead" style={{ fontSize: '0.88rem' }}>{step.bridge}</span>
                    {idx < 2 && <span className="weave-arrow" aria-hidden="true">→</span>}
                  </div>
                );
              })}
            </div>
            <div className="voice-callout" style={{ marginTop: '1rem' }}>
              <div className="eyebrow">Woven Into One Breath</div>
              <p>
                “You’ve been feeling boxed inside anxious Air stories (<em>Eight of Swords</em>),
                yet right now a Major turning point invites you to pause calmly and view the knot
                upside down (<em>The Hanged Man</em>). That deliberate surrender opens the sky to
                unhurried healing and quiet trust (<em>The Star</em>).”
              </p>
            </div>
          </div>
        )}

        {lesson.interactiveTool === 'journey' && (
          <div className="lab-box">
            <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
              <Sparkles size={12} style={{ verticalAlign: '-1px', marginRight: '0.35rem' }} />
              Interactive Arc · Click Any Major Plate Across the Three Acts
            </div>

            {JOURNEY_ACTS.map((act) => (
              <div key={act.act} className="journey-act-block">
                <div className="journey-act-head">
                  <strong>{act.title}</strong>
                  <span>{act.theme}</span>
                </div>
                <div className="journey-strip">
                  {act.range.map((num) => {
                    const c = MAJOR_ARCANA.find((m) => m.number === num);
                    const isActive = c.id === journeyCard.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        className={`journey-thumb-btn ${isActive ? 'active' : ''}`}
                        onClick={() => setJourneyCardId(c.id)}
                        title={c.name}
                      >
                        <div className="journey-mini-frame">
                          <CardArtwork card={c} />
                        </div>
                        <span>{c.numeral}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="lab-split" style={{ marginTop: '1rem' }}>
              <div className="lab-card-col">
                <TarotCard
                  card={journeyCard}
                  flipped
                  size="md"
                  onClick={() => onOpenCardInGrimoire(journeyCard)}
                />
              </div>
              <div className="lab-detail-col">
                <div className="eyebrow">{journeyCard.journey?.actTitle}</div>
                <h3 className="display-heading" style={{ fontSize: '1.25rem', margin: '0.15rem 0 0.35rem' }}>
                  {journeyCard.numeral} · {journeyCard.name}
                </h3>
                <p style={{ margin: '0 0 0.65rem', fontWeight: 600 }}>{journeyCard.journey?.lesson}</p>
                <div className="anchor-list">
                  <div className="anchor-item">
                    <strong>How It Answers What Came Before</strong>
                    <p>{journeyCard.journey?.fromPrev}</p>
                  </div>
                  <div className="anchor-item">
                    <strong>Where It Hands the Lantern Next</strong>
                    <p>{journeyCard.journey?.toNext}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Practice Cue & Navigation */}
        <div className="practice-cue-bar">
          <div>
            <div className="eyebrow" style={{ fontSize: '0.62rem' }}>Try It Right Now</div>
            <p style={{ margin: '0.15rem 0 0', fontSize: '0.96rem', color: 'var(--ink-secondary)' }}>
              {lesson.practiceCue}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onJumpToSalon}>
              Practice in Salon
            </button>
            {nextLesson && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (!isDone) onToggleLessonComplete(lesson.id);
                  setActiveLessonId(nextLesson.id);
                }}
              >
                Next: {nextLesson.subtitle} <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
