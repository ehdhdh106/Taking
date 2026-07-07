/**
 * Source data for seeding the `typing_paragraphs` Firestore collection.
 * Each entry only needs `paragraphId` and `text` — `totalWords` is
 * calculated automatically from `text` when seeding.
 */
export interface TypingParagraphSeed {
  paragraphId: string;
  text: string;
}

export const typingParagraphSeeds: TypingParagraphSeed[] = [
  {
    paragraphId: "paragraph-001",
    text: "The morning sun crept slowly over the quiet hills, painting the valley in shades of gold and amber. Birds began their gentle chorus as the world woke up around them.",
  },
  {
    paragraphId: "paragraph-002",
    text: "A good typist does not simply move fingers quickly across the keys. They read ahead, anticipate each word, and let their hands follow without hesitation or doubt.",
  },
  {
    paragraphId: "paragraph-003",
    text: "Rain tapped softly against the window as she read her favorite book, curled up in a warm blanket with a steaming cup of tea resting on the table beside her.",
  },
  {
    paragraphId: "paragraph-004",
    text: "Every great journey begins with a single step, no matter how small it may seem at the time. Progress is built one moment after another, patiently and steadily.",
  },
  {
    paragraphId: "paragraph-005",
    text: "The old library smelled of dust and paper, a comforting scent that reminded him of countless afternoons spent exploring stories from worlds far beyond his own.",
  },
  {
    paragraphId: "paragraph-006",
    text: "Practice does not make things perfect, but it does make them familiar. The more you repeat a skill, the more natural and effortless it eventually becomes.",
  },
  {
    paragraphId: "paragraph-007",
    text: "Far across the ocean, waves crashed against the rocky shore in a steady rhythm, a timeless reminder that the sea has always moved to its own quiet beat.",
  },
  {
    paragraphId: "paragraph-008",
    text: "Cooking is both a science and an art, requiring precise measurements alongside a willingness to experiment freely with new flavors and unexpected combinations.",
  },
  {
    paragraphId: "paragraph-009",
    text: "The city never truly sleeps; its streets hum with the quiet energy of night shifts, late trains, and the occasional laughter drifting from a distant corner.",
  },
  {
    paragraphId: "paragraph-010",
    text: "Learning a new language opens doors to cultures and ideas that would otherwise remain hidden, offering a fresh lens through which to view the entire world.",
  },
  {
    paragraphId: "paragraph-011",
    text: "The mountain trail wound higher and higher, each turn revealing a wider view of the valley below until the entire landscape stretched out like a painting.",
  },
  {
    paragraphId: "paragraph-012",
    text: "Patience is often the quiet difference between giving up too soon and discovering a solution that was hiding just beyond the edge of frustration.",
  },
  {
    paragraphId: "paragraph-013",
    text: "The old clock in the hallway ticked steadily, marking the passage of time in a house that had witnessed generations of laughter, arguments, and quiet reunions.",
  },
  {
    paragraphId: "paragraph-014",
    text: "A well typed sentence flows like a calm river, each word connecting smoothly to the next without unnecessary pauses or awkward, sudden interruptions.",
  },
  {
    paragraphId: "paragraph-015",
    text: "Autumn leaves drifted lazily to the ground, forming a colorful carpet beneath the trees that children loved to scatter with their running, playful feet.",
  },
  {
    paragraphId: "paragraph-016",
    text: "Success rarely arrives overnight. It is usually the quiet result of many small efforts repeated consistently, long after the initial excitement has faded.",
  },
  {
    paragraphId: "paragraph-017",
    text: "The old fisherman knew the sea better than anyone in the village, reading its moods through the color of the water and the direction of the wind.",
  },
  {
    paragraphId: "paragraph-018",
    text: "Music has a strange ability to carry memories, transporting the listener instantly back to moments long forgotten with just a few familiar notes.",
  },
  {
    paragraphId: "paragraph-019",
    text: "The desert stretched endlessly in every direction, its silence broken only by the whisper of wind moving gently across the shifting golden dunes.",
  },
  {
    paragraphId: "paragraph-020",
    text: "Building good habits takes time and repetition, but once established they require far less willpower than most people initially expect them to.",
  },
  {
    paragraphId: "paragraph-021",
    text: "The small cafe on the corner served the same coffee every morning, yet somehow it always tasted better when shared with an old, familiar friend.",
  },
  {
    paragraphId: "paragraph-022",
    text: "Storms may look frightening from a distance, but they often pass more quickly than expected, leaving behind clearer skies and a calmer atmosphere.",
  },
  {
    paragraphId: "paragraph-023",
    text: "Every keyboard shortcut saved was once a small inconvenience someone decided to solve, proving that clever ideas often come from simple frustration.",
  },
  {
    paragraphId: "paragraph-024",
    text: "The garden bloomed in early spring, filling the air with the fragrance of fresh flowers and the gentle buzzing of bees moving from petal to petal.",
  },
  {
    paragraphId: "paragraph-025",
    text: "A steady typing rhythm often matters more than raw speed, since consistency reduces mistakes and keeps the mind focused on the words ahead.",
  },
  {
    paragraphId: "paragraph-026",
    text: "The train rumbled through the countryside, passing fields of wheat that swayed gently in the breeze like waves rolling across a golden sea.",
  },
  {
    paragraphId: "paragraph-027",
    text: "Curiosity is the quiet engine behind most discoveries, pushing people to ask one more question even when the answer seems already settled.",
  },
  {
    paragraphId: "paragraph-028",
    text: "The lighthouse stood firm against the storm, its beam cutting through the darkness to guide ships safely toward the rocky, familiar shore.",
  },
  {
    paragraphId: "paragraph-029",
    text: "Friendships built during difficult times often last the longest, forged by shared struggle rather than convenience or simple proximity.",
  },
  {
    paragraphId: "paragraph-030",
    text: "The bakery opened before dawn, filling the empty street with the warm scent of fresh bread long before the rest of the town had awoken.",
  },
];
