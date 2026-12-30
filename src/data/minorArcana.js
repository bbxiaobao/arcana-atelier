// Complete 56 Minor Arcana cards (Wands, Cups, Swords, Pentacles) following RWS traditions.

const SUIT_META = {
  wands: {
    label: 'Wands',
    element: 'Fire',
    domain: 'passion, craft, drive, and creative spark',
    astro: { 1: 'Fire', 2: 'Mars in Aries', 3: 'Sun in Aries', 4: 'Venus in Aries', 5: 'Saturn in Leo', 6: 'Jupiter in Leo', 7: 'Mars in Leo', 8: 'Mercury in Sagittarius', 9: 'Moon in Sagittarius', 10: 'Saturn in Sagittarius', 11: 'Fire / Earth', 12: 'Fire / Fire', 13: 'Fire / Water', 14: 'Fire / Air' },
  },
  cups: {
    label: 'Cups',
    element: 'Water',
    domain: 'emotion, intuition, kinship, and memory',
    astro: { 1: 'Water', 2: 'Venus in Cancer', 3: 'Mercury in Cancer', 4: 'Moon in Cancer', 5: 'Mars in Scorpio', 6: 'Sun in Scorpio', 7: 'Venus in Scorpio', 8: 'Saturn in Pisces', 9: 'Jupiter in Pisces', 10: 'Mars in Pisces', 11: 'Water / Earth', 12: 'Water / Fire', 13: 'Water / Water', 14: 'Water / Air' },
  },
  swords: {
    label: 'Swords',
    element: 'Air',
    domain: 'thought, truth, conflict, and discernment',
    astro: { 1: 'Air', 2: 'Moon in Libra', 3: 'Saturn in Libra', 4: 'Jupiter in Libra', 5: 'Venus in Aquarius', 6: 'Mercury in Aquarius', 7: 'Moon in Aquarius', 8: 'Jupiter in Gemini', 9: 'Mars in Gemini', 10: 'Sun in Gemini', 11: 'Air / Earth', 12: 'Air / Fire', 13: 'Air / Water', 14: 'Air / Air' },
  },
  pentacles: {
    label: 'Pentacles',
    element: 'Earth',
    domain: 'work, resources, body, and lasting stewardship',
    astro: { 1: 'Earth', 2: 'Jupiter in Capricorn', 3: 'Mars in Capricorn', 4: 'Sun in Capricorn', 5: 'Mercury in Taurus', 6: 'Moon in Taurus', 7: 'Saturn in Taurus', 8: 'Sun in Virgo', 9: 'Venus in Virgo', 10: 'Mercury in Virgo', 11: 'Earth / Earth', 12: 'Earth / Fire', 13: 'Earth / Water', 14: 'Earth / Air' },
  },
};

const RANK_NAME = {
  1: 'Ace',
  2: 'Two',
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
  7: 'Seven',
  8: 'Eight',
  9: 'Nine',
  10: 'Ten',
  11: 'Page',
  12: 'Knight',
  13: 'Queen',
  14: 'King',
};

const RANK_NUMERAL = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
  8: 'VIII',
  9: 'IX',
  10: 'X',
  11: 'PG',
  12: 'KN',
  13: 'QN',
  14: 'KG',
};

function makeCard(suit, number, spec) {
  const meta = SUIT_META[suit];
  const rank = RANK_NAME[number];
  return {
    id: `${suit}-${String(number).padStart(2, '0')}`,
    name: `${rank} of ${meta.label}`,
    arcana: 'minor',
    suit,
    number,
    numeral: RANK_NUMERAL[number],
    element: meta.element,
    astrology: meta.astro[number],
    upright: spec.upright,
    reversed: spec.reversed,
    imagery: spec.imagery,
    prompt: spec.prompt,
  };
}

