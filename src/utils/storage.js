const STORAGE_KEY = 'arcana-atelier-save-v1';

export const DEFAULT_STATE = {
  xp: 0,
  readingsCompleted: 0,
  streak: 0,
  bestStreak: 0,
  settings: {
    reversals: true,
    deckScope: 'full', // 'full' | 'major'
    hintsMode: 'peek', // 'off' | 'peek' | 'on'
    sound: true,
    cloth: 'parchment', // 'parchment' | 'obsidian' | 'rose' | 'moss'
    chime: 'brass', // 'brass' | 'crystal' | 'harp'
  },
  traits: {
    empathy: 0,
    candor: 0,
    grounding: 0,
    intuition: 0,
  },
  // cardId -> { seen: number, correct: number, mastery: 0..3 }
  mastery: {},
  // querentId -> { trust: number, chaptersCompleted: number, choices: [{ chapter, label, outcomeSummary, cards, date }] }
  chronicle: {},
  // recent salon & chronicle readings (max 20)
  journal: [],
  // completed Academy lesson IDs
  completedLessons: [],
  // personal intuitive notes per cardId -> string
  studyNotes: {},
  // { dateKey: string, cardId: string, isReversed: boolean, pulled: boolean } | null
  dailyDraw: null,
  // wax-sealed postcards sent by Chronicle querents (max 12)
  postcards: [],
};

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_STATE;

    const mastery = {};
    if (isPlainObject(parsed.mastery)) {
      for (const [cardId, entry] of Object.entries(parsed.mastery)) {
        if (isPlainObject(entry)) {
          mastery[cardId] = {
            seen: Number.isFinite(entry.seen) && entry.seen >= 0 ? entry.seen : 0,
            correct: Number.isFinite(entry.correct) && entry.correct >= 0 ? entry.correct : 0,
          };
        }
      }
    }

    const journal = Array.isArray(parsed.journal)
      ? parsed.journal
          .filter((entry) => isPlainObject(entry) && Array.isArray(entry.cards))
          .slice(0, 20)
      : [];

    const postcards = Array.isArray(parsed.postcards)
      ? parsed.postcards
          .filter((pc) => isPlainObject(pc) && typeof pc.id === 'string' && typeof pc.from === 'string')
          .slice(0, 12)
      : [];

    const dailyDraw =
      isPlainObject(parsed.dailyDraw) && typeof parsed.dailyDraw.cardId === 'string'
        ? parsed.dailyDraw
        : null;

    return {
      ...DEFAULT_STATE,
      xp: Number.isFinite(parsed.xp) && parsed.xp >= 0 ? parsed.xp : 0,
      readingsCompleted:
        Number.isFinite(parsed.readingsCompleted) && parsed.readingsCompleted >= 0
          ? parsed.readingsCompleted
          : 0,
      streak: Number.isFinite(parsed.streak) && parsed.streak >= 0 ? parsed.streak : 0,
      bestStreak:
        Number.isFinite(parsed.bestStreak) && parsed.bestStreak >= 0 ? parsed.bestStreak : 0,
      settings: {
        ...DEFAULT_STATE.settings,
        ...(isPlainObject(parsed.settings) ? parsed.settings : {}),
      },
      traits: {
        ...DEFAULT_STATE.traits,
        ...(isPlainObject(parsed.traits) ? parsed.traits : {}),
      },
      mastery,
      chronicle: isPlainObject(parsed.chronicle) ? parsed.chronicle : {},
      journal,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id) => typeof id === 'string')
        : [],
      studyNotes: isPlainObject(parsed.studyNotes) ? parsed.studyNotes : {},
      dailyDraw,
      postcards,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function computeMasteryLevel(entry) {
  if (!entry || entry.seen === 0) return 0;
  const accuracy = entry.correct / entry.seen;
  if (entry.correct >= 3 && accuracy >= 0.75) return 3; // Mastered
  if (entry.correct >= 1 && accuracy >= 0.5) return 2; // Familiar
  return 1; // Encountered
}

export function resetAllState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return structuredClone ? structuredClone(DEFAULT_STATE) : JSON.parse(JSON.stringify(DEFAULT_STATE));
}
