import { FULL_DECK, getCardOrientationData, getDeckForScope } from '../data/deck.js';

export function shuffleDeck(cards) {
  const arr = [...cards];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function drawCards(count, { scope = 'full', reversals = true } = {}) {
  const pool = shuffleDeck(getDeckForScope(scope));
  return pool.slice(0, count).map((card) => ({
    card,
    isReversed: reversals ? Math.random() < 0.36 : false,
  }));
}

function deterministicHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickDistinctDistractor(sourceCards, excludeIds, seedText) {
  const candidates = sourceCards.filter((c) => !excludeIds.has(c.id));
  if (candidates.length === 0) return FULL_DECK.find((c) => !excludeIds.has(c.id));
  const idx = deterministicHash(seedText) % candidates.length;
  return candidates[idx];
}

function formatPositionNote(positionLabel, text) {
  return text;
}

/**
 * Generates 4 authentic, thoughtfully contrasting interpretation choices for a drawn card:
 * - exact: True meaning of this card in its drawn orientation (upright or reversed)
 * - flip: Opposite orientation trap (teaches upright vs reversed nuance!)
 * - sibling: Same suit/arcana neighbor card (tests card-by-card distinction)
 * - contrast: Opposite theme/element card (broad archetype check)
 */
export function buildInterpretationChoices(drawn, position, seed = '') {
  const { card, isReversed } = drawn;
  const trueData = getCardOrientationData(card, isReversed);
  const flipData = getCardOrientationData(card, !isReversed);
  const excludeIds = new Set([card.id]);

  // Sibling from same suit or arcana with a different theme when possible
  const sameGroup = FULL_DECK.filter(
    (c) =>
      c.id !== card.id &&
      (card.arcana === 'major' ? c.arcana === 'major' : c.suit === card.suit)
  );
  const siblingPreferDiffTheme = sameGroup.filter((c) => c.upright.theme !== trueData.theme);
  const siblingCard = pickDistinctDistractor(
    siblingPreferDiffTheme.length ? siblingPreferDiffTheme : sameGroup,
    excludeIds,
    `${seed}-${card.id}-sibling`
  );
  excludeIds.add(siblingCard.id);

  // Contrasting element/theme distractor
  const contrastingGroup = FULL_DECK.filter(
    (c) => !excludeIds.has(c.id) && c.element !== card.element && c.upright.theme !== trueData.theme
  );
  const contrastCard = pickDistinctDistractor(
    contrastingGroup.length ? contrastingGroup : FULL_DECK,
    excludeIds,
    `${seed}-${card.id}-contrast`
  );

  const rawChoices = [
    {
      id: 'exact',
      quality: 'best',
      points: 100,
      label: trueData.keywords.slice(0, 2).map(capitalize).join(' · '),
      text: formatPositionNote(position.label, trueData.short),
      explanation: `True reading: ${card.name} (${isReversed ? 'Reversed' : 'Upright'}) speaks to ${trueData.keywords.join(', ')}. ${trueData.advice}`,
      sourceHint: `${card.name} ${isReversed ? '(Reversed)' : '(Upright)'}`,
    },
    {
      id: 'flip',
      quality: 'partial',
      points: 45,
      label: flipData.keywords.slice(0, 2).map(capitalize).join(' · '),
      text: flipData.short,
      explanation: `Close archetype, opposite polarity! That describes ${card.name} ${isReversed ? 'Upright' : 'Reversed'} rather than its drawn ${isReversed ? 'Reversed' : 'Upright'} posture.`,
      sourceHint: `${card.name} ${isReversed ? '(Upright)' : '(Reversed)'}`,
    },
    {
      id: 'sibling',
      quality: 'miss',
      points: 20,
      label: getCardOrientationData(siblingCard, isReversed).keywords.slice(0, 2).map(capitalize).join(' · '),
      text: getCardOrientationData(siblingCard, isReversed).short,
      explanation: `That current belongs more closely to ${siblingCard.name} (${siblingCard.upright.keywords.slice(0, 3).join(', ')}). Watch how ${card.name} carries a distinct shade.`,
      sourceHint: siblingCard.name,
    },
    {
      id: 'contrast',
      quality: 'miss',
      points: 10,
      label: getCardOrientationData(contrastCard, isReversed).keywords.slice(0, 2).map(capitalize).join(' · '),
      text: getCardOrientationData(contrastCard, isReversed).short,
      explanation: `That pulls from a very different element (${contrastCard.element} — ${contrastCard.name}) than ${card.name}’s ${card.element} energy.`,
      sourceHint: contrastCard.name,
    },
  ];

  // Shuffle deterministically per card+position+seed so options stay stable on re-render
  return rawChoices
    .map((choice) => ({ choice, sort: deterministicHash(`${seed}-${card.id}-${position.id}-${choice.id}`) }))
    .sort((a, b) => a.sort - b.sort)
    .map((item) => item.choice);
}

/**
 * Compute elemental balance, Major Arcana density, reversals ratio, and dominant theme
 * for a drawn spread.
 */
export function analyzeSpreadEnergy(drawnCards) {
  const elements = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
  let majors = 0;
  let reversals = 0;
  const suitCounts = { wands: 0, cups: 0, swords: 0, pentacles: 0 };

  for (const { card, isReversed } of drawnCards) {
    if (card.arcana === 'major') majors += 1;
    if (isReversed) reversals += 1;
    if (card.suit) suitCounts[card.suit] += 1;
    if (elements[card.element] !== undefined) elements[card.element] += 1;
  }

  const maxElementCount = Math.max(...Object.values(elements));
  const topElements = Object.entries(elements)
    .filter(([, count]) => count === maxElementCount)
    .map(([name]) => name);
  const dominantElement =
    topElements.length === 1
      ? topElements[0]
      : topElements[deterministicHash(drawnCards.map((d) => d.card.id).join('-')) % topElements.length];
  const dominantKey =
    majors >= Math.ceil(drawnCards.length * 0.5) && drawnCards.length > 1
      ? 'Major Arcana'
      : dominantElement;

  const summaryMap = {
    'Major Arcana': 'Pivotal turning points lead this table—the moment echoes a larger life chapter beyond daily tactics.',
    Fire: 'Fire leads the spread (Wands & active will): urgency, craft, courage, and restlessness steer the reading.',
    Water: 'Water leads the spread (Cups & memory): emotional tides, grief, devotion, and deep intuition shape every answer.',
    Air: 'Air leads the spread (Swords & discernment): crisp truth, anxious stories, boundaries, and sharp choice hold sway.',
    Earth: 'Earth leads the spread (Pentacles & footing): patience, work, ledger, sanctuary, and steady craft anchor the outcome.',
  };

  return {
    elements,
    suitCounts,
    majors,
    reversals,
    dominantKey,
    dominantElement,
    summary: summaryMap[dominantKey],
  };
}

export function buildSynthesisOptions(energy) {
  const allOptions = [
    {
      id: 'Major Arcana',
      title: 'A Pivotal Turning Point (Major-Heavy)',
      desc: 'Larger soul-lessons and defining chapters outweigh small daily habits here.',
    },
    {
      id: 'Fire',
      title: 'Will, Spark & Action (Fire Dominant)',
      desc: 'Creative drive, restlessness, courage, or ambition lead the spread.',
    },
    {
      id: 'Water',
      title: 'Heart, Grief & Intuition (Water Dominant)',
      desc: 'Feelings, unspoken longing, kinship, and deep emotional tides guide the hour.',
    },
    {
      id: 'Air',
      title: 'Truth, Mind & Clarity (Air Dominant)',
      desc: 'Candid reckoning, mental loops, sharp words, and tough choices define this crossroad.',
    },
    {
      id: 'Earth',
      title: 'Craft, Duty & Footing (Earth Dominant)',
      desc: 'Material stability, steady labor, boundaries, and tangible sanctuary take center stage.',
    },
  ];

  // Always include the true dominant key + 3 deterministically shuffled others (no Earth giveaway)
  const correct = allOptions.find((o) => o.id === energy.dominantKey);
  const seed = `${energy.dominantKey}-${energy.majors}-${energy.reversals}-${Object.values(energy.elements).join('')}`;
  const others = allOptions
    .filter((o) => o.id !== energy.dominantKey)
    .map((o) => ({ o, sort: deterministicHash(`${seed}-${o.id}`) }))
    .sort((a, b) => a.sort - b.sort)
    .slice(0, 3)
    .map((x) => x.o);
  return [correct, ...others].sort((a, b) => a.id.localeCompare(b.id));
}

export function getMasterRank(xp) {
  if (xp >= 1800) return { title: 'Keeper of the Threshold', tier: 5, next: null };
  if (xp >= 1100) return { title: 'Keeper of the Table', tier: 4, next: 1800 };
  if (xp >= 600) return { title: 'Lantern Seeker', tier: 3, next: 1100 };
  if (xp >= 250) return { title: 'Candlelight Reader', tier: 2, next: 600 };
  return { title: 'Apprentice of Cups', tier: 1, next: 250 };
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