const WANDS = [
  [1, {
    upright: { keywords: ['spark', 'inspiration', 'vitality', 'initiative'], short: 'A fresh ember of creative courage catches flame—begin while it burns bright.', core: 'The Ace of Wands offers pure potential in the realm of passion and action. A bold idea or invitation awaits your first tangible stroke.', theme: 'action', advice: 'Seize the creative spark immediately with one concrete draft or gesture.', shadow: 'Impatience, burning bright then abandoning the hearth.' },
    reversed: { keywords: ['delay', 'fizzled spark', 'restlessness', 'creative block'], short: 'Energy smolders beneath wet wood; wait for real air before striking again.', core: 'Reversed, enthusiasm feels muted or scattered across too many beginnings. Simplify until one genuine desire remains.', theme: 'caution', advice: 'Protect your energy and clear out lukewarm side pursuits.', },
    imagery: 'A luminous hand emerges from a cloud holding a budding wooden staff adorned with falling green leaves.',
    prompt: 'What fresh spark makes you feel unmistakably awake right now?',
  }],
  [2, {
    upright: { keywords: ['planning', 'horizon', 'choice', 'vision'], short: 'Standing at the parapet, you weigh the wider world against familiar walls.', core: 'The Two of Wands honors strategic foresight. Early success gives you leverage—now decide whether to stay safe or chart the voyage.', theme: 'clarity', advice: 'Map your wider horizon clearly before stepping off the battlements.', shadow: 'Staring at the globe forever without boarding a ship.' },
    reversed: { keywords: ['fear of unknown', 'small thinking', 'overplanning', 'discontent'], short: 'Safe routines feel cramped, yet fear hesitates at the harbor gate.', core: 'Reversed, plans feel either too timid or ungrounded. Pick a realistic first league beyond familiar ground.', theme: 'caution', advice: 'Stop rehearsing worst cases and commit to a modest test voyage.', },
    imagery: 'A cloaked figure gazes across distant sea and mountains while cradling a miniature globe between two planted staves.',
    prompt: 'What larger frontier are you sizing up from the safety of what you know?',
  }],
  [3, {
    upright: { keywords: ['expansion', 'foresight', 'momentum', 'enterprise'], short: 'Your ships are launched; watch the horizon for returning craft and wider reach.', core: 'The Three of Wands rewards bold early effort with expanding opportunity. Prepare to scale your craft and welcome collaborations.', theme: 'growth', advice: 'Keep steady watch on your ventures and prepare room for growth.', shadow: 'Waiting idly instead of readying the dock for what returns.' },
    reversed: { keywords: ['delays', 'narrow scope', 'frustration', 'obstacles'], short: 'Returns arrive slower than hoped; inspect the route and steady your patience.', core: 'Reversed, long-range efforts hit headwinds or disappointing reach. Refine the plan rather than abandoning the trade.', theme: 'caution', advice: 'Revisit assumptions and tend what lies within immediate reach.', },
    imagery: 'A traveler faces open golden water where three distant sails move steadily beyond three planted wands.',
    prompt: 'Which early effort is finally beginning to return from the horizon?',
  }],
  [4, {
    upright: { keywords: ['celebration', 'homecoming', 'harmony', 'milestone'], short: 'Pause beneath the garland to savor stability and shared triumph.', core: 'The Four of Wands marks a joyful hearth, completion of a phase, or welcome truce. Rest inside what you have genuinely built.', theme: 'harmony', advice: 'Gather allies and honor the milestone before lifting the next beam.', shadow: 'Skipping gratitude in an endless rush toward the next peak.' },
    reversed: { keywords: ['unrest', 'delayed harvest', 'tension at home', 'transition'], short: 'Celebration waits slightly out of reach while inner harmony resets.', core: 'Reversed, domestic or team morale feels strained, or a milestone passes quietly without fanfare. Restore small warmth first.', theme: 'caution', advice: 'Create a grounded ritual of peace even amid unfinished repairs.', },
    imagery: 'Four flowering staves form a draped canopy strung with garlands before a sunlit stone dwelling.',
    prompt: 'What hard-won milestone deserves a proper moment of gratitude?',
  }],
  [5, {
    upright: { keywords: ['rivalry', 'friction', 'debate', 'creative clash'], short: 'Eager voices cross staves; lively friction sharpens ideas if kept fair.', core: 'The Five of Wands captures competitive sparring, tangled viewpoints, or healthy brainstorming. Not every clash is malice—seek rhythm over volume.', theme: 'action', advice: 'Establish shared rules for the contest and listen for the useful spark.', shadow: 'Petty bickering, shouting over equals, or mistaking noise for progress.' },
    reversed: { keywords: ['truce', 'avoided conflict', 'inner tension', 'resolution'], short: 'Strife softens—or unresolved irritation simmers quietly beneath polite smiles.', core: 'Reversed, competing voices may be tiring out into compromise, or real disagreement is being swept beneath the rug.', theme: 'release', advice: 'Either settle the fair terms openly or walk away from pointless sparring.', },
    imagery: 'Five figures wield wooden staves at clashing angles, energetic yet without real injury.',
    prompt: 'Which debate around you needs clearer rules rather than louder effort?',
  }],
  [6, {
    upright: { keywords: ['recognition', 'victory', 'confidence', 'progress'], short: 'Earned effort meets open applause; ride forward with gracious poise.', core: 'The Six of Wands heralds public acclaim, momentum, and restored morale. Accept credit cleanly and lift those who marched beside you.', theme: 'harmony', advice: 'Let yourself be seen for the craft you completed.', shadow: 'Chasing applause, or turning brittle whenever the crowd looks away.' },
    reversed: { keywords: ['self-doubt', 'unseen work', 'ego check', 'setback'], short: 'Credit lags behind effort—or pride rides higher than the real harvest.', core: 'Reversed, victory feels delayed or strangely hollow. Anchor self-worth in steady craft rather than fickle praise.', theme: 'caution', advice: 'Check what remains solid when the parade moves past.', },
    imagery: 'A garlanded rider advances on horseback carrying a laurel-crowned wand amid raised cheering staves.',
    prompt: 'Where have you hesitated to claim honest credit for work well done?',
  }],
  [7, {
    upright: { keywords: ['perseverance', 'defense', 'conviction', 'standing ground'], short: 'Holding the high ground, you defend what you earned against rising pressure.', core: 'The Seven of Wands asks for brave persistence when critics or rivals test your stance. Conviction and positioning serve you well.', theme: 'stability', advice: 'Stand firm on your core principle without swinging blindly at every challenge.', shadow: 'Exhausting defensiveness, mistaking every question for a siege.' },
    reversed: { keywords: ['overwhelmed', 'giving up', 'yielding ground', 'fatigue'], short: 'Constant defense wears down spirit; choose which hill truly warrants the fight.', core: 'Reversed, fatigue tempts surrender—or rigid battling drains allies. Release needless skirmishes to protect vital ground.', theme: 'caution', advice: 'Drop one non-essential battle and reinforce what truly matters.', },
    imagery: 'A determined figure atop a steep rise fends off six rising staves from below.',
    prompt: 'Which conviction is worth holding steady—and which battle can you lay down?',
  }],
  [8, {
    upright: { keywords: ['swiftness', 'momentum', 'news', 'alignment'], short: 'Arrows fly straight through open air; events accelerate cleanly forward.', core: 'The Eight of Wands marks rapid movement, overdue messages, travel, and decisive alignment. Be ready to act swiftly and cleanly.', theme: 'action', advice: 'Clear clutter from the path and answer incoming momentum promptly.', shadow: 'Hasty communication, skimming vital details in the rush.' },
    reversed: { keywords: ['delays', 'miscommunication', 'haste', 'frustration'], short: 'Crosscurrents slow the flight; double-check messages before rushing onward.', core: 'Reversed, sudden impatience collides with tangled logistics. Slowing to verify the facts saves costly misfires.', theme: 'caution', advice: 'Pause, verify timing, and send one clear note instead of three rushed ones.', },
    imagery: 'Eight slender wooden staves streak diagonally across a clear sky above a quiet river valley.',
    prompt: 'Where is rapid movement asking you to stay clear-eyed and prepared?',
  }],
  [9, {
    upright: { keywords: ['resilience', 'vigilance', 'endurance', 'last stretch'], short: 'Weary yet unbroken, you stand the final watch with hard-won grit.', core: 'The Nine of Wands honors battle-tested perseverance near the finish line. Pace your strength—caution is wisdom now, not weakness.', theme: 'stability', advice: 'Protect your reserves for the closing stretch and trust the lessons already paid for.', shadow: 'Hyper-vigilance, treating friendly footsteps as fresh threats.' },
    reversed: { keywords: ['exhaustion', 'paranoia', 'burnout', 'drop guard'], short: 'Old scars keep the armor bolted shut long after the skirmish eased.', core: 'Reversed, weariness sets in—either draining hope or fueling needless distrust. Rest and selective trust restore true durability.', theme: 'caution', advice: 'Set down the staff long enough to sleep, eat, and ask for relief.', },
    imagery: 'A bandaged sentinel leans on one wand before a tall palisade of eight others.',
    prompt: 'Are you still guarding against an old battle that has already passed?',
  }],
  [10, {
    upright: { keywords: ['burden', 'overwork', 'responsibility', 'duty'], short: 'Success stacks heavy arms full of staves; carry only what is truly yours.', core: 'The Ten of Wands reflects devotion pushed to strain. The destination sits close—yet sightlines vanish if you refuse to delegate or set down extra weight.', theme: 'caution', advice: 'Triage your load immediately and hand back tasks that do not belong to you.', shadow: 'Heroic martyrdom, hoarding responsibility to control the outcome.' },
    reversed: { keywords: ['release', 'delegation', 'collapse', 'lightened load'], short: 'Staves tumble free—forcing relief or teaching you to drop needless weight.', core: 'Reversed, you begin sorting essential duty from unnecessary pride. Shed what breaks your posture before it chooses for you.', theme: 'release', advice: 'Name two commitments you can put down this week without calamity.', },
    imagery: 'A bent traveler trudges toward a distant village clutching a heavy bundle of ten flowering wands.',
    prompt: 'Which burden in your arms would safely wait—or belong to someone else?',
  }],
  [11, {
    upright: { keywords: ['curiosity', 'news', 'enthusiasm', 'exploration'], short: 'Bright fresh curiosity stirs; follow the lively message or creative hunch.', core: 'The Page of Wands brings youthful daring, good tidings, and playful experimentation. Learn by stepping onto the road rather than reading manuals alone.', theme: 'growth', advice: 'Treat this next venture as a lively sketch worth testing.', shadow: 'All spark and zero follow-through; chasing novelty endlessly.' },
    reversed: { keywords: ['restlessness', 'lack of direction', 'delayed news', 'immaturity'], short: 'Restless desire wanders without anchor; gather focus before setting off.', core: 'Reversed, creative energy flares erratically or exciting news stalls. Commit to one small finished draft.', theme: 'caution', advice: 'Finish the tiny step already on your desk before chasing the next gleam.', },
    imagery: 'A bright-eyed messenger inspects a tall budding wand amidst desert dunes beneath a salamander-patterned tunic.',
    prompt: 'What playful experiment calls out for your curiosity right now?',
  }],
  [12, {
    upright: { keywords: ['bold action', 'adventure', 'passion', 'charge'], short: 'Galloping forward with bright conviction, energy leaps straight into the fray.', core: 'The Knight of Wands embodies fearless vigor, charisma, and magnetic momentum. Harness that heat wisely so the ride lasts past the sprint.', theme: 'action', advice: 'Advance boldly—just confirm the saddle cinch and exit route first.', shadow: 'Impulsive exits, hot temper, or leaving scorched promises behind.' },
    reversed: { keywords: ['recklessness', 'scattered haste', 'anger', 'stalled drive'], short: 'Too much flame with no map burns fuel fast and frustrates allies.', core: 'Reversed, haste turns combative or fickle. Cool the bridle and test whether this rush serves a lasting aim.', theme: 'caution', advice: 'Slow down one full breath before leaping into the next impulse.', },
    imagery: 'An armored rider on a rearing chestnut horse charges forward waving a sprouting wand across arid plains.',
    prompt: 'Where can bold passion serve you best without tipping into recklessness?',
  }],
  [13, {
    upright: { keywords: ['warmth', 'magnetism', 'confidence', 'vitality'], short: 'Radiant self-possession warms the room and steadies ambitious craft.', core: 'The Queen of Wands rules with generous fire—creative, independent, fiercely loyal, and unapologetically alive. Lead by example, not noise.', theme: 'harmony', advice: 'Bring bright warmth, candid humor, and steady confidence to the table.', shadow: 'Sharp jealousy, dominating attention, or mistaking drama for depth.' },
    reversed: { keywords: ['jealousy', 'insecurity', 'exhausted fire', 'overbearing'], short: 'Confidence dims into comparison or flares too fiercely to hold warmth.', core: 'Reversed, inner flame sputters from fatigue or self-consciousness. Return to private joy rather than competing for the hearth.', theme: 'caution', advice: 'Tend your own creative light instead of measuring it against rivals.', },
    imagery: 'A sunlit queen sits poised holding a blooming wand and golden sunflower, a watchful black cat resting at her feet.',
    prompt: 'How can you claim your full warmth without dimming anyone else?',
  }],
  [14, {
    upright: { keywords: ['vision', 'leadership', 'boldness', 'mastery'], short: 'Seasoned fire pairs sweeping vision with decisive, inspiring stewardship.', core: 'The King of Wands is an entrepreneur of spirit—daring yet disciplined enough to rally others around a bold horizon.', theme: 'action', advice: 'Paint the clear vision and delegate execution with genuine trust.', shadow: 'Impatience with slower craftspeople, hubris, or steamrolling nuance.' },
    reversed: { keywords: ['domineering', 'burnout', 'impulsive rule', 'narrow vision'], short: 'Ambition runs hot while patience runs dry; pause to hear quieter counsel.', core: 'Reversed, command slips into haste, bluster, or sheer fatigue. Great leadership listens as cleanly as it rallies.', theme: 'caution', advice: 'Replace grand orders with one focused question and hear the room out.', },
    imagery: 'A bearded sovereign in crimson and salamander robes grasps a living staff atop a lion-carved throne.',
    prompt: 'Where does steady vision ask you to rally others rather than carry everything alone?',
  }],
];

