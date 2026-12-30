export const SPREADS = {
  single: {
    id: 'single',
    name: 'Single Draw',
    subtitle: 'Focused Insight',
    description: 'One quiet card to anchor intention, sharpen clarity, or test your reading instinct.',
    difficulty: 'Apprentice',
    positions: [
      { id: 'focus', label: 'The Heart of the Matter', prompt: 'What single current asks for clearest attention here?' },
    ],
  },
  ppf: {
    id: 'ppf',
    name: 'Three-Card Horizon',
    subtitle: 'Past · Present · Future',
    description: 'Traces the arc of a dilemma—what shaped the ground, what presses now, and where the tide leads.',
    difficulty: 'Adept',
    positions: [
      { id: 'past', label: 'Past Roots', prompt: 'What prior current or choice set this moment in motion?' },
      { id: 'present', label: 'Present Threshold', prompt: 'What force stands active in the room right now?' },
      { id: 'future', label: 'Unfolding Course', prompt: 'Where does the current trajectory carry them if heeded?' },
    ],
  },
  soa: {
    id: 'soa',
    name: 'Three-Card Counsel',
    subtitle: 'Situation · Obstacle · Advice',
    description: 'A practical parlor spread built for real crossroads and actionable guidance.',
    difficulty: 'Adept',
    positions: [
      { id: 'situation', label: 'The Situation', prompt: 'What defines the querent’s real position today?' },
      { id: 'obstacle', label: 'The Crossing Shadow', prompt: 'What friction, fear, or blind spot complicates the path?' },
      { id: 'advice', label: 'The Offered Counsel', prompt: 'What steady attitude or step best serves them next?' },
    ],
  },
  cross: {
    id: 'cross',
    name: 'Five-Card Cross',
    subtitle: 'Core · Crossing · Root · Past · Outcome',
    description: 'A deep atelier layout uncovering hidden roots, crossing tensions, and the emerging harvest.',
    difficulty: 'Master',
    positions: [
      { id: 'core', label: 'Heart of Inquiry', prompt: 'What central energy anchors the entire reading?' },
      { id: 'crossing', label: 'Crossing Force', prompt: 'What tests, sharpens, or opposes the core?' },
      { id: 'root', label: 'Hidden Foundation', prompt: 'What quieter root beneath the surface fuels this?' },
      { id: 'recent', label: 'Passing Tide', prompt: 'What recent influence is now loosening its hold?' },
      { id: 'outcome', label: 'Emerging Outcome', prompt: 'What shape awaits if the lesson is honestly met?' },
    ],
  },
};

export const SPREAD_LIST = Object.values(SPREADS);
