import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  RotateCcw,
  Sparkles,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import { SPREADS } from '../data/spreads.js';
import { getCardOrientationData } from '../data/deck.js';
import { TRAIT_META, buildVisitorReaction } from '../data/stories.js';
import {
  analyzeSpreadEnergy,
  buildInterpretationChoices,
  buildSynthesisOptions,
  drawCards,
} from '../utils/readingEngine.js';
import {
  playChime,
  playFlip,
  playPaperRustle,
  playQuillTick,
  playSealStamp,
} from '../utils/sound.js';
import { TarotCard } from './TarotCard.jsx';
import { DeckFan } from './DeckFan.jsx';
import { CardArtwork } from './CardArtwork.jsx';
import { OrnamentDivider } from './OrnamentDivider.jsx';
import { RichText } from './RichText.jsx';

function getInitials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ReadingTable({
  session, // { mode: 'chronicle'|'salon', spreadId, querent, chapterData, promptData, seed }
  settings,
  onComplete,
  onExit,
  onAnotherSalon,
}) {
  const spread = SPREADS[session.spreadId] || SPREADS.soa;
  const totalSlots = spread.positions.length;

  // Pre-deal the shuffled cards so picking from the fan feels tactile and honest
  const [deckPool] = useState(() =>
    drawCards(totalSlots, { scope: settings.deckScope, reversals: settings.reversals })
  );
  const [drawnCount, setDrawnCount] = useState(0);
  const [revealed, setRevealed] = useState(() => Array(totalSlots).fill(false));
  const [phase, setPhase] = useState('draw'); // 'draw' | 'reveal' | 'interpret' | 'synthesize' | 'counsel' | 'critique'
  const [activeSlot, setActiveSlot] = useState(0);
  const [answers, setAnswers] = useState({}); // slotIdx -> choice object
  const [peekedSlots, setPeekedSlots] = useState({});
  const [synthesisPick, setSynthesisPick] = useState(null);
  const [counselPick, setCounselPick] = useState(null);
  const [recorded, setRecorded] = useState(false);

  const timersRef = useRef([]);
  const feedbackRef = useRef(null);
  const critiqueRef = useRef(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (phase === 'draw') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (phase === 'critique') {
      critiqueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [phase]);

  const energy = useMemo(() => analyzeSpreadEnergy(deckPool), [deckPool]);
  const synthesisOptions = useMemo(() => buildSynthesisOptions(energy), [energy]);

  const choiceSets = useMemo(
    () =>
      spread.positions.map((pos, idx) =>
        buildInterpretationChoices(deckPool[idx], pos, session.seed)
      ),
    [deckPool, spread.positions, session.seed]
  );

  const allRevealed = revealed.every(Boolean);
  const allInterpreted = spread.positions.every((_, idx) => Boolean(answers[idx]));

  const cardSize = totalSlots >= 5 ? 'sm' : totalSlots === 1 ? 'lg' : 'md';

  const scheduleRevealPhase = (delayMs) => {
    const id = setTimeout(() => setPhase('reveal'), delayMs);
    timersRef.current.push(id);
  };

  const handlePickFromFan = () => {
    if (drawnCount >= totalSlots) return;
    playPaperRustle(settings.sound);
    const nextCount = drawnCount + 1;
    setDrawnCount(nextCount);
    if (nextCount >= totalSlots) {
      scheduleRevealPhase(320);
    }
  };

  const handleAutoDraw = () => {
    playPaperRustle(settings.sound);
    setDrawnCount(totalSlots);
    scheduleRevealPhase(220);
  };

  const handleFlipCard = (idx) => {
    if (idx >= drawnCount) return;
    if (phase === 'reveal') {
      if (!revealed[idx]) {
        const next = [...revealed];
        next[idx] = true;
        setRevealed(next);
        playFlip(settings.sound, {
          isMajor: deckPool[idx].card.arcana === 'major',
          isReversed: deckPool[idx].isReversed,
        });
      }
      return;
    }
    if (phase === 'interpret') {
      setActiveSlot(idx);
    }
  };

  const handleRevealAll = () => {
    const hadMajor = deckPool.some((d) => d.card.arcana === 'major');
    setRevealed(Array(totalSlots).fill(true));
    playFlip(settings.sound, { isMajor: hadMajor, isReversed: false });
  };

  const handleChooseInterpretation = (slotIdx, choice) => {
    if (answers[slotIdx]) return;
    playChime(
      settings.sound,
      choice.quality === 'best' ? 'match' : choice.quality === 'partial' ? 'partial' : 'other'
    );
    setAnswers((prev) => ({ ...prev, [slotIdx]: choice }));
    const id = setTimeout(() => {
      feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
    timersRef.current.push(id);
  };

  const handleAdvanceAfterInterpret = () => {
    // Move to next unanswered slot if any
    const nextUnanswered = spread.positions.findIndex((_, idx) => !answers[idx]);
    if (nextUnanswered !== -1) {
      setActiveSlot(nextUnanswered);
      return;
    }
    if (totalSlots > 1) {
      setPhase('synthesize');
    } else if (session.mode === 'chronicle') {
      setPhase('counsel');
    } else {
      finalizeReading(null, null);
    }
  };

  const handleChooseSynthesis = (option) => {
    if (synthesisPick) return;
    playQuillTick(settings.sound);
    setSynthesisPick(option);
  };

  const handleAdvanceAfterSynthesis = () => {
    if (session.mode === 'chronicle') {
      setPhase('counsel');
    } else {
      finalizeReading(synthesisPick, null);
    }
  };

  const handleChooseCounsel = (option) => {
    playSealStamp(settings.sound);
    setCounselPick(option);
    finalizeReading(synthesisPick, option);
  };

  const computeScoreSummary = (synPick = synthesisPick) => {
    const interpScores = spread.positions.map((_, idx) => answers[idx]?.points || 0);
    const interpAvg =
      interpScores.reduce((sum, v) => sum + v, 0) / Math.max(1, interpScores.length);
    const synthesisBonus =
      totalSlots > 1 ? (synPick?.id === energy.dominantKey ? 15 : 0) : 0;
    const accuracy = Math.min(100, Math.round(interpAvg * (totalSlots > 1 ? 0.85 : 1) + synthesisBonus));
    const bestCount = spread.positions.filter((_, idx) => answers[idx]?.quality === 'best').length;
    const xpEarned = Math.round(
      bestCount * 35 +
        (totalSlots - bestCount) * 12 +
        (synPick?.id === energy.dominantKey ? 30 : 0) +
        (session.mode === 'chronicle' ? 40 : 20)
    );
    return { accuracy, bestCount, xpEarned };
  };

  const finalizeReading = (synPick, chosenCounsel) => {
    if (!recorded) {
      const summary = computeScoreSummary(synPick);
      const cardResults = deckPool.map((drawn, idx) => ({
        cardId: drawn.card.id,
        cardName: drawn.card.name,
        isReversed: drawn.isReversed,
        position: spread.positions[idx].label,
        quality: answers[idx]?.quality || 'miss',
      }));
      onComplete({
        mode: session.mode,
        spreadName: spread.name,
        querentId: session.querent?.id || null,
        querentName: session.querent?.name || session.promptData?.name || 'Salon Visitor',
        chapter: session.chapterData?.chapter || null,
        chapterTitle: session.chapterData?.title || null,
        counsel: chosenCounsel,
        leadCardId: deckPool[0]?.card?.id || null,
        leadCardName: deckPool[0]?.card?.name || null,
        leadCardReversed: Boolean(deckPool[0]?.isReversed),
        accuracy: summary.accuracy,
        xpEarned: summary.xpEarned,
        cardResults,
        synthesisCorrect: totalSlots > 1 ? synPick?.id === energy.dominantKey : null,
      });
      setRecorded(true);
      if (!chosenCounsel) playSealStamp(settings.sound);
    }
    setPhase('critique');
  };

  const activeDrawn = deckPool[activeSlot];
  const activePos = spread.positions[activeSlot];
  const activeChoices = choiceSets[activeSlot];
  const activeAnswer = answers[activeSlot];
  const activeTrueData = activeDrawn
    ? getCardOrientationData(activeDrawn.card, activeDrawn.isReversed)
    : null;
  const showHint =
    settings.hintsMode === 'on' || (settings.hintsMode === 'peek' && peekedSlots[activeSlot]);

  const querentDisplay =
    session.mode === 'chronicle'
      ? {
          name: session.querent.name,
          role: `${session.querent.role} · Chapter ${session.chapterData.chapter}: ${session.chapterData.title}`,
          portrait: session.querent.portrait,
          intro: session.chapterData.intro,
          question: session.chapterData.question,
        }
      : {
          name: session.promptData.name,
          role: `${session.promptData.role} · ${spread.name}`,
          portrait: null,
          intro: null,
          question: session.promptData.question,
        };

  const finalSummary = computeScoreSummary(synthesisPick);

  return (
    <section className="fade-in">
      {/* Top Bar */}
      <div className="reading-header-bar">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          <ArrowLeft size={15} /> {session.mode === 'chronicle' ? 'Back to Chronicle' : 'Back to Salon'}
        </button>

        <div className="progress-strip">
          {[
            ['draw', 'Draw'],
            ['reveal', 'Reveal'],
            ['interpret', 'Interpret'],
            ...(totalSlots > 1 ? [['synthesize', 'Weather']] : []),
            ...(session.mode === 'chronicle' ? [['counsel', 'Counsel']] : []),
            ['critique', 'Summary'],
          ].map(([key, label]) => {
            const order = ['draw', 'reveal', 'interpret', 'synthesize', 'counsel', 'critique'];
            const currentIdx = order.indexOf(phase);
            const itemIdx = order.indexOf(key);
            return (
              <span
                key={key}
                className={`progress-pill ${phase === key ? 'active' : itemIdx < currentIdx ? 'done' : ''}`}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Querent Banner */}
      <div className="querent-banner">
        <div className="querent-avatar-ring">
          {querentDisplay.portrait ? (
            <img src={querentDisplay.portrait} alt={querentDisplay.name} />
          ) : (
            <div className="querent-avatar-initials">{getInitials(querentDisplay.name)}</div>
          )}
        </div>
        <div className="querent-meta">
          <h2>{querentDisplay.name}</h2>
          <div className="querent-role">{querentDisplay.role}</div>
          {querentDisplay.intro && (
            <p style={{ margin: '0 0 0.55rem', fontSize: '0.99rem', color: 'var(--ink-secondary)' }}>
              {querentDisplay.intro}
            </p>
          )}
          <p className="querent-question">“{querentDisplay.question}”</p>
        </div>
      </div>

      {/* Spread Cloth */}
      <div className="spread-table">
        <div className="spread-row">
          {spread.positions.map((pos, idx) => {
            const isDrawn = idx < drawnCount;
            const slotStatus = answers[idx]
              ? answers[idx].quality === 'best'
                ? 'correct'
                : answers[idx].quality === 'partial'
                  ? 'partial'
                  : 'miss'
              : null;

            if (!isDrawn) {
              return (
                <div className="tarot-card-slot" key={pos.id}>
                  <div
                    className={`spread-slot-placeholder ${cardSize === 'sm' ? 'size-sm' : ''} ${
                      idx === drawnCount ? 'active-target' : ''
                    }`}
                  >
                    <Compass size={18} opacity={0.55} />
                    <span>{pos.label}</span>
                  </div>
                </div>
              );
            }

            return (
              <TarotCard
                key={pos.id}
                card={deckPool[idx].card}
                isReversed={deckPool[idx].isReversed}
                flipped={revealed[idx]}
                size={cardSize}
                eager
                positionLabel={pos.label}
                selected={phase === 'interpret' && activeSlot === idx}
                status={slotStatus}
                showRevealHint={phase === 'reveal' && !revealed[idx]}
                revealHintText="Tap to Reveal"
                onClick={() => handleFlipCard(idx)}
              />
            );
          })}
        </div>

        {/* Phase: Draw */}
        {phase === 'draw' && (
          <DeckFan
            count={13}
            remainingToDraw={totalSlots - drawnCount}
            soundEnabled={settings.sound}
            onPickCard={handlePickFromFan}
            onAutoDraw={handleAutoDraw}
          />
        )}

        {/* Phase: Reveal */}
        {phase === 'reveal' && (
          <div style={{ textAlign: 'center', marginTop: '1.35rem' }} className="fade-in">
            {!allRevealed ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
                <span className="italic-lead">
                  {totalSlots === 1
                    ? 'Tap the card when you feel ready.'
                    : 'Turn each card face-up when you feel ready.'}
                </span>
                {totalSlots > 1 && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleRevealAll}>
                    <Eye size={14} /> Reveal All Cards
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setActiveSlot(0);
                  setPhase('interpret');
                }}
              >
                Read {totalSlots === 1 ? 'This Card' : 'the Spread'} <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Phase: Interpret */}
      {phase === 'interpret' && activeDrawn && (
        <div className="sheet interp-panel fade-in">
          <div className="interp-head">
            <div>
              <div className="eyebrow">
                {totalSlots === 1
                  ? 'Your Pull'
                  : `Position ${activeSlot + 1} of ${totalSlots} · ${activePos.label}`}
              </div>
              <h3 className="interp-card-title">
                <span>{activeDrawn.card.name}</span>
                <span
                  className={`orientation-badge ${activeDrawn.isReversed ? 'reversed' : 'upright'}`}
                >
                  {activeDrawn.isReversed ? 'Reversed' : 'Upright'}
                </span>
              </h3>
              <p className="italic-lead" style={{ margin: '0.2rem 0 0' }}>
                {activePos.prompt}
              </p>
            </div>

            {settings.hintsMode === 'peek' && !peekedSlots[activeSlot] && !activeAnswer && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setPeekedSlots((prev) => ({ ...prev, [activeSlot]: true }))}
              >
                <BookOpen size={14} /> Peek Cues
              </button>
            )}
          </div>

          {showHint && activeTrueData && (
            <div className="hint-box coaching-hint-box">
              <div className="coaching-row">
                <span className="coaching-tag">
                  {activeDrawn.card.arcana === 'minor' ? 'Formula' : 'Journey Act'}
                </span>
                <span>
                  {activeDrawn.card.arcana === 'minor'
                    ? `${activeDrawn.card.formula?.numberLens?.split('—')[0]?.trim()} + ${activeDrawn.card.element} (${activeDrawn.card.formula?.suitLens?.split('—')[0]?.trim()})`
                    : `${activeDrawn.card.journey?.actTitle} — ${activeDrawn.card.journey?.lesson}`}
                </span>
              </div>
              <div className="coaching-row">
                <span className="coaching-tag">See First</span>
                <span>
                  <RichText
                    text={
                      activeDrawn.card.visualAnchors?.[0]
                        ? `${activeDrawn.card.visualAnchors[0].symbol}: ${activeDrawn.card.visualAnchors[0].lookFor}`
                        : activeDrawn.card.imagery
                    }
                  />
                </span>
              </div>
              <div className="coaching-row">
                <span className="coaching-tag">Feel</span>
                <span>
                  {activeDrawn.card.energy?.tempo} · {activeDrawn.card.energy?.somatic}
                  {activeDrawn.isReversed && activeDrawn.card.reversalLens
                    ? ` · Reversal Lens: ${activeDrawn.card.reversalLens.mode}`
                    : ''}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center', marginTop: '0.2rem' }}>
                {activeTrueData.keywords.map((kw) => (
                  <span className="keyword-pill" key={kw}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="choices-grid">
            {activeChoices.map((choice) => {
              const isSelected = activeAnswer?.id === choice.id;
              let cls = 'choice-card';
              if (activeAnswer) {
                if (isSelected) {
                  cls +=
                    choice.quality === 'best'
                      ? ' chosen-best'
                      : choice.quality === 'partial'
                        ? ' chosen-partial'
                        : ' chosen-miss';
                } else if (choice.quality === 'best') {
                  cls += ' reveal-best';
                }
              }
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={cls}
                  disabled={Boolean(activeAnswer)}
                  onClick={() => handleChooseInterpretation(activeSlot, choice)}
                >
                  <div className="choice-kicker">
                    <span>{choice.label}</span>
                    {activeAnswer && choice.quality === 'best' && <CheckCircle2 size={14} color="var(--sage)" />}
                  </div>
                  <div className="choice-text">{choice.text}</div>
                </button>
              );
            })}
          </div>

          {activeAnswer && (
            <div ref={feedbackRef} className={`feedback-banner ${activeAnswer.quality} fade-in`}>
              <div className="feedback-title">
                {activeAnswer.quality === 'best' ? (
                  <>
                    <CheckCircle2 size={15} /> Spot On
                  </>
                ) : activeAnswer.quality === 'partial' ? (
                  <>
                    <AlertCircle size={15} /> Flipped Meaning
                  </>
                ) : (
                  <>
                    <AlertCircle size={15} /> Another Card’s Mood
                  </>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '1.01rem' }}>
                <RichText text={activeAnswer.explanation} />
              </p>
              <div className="voice-callout compact">
                <div className="eyebrow" style={{ fontSize: '0.58rem' }}>
                  In Plain Voice ({activeDrawn.isReversed ? 'Reversed' : 'Upright'})
                </div>
                <p>
                  <RichText
                    text={
                      activeDrawn.isReversed
                        ? activeDrawn.card.readingVoice?.reversed
                        : activeDrawn.card.readingVoice?.upright
                    }
                  />
                </p>
              </div>
              {activeDrawn.card.shadowWatch && (
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  <strong>Watch out for:</strong> <RichText text={activeDrawn.card.shadowWatch} />
                </p>
              )}
              {activeDrawn.card.contrast && (
                <p style={{ margin: '0.12rem 0 0', fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                  Compare with <strong>{activeDrawn.card.contrast.cardName}</strong>: <RichText text={activeDrawn.card.contrast.diff} />
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.55rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.86rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                  {activeDrawn.isReversed && activeDrawn.card.reversalLens
                    ? `Reversal lens: ${activeDrawn.card.reversalLens.mode} — ${activeDrawn.card.reversalLens.cue}`
                    : `Visual anchor: ${activeDrawn.card.visualAnchors?.[0]?.symbol || activeDrawn.card.imagery}`}
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleAdvanceAfterInterpret}>
                  {!allInterpreted
                    ? 'Next Card'
                    : totalSlots > 1
                      ? 'Read the Weather'
                      : session.mode === 'chronicle'
                        ? 'Deliver Counsel'
                        : 'See Reading Summary'}{' '}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phase: Synthesize Elemental Balance */}
      {phase === 'synthesize' && (
        <div className="sheet fade-in">
          <div className="eyebrow">Spread Synthesis · Elemental Weather</div>
          <h3 className="display-heading" style={{ fontSize: '1.3rem', marginTop: '0.25rem' }}>
            Feel the Weather Across the Table
          </h3>
          <p style={{ margin: '0.45rem 0 0.85rem', color: 'var(--ink-secondary)' }}>
            Look across your {totalSlots} drawn cards ({energy.majors} Major Arcana, {energy.reversals}{' '}
            reversed). Which overarching current speaks loudest to {querentDisplay.name}?
          </p>

          <div className="element-meter-row">
            {Object.entries(energy.elements).map(([el, count]) => (
              <div className="element-chip" key={el}>
                <span>{el}</span>
                <strong style={{ color: count > 0 ? 'var(--gold)' : 'var(--ink-faint)' }}>{count}</strong>
              </div>
            ))}
          </div>

          <div className="choices-grid">
            {synthesisOptions.map((opt) => {
              const isChosen = synthesisPick?.id === opt.id;
              const isTrue = opt.id === energy.dominantKey;
              let cls = 'choice-card';
              if (synthesisPick) {
                if (isChosen && isTrue) cls += ' chosen-best';
                else if (isChosen && !isTrue) cls += ' chosen-miss';
                else if (isTrue) cls += ' reveal-best';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={cls}
                  disabled={Boolean(synthesisPick)}
                  onClick={() => handleChooseSynthesis(opt)}
                >
                  <div className="choice-kicker">
                    <span>{opt.title}</span>
                  </div>
                  <div className="choice-text">{opt.desc}</div>
                </button>
              );
            })}
          </div>

          {synthesisPick && (
            <div
              className={`feedback-banner ${
                synthesisPick.id === energy.dominantKey ? 'best' : 'partial'
              } fade-in`}
            >
              <div className="feedback-title">
                <Sparkles size={15} />{' '}
                {synthesisPick.id === energy.dominantKey
                  ? 'Clear Weather Reading'
                  : `Strongest Current: ${energy.dominantKey}`}
              </div>
              <p style={{ margin: 0 }}>{energy.summary}</p>
              <div style={{ marginTop: '0.6rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleAdvanceAfterSynthesis}>
                  {session.mode === 'chronicle' ? 'Speak Your Counsel' : 'See Reading Summary'}{' '}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phase: Counsel (Chronicle RPG Choice) */}
      {phase === 'counsel' && session.mode === 'chronicle' && (
        <div className="sheet fade-in">
          <div className="eyebrow">
            Chapter {session.chapterData.chapter} Decision · Shape {session.querent.name}’s Path
          </div>
          <h3 className="display-heading" style={{ fontSize: '1.3rem', marginTop: '0.25rem' }}>
            What Counsel Do You Lay Upon the Table?
          </h3>
          <p className="italic-lead" style={{ margin: '0.4rem 0 0' }}>
            The cards speak in symbols; the reader lends them voice. Your choice shapes both{' '}
            {session.querent.name}’s story and your own Atelier traits.
          </p>

          <div className="counsel-grid">
            {session.chapterData.counselOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="counsel-option"
                onClick={() => handleChooseCounsel(opt)}
              >
                <div className="counsel-tone">
                  <span>{opt.tone} Counsel</span>
                  <span>+{TRAIT_META[opt.trait]?.label}</span>
                </div>
                <h4>{opt.label}</h4>
                <p>“{opt.text}”</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Phase: Reading Summary */}
      {phase === 'critique' && (
        <div ref={critiqueRef} className="sheet fade-in">
          <div className="critique-score-row">
            <div className="wax-seal-score">
              <span className="wax-seal-num">{totalSlots}</span>
              <span className="wax-seal-label">{totalSlots === 1 ? 'Card' : 'Cards'}</span>
            </div>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <div className="eyebrow">
                {session.mode === 'chronicle'
                  ? `Chapter ${session.chapterData.chapter} Sealed · +${finalSummary.xpEarned} XP`
                  : `Reading Saved · +${finalSummary.xpEarned} XP`}
              </div>
              <h3 className="display-heading" style={{ fontSize: '1.45rem', marginTop: '0.2rem' }}>
                {finalSummary.accuracy >= 85
                  ? 'Luminous Reading'
                  : finalSummary.accuracy >= 60
                    ? 'Warm Intuition'
                    : 'Quiet Discovery'}
              </h3>
              <p style={{ margin: '0.35rem 0 0', color: 'var(--ink-secondary)' }}>
                {energy.summary}
              </p>
            </div>
          </div>

          {counselPick && (
            <div className="visitor-reaction-card">
              <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>
                Story Outcome · +{TRAIT_META[counselPick.trait]?.label}
              </div>
              <p style={{ margin: 0, fontSize: '1.08rem', color: 'var(--ink-primary)' }}>
                {counselPick.outcomeSummary}
              </p>
              <div className="postcard-tease">
                A wax-sealed postcard from {session.querent.name} now waits on your Parlor table.
              </div>
            </div>
          )}

          {session.mode === 'salon' && session.promptData && deckPool[0] && (
            <div className="visitor-reaction-card">
              <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>
                {session.promptData.name} Reacts
              </div>
              <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                {buildVisitorReaction(session.promptData, deckPool[0].card, deckPool[0].isReversed)}
              </p>
            </div>
          )}

          {/* Only show the spread story synthesis for multi-card spreads (avoids repeating 1-card voice 3×) */}
          {totalSlots > 1 && (
            <div className="voice-callout" style={{ marginBottom: '1.15rem' }}>
              <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                How This Spread Speaks Together
              </div>
              <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.55 }}>
                {deckPool.map((d, i) => {
                  const pos = spread.positions[i].label;
                  const voice = (d.isReversed ? d.card.readingVoice?.reversed : d.card.readingVoice?.upright) || '';
                  const cleanVoice = voice.replace(/^[“"]+|[”"]+$/g, '');
                  return (
                    <span key={d.card.id}>
                      <strong>{pos} ({d.card.name}{d.isReversed ? ' · R' : ''}):</strong>{' '}
                      <RichText text={cleanVoice} />
                      {i < deckPool.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </p>
            </div>
          )}

          <OrnamentDivider compact />

          <h4 className="display-heading" style={{ fontSize: '0.9rem', marginTop: '0.9rem' }}>
            Your Drawn Cards
          </h4>

          <div className="critique-card-list">
            {deckPool.map((drawn, idx) => {
              const info = getCardOrientationData(drawn.card, drawn.isReversed);
              const ans = answers[idx];
              return (
                <div className="critique-card-row" key={drawn.card.id}>
                  <div className={`critique-mini-thumb ${drawn.isReversed ? 'rev' : ''}`}>
                    <CardArtwork card={drawn.card} eager isReversed={drawn.isReversed} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span className="eyebrow">{spread.positions[idx].label}</span>
                      <span
                        className={`orientation-badge ${drawn.isReversed ? 'reversed' : 'upright'}`}
                      >
                        {drawn.isReversed ? 'Reversed' : 'Upright'}
                      </span>
                      {ans && (
                        <span
                          style={{
                            marginLeft: 'auto',
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.66rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color:
                              ans.quality === 'best'
                                ? 'var(--sage)'
                                : ans.quality === 'partial'
                                  ? 'var(--gold)'
                                  : 'var(--ink-muted)',
                          }}
                        >
                          {ans.quality === 'best'
                            ? 'Clear Match'
                            : ans.quality === 'partial'
                              ? 'Flipped Meaning'
                              : 'Another Lens'}
                        </span>
                      )}
                    </div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1rem',
                        letterSpacing: '0.06em',
                        margin: '0.2rem 0 0.25rem',
                      }}
                    >
                      {drawn.card.name}
                    </h4>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.98rem', color: 'var(--ink-secondary)' }}>
                      <RichText text={info.core} />
                    </p>
                    <p style={{ margin: 0, fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                      Reflect: <RichText text={drawn.card.prompt} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.5rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--rule)',
            }}
          >
            <button type="button" className="btn btn-outline" onClick={onExit}>
              {session.mode === 'chronicle' ? 'Return to Stories' : 'Choose Another Spread'}
            </button>
            {session.mode === 'salon' && (
              <button type="button" className="btn btn-primary" onClick={onAnotherSalon}>
                <RotateCcw size={15} /> Next Visitor
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