const CUPS = [
  [1, {
    upright: { keywords: ['new love', 'compassion', 'open heart', 'intuition'], short: 'An overflowing chalice offers genuine tenderness, renewal, and emotional truth.', core: 'The Ace of Cups blesses fresh affection, healing empathy, and deep creative feeling. Let yourself receive warmth without armoring the rim.', theme: 'harmony', advice: 'Open your heart cautiously yet genuinely to the bond or inspiration arriving.', shadow: 'Pouring everything outward until your own well runs dry.' },
    reversed: { keywords: ['blocked feeling', 'emptiness', 'repression', 'self-care'], short: 'The cup tilts closed; tend private grief before forcing warmth outward.', core: 'Reversed, feelings feel guarded, drained, or awkwardly unexpressed. Replenish your inner spring gently and without shame.', theme: 'caution', advice: 'Speak one honest feeling rather than swallowing it behind politeness.', },
    imagery: 'A radiant hand offers a golden chalice overflowing in five streams onto a blooming lotus pond beneath a descending dove.',
    prompt: 'Where are you being invited to soften and let real warmth flow in?',
  }],
  [2, {
    upright: { keywords: ['partnership', 'mutual respect', 'union', 'kinship'], short: 'Two equal vessels meet cleanly—trust, grace, and shared devotion align.', core: 'The Two of Cups celebrates reciprocal connection in love, friendship, or creative alliance. True harmony honors both distinct selves.', theme: 'harmony', advice: 'Meet halfway in mutual candor and honor the balance of give and take.', shadow: 'Losing clear personal edges inside pleasing harmony.' },
    reversed: { keywords: ['imbalance', 'distance', 'broken accord', 'misunderstanding'], short: 'One side pours faster than the other; quiet honesty restores the pact.', core: 'Reversed, warmth feels uneven or words miss their mark. Pause before guessing intent—ask cleanly what the other heart holds.', theme: 'caution', advice: 'Name the small rift kindly before it widens into silence.', },
    imagery: 'Two figures exchange golden cups in quiet parity beneath a winged lion and entwined caduceus.',
    prompt: 'Which bond thrives right now because effort flows evenly both ways?',
  }],
  [3, {
    upright: { keywords: ['celebration', 'friendship', 'community', 'joy'], short: 'Shared laughter lifts every spirit; raise a glass to generous companionship.', core: 'The Three of Cups marks joyful gathering, loyal circles, and artistic camaraderie. Collective warmth multiplies relief and creativity.', theme: 'harmony', advice: 'Reach out to trusted friends and share the harvest openly.', shadow: 'Gossip, overindulgence, or wearing cheer to hide private hurt.' },
    reversed: { keywords: ['isolation', 'cliques', 'excess', 'creative dry spell'], short: 'The party feels loud yet lonely—or overindulgence blurs real warmth.', core: 'Reversed, social energy strains or leaves you feeling outside the circle. Seek smaller, truer company over crowded distraction.', theme: 'caution', advice: 'Reconnect one-on-one with the friend who truly sees you.', },
    imagery: 'Three joyful companions raise golden chalices high in a harvest meadow dotted with bright fruit.',
    prompt: 'Whose genuine company restores your spirit most effortlessly?',
  }],
  [4, {
    upright: { keywords: ['apathy', 'contemplation', 'discontent', 'restlessness'], short: 'Eyes linger on stale ground while a quiet fourth cup waits unnoticed.', core: 'The Four of Cups signals emotional fatigue or tuning out from overfamiliarity. Pause to feel boredom honestly, then glance up before refusing grace.', theme: 'wisdom', advice: 'Inspect what feels flat without shutting the door on quiet offers nearby.', shadow: 'Sullen withdrawal, missing real kindness out of wounded habit.' },
    reversed: { keywords: ['awakening', 'renewed interest', 'acceptance', 'moving on'], short: 'The haze lifts; curiosity returns toward the freshly offered cup.', core: 'Reversed, stagnation cracks open into fresh engagement. Re-enter the world steadily—one small curiosity at a time.', theme: 'growth', advice: 'Say yes to one modest invitation that breaks the routine.', },
    imagery: 'A seated figure stares past three planted cups beneath a tree, ignoring a fourth chalice offered from a cloud.',
    prompt: 'What quiet gift right beside you might weariness be hiding?',
  }],
  [5, {
    upright: { keywords: ['grief', 'regret', 'loss', 'mourning'], short: 'Three spilled vessels ache truly—yet two upright cups still wait behind you.', core: 'The Five of Cups honors sorrow without forcing premature cheer. Grieve what spilled fully; when ready, turn gently toward what endures.', theme: 'release', advice: 'Give real disappointment its space, then slowly notice what remains intact.', shadow: 'Drowning in spilled wine while ignoring loyal warmth at your back.' },
    reversed: { keywords: ['acceptance', 'forgiveness', 'healing', 'turning forward'], short: 'You begin turning from the spill back across the bridge toward living care.', core: 'Reversed, acute grief softens into quiet acceptance. Forgiveness—especially toward yourself—opens the road ahead.', theme: 'growth', advice: 'Pick up one of the upright cups and let life slowly refill it.', },
    imagery: 'A cloaked mourner bows over three overturned cups while two upright goblets and a stone bridge stand quietly behind.',
    prompt: 'After honoring what hurts, what two steady blessings remain standing?',
  }],
  [6, {
    upright: { keywords: ['nostalgia', 'kindness', 'innocence', 'reunion'], short: 'Sweet memories or an old ally return carrying simple, unguarded grace.', core: 'The Six of Cups evokes childhood warmth, generosity, and healing ties to the past. Treasure the tenderness without shrinking back into yesterday.', theme: 'harmony', advice: 'Offer small, uncomplicated kindness—or revisit an old joy that still fits.', shadow: 'Hiding inside rosy nostalgia to avoid present growth.' },
    reversed: { keywords: ['living in past', 'outgrown ties', 'moving forward', 'stale memory'], short: 'Fond memory turns heavy; bless what was and step back into today.', core: 'Reversed, romanticizing old chapters keeps fresh joy at arm’s length. Keep the warmth, release the wish to rewind time.', theme: 'release', advice: 'Carry the lesson forward rather than rebuilding an old room.', },
    imagery: 'In a quiet sunlit courtyard, a young child hands another a golden cup brimming with white star-flowers.',
    prompt: 'What gentle joy from earlier years still deserves room in your life today?',
  }],
  [7, {
    upright: { keywords: ['illusion', 'choices', 'daydream', 'temptation'], short: 'Seven glittering visions float in mist; test which cup holds real water.', core: 'The Seven of Cups invites rich imagination—yet warns against fogged priorities. Not every dazzling promise carries weight beneath its shimmer.', theme: 'clarity', advice: 'Narrow the glittering array to one grounded test before committing.', shadow: 'Indecision disguised as possibility, chasing castles in cloud.' },
    reversed: { keywords: ['clarity', 'grounded choice', 'disillusion', 'focus'], short: 'The mist parts; fantasy thins down to what is tangible and worth choosing.', core: 'Reversed, sober discernment cuts through daydreaming. Embrace realistic limits—they sharpen true devotion.', theme: 'action', advice: 'Choose one concrete option and let the phantom six dissolve.', },
    imagery: 'A silhouetted viewer gazes at seven hovering cups emerging from clouds, filled with jewels, laurel, castles, and shadows.',
    prompt: 'Which tempting option shines brightest—and which holds solid ground?',
  }],
  [8, {
    upright: { keywords: ['walking away', 'seeking truth', 'letting go', 'pilgrimage'], short: 'Eight cups stand stacked neatly—yet your spirit climbs toward deeper water.', core: 'The Eight of Cups marks courageous departure from something acceptable that no longer nourishes the soul. Leaving can be loyalty to truth.', theme: 'release', advice: 'Honor what you built, pack lightly, and follow the quieter mountain path.', shadow: 'Fleeing every discomfort before giving roots a chance to deepen.' },
    reversed: { keywords: ['hesitation', 'lingering', 'fear of leaving', 'aimless return'], short: 'One foot lingers beside the stack while heart longs for the ridge.', core: 'Reversed, fear keeps you circling a drained arrangement—or wondering whether to return once more. Name honestly whether anything still grows here.', theme: 'caution', advice: 'Decide cleanly: recommit whole-heartedly or step onto the trail.', },
    imagery: 'Beneath a crescent eclipse moon, a cloaked traveler climbs into rocky hills, leaving eight stacked cups beside a calm shore.',
    prompt: 'What arrangement looks fine on paper yet quietly calls you to move on?',
  }],
  [9, {
    upright: { keywords: ['contentment', 'wish fulfilled', 'comfort', 'gratitude'], short: 'Warm satisfaction crowns the harvest; pause to relish the table you set.', core: 'Often called the wish card, the Nine of Cups smiles on sensory ease, earned pride, and emotional plenty. Enjoy the cup without apology.', theme: 'harmony', advice: 'Savor real fulfillment fully before chasing the next hunger.', shadow: 'Smug comfort or mistaking solitary indulgence for lasting love.' },
    reversed: { keywords: ['hollow wish', 'greed', 'discontent', 'inner hunger'], short: 'A surface wish lands flatter than expected; seek deeper nourishment.', core: 'Reversed, pleasure arrives short-lived or leaves a quiet ache untouched. Ask what deeper honesty your spirit actually craves.', theme: 'caution', advice: 'Trade flashy comfort for one smaller, truer source of peace.', },
    imagery: 'A smiling merchant rests with folded arms before an arc of nine gleaming golden chalices draped over blue cloth.',
    prompt: 'If a modest wish quietly came true already, have you paused to enjoy it?',
  }],
  [10, {
    upright: { keywords: ['lasting joy', 'family harmony', 'peace', 'belonging'], short: 'A sunlit arc binds hearth, kinship, and gratitude into quiet wholeness.', core: 'The Ten of Cups represents enduring emotional fulfillment—the warmth of feeling truly at home among chosen people and shared values.', theme: 'harmony', advice: 'Protect the small daily kindnesses that keep the hearth bright.', shadow: 'Demanding fairy-tale perfection from imperfect human love.' },
    reversed: { keywords: ['family strain', 'broken dream', 'misaligned values', 'distance'], short: 'Expectation clashes with the messy reality of home; repair gently.', core: 'Reversed, tension fractures the idealized picture. Honest repair and realistic grace serve far better than pretending all is cloudless.', theme: 'caution', advice: 'Trade the spotless postcard for one sincere, grounded conversation.', },
    imagery: 'A family stands joyfully under a rainbow of ten golden chalices arcing above a cozy cottage and green river.',
    prompt: 'What ordinary moment makes you feel most deeply at home?',
  }],
  [11, {
    upright: { keywords: ['tenderness', 'creative spark', 'intuition', 'openness'], short: 'Gentle wonder surfaces—honor the odd dream, sweet note, or shy feeling.', core: 'The Page of Cups arrives like a surprising message from the heart. Stay receptive to whimsy, sincere apology, or fledgling artistic feeling.', theme: 'growth', advice: 'Listen warmly to the small imaginative impulse without judging it foolish.', shadow: 'Moodiness, emotional fragility, or escaping reality in fantasy.' },
    reversed: { keywords: ['insecurity', 'blocked feeling', 'oversensitivity', 'immaturity'], short: 'Hurt hides beneath prickly mood or withdrawal; tend the tender spot gently.', core: 'Reversed, creative intuition stalls behind fear of ridicule or sulking silence. Kind honesty brings the fish back to the surface.', theme: 'caution', advice: 'Name what bruised you plainly instead of retreating into hints.', },
    imagery: 'A dreamy youth in flowered tunic gazes affectionately at a small curious fish peeking up from a golden goblet.',
    prompt: 'What tender or surprising feeling is asking simply to be heard?',
  }],
  [12, {
    upright: { keywords: ['romance', 'charm', 'idealism', 'devotion'], short: 'Heart leads the bridle forward with poetic grace and sincere offering.', core: 'The Knight of Cups moves steadily, carrying genuine feeling, artistry, or reconciliation. Follow beauty—while keeping watch on the road underfoot.', theme: 'harmony', advice: 'Make the heartfelt gesture cleanly and speak with authentic warmth.', shadow: 'Promising poetry without steady daily follow-through.' },
    reversed: { keywords: ['moodiness', 'illusion', 'unrealistic promise', 'avoidance'], short: 'Charm drifts unreliable when feelings sour; weigh deeds beside fine words.', core: 'Reversed, romance turns evasive, theatrical, or easily discouraged. Let steady action—not longing—prove devotion.', theme: 'caution', advice: 'Test sweet promises against plain everyday reliability.', },
    imagery: 'A winged-helmet rider guides a calm white horse slowly along a gentle stream, holding a golden chalice level.',
    prompt: 'Where can sincere grace speak louder than clever strategy?',
  }],
  [13, {
    upright: { keywords: ['empathy', 'intuition', 'compassion', 'depth'], short: 'Deep still waters hold quiet wisdom; feel cleanly without drowning in others’ storms.', core: 'The Queen of Cups knows the tides of the heart intimately while keeping serene shoreline. Her gift is attuned presence paired with quiet emotional poise.', theme: 'wisdom', advice: 'Offer calm, attentive empathy while honoring clear shoreline boundaries.', shadow: 'Absorbing every surrounding mood until your own voice vanishes.' },
    reversed: { keywords: ['emotional overwhelm', 'martyrdom', 'boundary blur', 'withdrawal'], short: 'Tides spill over the dike; step back to dry shore and reclaim your calm.', core: 'Reversed, sensitivity turns draining, clingy, or guarded. Tend your own vessel first so compassion stays clean.', theme: 'caution', advice: 'Pause caretaking briefly to restore quiet inner steadiness.', },
    imagery: 'Seated at the edge of calm water, a serene queen gazes deeply into an intricately sculpted, lidded chalice.',
    prompt: 'How can you stay warmly present without carrying feelings that are not yours?',
  }],
  [14, {
    upright: { keywords: ['emotional mastery', 'diplomacy', 'balance', 'compassion'], short: 'Steady hands navigate heavy seas, uniting warm feeling with cool wisdom.', core: 'The King of Cups governs turbulent emotion with calm grace, fair mediation, and deep integrity. Nothing shakes him easily from center.', theme: 'stability', advice: 'Meet high emotion with grounded calm and generous perspective.', shadow: 'Detached control, swallowing hurt beneath polite composure.' },
    reversed: { keywords: ['repression', 'manipulation', 'volatility', 'escape'], short: 'Unfelt tides churn beneath the throne; honesty clears the rising swell.', core: 'Reversed, composure cracks into quiet bitterness, mood swings, or escapism. Let genuine vulnerability breathe instead of tightening the lid.', theme: 'caution', advice: 'Name the tension early before calm turns into cold distance.', },
    imagery: 'A composed king sits upon a stone throne anchored firmly amid choppy ocean waves, holding both cup and scepter.',
    prompt: 'Where would steady emotional poise calm a stormy room?',
  }],
];

