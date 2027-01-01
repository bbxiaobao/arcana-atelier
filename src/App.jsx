import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  GraduationCap,
  Mail,
  RotateCcw,
  ScrollText,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FULL_DECK, getCardById, getCardOrientationData } from './data/deck.js';
import { SPREAD_LIST } from './data/spreads.js';
import { QUERENTS, SALON_PROMPTS, buildChroniclePostcard } from './data/stories.js';
import { CHIME_TIMBRES, PARLOR_CLOTHS } from './data/keepsakes.js';
import { ACADEMY_LESSONS } from './data/foundations.js';
import { drawCards, getMasterRank } from './utils/readingEngine.js';
import { playFlip, playPaperRustle, playSealStamp, setChimeTimbre } from './utils/sound.js';
import {
  computeMasteryLevel,
  loadState,
  resetAllState,
  saveState,
} from './utils/storage.js';
import { AtelierEmblem, OrnamentDivider } from './components/OrnamentDivider.jsx';
import { TarotCard } from './components/TarotCard.jsx';
import { ReadingTable } from './components/ReadingTable.jsx';
import { ChronicleView } from './components/ChronicleView.jsx';
import { GrimoireView } from './components/GrimoireView.jsx';
import { AcademyView } from './components/AcademyView.jsx';
import { SettingsDrawer } from './components/SettingsDrawer.jsx';
import { RichText } from './components/RichText.jsx';
import cardBackImg from './assets/card-back.jpg';

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function pickSalonPrompt(prevName = '') {
  const pool = SALON_PROMPTS.filter((p) => p.name !== prevName);
  return pool[Math.floor(Math.random() * pool.length)] || SALON_PROMPTS[0];
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState('home'); // 'home' | 'academy' | 'chronicle' | 'salon' | 'grimoire' | 'reading'
  const [selectedSpreadId, setSelectedSpreadId] = useState('single');
  const [activeSession, setActiveSession] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [grimoireExternalCard, setGrimoireExternalCard] = useState(null);
  const [unlockToast, setUnlockToast] = useState(null);
  const [pendingDaily, setPendingDaily] = useState(() =>
    drawCards(1, { scope: 'full', reversals: true })[0]
  );

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    const cloth = state.settings.cloth || 'parchment';
    document.documentElement.setAttribute('data-cloth', cloth);
  }, [state.settings.cloth]);

  useEffect(() => {
    setChimeTimbre(state.settings.chime || 'brass');
  }, [state.settings.chime]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  useEffect(() => {
    if (!unlockToast) return undefined;
    const id = setTimeout(() => setUnlockToast(null), 4600);
    return () => clearTimeout(id);
  }, [unlockToast]);

  const checkKeepsakeUnlocks = (prevProgress, nextProgress) => {
    for (const cloth of PARLOR_CLOTHS) {
      if (!cloth.isUnlocked(prevProgress) && cloth.isUnlocked(nextProgress)) {
        setUnlockToast(`New parlor cloth unlocked: ${cloth.name}`);
        return;
      }
    }
    for (const chime of CHIME_TIMBRES) {
      if (!chime.isUnlocked(prevProgress) && chime.isUnlocked(nextProgress)) {
        setUnlockToast(`New chime timbre unlocked: ${chime.name}`);
        return;
      }
    }
  };

  const todayKey = getTodayKey();
  const savedDaily =
    state.dailyDraw?.dateKey === todayKey && state.dailyDraw?.cardId
      ? state.dailyDraw
      : null;
  const dailyCard = savedDaily ? getCardById(savedDaily.cardId) : pendingDaily?.card;
  const dailyReversed = savedDaily ? Boolean(savedDaily.isReversed) : Boolean(pendingDaily?.isReversed);
  const dailyPulled = Boolean(savedDaily?.pulled && dailyCard);
  const dailyOrientation = dailyCard ? getCardOrientationData(dailyCard, dailyReversed) : null;

  const rank = getMasterRank(state.xp);
  const collectedCount = FULL_DECK.filter((c) => computeMasteryLevel(state.mastery[c.id]) > 0).length;
  const completedChapters = QUERENTS.reduce(
    (sum, q) => sum + (state.chronicle[q.id]?.chaptersCompleted || 0),
    0
  );
  const totalChapters = QUERENTS.reduce((sum, q) => sum + q.chapters.length, 0);

  const updateSettings = (patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handlePullDailyCard = () => {
    if (dailyPulled) return;
    const [drawn] = drawCards(1, {
      scope: state.settings.deckScope,
      reversals: state.settings.reversals,
    });
    const chosen = drawn || pendingDaily;
    setPendingDaily(chosen);
    playFlip(state.settings.sound, {
      isMajor: chosen.card.arcana === 'major',
      isReversed: chosen.isReversed,
    });
    const isNewCard = !(state.mastery[chosen.card.id]?.seen > 0);
    if (isNewCard) {
      checkKeepsakeUnlocks(
        { collected: collectedCount, chapters: completedChapters },
        { collected: collectedCount + 1, chapters: completedChapters }
      );
    }
    setState((prev) => {
      const current = prev.mastery[chosen.card.id] || { seen: 0, correct: 0 };
      const entry = {
        id: `${Date.now()}`,
        mode: 'daily',
        querentName: 'Daily Ritual',
        spreadName: 'One-Card Pull',
        chapter: null,
        chapterTitle: null,
        xpEarned: 15,
        cards: [`${chosen.card.name}${chosen.isReversed ? ' (R)' : ''}`],
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      };
      return {
        ...prev,
        xp: prev.xp + 15,
        readingsCompleted: prev.readingsCompleted + 1,
        dailyDraw: {
          dateKey: todayKey,
          cardId: chosen.card.id,
          isReversed: chosen.isReversed,
          pulled: true,
        },
        mastery: {
          ...prev.mastery,
          [chosen.card.id]: {
            seen: current.seen + 1,
            correct: current.correct,
          },
        },
        journal: [entry, ...prev.journal].slice(0, 20),
      };
    });
  };

  const handleDrawAnotherDaily = () => {
    const [fresh] = drawCards(1, {
      scope: state.settings.deckScope,
      reversals: state.settings.reversals,
    });
    setPendingDaily(fresh);
    playPaperRustle(state.settings.sound);
    setState((prev) => ({
      ...prev,
      dailyDraw: null,
    }));
  };

  const handleStartChronicleChapter = (querent, chapterData, overrideSpreadId = null) => {
    setActiveSession({
      mode: 'chronicle',
      spreadId: overrideSpreadId || chapterData.spreadId,
      querent,
      chapterData,
      promptData: null,
      seed: `chron-${querent.id}-${chapterData.chapter}-${overrideSpreadId || 'full'}-${Date.now()}`,
    });
    setView('reading');
  };

  const handleStartSalon = (spreadId = selectedSpreadId, prevName = '') => {
    const promptData = pickSalonPrompt(prevName);
    setActiveSession({
      mode: 'salon',
      spreadId,
      querent: null,
      chapterData: null,
      promptData,
      seed: `salon-${spreadId}-${Date.now()}`,
    });
    setView('reading');
  };

  const handleOpenPostcard = (postcardId) => {
    playSealStamp(state.settings.sound);
    setState((prev) => ({
      ...prev,
      postcards: prev.postcards.map((pc) =>
        pc.id === postcardId ? { ...pc, opened: true } : pc
      ),
    }));
  };

  const handleReadingComplete = (result) => {
    const newlyMetIds = new Set(
      result.cardResults
        .filter((item) => !(state.mastery[item.cardId]?.seen > 0))
        .map((item) => item.cardId)
    );
    const chapterBumped =
      result.mode === 'chronicle' &&
      result.querentId &&
      (result.chapter || 1) > (state.chronicle[result.querentId]?.chaptersCompleted || 0);
    checkKeepsakeUnlocks(
      { collected: collectedCount, chapters: completedChapters },
      {
        collected: collectedCount + newlyMetIds.size,
        chapters: completedChapters + (chapterBumped ? 1 : 0),
      }
    );
    setState((prev) => {
      const nextMastery = { ...prev.mastery };
      for (const item of result.cardResults) {
        const current = nextMastery[item.cardId] || { seen: 0, correct: 0 };
        nextMastery[item.cardId] = {
          seen: current.seen + 1,
          correct: current.correct + (item.quality === 'best' ? 1 : 0),
        };
      }

      const nextTraits = { ...prev.traits };
      const nextChronicle = { ...prev.chronicle };
      let nextPostcards = prev.postcards || [];
      if (result.mode === 'chronicle' && result.querentId) {
        const existing = nextChronicle[result.querentId] || {
          trust: 0,
          chaptersCompleted: 0,
          choices: [],
        };
        const advanceCount = Math.max(existing.chaptersCompleted, result.chapter || 1);
        nextChronicle[result.querentId] = {
          trust: existing.trust + (result.counsel?.trustDelta || 1),
          chaptersCompleted: advanceCount,
          choices: [
            ...existing.choices,
            {
              chapter: result.chapter,
              label: result.counsel?.label || '',
              outcomeSummary: result.counsel?.outcomeSummary || '',
              date: new Date().toLocaleDateString(),
            },
          ].slice(-6),
        };
        if (result.counsel?.trait) {
          nextTraits[result.counsel.trait] = (nextTraits[result.counsel.trait] || 0) + 1;
        }
        const querentObj = QUERENTS.find((q) => q.id === result.querentId);
        const chapterObj = querentObj?.chapters.find((ch) => ch.chapter === result.chapter);
        const leadCard = result.leadCardId ? getCardById(result.leadCardId) : null;
        const card = buildChroniclePostcard(querentObj, chapterObj, result.counsel, leadCard, result.leadCardReversed);
        if (card) {
          const { portrait: _omit, ...storable } = card;
          nextPostcards = [{ ...storable, querentId: result.querentId }, ...nextPostcards].slice(0, 12);
        }
      }

      // Zero-guilt streak: showing up always counts forward.
      const nextStreak = prev.streak + 1;

      const entry = {
        id: `${Date.now()}`,
        mode: result.mode,
        querentName: result.querentName,
        spreadName: result.spreadName,
        chapter: result.chapter,
        chapterTitle: result.chapterTitle,
        accuracy: result.accuracy,
        xpEarned: result.xpEarned,
        cards: result.cardResults.map((c) => `${c.cardName}${c.isReversed ? ' (R)' : ''}`),
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      };

      return {
        ...prev,
        xp: prev.xp + result.xpEarned,
        readingsCompleted: prev.readingsCompleted + 1,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        traits: nextTraits,
        mastery: nextMastery,
        chronicle: nextChronicle,
        postcards: nextPostcards,
        journal: [entry, ...prev.journal].slice(0, 20),
      };
    });
  };

  const handleReset = () => {
    setState(resetAllState());
    setPendingDaily(drawCards(1, { scope: 'full', reversals: true })[0]);
    setActiveSession(null);
    setView('home');
  };

  const handleToggleLessonComplete = (lessonId) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const nextLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 25,
        completedLessons: nextLessons,
      };
    });
  };

  const handleSaveStudyNote = (cardId, noteText) => {
    setState((prev) => ({
      ...prev,
      studyNotes: { ...prev.studyNotes, [cardId]: noteText },
    }));
  };

  const handleOpenCardInGrimoire = (card) => {
    setGrimoireExternalCard(card);
    setView('grimoire');
  };

  return (
    <div className="app-shell">
      {/* Persistent Atelier Header */}
      <header className="site-header">
        <button type="button" className="brand-btn" onClick={() => setView('home')}>
          <AtelierEmblem className="brand-emblem" />
          <div className="brand-text">
            <span className="brand-title">The Arcana Atelier</span>
            <span className="brand-sub">Cozy Tarot Ritual &amp; Chronicle</span>
          </div>
        </button>

        <nav className="site-nav" aria-label="Primary navigation">
          {[
            ['home', 'Parlor', Sparkles],
            ['chronicle', 'Chronicle', ScrollText],
            ['salon', 'Salon', Compass],
            ['grimoire', 'Grimoire', BookOpen],
            ['academy', 'Academy', GraduationCap],
          ].map(([key, label, Icon]) => {
            const isActive =
              view === key ||
              (view === 'reading' && activeSession?.mode === key);
            return (
              <button
                key={key}
                type="button"
                className={`nav-tab ${isActive ? 'active' : ''}`}
                onClick={() => setView(key)}
              >
                <Icon size={14} /> {label}
              </button>
            );
          })}
        </nav>

        <div className="header-actions">
          <div className="rank-chip" title={`${state.xp} XP gathered`}>
            <Feather size={13} />
            <span>{rank.title}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => updateSettings({ sound: !state.settings.sound })}
            aria-label={state.settings.sound ? 'Mute sound effects' : 'Enable sound effects'}
            title={state.settings.sound ? 'Mute parlor sounds' : 'Enable parlor sounds'}
          >
            {state.settings.sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open table settings"
            title="Table rules & settings"
          >
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* ===== PARLOR HOME ===== */}
        {view === 'home' && (
          <div className="fade-in">
            <section className="home-hero ritual-hero">
              <div className="hero-deck-stage daily-stage">
                <div className="stage-card stage-card-left" aria-hidden="true">
                  <img className="stage-back-img" src={cardBackImg} alt="" />
                </div>
                <div className="stage-card stage-card-right" aria-hidden="true">
                  <img className="stage-back-img" src={cardBackImg} alt="" />
                </div>
                <div className={`stage-card stage-card-center ${dailyPulled ? 'revealed' : ''}`}>
                  <TarotCard
                    card={dailyCard}
                    isReversed={dailyReversed}
                    flipped={dailyPulled}
                    size="lg"
                    eager
                    showRevealHint={!dailyPulled}
                    revealHintText="Tap to Turn"
                    onClick={dailyPulled ? () => handleOpenCardInGrimoire(dailyCard) : handlePullDailyCard}
                  />
                </div>
              </div>

              <div className="hero-copy">
                <div className="eyebrow">
                  {dailyPulled
                    ? `Today’s Card · ${dailyCard?.element}${dailyReversed ? ' · Reversed' : ''}`
                    : state.settings.deckScope === 'full'
                      ? '78-Card Deck · Zero Quiz Required'
                      : '22 Major Arcana · Zero Quiz Required'}
                </div>

                {!dailyPulled ? (
                  <>
                    <h1>Today’s Card</h1>
                    <p>
                      A quiet two-minute ritual for your phone. Tap the card to turn it over—no
                      memorizing, no scoring, just one vivid image to sit with today.
                    </p>
                    <div className="hero-cta-row">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handlePullDailyCard}
                      >
                        <Sparkles size={15} /> Pull Today’s Card
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setView('chronicle')}
                      >
                        Visit the Stories
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="daily-reveal-card fade-in">
                    <h1>{dailyCard?.name}</h1>
                    <p className="daily-whisper">
                      <RichText text={dailyOrientation?.advice || dailyCard?.prompt} />
                    </p>
                    {dailyCard?.energy?.somatic && (
                      <p className="daily-somatic">{dailyCard.energy.somatic}</p>
                    )}
                    <div className="hero-cta-row" style={{ marginTop: '1rem' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleOpenCardInGrimoire(dailyCard)}
                      >
                        <BookOpen size={14} /> Open Card Note
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={handleDrawAnotherDaily}
                      >
                        <RotateCcw size={14} /> Pull Another
                      </button>
                    </div>
                  </div>
                )}

                <div className="hero-stats">
                  <div className="hero-stat">
                    <span className="hero-stat-val">{collectedCount}/78</span>
                    <span className="hero-stat-label">Collected</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-val">{completedChapters}/{totalChapters}</span>
                    <span className="hero-stat-label">Stories</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-val">{state.readingsCompleted}</span>
                    <span className="hero-stat-label">{state.readingsCompleted === 1 ? 'Pull' : 'Pulls'}</span>
                  </div>
                </div>
              </div>
            </section>

            <OrnamentDivider />

            {/* Wax-Sealed Parlor Postcard */}
            {state.postcards?.length > 0 && (() => {
              const latest = state.postcards[0];
              const sender = QUERENTS.find((q) => q.id === latest.querentId);
              return (
                <section className={`postcard-banner ${latest.opened ? 'opened' : 'sealed'} fade-in`} style={{ marginBottom: '1.35rem' }}>
                  {sender?.portrait && (
                    <div className="postcard-avatar">
                      <img src={sender.portrait} alt={latest.from} />
                    </div>
                  )}
                  <div className="postcard-body">
                    <div className="eyebrow" style={{ fontSize: '0.6rem' }}>
                      <Mail size={11} style={{ verticalAlign: '-1px', marginRight: '0.3rem' }} />
                      Postcard from {latest.from} · {latest.date}
                    </div>
                    {latest.opened ? (
                      <>
                        <p className="postcard-note">{latest.body}</p>
                        <span className="postcard-card-tag">Kept beside {latest.cardName}</span>
                      </>
                    ) : (
                      <p className="postcard-note" style={{ fontStyle: 'italic' }}>
                        A wax-sealed note about your counsel in Ch. {latest.chapter}: {latest.chapterTitle} waits on the parlor cloth.
                      </p>
                    )}
                  </div>
                  {!latest.opened && (
                    <button
                      type="button"
                      className="wax-seal-btn"
                      onClick={() => handleOpenPostcard(latest.id)}
                      aria-label={`Break wax seal to read postcard from ${latest.from}`}
                    >
                      <span>Break<br />Seal</span>
                    </button>
                  )}
                </section>
              );
            })()}

            <section className="mode-grid mode-grid-4">
              <button type="button" className="mode-card" onClick={() => setView('chronicle')}>
                <div className="mode-card-top">
                  <ScrollText size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Story Mode</span>
                </div>
                <h3>The Chronicle</h3>
                <p>
                  Four queer recurring visitors—Camila, Marcus, Mira, and Jae-Min—return across
                  three chapters shaped by your counsel.
                </p>
                <div className="mode-card-foot">
                  {completedChapters}/{totalChapters} chapters sealed <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('salon')}>
                <div className="mode-card-top">
                  <Compass size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Quick Pulls</span>
                </div>
                <h3>Practice Salon</h3>
                <p>
                  Draw 1, 3, or 5 cards for a fresh visitor behind the parlor door—with optional
                  intuition guesses when you’re in the mood.
                </p>
                <div className="mode-card-foot">
                  Single draw ready <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('grimoire')}>
                <div className="mode-card-top">
                  <BookOpen size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Deck Codex</span>
                </div>
                <h3>The Grimoire</h3>
                <p>
                  Browse all 78 gilded plates, peek at upright and reversed meanings, and tuck your
                  own whispers under any card.
                </p>
                <div className="mode-card-foot">
                  {collectedCount} of 78 met <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('academy')}>
                <div className="mode-card-top">
                  <GraduationCap size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Optional Guide</span>
                </div>
                <h3>The Academy</h3>
                <p>
                  Seven relaxed interactive guides on reading pictures, elements, and reversals—zero
                  exams required.
                </p>
                <div className="mode-card-foot">
                  {state.completedLessons.length}/{ACADEMY_LESSONS.length} explored <ArrowRight size={12} />
                </div>
              </button>
            </section>

            {/* Recent Journal Entries */}
            {state.journal.length > 0 && (
              <section className="sheet" style={{ marginTop: '1.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div className="eyebrow">Parlor Keepsake</div>
                    <h2 className="display-heading" style={{ fontSize: '1.15rem', marginTop: '0.15rem' }}>
                      Recent Pulls
                    </h2>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                    {state.readingsCompleted} {state.readingsCompleted === 1 ? 'visit' : 'visits'} recorded
                  </span>
                </div>

                <div className="journal-list">
                  {state.journal.slice(0, 4).map((entry) => (
                    <div className="journal-entry" key={entry.id}>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          {entry.querentName}
                        </strong>
                        <span style={{ marginLeft: '0.55rem', fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                          {entry.chapterTitle
                            ? entry.chapter
                              ? `Ch. ${entry.chapter}: ${entry.chapterTitle}`
                              : entry.chapterTitle
                            : entry.spreadName}
                        </span>
                        <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                          {entry.cards.join(' · ')}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', fontFamily: 'var(--font-display)', fontSize: '0.72rem', letterSpacing: '0.1em' }}>
                        <div style={{ color: 'var(--ink-muted)' }}>{entry.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ===== CHRONICLE HUB ===== */}
        {view === 'chronicle' && (
          <ChronicleView
            chronicleState={state.chronicle}
            traits={state.traits}
            onStartChapter={handleStartChronicleChapter}
            onCheckIn={(querent, chapterData) =>
              handleStartChronicleChapter(querent, chapterData, 'single')
            }
          />
        )}

        {/* ===== SALON SELECTOR ===== */}
        {view === 'salon' && (
          <section className="fade-in">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.35rem' }}>
              <div className="eyebrow">Practice Salon · Visitors &amp; Spreads</div>
              <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
                The Practice Salon
              </h1>
              <p className="italic-lead" style={{ margin: '0.45rem 0 0', fontSize: '1.08rem' }}>
                Start with a cozy single card or lay a fuller spread. A fresh visitor awaits behind
                the parlor door.
              </p>
              <OrnamentDivider compact />
            </div>

            <div className="spread-choice-grid">
              {SPREAD_LIST.map((spread) => {
                const isSelected = selectedSpreadId === spread.id;
                return (
                  <button
                    key={spread.id}
                    type="button"
                    className={`spread-choice-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedSpreadId(spread.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="eyebrow" style={{ fontSize: '0.64rem' }}>
                        {spread.positions.length} {spread.positions.length === 1 ? 'Card' : 'Cards'} · {spread.difficulty}
                      </span>
                      <span style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                        {spread.subtitle}
                      </span>
                    </div>
                    <h3 className="display-heading" style={{ fontSize: '1.12rem', marginTop: '0.15rem' }}>
                      {spread.name}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--ink-secondary)' }}>
                      {spread.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleStartSalon(selectedSpreadId)}
              >
                Welcome Next Visitor <ArrowRight size={15} />
              </button>
            </div>
          </section>
        )}

        {/* ===== ACADEMY MASTERCLASS ===== */}
        {view === 'academy' && (
          <AcademyView
            completedLessons={state.completedLessons}
            onToggleLessonComplete={handleToggleLessonComplete}
            onOpenCardInGrimoire={handleOpenCardInGrimoire}
            onJumpToSalon={() => setView('salon')}
          />
        )}

        {/* ===== GRIMOIRE CODEX ===== */}
        {view === 'grimoire' && (
          <GrimoireView
            key={grimoireExternalCard?.id || 'grimoire'}
            mastery={state.mastery}
            studyNotes={state.studyNotes}
            onSaveNote={handleSaveStudyNote}
            initialCard={grimoireExternalCard}
            onClearInitialCard={() => setGrimoireExternalCard(null)}
          />
        )}

        {/* ===== ACTIVE READING TABLE ===== */}
        {view === 'reading' && activeSession && (
          <ReadingTable
            key={activeSession.seed}
            session={activeSession}
            settings={state.settings}
            onComplete={handleReadingComplete}
            onExit={() => setView(activeSession.mode === 'chronicle' ? 'chronicle' : 'salon')}
            onAnotherSalon={() =>
              handleStartSalon(activeSession.spreadId, activeSession.promptData?.name || '')
            }
          />
        )}
      </main>

      <footer className="atelier-colophon">
        <span>
          Inspired by the 1909 Smith-Waite tarot tradition — honoring artist{' '}
          <strong>Pamela Colman Smith (&ldquo;Pixie&rdquo;)</strong>.
        </span>
      </footer>

      {unlockToast && (
        <button
          type="button"
          className="keepsake-toast fade-in"
          onClick={() => {
            setUnlockToast(null);
            setSettingsOpen(true);
          }}
        >
          <Sparkles size={14} /> {unlockToast} — Tap to view
        </button>
      )}

      <SettingsDrawer
        open={settingsOpen}
        settings={state.settings}
        collectedCount={collectedCount}
        completedChapters={completedChapters}
        onUpdateSettings={updateSettings}
        onReset={handleReset}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
