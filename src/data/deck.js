import { MAJOR_ARCANA } from './majorArcana.js';
import { MINOR_ARCANA, SUIT_META } from './minorArcana.js';

export const FULL_DECK = [...MAJOR_ARCANA, ...MINOR_ARCANA];

export const ELEMENT_INFO = {
  Fire: { label: 'Fire', suit: 'Wands', glyph: '△', desc: 'Will, spark, enterprise, and courageous action.' },
  Water: { label: 'Water', suit: 'Cups', glyph: '▽', desc: 'Emotion, memory, devotion, and quiet intuition.' },
  Air: { label: 'Air', suit: 'Swords', glyph: '△̵', desc: 'Thought, candor, discernment, and decisive speech.' },
  Earth: { label: 'Earth', suit: 'Pentacles', glyph: '▽̵', desc: 'Craft, body, stewardship, and enduring footing.' },
};

export function getDeckForScope(scope = 'full') {
  return scope === 'major' ? MAJOR_ARCANA : FULL_DECK;
}

export function getCardById(id) {
  return FULL_DECK.find((c) => c.id === id) || null;
}

export function getSuitLabel(card) {
  if (card.arcana === 'major') return 'Major Arcana';
  return SUIT_META[card.suit]?.label || 'Minor Arcana';
}

export function getCardOrientationData(card, isReversed) {
  return isReversed ? card.reversed : card.upright;
}

export { MAJOR_ARCANA, MINOR_ARCANA, SUIT_META };