const SWORDS = [
  [1, {
    upright: { keywords: ['clarity', 'breakthrough', 'truth', 'decisiveness'], short: 'One crisp edge cuts straight through fog; speak and see with honest precision.', core: 'The Ace of Swords delivers unmistakable mental clarity, hard-won truth, and decisive insight. Truth may feel brisk, yet it liberates.', theme: 'clarity', advice: 'Name the core truth plainly without padding it in confusion.', shadow: 'Using sharp candor as a blade simply to wound or win.' },
    reversed: { keywords: ['confusion', 'clouded logic', 'misuse of truth', 'hesitation'], short: 'The edge dulls under noise or harshness; wait for cleaner air before cutting.', core: 'Reversed, mixed signals, rigid thinking, or cutting remarks obscure the point. Step back to test your premise cleanly.', theme: 'caution', advice: 'Strip away assumptions and verify one simple fact first.', },
    imagery: 'A hand thrusts straight from a cloud gripping an upright double-edged sword crowned with laurel and palm fronds.',
    prompt: 'What single plain truth would cut cleanly through current confusion?',
  }],
  [2, {
    upright: { keywords: ['stalemate', 'truce', 'blindfold', 'weighing choices'], short: 'Head and heart hold crossed blades in fragile stillness; the blindfold awaits removal.', core: 'The Two of Swords pauses conflict so you can sense the truth without rash motion. Yet prolonged refusal to look keeps the harbor dark.', theme: 'clarity', advice: 'Grant yourself brief quiet, then remove the blindfold and face both sides.', shadow: 'Avoiding necessary friction by pretending you cannot see.' },
    reversed: { keywords: ['decision forced', 'information overload', 'tension breaks', 'lesser evil'], short: 'The fragile pause breaks open; weigh clearly before stepping onto uneven stone.', core: 'Reversed, facts spill out or stalemate grows unsustainable. Decide cleanly even if no option feels spotless.', theme: 'action', advice: 'Pick the honest imperfect path over endless anxious stalling.', },
    imagery: 'A blindfolded figure balances two crossed swords against the chest before choppy water beneath a thin crescent moon.',
    prompt: 'What obvious fact are you keeping gently out of sight to prolong the truce?',
  }],
  [3, {
    upright: { keywords: ['heartbreak', 'sorrow', 'grief', 'painful truth'], short: 'Honest sorrow pierces cleanly; mourning now prevents lasting numbness.', core: 'The Three of Swords marks real ache—parting, betrayal, or harsh clarity. Painful truth hurts sharply at first, yet clears infection so healing can begin.', theme: 'release', advice: 'Acknowledge the ache plainly without inventing extra cruelty toward yourself.', shadow: 'Rehearsing the wound endlessly as proof you should never trust again.' },
    reversed: { keywords: ['healing', 'recovery', 'releasing pain', 'lingering hurt'], short: 'The storm eases; blades begin lifting free from tender ground.', core: 'Reversed, acute grief softens—or unspoken pain still aches behind forced smiles. Speak truth gently so recovery finishes cleanly.', theme: 'growth', advice: 'Let kindness accompany the honest memory as the rain clears.', },
    imagery: 'Three upright swords pierce a crimson heart framed by heavy storm clouds and falling rain.',
    prompt: 'What hurt deserves honest acknowledgment instead of brave dismissal?',
  }],
  [4, {
    upright: { keywords: ['rest', 'recovery', 'stillness', 'sanctuary'], short: 'Lay down the sword inside quiet walls; genuine renewal requires stillness.', core: 'The Four of Swords commands restorative rest after mental battle. Recovery is not idleness—it sharpens clarity for tomorrow’s return.', theme: 'stability', advice: 'Protect real quiet rest away from argument and relentless planning.', shadow: 'Delaying return forever out of fear of stepping back into life.' },
    reversed: { keywords: ['burnout', 'restlessness', 'awakening', 'forced pace'], short: 'Mind races past exhaustion; either honor sleep now or re-enter carefully.', core: 'Reversed, restless tension refuses true rest—or quiet recovery concludes and invites a gentle step back outside.', theme: 'caution', advice: 'Step away from noise for one quiet hour before pushing further.', },
    imagery: 'A resting stone effigy lies peacefully beneath stained glass with three swords mounted on the wall and one resting below.',
    prompt: 'Where has your mind quietly begged for truce and unhurried rest?',
  }],
  [5, {
    upright: { keywords: ['hollow victory', 'conflict', 'self-interest', 'tension'], short: 'Winning at any cost leaves an empty field; question what the prize truly buys.', core: 'The Five of Swords exposes pyrrhic wins, bruised egos, and stinging aftermath. Even the victor carries awkward weight when trust is shattered.', theme: 'caution', advice: 'Weigh long-term peace against the brief sting of proving yourself right.', shadow: 'Cruelty disguised as candor, or gloating over wounded allies.' },
    reversed: { keywords: ['reconciliation', 'walking away', 'regret', 'making amends'], short: 'Pride cools enough to end the feud or mend what harsh words tore.', core: 'Reversed, you see the cost of winning clearly and choose repair—or step away from a fight nobody can win cleanly.', theme: 'release', advice: 'Drop the last sharp comeback and offer a fair opening toward peace.', },
    imagery: 'A smirking victor gathers captured blades while two defeated figures walk away toward a windy sea.',
    prompt: 'Is this battle truly worth the cost of winning it?',
  }],
  [6, {
    upright: { keywords: ['transition', 'calmer waters', 'recovery', 'moving on'], short: 'A quiet ferry leaves stormy banks behind toward steadier, gentler shore.', core: 'The Six of Swords signifies gradual relief rather than sudden triumph. You carry echoes of the past inside the boat—yet the water ahead is smoother.', theme: 'release', advice: 'Accept humble progress and keep moving calmly toward quieter ground.', shadow: 'Dragging every old grudge upright into the new harbor.' },
    reversed: { keywords: ['delayed departure', 'unfinished baggage', 'resistance', 'rough crossing'], short: 'Tides pull back toward the old pier; release the heavy anchor to cross.', core: 'Reversed, healing slows because unresolved thoughts keep circling back. Simplify what you carry across the water.', theme: 'caution', advice: 'Name the single regret you still pack, and choose whether it earns passage.', },
    imagery: 'A ferryman poles a cloaked passenger and child across smooth water beyond chop, six upright swords planted at the bow.',
    prompt: 'What rough stretch are you finally beginning to row past?',
  }],
  [7, {
    upright: { keywords: ['strategy', 'stealth', 'tactics', 'evasion'], short: 'Quiet wit slips past brute walls—yet ask whether discretion serves truth or hides it.', core: 'The Seven of Swords points to clever maneuvering, independent action, or dodging open confrontation. Strategy helps only when integrity survives it.', theme: 'caution', advice: 'Move thoughtfully, verify motives, and check if candor would serve better.', shadow: 'Deceit, cutting corners, or sneaking past a conversation you owe.' },
    reversed: { keywords: ['confession', 'truth revealed', 'conscience', 'clumsy ruse'], short: 'Hidden blades come clattering to light; honesty simplifies the tangle.', core: 'Reversed, a shortcut unravels, conscience speaks louder, or a half-truth invites clean confession. Plain truth saves heavier fallout.', theme: 'clarity', advice: 'Set the cards flat on the table while repair stays easy.', },
    imagery: 'A nimble figure tiptoes away from camp tents clutching five stolen swords while glancing backward at two left behind.',
    prompt: 'Where might direct candor serve you better than clever maneuvering?',
  }],
  [8, {
    upright: { keywords: ['trapped feeling', 'self-limiting', 'anxiety', 'indecision'], short: 'Eight blades fence the mind tighter than reality binds the feet.', core: 'The Eight of Swords reflects paralysis built from fear and harsh stories. The bindings hold slack, and clear ground lies just beyond the mental wall.', theme: 'caution', advice: 'Question the bleakest rule you assume holds you captive and test one small exit.', shadow: 'Feeling powerless while refusing every offered lantern.' },
    reversed: { keywords: ['release', 'new perspective', 'freedom', 'self-empowerment'], short: 'The blindfold loosens; small steady steps walk straight past the old fence.', core: 'Reversed, agency returns as fearful stories lose authority. You may not leap free overnight—yet you clearly see the open gap.', theme: 'growth', advice: 'Take one concrete step proving your path holds more room than fear claimed.', },
    imagery: 'A loosely bound, blindfolded woman stands on damp shore surrounded by eight loosely spaced upright swords.',
    prompt: 'Which restriction in your situation lives more strongly in thought than in fact?',
  }],
  [9, {
    upright: { keywords: ['worry', 'nightmare', 'anxiety', 'remorse'], short: 'At three in the morning fears tower huge; daylight shrinks their real scale.', core: 'The Nine of Swords reveals anguished rumination, dread, and looping regret. Painful thoughts feel prophetic in darkness—speak them aloud to break the echo.', theme: 'caution', advice: 'Share the worry with a steady ally and wait for morning before acting.', shadow: 'Catastrophizing alone until exhaustion magnifies every flaw.' },
    reversed: { keywords: ['relief', 'hope returning', 'deep dread', 'reaching out'], short: 'Night loosens its grip as fear loses secrecy—light filters back beneath the sill.', core: 'Reversed, either you climb bravely out of anxious loops or dread burrows deeper underground. Honest counsel accelerates morning.', theme: 'release', advice: 'Write the fear on paper beside three plain facts that steady it.', },
    imagery: 'A waking sleeper covers their face upright in bed while nine dark horizontal blades hang neatly along the black wall.',
    prompt: 'What 3 a.m. worry deserves to be tested against calm daylight?',
  }],
  [10, {
    upright: { keywords: ['rock bottom', 'final ending', 'betrayal', 'dawn'], short: 'The darkest stretch finishes completely; gold already breaks along the far horizon.', core: 'The Ten of Swords is dramatic finality—an ordeal or belief thoroughly spent. It cannot strike harder; from this floor, the only line runs upward toward dawn.', theme: 'transformation', advice: 'Stop debating the ruin, release what failed, and turn your eyes to the rising light.', shadow: 'Performing tragedy longer than needed after the storm has passed.' },
    reversed: { keywords: ['recovery', 'survival', 'slow dawn', 'resisting closure'], short: 'You pull yourself up from the lowest floor—wiser, lighter, and still breathing.', core: 'Reversed, wounds slowly mend and perspective revives. Let hard lessons sharpen discernment without poisoning future trust.', theme: 'growth', advice: 'Acknowledge how much you survived and begin gentle rebuilding.', },
    imagery: 'Beneath a slate-black sky cracked open by golden dawn, ten swords pin a fallen cloak above calm morning water.',
    prompt: 'What exhausted struggle is finally ready to end so dawn can break?',
  }],
  [11, {
    upright: { keywords: ['curiosity', 'vigilance', 'new idea', 'candor'], short: 'Bright restless wit scans the wind, eager to question, learn, and investigate.', core: 'The Page of Swords embodies alert curiosity, sharp speech, and rapid research. Truth-seeking thrives when tempered by kindness.', theme: 'clarity', advice: 'Ask clean, sharp questions and verify facts before voicing verdict.', shadow: 'Gossip, impulsive barbs, or speaking sharply before hearing the whole story.' },
    reversed: { keywords: ['sharp tongue', 'rumor', 'hasty words', 'all talk'], short: 'Clever chatter runs ahead of real knowledge; pause before releasing the spark.', core: 'Reversed, curiosity turns cynical, scattered, or defensive. Quiet observation teaches far more than barbed commentary.', theme: 'caution', advice: 'Fact-check twice and trim the edge off urgent replies.', },
    imagery: 'A keen youth grips a raised sword on a breezy hilltop under sweeping clouds and circling birds.',
    prompt: 'Which question genuinely deserves careful research rather than quick opinion?',
  }],
  [12, {
    upright: { keywords: ['swiftness', 'ambition', 'directness', 'crusade'], short: 'Full gallop toward an urgent ideal—brilliant speed, yet watch the turn ahead.', core: 'The Knight of Swords slices straight through delay with fierce intellect and conviction. Pair that thrilling clarity with empathy so allies stay intact.', theme: 'action', advice: 'Channel crisp momentum decisively while checking who stands in the crossing.', shadow: 'Steamrolling nuance, cutting impatience, or charging blind.' },
    reversed: { keywords: ['impulsive haste', 'harshness', 'scattered storm', 'burnt bridges'], short: 'Velocity turns reckless; pull back the reins before wind knocks allies down.', core: 'Reversed, sharp arguments or panicked urgency misfire. Slowing down sharpens accuracy far better than volume.', theme: 'caution', advice: 'Sleep on the urgent critique before delivering it.', },
    imagery: 'An armored rider leans forward atop a plunging white steed beneath windswept trees and racing clouds.',
    prompt: 'Where would calm pacing make your sharp insight twice as effective?',
  }],
  [13, {
    upright: { keywords: ['discernment', 'independence', 'honesty', 'wit'], short: 'Clear boundaries and crisp intellect separate genuine truth from empty flattery.', core: 'The Queen of Swords speaks plainly without malice. Tempered by experience, she cuts through pretense while leaving warm space for honesty.', theme: 'clarity', advice: 'Tell the truth gracefully, set crisp expectations, and prize real fairness.', shadow: 'Icy detachment, sharp cynicism, or shutting warmth behind wit.' },
    reversed: { keywords: ['bitterness', 'coldness', 'harsh judgment', 'isolated wit'], short: 'Old hurt hardens insight into sharpness; soften judgment with honest mercy.', core: 'Reversed, discernment slips into resentment or prickly defense. Clarity needs compassion to remain truly wise.', theme: 'caution', advice: 'Separate the real boundary from the lingering sting of old betrayal.', },
    imagery: 'Seated high above drifting clouds, a keen-eyed queen holds one upright sword while gesturing openly with her free hand.',
    prompt: 'Where does honest grace ask you to be clear without turning cold?',
  }],
  [14, {
    upright: { keywords: ['authority', 'logic', 'integrity', 'fair judgment'], short: 'Sober intellect weighs evidence squarely and rules by clean principle.', core: 'The King of Swords pairs disciplined reasoning with ethical command. Ideal when clear decisions, contracts, or objective counsel are required.', theme: 'clarity', advice: 'Step back from heat, inspect the facts squarely, and decide on firm principle.', shadow: 'Remote coolness, intellectual pride, or dismissing real human feeling.' },
    reversed: { keywords: ['dogmatism', 'manipulative logic', 'bias', 'cruel verdict'], short: 'Sharp logic serves ego rather than fairness; invite softer truth back in.', core: 'Reversed, authority grows brittle, biased, or needlessly severe. True command stays accountable to mercy as well as law.', theme: 'caution', advice: 'Test your certainty against the quiet human cost of the ruling.', },
    imagery: 'A stern sovereign sits squarely on a butterfly-carved throne angled in calm sky, grasping an upright steel blade.',
    prompt: 'What decision right now benefits most from calm, unbiased principle?',
  }],
];

