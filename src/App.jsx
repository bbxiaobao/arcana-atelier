import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  GraduationCap,
  ScrollText,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FULL_DECK, getCardById } from './data/deck.js';
import { SPREAD_LIST } from './data/spreads.js';
import { QUERENTS, SALON_PROMPTS } from './data/stories.js';
import { ACADEMY_LESSONS } from './data/foundations.js';
import { getMasterRank } from './utils/readingEngine.js';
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
import cardBackImg from './assets/card-back.jpg';

function pickSalonPrompt(prevName = '') {
  const pool = SALON_PROMPTS.filter((p) => p.name !== prevName);
  return pool[Math.floor(Math.random() * pool.length)] || SALON_PROMPTS[0];
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState('home'); // 'home' | 'academy' | 'chronicle' | 'salon' | 'grimoire' | 'reading'
  const [selectedSpreadId, setSelectedSpreadId] = useState('soa');
  const [activeSession, setActiveSession] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [grimoireExternalCard, setGrimoireExternalCard] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const rank = getMasterRank(state.xp);
  const masteredCount = FULL_DECK.filter((c) => computeMasteryLevel(state.mastery[c.id]) === 3).length;
  const completedChapters = QUERENTS.reduce(
    (sum, q) => sum + (state.chronicle[q.id]?.chaptersCompleted || 0),
    0
  );
  const totalChapters = QUERENTS.reduce((sum, q) => sum + q.chapters.length, 0);

  const heroCenterCard = getCardById('major-17'); // The Star

  const updateSettings = (patch) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleStartChronicleChapter = (querent, chapterData) => {
    setActiveSession({
      mode: 'chronicle',
      spreadId: chapterData.spreadId,
      querent,
      chapterData,
      promptData: null,
      seed: `chron-${querent.id}-${chapterData.chapter}-${Date.now()}`,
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

  const handleReadingComplete = (result) => {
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
      }

      const isGoodReading = result.accuracy >= 65;
      const nextStreak = isGoodReading ? prev.streak + 1 : 0;

      const entry = {
        id: `${Date.now()}`,
        mode: result.mode,
        querentName: result.querentName,
        spreadName: result.spreadName,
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
        journal: [entry, ...prev.journal].slice(0, 20),
      };
    });
  };

  const handleReset = () => {
    setState(resetAllState());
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
            <span className="brand-sub">Tarot Practice &amp; Chronicle</span>
          </div>
        </button>

        <nav className="site-nav" aria-label="Primary navigation">
          {[
            ['home', 'Parlor', Sparkles],
            ['academy', 'Academy', GraduationCap],
            ['chronicle', 'Chronicle', ScrollText],
            ['salon', 'Salon', Compass],
            ['grimoire', 'Grimoire', BookOpen],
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
          <div className="rank-chip" title={`${state.xp} XP accumulated`}>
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
            <section className="home-hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  {state.settings.deckScope === 'full' ? '78-Card Intuitive RWS Masterclass' : '22 Major Arcana'}
                  {' · '}
                  {state.settings.reversals ? 'Reversals Active' : 'Upright Only'}
                </div>
                <h1>Read the Image. Trust Your Intuition.</h1>
                <p>
                  A masterclass parlor where you learn to read Rider-Waite-Smith tarot by seeing
                  story, element, stage, and energy — never rote flashcard memorization.
                </p>

                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setView('academy')}
                  >
                    Start Academy <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setView('chronicle')}
                  >
                    Enter Chronicle
                  </button>
                </div>

                <div className="hero-stats">
                  <div className="hero-stat">
                    <span className="hero-stat-val">
                      {state.completedLessons.length}/{ACADEMY_LESSONS.length}
                    </span>
                    <span className="hero-stat-label">Lessons</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-val">{state.readingsCompleted}</span>
                    <span className="hero-stat-label">Readings</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-val">
                      {completedChapters}/{totalChapters}
                    </span>
                    <span className="hero-stat-label">Chapters</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-val">{masteredCount}/78</span>
                    <span className="hero-stat-label">Mastered</span>
                  </div>
                </div>
              </div>

              <div className="hero-deck-stage" aria-hidden="true">
                <div className="stage-card stage-card-left">
                  <img className="stage-back-img" src={cardBackImg} alt="" />
                </div>
                <div className="stage-card stage-card-right">
                  <img className="stage-back-img" src={cardBackImg} alt="" />
                </div>
                <div className="stage-card stage-card-center">
                  <TarotCard card={heroCenterCard} flipped size="lg" />
                </div>
              </div>
            </section>

            <OrnamentDivider />

            <section className="mode-grid mode-grid-4">
              <button type="button" className="mode-card" onClick={() => setView('academy')}>
                <div className="mode-card-top">
                  <GraduationCap size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Masterclass</span>
                </div>
                <h3>The Academy</h3>
                <p>
                  Seven interactive lessons: image-first reading, elemental weather, the Suit × Stage
                  formula lab, reversal lenses, and the Fool’s Journey.
                </p>
                <div className="mode-card-foot">
                  {state.completedLessons.length}/{ACADEMY_LESSONS.length} lessons <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('chronicle')}>
                <div className="mode-card-top">
                  <ScrollText size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Story Mode</span>
                </div>
                <h3>The Chronicle</h3>
                <p>
                  Four recurring visitors—Camila, Marcus, Mira, and Jae-Min—return across three
                  branching chapters shaped by your counsel.
                </p>
                <div className="mode-card-foot">
                  {completedChapters}/{totalChapters} chapters sealed <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('salon')}>
                <div className="mode-card-top">
                  <Compass size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Coaching</span>
                </div>
                <h3>Practice Salon</h3>
                <p>
                  Guided readings with Observe-First cues, spoken reading voice, elemental
                  synthesis, and master spread walkthroughs.
                </p>
                <div className="mode-card-foot">
                  4 spreads available <ArrowRight size={12} />
                </div>
              </button>

              <button type="button" className="mode-card" onClick={() => setView('grimoire')}>
                <div className="mode-card-top">
                  <BookOpen size={22} />
                  <span className="eyebrow" style={{ fontSize: '0.62rem' }}>Study Codex</span>
                </div>
                <h3>The Grimoire</h3>
                <p>
                  Compare all four Fives or Queens, inspect symbols, flip reversal lenses, and keep
                  your own intuitive notes per plate.
                </p>
                <div className="mode-card-foot">
                  {masteredCount} of 78 mastered <ArrowRight size={12} />
                </div>
              </button>
            </section>

            {/* Recent Journal Entries */}
            {state.journal.length > 0 && (
              <section className="sheet" style={{ marginTop: '1.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div className="eyebrow">Parlor Record</div>
                    <h2 className="display-heading" style={{ fontSize: '1.15rem', marginTop: '0.15rem' }}>
                      Recent Readings
                    </h2>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontStyle: 'italic', color: 'var(--ink-muted)' }}>
                    Best streak: {state.bestStreak}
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
                          {entry.chapterTitle ? `Ch. ${entry.chapterTitle}` : entry.spreadName}
                        </span>
                        <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                          {entry.cards.join(' · ')}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', fontFamily: 'var(--font-display)', fontSize: '0.72rem', letterSpacing: '0.1em' }}>
                        <div style={{ color: entry.accuracy >= 70 ? 'var(--sage)' : 'var(--gold)' }}>
                          {entry.accuracy}% Resonance
                        </div>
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
          />
        )}

        {/* ===== SALON SELECTOR ===== */}
        {view === 'salon' && (
          <section className="fade-in">
            <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 1.35rem' }}>
              <div className="eyebrow">Reading Simulator · Endless Practice</div>
              <h1 className="display-heading" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', marginTop: '0.35rem' }}>
                The Practice Salon
              </h1>
              <p className="italic-lead" style={{ margin: '0.45rem 0 0', fontSize: '1.08rem' }}>
                Choose a traditional spread layout. A fresh visitor and dilemma await behind the
                parlor door.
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

      <SettingsDrawer
        open={settingsOpen}
        settings={state.settings}
        onUpdateSettings={updateSettings}
        onReset={handleReset}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
