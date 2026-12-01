import type { WhyContent } from "./ru";

// Prologue "Why a quantum computer". Markup in strings: <state>, <one>, <action> are semantic colors,
// <b> is emphasis, {name} is a slot for a number or a live insert.
export const en: WhyContent = {
  lead: "There are problems no computer will ever solve: not today's, not one built a hundred years from now. It isn't about speed. It's about how fast the work grows when the problem gets a little bigger.",
  intro:
    "A few switches are enough to feel it. Ordinary ones, like on a wall: each has two positions. Let's see how many ways there are to set several of them.",
  scene: {
    lines: [
      "One switch. It has two positions, so there are two <state>combinations</state>: each dot beside it is one combination.",
      "Add a second and there are four. A third, eight. <action>Every new switch</action> doubles the number of combinations.",
      "Ten switches make 1,024 combinations. Still nothing: a phone runs through them faster than you can blink.",
      "Eighteen, and it's already a quarter of a million. You can no longer make out single dots.",
      "From here there is nothing left to draw with: the screen has run out of pixels. The number keeps doubling.",
      "Sixty switches. More combinations than seconds have passed since the Universe was born.",
      "Three hundred. More combinations than atoms in the visible Universe. There is nowhere to write them all down, even if you used up all the matter there is.",
    ],
    switches: "switches",
    variants: "combinations",
    moreThanSeconds: "more than seconds have passed since the Universe was born",
    moreThanAtoms: "more than atoms in the visible Universe",
  },
  wait: {
    title: "How long to wait",
    text: "Doubling fools intuition: the first steps look harmless, then the numbers run away. Picture a computer that checks a billion combinations a second, and a lock that opens for one single setting of its switches. The lock has {switches} switches. Change it with the slider in the figure. Don't mix up two comparisons: sixty switches have more combinations than seconds since the Universe was born, but the machine checks a billion a second and gets through them in about forty years. For the search to take longer than the Universe has existed, you need eighty-nine switches.",
    switchesLabel: "Number of switches in the lock",
    figureLabel: "trying every setting of a lock with {switches} switches takes",
    instant: "less than a second",
    // {times} is how many times longer than the age of the Universe
    universe: "{times} × the age of the Universe",
    marks: {
      second: "a second",
      day: "a day",
      year: "a year",
      universe: "the age of the Universe",
    },
    caption:
      "The scale is squeezed, or the age of the Universe would not fit next to a second. Each new switch doubles the time, and on a scale like this the bar grows by the same small step every time.",
    note: "<b>What about a supercomputer?</b> It is millions of times faster. A million is twenty doublings, so that buys a lock just twenty switches longer.",
    after:
      "Notice that a faster machine barely helps. A computer twice as powerful can handle a lock one switch longer. Every problem where the work doubles with each new element is like this: hardware grows in steps, the problem in leaps.",
  },
  nature: {
    title: "Where this really shows up",
    paragraphs: [
      "The switches aren't a made-up example. Nature itself behaves this way. The electrons in a molecule affect one another, and to predict exactly how the molecule behaves you have to account for all their joint states. With each new electron the number of states doubles: the same staircase.",
      "A caffeine molecule has about a hundred electrons. No existing computer can calculate it exactly, without simplifications. And we would like to calculate far harder things: how bacteria fix nitrogen from the air at room temperature and normal pressure, while factories need hundreds of degrees, hundreds of atmospheres and a noticeable share of all humanity's energy to do the same; what material to make a battery from so that it holds its charge longer; how a drug latches onto a protein. Today the answers to such questions are sought by experiment and by approximate calculations.",
    ],
  },
  machine: {
    title: "What a quantum computer does",
    paragraphs: [
      "In 1981 the physicist Richard Feynman proposed a way out: if nature computes by its own rules, then a machine for such calculations should be built from parts that live by the same rules.",
      'People often say such a machine "tries all the options at once". That\'s not true, and the phrase makes a quantum computer sound like magic. What it actually does is keep a number for each option: its <state>contribution</state>. Contributions add up and, unlike ordinary chances, can cancel each other, like the waves on the cover of this book. A quantum algorithm is a way to arrange the calculation so that the contributions of the wrong answers <one>cancel out</one> and those of the right one add up.',
      "This works for far from every problem. So it matters to know the other side too.",
    ],
  },
  limits: {
    title: "Where it helps and where it doesn't",
    list: [
      "It gives a big speed-up only on a narrow set of problems: calculating molecules and factoring large numbers. Part of today's encryption rests on factoring being very hard.",
      "It won't speed up email, games, video or almost anything else your phone is busy with.",
      'It won\'t "try every password at once". In a blind search there is a gain, but a modest one: about eight hundred steps instead of a million tries.',
    ],
    after:
      "One more thing. Today's quantum computers are small and noisy: the best have from hundreds to a little over a thousand qubits, and each one makes errors too often. Breaking a modern cipher would take, by current estimates, hundreds of thousands or millions. This is the age of the first airplanes: they don't fly far, but it is already clear why they fly.",
  },
  summary: [
    "There are problems where the work doubles with each new element. Fast hardware doesn't save you from them.",
    "Molecules are built this way: their electrons affect one another, which is why molecules are so hard to calculate.",
    "A quantum computer doesn't try everything at once. It adds up the contributions of the options so that the wrong ones cancel out.",
  ],
  tasks: {
    lock: {
      title: "The lock",
      text: "Three switches, one correct setting. Flip the switches and press Check until the lock opens.",
      check: "Check",
      idle: "One setting opens the lock. Which one is unknown, so all you can do is try.",
      miss: "It didn't open. Settings tried: {tried} of 8.",
      open: "Open. Settings tried: {tried}. There are 8 in all. A lock with ten switches already has 1,024.",
    },
    sort: {
      title: "Who it helps",
      text: "On each line pick one of the two buttons: would a quantum computer solve this problem much faster than an ordinary one? An explanation appears once you answer.",
      helps: "helps",
      useless: "doesn't help",
      wrong: "Not quite.",
      // the order of cases is fixed: helps, doesn't, helps, helps, doesn't
      cases: [
        {
          text: "Calculate the molecule of a new drug",
          reply: "Yes. A molecule is that same staircase of doublings, and it's what all this was started for.",
        },
        {
          text: "Edit a video faster",
          reply: "No. The work doesn't double here, and an ordinary processor copes on its own.",
        },
        {
          text: "Find a catalyst for making fertilizer",
          reply: "Yes. It's molecules again, just very awkward ones.",
        },
        {
          text: "Factor a huge number",
          reply: "Yes. There is Shor's algorithm for that. We'll get to it in chapter 12.",
        },
        {
          text: "Open your email faster",
          reply: 'No. A quantum computer isn\'t a "fast processor" but a different way of computing.',
        },
      ],
    },
    limit: {
      title: "A thousand years",
      text: "A machine checks a billion settings a second. Move the slider: below it you can see how long it takes to try every setting of a lock that long. Find the shortest lock that takes more than a thousand years.",
      slider: "Switches",
      hit: "Time to try them all: {duration}. This is the boundary: with one switch fewer the machine finishes within a thousand years.",
      low: "Time to try them all: {duration}. Under a thousand years — add switches.",
      high: "Time to try them all: {duration}. Over a thousand years, but a shorter lock will do — remove some.",
    },
  },
  bridge:
    "To see how contributions cancel each other, we have to start with the smallest thing there is: one qubit. How it differs from a switch is the subject of chapter one.",
};
