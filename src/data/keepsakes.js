// Cozy zero-FOMO cosmetic keepsakes unlocked simply by meeting cards and stories.

export const PARLOR_CLOTHS = [
  {
    id: 'parchment',
    name: 'Heirloom Parchment',
    swatch: 'linear-gradient(135deg, #f6eedd, #dec9a4)',
    desc: 'Warm candlelit linen paper with antique sepia ink.',
    isUnlocked: () => true,
    hint: 'Always open',
  },
  {
    id: 'obsidian',
    name: 'Obsidian Plum',
    swatch: 'linear-gradient(135deg, #2b1f29, #181117)',
    desc: 'Deep velvet dark mode matching the botanical gold plates.',
    isUnlocked: ({ collected }) => collected >= 5,
    hint: 'Meet 5 cards',
  },
  {
    id: 'rose',
    name: 'Dusty Rose Tea',
    swatch: 'linear-gradient(135deg, #f1dfe0, #d8b5b9)',
    desc: 'Soft blush-rose wash inspired by dried garden petals.',
    isUnlocked: ({ collected, chapters }) => collected >= 12 || chapters >= 1,
    hint: 'Meet 12 cards or seal 1 chapter',
  },
  {
    id: 'moss',
    name: 'Moss Conservatory',
    swatch: 'linear-gradient(135deg, #e1e8dc, #b7c8ae)',
    desc: 'Calm greenhouse sage evoking ferns after rain.',
    isUnlocked: ({ collected, chapters }) => collected >= 22 || chapters >= 4,
    hint: 'Meet 22 cards or seal 4 chapters',
  },
];

export const CHIME_TIMBRES = [
  {
    id: 'brass',
    name: 'Brass Bell',
    shortLabel: 'Brass',
    desc: 'Warm vintage parlor chime (sine harmonics).',
    isUnlocked: () => true,
    hint: 'Always open',
  },
  {
    id: 'crystal',
    name: 'Crystal Glass',
    shortLabel: 'Crystal',
    desc: 'Airy high-shimmer octave bells.',
    isUnlocked: ({ collected }) => collected >= 8,
    hint: 'Meet 8 cards',
  },
  {
    id: 'harp',
    name: 'Warm Harp',
    shortLabel: 'Harp',
    desc: 'Soft plucked parlor harp strings.',
    isUnlocked: ({ collected }) => collected >= 18,
    hint: 'Meet 18 cards',
  },
];

export const CHAPTER_CONTENT_TAGS = {
  'marcus-1': 'Grief & Loss',
  'marcus-3': 'Estrangement',
  'jaemin-2': 'Queer Erasure',
  'mira-1': 'Burnout',
};
