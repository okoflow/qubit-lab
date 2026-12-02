import type { GatesContent } from "./ru";

// Chapter 3 "Gates are rotations". Markup in strings: <state>, <one>, <action> are semantic colors,
// <b> is emphasis, {name} is a slot for a number or a live insert.
export const en: GatesContent = {
  lead: "Up to now, you've been grabbing the arrow and dragging it wherever you wanted. Inside a real quantum chip, there's nothing to grab. Instead, you get a small set of calibrated rotations, and every quantum program is built out of them like a melody out of notes.",
  intro:
    "Each built-in move is called a <action>gate</action>. A gate has no idea where the arrow currently points; it simply rotates the entire sphere around a fixed axis by a fixed angle. Let's watch the three workhorses in action.",
  scene: {
    lines: [
      "Every quantum circuit starts with the arrow pointing straight up at zero.",
      "Applying the <action>X</action> gate spins the sphere half a turn around a horizontal axis, flipping zero into one just like a classical NOT gate.",
      "Apply X a second time and the arrow flips right back to zero. Every quantum gate is reversible because any rotation can be spun back the way it came.",
      "Next comes the <action>H</action> (Hadamard) gate, a half-turn around a 45° diagonal axis that swings the arrow from the north pole down onto the equator for 50/50 odds.",
      "Now apply H a second time. Rather than scrambling the arrow further, the second H brings it cleanly back to zero. Try getting a flipped coin to un-randomize itself like that.",
      "Let's run H again, then follow it with <action>Z</action>, a half-turn around the vertical axis. The arrow swings across to the opposite side of the equator while its 50/50 odds stay untouched.",
      "Finish with one more H. Instead of returning to zero, the arrow lands squarely at one. That invisible horizontal turn just steered the final answer.",
    ],
  },
  legend: {
    title: "Meet X, H, and Z",
    intro: "Each gate's single-letter name comes straight from geometry or history.",
    // fixed order: X, H, Z
    items: [
      {
        name: "X gate",
        does: "Rotates 180° around the horizontal x-axis, trading zero and one.",
        why: "Named after the x-axis of the sphere; often called the quantum NOT gate.",
      },
      {
        name: "H (Hadamard) gate",
        does: "Rotates 180° around the diagonal axis halfway between x and z, moving states between poles and equator.",
        why: "Named after French mathematician Jacques Hadamard, who studied matrices built from +1 and −1.",
      },
      {
        name: "Z gate",
        does: "Rotates 180° around the vertical z-axis, leaving the tilt alone while flipping the horizontal turn.",
        why: "Named after the vertical z-axis connecting the zero and one poles.",
      },
    ],
    rule: 'Below each card you can read what the gate does to the two poles <f>|0⟩</f> and <f>|1⟩</f>. Writing a gate letter right in front of a ket means "apply this gate to that state".',
    minus:
      "Notice the minus sign that shows up in Z's rule on ket one. Because squaring −1 still gives +1, that minus sign leaves single-measurement probabilities unchanged. Chapter 4 unpacks what that sign actually means.",
    also: "A fourth cousin, the Y gate, rotates 180° around the remaining horizontal axis; we will bring it in once we need it.",
  },
  notation: {
    title: "Writing gates as matrices",
    parts:
      "Knowing what a gate does to <f>|0⟩</f> and <f>|1⟩</f> is enough to predict its effect on any tilted arrow, because quantum gates act on each piece of a superposition independently. Linearity like that is a foundational rule of quantum mechanics.",
    column:
      "For hand calculations, kets get repetitive, so physicists stack the two amplitudes into a vertical column with zero's amplitude on top and one's on the bottom.",
    matrix:
      "A gate then becomes a two-by-two grid of numbers called a matrix. Its first column lists where <f>|0⟩</f> goes, and its second column lists where <f>|1⟩</f> goes.",
    use: "Multiplying a matrix by a state column just weights the first column by <f>α</f>, weights the second by <f>β</f>, and adds them up. Try following H on the tilted state from chapter 2.",
    check:
      "Squaring the new amplitudes gives 0.98 and 0.02, which still add up to 1. The gate shifted the odds dramatically without leaking any probability.",
  },
  bench: {
    title: "Build a one-qubit circuit",
    text: "Tap the gate buttons below to string rotations together starting from zero. Try running Z followed by H, then clear the wire and try H followed by Z.",
    chain:
      'In algebra, the gate written closest to the ket acts first, so formulas read right to left: <f>HZ|0⟩</f> means "apply Z first, then apply H".',
    circuit:
      "Circuit diagrams fix that backward reading order by laying operations out on a horizontal wire from left to right: the qubit starts in zero on the left, passes through each gate box in turn, and hits the meter icon on the right.",
    hint: "Click any gate on the wire to remove it.",
    remove: "Remove {gate} gate",
    side: "side view",
    top: "top view",
    reset: "Clear wire",
    caption:
      "The side dial tracks tilt θ and the top dial tracks horizontal turn φ. Only tilt changes the readout bars.",
    after:
      "Notice that H after Z lands in a different spot than Z after H. Three-dimensional rotations don't commute: pick up a book, flip it forward 90° and then spin it clockwise 90°, then try those exact two turns in reverse order and see how differently the cover ends up facing.",
    note: "<b>Why focus on just three gates?</b> Infinitely many rotations exist on a sphere, around any axis and by any angle. Even so, X, H, and Z (plus a couple of phase and two-qubit gates later on) suffice to express almost every circuit in this book.",
  },
  versus: {
    title: "Gates vs. measurement",
    paragraphs: [
      "Gates and measurements are two fundamentally different ways to interact with a qubit. A gate smoothly rotates the sphere without revealing a single bit about where the arrow stood, and you can always undo it. A measurement hands you one classical bit at the price of collapsing the state irreversibly.",
      "Every quantum algorithm therefore follows the same choreography: a long sequence of blind rotations, and one carefully timed measurement at the end.",
    ],
  },
  why: {
    title: "Why every gate has to be a rotation",
    paragraphs: [
      'Why can\'t we build a gate that does any transformation we dream up, say a "reset" gate that maps both <f>|0⟩</f> and <f>|1⟩</f> straight to <f>|0⟩</f>?',
      "Test that reset rule on <f>|+⟩</f> piece by piece. Both halves map to <f>|0⟩</f> and add together, boosting zero's amplitude to <f>2/√2 ≈ 1.41</f>. Square that amplitude and you get a 200% chance of measuring zero, which makes no sense at all.",
      "To keep total probability locked at 100% for every possible starting arrow, a physical gate can never stretch, squash, or fold the sphere. Rigid rotations (and reflections) are the only moves allowed, which also guarantees that every gate has an inverse.",
    ],
    identity:
      "Running H twice in a row brings every state right back home, matching the do-nothing identity gate <f>I</f>.",
  },
  summary: [
    "A quantum gate rotates the entire state sphere around a fixed axis: horizontal for <action>X</action>, vertical for <action>Z</action>, diagonal for <action>H</action>.",
    "Every gate is reversible, and applying X, Z, or H twice in a row cancels itself out.",
    "Although Z leaves measurement odds unchanged on its own, it flips the horizontal direction that a subsequent H converts into a pole.",
    "In matrix form, column one records where <f>|0⟩</f> goes and column two records where <f>|1⟩</f> goes.",
  ],
  tasks: {
    noX: {
      title: "Flip without X",
      text: "Suppose the X key on your console broke. Move the arrow from zero all the way to one using only H and Z.",
      idle: "Aim for a 100% chance of measuring one.",
      done: "Solved! Sandwiching Z between two H gates (H, then Z, then H) builds an exact X flip.",
    },
    noZ: {
      title: "Reach west without Z",
      text: "Park the arrow on the west side of the equator (where H followed by Z took it in the opening scene), this time with the Z key disabled.",
      idle: "West sits on the equator (90° tilt) at a 180° horizontal turn.",
      done: "Nice work. Flipping to one with X first and then applying H lands the arrow straight on the west point.",
    },
    hundred: {
      title: "A hundred Hadamards",
      text: "Starting from zero, you apply the H gate 100 times in a row. Where does the arrow end up?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "On the equator",
          reply: "An odd number of H gates leaves it on the equator, while every even pair brings it back to the pole.",
        },
        {
          text: "Back at zero",
          reply: "Exactly. Every pair of H gates cancels out, and 100 presses is just 50 pairs.",
        },
        {
          text: "At a random spot",
          reply: "Gates are deterministic rotations; randomness enters only when you measure.",
        },
      ],
    },
  },
  bridge:
    "Look back at what Z accomplished between two H gates: without ever changing the 50/50 odds on the equator, it flipped the final answer from zero to one. Chapter 4 gives that invisible equatorial direction its proper name, <action>phase</action>.",
};