const PENTACLES = [
  [1, {
    upright: { keywords: ['opportunity', 'prosperity', 'seed', 'grounding'], short: 'A solid golden coin arrives—plant it carefully and real stability grows.', core: 'The Ace of Pentacles blesses tangible beginnings: work, craft, health, or financial footing. Nurture the physical garden path patiently.', theme: 'stability', advice: 'Invest tangible effort into the practical opening standing right before you.', shadow: 'Greed, missing quiet blessings, or failing to actually plant the seed.' },
    reversed: { keywords: ['missed chance', 'scarcity fear', 'shaky footing', 'delay'], short: 'An offer slips or grounding wobbles; shore up practical roots first.', core: 'Reversed, resources feel thin or a solid prospect stalls on poor groundwork. Tidy basic foundations before building higher.', theme: 'caution', advice: 'Check real numbers and habits before chasing larger returns.', },
    imagery: 'A radiant hand offers a glowing golden pentacle above a walled lily garden framing a distant mountain arch.',
    prompt: 'What small practical opportunity deserves steady daily watering?',
  }],
  [2, {
    upright: { keywords: ['balance', 'juggling', 'adaptability', 'rhythm'], short: 'Nimble rhythm keeps shifting demands dancing inside a single figure-eight.', core: 'The Two of Pentacles teaches graceful flexibility amid busy tides. Balance is rarely frozen—it is steady adjustment in motion.', theme: 'harmony', advice: 'Stay light on your feet and keep priorities flowing cleanly between hands.', shadow: 'Dropping vital balls out of pride in looking endlessly effortless.' },
    reversed: { keywords: ['overextended', 'disorganization', 'financial strain', 'imbalance'], short: 'Waves rise faster than the hands keep tempo; simplify the juggle cleanly.', core: 'Reversed, too many commitments blur into fatigue and missed bills. Set down non-essential loops until steady breath returns.', theme: 'caution', advice: 'Cut one competing demand so essential rhythms regain calm.', },
    imagery: 'A nimble juggler weaves two golden coins inside an infinity ribbon before tall ships rising on playful waves.',
    prompt: 'Which two priorities ask for steadier rhythm rather than faster juggling?',
  }],
  [3, {
    upright: { keywords: ['craftsmanship', 'collaboration', 'skill', 'recognition'], short: 'Complementary hands lift lasting stone arches through shared mastery.', core: 'The Three of Pentacles celebrates dedicated teamwork, apprenticeship, and honest craft. Great work deepens when every role respects the others.', theme: 'growth', advice: 'Share blueprints openly, honor expert craft, and refine the detail together.', shadow: 'Working in stubborn isolation or squabbling over credit mid-build.' },
    reversed: { keywords: ['poor teamwork', 'shoddy work', 'misalignment', 'ego'], short: 'Plans diverge between builders; pause to align specs before laying more mortar.', core: 'Reversed, collaboration frays or pride skips careful polish. Revisit shared standards before costly repairs pile up.', theme: 'caution', advice: 'Clarify roles and expectations squarely with everyone on the scaffold.', },
    imagery: 'Inside a vaulted stone abbey, a young mason consults a rolled plan beside a hooded monk and attentive builder.',
    prompt: 'Whose complementary skill would make this work markedly stronger?',
  }],
  [4, {
    upright: { keywords: ['security', 'conservation', 'thrift', 'control'], short: 'Steady walls guard what you built—just remember coins cannot circulate in tight fists.', core: 'The Four of Pentacles values prudence, reserves, and clear footing. Wise saving builds safety; clenched hoarding freezes real warmth.', theme: 'stability', advice: 'Safeguard vital foundations while leaving modest room for generous flow.', shadow: 'Scarcity panic, miserliness, or clinging to status out of fear.' },
    reversed: { keywords: ['letting go', 'overspending', 'loosened grip', 'vulnerability'], short: 'Tight fists either relax into healthy flow or spill carelessly under strain.', core: 'Reversed, control softens around money, fear, or possessions—inviting balanced generosity or cautious budgeting.', theme: 'release', advice: 'Audit where fear hoards needlessly and where carefree spending leaks.', },
    imagery: 'A crowned guardian sits firmly outside a city, clutching one pentacle tightly to the chest while pinning two beneath the feet.',
    prompt: 'Where does healthy prudence quietly tip into fearful clutching?',
  }],
  [5, {
    upright: { keywords: ['hardship', 'worry', 'isolation', 'cold season'], short: 'Winter winds bite hard—yet a lit sanctuary window glows directly overhead.', core: 'The Five of Pentacles acknowledges real material strain, weariness, or feeling left outside. Never let proud shame stop you from knocking at the warm door.', theme: 'caution', advice: 'Seek practical help openly and notice allies closer than despair insists.', shadow: 'Refusing support out of pride while staring down at frozen snow.' },
    reversed: { keywords: ['recovery', 'charity', 'thaw', 'inner resilience'], short: 'Warmth reaches the threshold as lean season slowly turns back toward shelter.', core: 'Reversed, practical relief, fresh work, or humble solidarity breaks the freeze. Accept steady footing bit by bit.', theme: 'growth', advice: 'Welcome modest assistance and rebuild trust one warm step at a time.', },
    imagery: 'Two weary travelers trudge through falling snow directly beneath the glowing stained-glass window of a warm chapel.',
    prompt: 'What lit door or generous hand have pride or worry kept you from trying?',
  }],
  [6, {
    upright: { keywords: ['generosity', 'reciprocity', 'charity', 'fair balance'], short: 'Balanced scales circulate abundance fairly between open hands.', core: 'The Six of Pentacles illuminates healthy giving and gracious receiving. Resources, mentorship, and kindness thrive when power stays humble.', theme: 'harmony', advice: 'Give cleanly where it genuinely helps—and accept fair aid without shame.', shadow: 'Giving with hidden strings, or lingering debt that bends dignity.' },
    reversed: { keywords: ['strings attached', 'unfair debt', 'stinginess', 'imbalance'], short: 'Scales tilt uneven; check whether generosity quietly purchases control.', core: 'Reversed, giving feels transactional, withheld, or lop-sided. Reset clear terms so dignity stands equal on both sides.', theme: 'caution', advice: 'Verify the unseen cost before accepting—or offering—skewed charity.', },
    imagery: 'A poised merchant holds balanced scales while placing coins gently into the cupped hands of kneeling seekers.',
    prompt: 'Where could giving or receiving become simpler and more even?',
  }],
  [7, {
    upright: { keywords: ['patience', 'assessment', 'long view', 'cultivation'], short: 'Lean on your hoe beside the sprouting vines; real growth tests patient judgment.', core: 'The Seven of Pentacles pauses mid-season to weigh effort against yield. Are you tending the right crop—or simply rushing an honest autumn?', theme: 'wisdom', advice: 'Review steady progress honestly and prune only what drains real fruit.', shadow: 'Quitting just before harvest, or feeding barren soil forever.' },
    reversed: { keywords: ['impatience', 'wasted effort', 'short-term view', 'fatigue'], short: 'Effort scatters without return; pivot energy toward richer ground.', core: 'Reversed, frustration grows from slow payout or investing blindly in dead vines. Reassess priorities with sober kindness.', theme: 'caution', advice: 'Stop digging harder in dry clay; relocate effort where life responds.', },
    imagery: 'A patient gardener rests hands atop a wooden hoe, quietly studying seven golden coins blooming on a thick leafy bush.',
    prompt: 'Which long investment asks for patient tending—and which calls for pruning?',
  }],
  [8, {
    upright: { keywords: ['dedication', 'diligence', 'mastery', 'focus'], short: 'Unfussy repetition turns humble skill into unmistakable, enduring craft.', core: 'The Eight of Pentacles honors devoted practice, calm attention to detail, and pride in daily workmanship. Stay seated at the bench and refine one coin at a time.', theme: 'action', advice: 'Commit to quiet, deliberate practice instead of searching for shortcuts.', shadow: 'Perfectionist tinkering that hides from ever showing finished work.' },
    reversed: { keywords: ['shortcuts', 'monotony', 'perfectionism', 'drift'], short: 'Focus slips into dull routine or rushed polish; reconnect with why craft matters.', core: 'Reversed, either boredom drags quality low or anxious nitpicking stalls momentum. Restore honest curiosity to the tool in hand.', theme: 'caution', advice: 'Refresh your technique on one small piece rather than grinding mindlessly.', },
    imagery: 'A focused artisan sits outside town hammering fine detail into golden pentacles hung in a neat vertical row.',
    prompt: 'What modest daily practice would quietly lift your craft over the coming month?',
  }],
  [9, {
    upright: { keywords: ['independence', 'abundance', 'refinement', 'self-reliance'], short: 'Inside a sunlit garden of your own tending, earned grace rests comfortably.', core: 'The Nine of Pentacles celebrates self-sufficiency, discerning taste, and enjoying the fruits of disciplined effort without needing rescue.', theme: 'stability', advice: 'Enjoy the beauty and security your steady choices cultivated.', shadow: 'Lonely guarded elegance that locks warmth outside the gate.' },
    reversed: { keywords: ['overdependence', 'hollow polish', 'overspending', 'doubt'], short: 'Surface comfort hides shaky ground; rebuild quiet self-reliance beneath.', core: 'Reversed, independence feels strained by debt, comparison, or living for outward approval. Favor durable peace over show.', theme: 'caution', advice: 'Trim costly appearances and shore up genuine everyday freedom.', },
    imagery: 'A poised figure in fine robes walks peacefully beside golden vines, a hooded falcon resting calmly on one gloved wrist.',
    prompt: 'Which quiet strength lets you stand securely on ground you built yourself?',
  }],
  [10, {
    upright: { keywords: ['legacy', 'family wealth', 'endurance', 'tradition'], short: 'Roots run deep through stone archways; what you build serves beyond today.', core: 'The Ten of Pentacles crowns lasting security, lineage, shared stewardship, and enduring craft that shelters generations.', theme: 'stability', advice: 'Think in seasons and years; tend structures that outlast quick wins.', shadow: 'Heavy expectation or keeping outdated duties alive for appearances.' },
    reversed: { keywords: ['dispute', 'fragile legacy', 'loss', 'breaking mold'], short: 'Inherited structures creak under strain; sort true foundation from dusty debt.', core: 'Reversed, disputes over money, property, or family expectation surface. Honest restructuring preserves what truly matters.', theme: 'caution', advice: 'Honor your roots without sacrificing honest growth to keep appearances.', },
    imagery: 'Under a carved family archway, elders, younger kin, and gentle hounds gather peacefully beside ten arranged golden coins.',
    prompt: 'What enduring value or craft do you hope remains strong years from now?',
  }],
  [11, {
    upright: { keywords: ['study', 'opportunity', 'diligence', 'practical dream'], short: 'Hands cradle a solid coin with earnest wonder; learn the craft from the ground up.', core: 'The Page of Pentacles greets disciplined curiosity, apprenticeship, financial starts, and patient study that turns ideas into real assets.', theme: 'growth', advice: 'Map a modest study plan and show up steadily to build tangible skill.', shadow: 'Daydreaming about mastery while dodging the first unglamorous lesson.' },
    reversed: { keywords: ['procrastination', 'short focus', 'missed lesson', 'laziness'], short: 'Good intent drifts without routine; anchor today with one modest finished task.', core: 'Reversed, study stalls through distraction or fear of starting humbly. Shrink the step until it fits easily on the desk.', theme: 'caution', advice: 'Put hands to one real exercise today instead of planning forever.', },
    imagery: 'A quiet scholar stands in a bright green meadow gazing intently at a glowing coin balanced upon open hands.',
    prompt: 'What practical skill are you genuinely eager to study like a patient beginner?',
  }],
  [12, {
    upright: { keywords: ['reliability', 'routine', 'steady effort', 'trustworthiness'], short: 'Unflashy, unwavering steps plow fertile earth straight toward lasting yield.', core: 'The Knight of Pentacles may travel slower than rivals, yet arrives reliably with every promise honored. Consistency conquers drama.', theme: 'stability', advice: 'Stay methodical, honor deadlines, and trust steady unglamorous progress.', shadow: 'Stubborn routine that resists useful pivots or forgets playfulness.' },
    reversed: { keywords: ['stagnation', 'rut', 'stubbornness', 'neglect'], short: 'Steady plod turns stuck in clay—or discipline unravels into quiet avoidance.', core: 'Reversed, monotony drains care or safe routine shields fear of growth. Introduce one deliberate spark to wake the field.', theme: 'caution', advice: 'Break one tired furrow and invite fresh air into your weekly rhythm.', },
    imagery: 'A sturdy armored rider sits calmly atop a dark draft horse overlooking neatly plowed brown fields.',
    prompt: 'Where will quiet consistency outperform every burst of sudden brilliance?',
  }],
  [13, {
    upright: { keywords: ['nurturing', 'practical care', 'abundance', 'grounding'], short: 'Warm competent hands turn modest ingredients into a lush, safe sanctuary.', core: 'The Queen of Pentacles balances generous heart with sharp common sense. She tends body, home, ledger, and loved ones with unhurried poise.', theme: 'harmony', advice: 'Offer practical care—a warm meal, steady order, or grounded plan.', shadow: 'Smothering caretaking or burying personal rest beneath endless chores.' },
    reversed: { keywords: ['neglect', 'overgiving', 'imbalance', 'burnout'], short: 'Care flows outward until your own roots dry; replenish hearth and body first.', core: 'Reversed, practical balance tilts into guilt, mess, or work-home exhaustion. Simplify standards so real warmth survives.', theme: 'caution', advice: 'Set down one chore and attend kindly to your own physical rest.', },
    imagery: 'Enthroned amidst blooming arches and rabbits, a warm queen cradles a golden pentacle gently in her lap.',
    prompt: 'What simple practical gesture would bring immediate calm to your space?',
  }],
  [14, {
    upright: { keywords: ['stewardship', 'prosperity', 'discipline', 'mastery'], short: 'Disciplined earth turns patient craft into abundant, generous security.', core: 'The King of Pentacles commands durable success through measured investment, calm generosity, and deep respect for the living world.', theme: 'stability', advice: 'Build patiently, honor contracts, and steward resources for lasting health.', shadow: 'Stubborn possessiveness or reducing every joy to its ledger price.' },
    reversed: { keywords: ['greed', 'rigidity', 'poor risk', 'materialism'], short: 'Security becomes an anxious fortress—or reckless bets strain steady ground.', core: 'Reversed, obsession with control, status, or shortcuts undermines lasting wealth. Return to honest value and clear balance.', theme: 'caution', advice: 'Test whether your next gain strengthens real peace or merely feeds fear.', },
    imagery: 'A richly robed king sits upon a bull-carved throne draped with ripe grapevines, resting one steady hand upon a golden coin.',
    prompt: 'How do you define true richness beyond what sits inside a ledger?',
  }],
];

export const MINOR_ARCANA = [
  ...WANDS.map(([num, spec]) => makeCard('wands', num, spec)),
  ...CUPS.map(([num, spec]) => makeCard('cups', num, spec)),
  ...SWORDS.map(([num, spec]) => makeCard('swords', num, spec)),
  ...PENTACLES.map(([num, spec]) => makeCard('pentacles', num, spec)),
];

export { SUIT_META };
