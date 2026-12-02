import type { WhyContent } from "./ru";

// Prologue "Why a quantum computer". Markup in strings: <state>, <one>, <action> are semantic colors,
// <b> is emphasis, {name} is a slot for a number or a live insert.
export const en: WhyContent = {
  lead: "Some problems are beyond any classical computer, whether built today or a century from now. Raw clock speed isn't what stops them. What stops them is how violently the workload explodes each time the problem grows by a tiny step.",
  intro:
    "You can feel that explosion with ordinary wall switches, the kind that sit either up or down. Let's line a few of them up and count how many ways they can be set.",
  scene: {
    lines: [
      "Start with one switch. Two positions give two <state>settings</state>, drawn here as two dots.",
      "Add a second switch and you have four settings; add a third and you have eight. <action>Every new switch</action> doubles the total.",
      "Ten switches give 1,024 settings. Your phone can check every single one faster than you blink.",
      "By eighteen switches, there are over a quarter of a million settings and the individual dots blur into a crowd.",
      "Past this point the screen runs out of pixels to draw them, yet the count keeps doubling with every step.",
      "At sixty switches, there are more settings than seconds have ticked since the Big Bang.",
      "At three hundred, the settings outnumber every atom in the observable Universe. Even if you turned all existing matter into hard drives, you still couldn't write the list down.",
    ],
    switches: "switches",
    variants: "settings",
    moreThanSeconds: "more than the seconds elapsed since the Big Bang",
    moreThanAtoms: "more than the atoms in the observable Universe",
  },
  wait: {
    title: "How long brute force takes",
    text: "Doubling fools our intuition because the early steps look so tame before the curve shoots vertical. Suppose you have a fast chip checking a billion settings every second against a combination lock that opens for just one pattern. Right now the lock has {switches} switches; drag that number or slide the control below. Notice the difference between sixty and eighty-nine switches: sixty already gives more settings than seconds since the Big Bang, yet checking a billion per second still finishes in roughly forty years. Stretch the lock to eighty-nine switches, though, and even at a billion checks a second the search outlasts the age of the Universe.",
    switchesLabel: "Switches in the lock",
    figureLabel: "checking every setting of a {switches}-switch lock takes",
    instant: "under a second",
    // {times} is how many times longer than the age of the Universe
    universe: "{times} × the age of the Universe",
    marks: {
      second: "1 second",
      day: "1 day",
      year: "1 year",
      universe: "age of the Universe",
    },
    caption:
      "The time bar uses a compressed logarithmic scale so a single second and the age of the Universe can sit on the same line. Each added switch doubles the wait, nudging the bar forward by one equal step.",
    note: "<b>What if we use a supercomputer?</b> Suppose it runs a million times faster. One million is roughly twenty doublings, so all that extra hardware only buys you twenty more switches on the lock.",
    after:
      "Faster silicon barely makes a dent here. Doubling the speed of your computer only lets you tackle one extra switch. Whenever a problem doubles its workload with every added piece, hardware inches forward while the math leaps out of reach.",
  },
  nature: {
    title: "Where nature hits this wall",
    paragraphs: [
      "This doubling staircase isn't a contrived puzzle about locks. Molecules live on it every microsecond. Electrons inside a molecule push and pull on one another, so predicting what the molecule will do means tracking all of their joint states at once, and each additional electron doubles the state space.",
      "A single caffeine molecule holds around a hundred electrons, already too many for any existing supercomputer to simulate exactly without shortcuts. And chemists want to crack far tougher molecules: how soil bacteria turn air into fertilizer at room temperature while industrial plants burn through extreme heat, crushing pressure, and a noticeable slice of global energy to do the same job; what crystal structure stores more energy in a battery; how a drug candidate docks into a folded protein. Today we still hunt for those answers through lab trial-and-error and rough approximations.",
    ],
  },
  machine: {
    title: "How a quantum computer changes the game",
    paragraphs: [
      "In 1981, physicist Richard Feynman pointed to a way around the wall. Since nature effortlessly evolves molecules by quantum rules, a machine built to simulate them ought to run on quantum parts too.",
      'Headlines often claim that a quantum computer "tries every answer at once", which makes the hardware sound like magic and misses how it works. In truth, the machine assigns each option a number tracking its <state>contribution</state>. Unlike everyday probabilities, those contributions can cancel one another out when they meet, just like the overlapping waves on the cover of this book. Designing a quantum algorithm means steering the calculation so wrong answers <one>cancel each other out</one> while the right answer reinforces itself.',
      "Only problems with the right mathematical structure allow that kind of cancellation, which is why quantum computers have sharp limits of their own.",
    ],
  },
  limits: {
    title: "Where it helps and where it won't",
    list: [
      "Huge speedups appear only on a narrow class of structured problems, notably simulating molecules and factoring giant integers (the hard math problem guarding much of today's internet encryption).",
      "Everyday tasks like email, video editing, games, and web browsing get no boost at all.",
      "Blind password guessing doesn't become instant either. Searching a million unordered possibilities still takes around 800 quantum steps instead of a million classical tries, a solid speedup rather than magic.",
    ],
    after:
      "Hardware today is also still small and noisy. Top processors hold between a few hundred and just over a thousand physical qubits, and each operation slips up far too often to run deep algorithms uncorrected. Breaking modern encryption would demand hundreds of thousands or millions of noisy qubits working together. Think of early aviation right after Kitty Hawk: the planes only hop across a field, yet you can already see the aerodynamics that will eventually cross oceans.",
  },
  summary: [
    "Whenever each added element doubles the work, faster classical hardware quickly hits a wall.",
    "Molecules grow along that exact doubling curve because every electron interacts with the rest.",
    "Rather than checking every answer in parallel, a quantum computer steers option contributions so wrong answers cancel out.",
  ],
  tasks: {
    lock: {
      title: "Crack the 3-switch lock",
      text: "One hidden pattern of these three switches opens the lock. Toggle them and test combinations until it clicks open.",
      check: "Test code",
      idle: "Only one of the eight patterns works, and with no structure to exploit you just have to try them.",
      miss: "Still locked. Patterns tested so far: {tried} of 8.",
      open: "Unlocked after {tried} of 8 possible patterns. With ten switches, you'd be sifting through 1,024.",
    },
    sort: {
      title: "Quantum speedup or not?",
      text: "Decide for each job below whether a fault-tolerant quantum computer would beat a classical one by a wide margin.",
      helps: "big speedup",
      useless: "no real gain",
      wrong: "Not quite.",
      // the order of cases is fixed: helps, doesn't, helps, helps, doesn't
      cases: [
        {
          text: "Simulating a candidate drug molecule",
          reply: "Yes. Interacting electrons sit right on the doubling curve Feynman set out to beat.",
        },
        {
          text: "Rendering a 4K video faster",
          reply: "No. Video frames don't double in complexity per pixel, and classical GPUs already excel at them.",
        },
        {
          text: "Designing a room-temperature fertilizer catalyst",
          reply: "Yes. Heavy transition-metal molecules are prime territory for quantum simulation.",
        },
        {
          text: "Factoring a 2,048-bit encryption key",
          reply: "Yes. Shor's algorithm turns factoring into a period-finding problem; we'll meet it in chapter 12.",
        },
        {
          text: "Loading your inbox faster",
          reply:
            "No. Quantum hardware isn't a faster everyday CPU; it's a specialized engine for interference problems.",
        },
      ],
    },
    limit: {
      title: "The thousand-year wall",
      text: "At a billion checks per second, find the smallest number of switches whose full brute-force search takes more than a thousand years.",
      slider: "Switches",
      hit: "Search time: {duration}. Right on the threshold: drop just one switch and the machine finishes under a thousand years.",
      low: "Search time: {duration}. Still under a thousand years, so add more switches.",
      high: "Search time: {duration}. Over a thousand years, though a shorter lock already crosses the line. Pull the slider back.",
    },
  },
  bridge:
    "To see how contributions can add up and cancel out, we have to start with the single building block at the bottom of the stack: one qubit, and how it differs from an ordinary switch.",
};
