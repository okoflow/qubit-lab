import type { GatesContent } from "./ru";

// Chapter 3 "Gates are rotations". Markup in strings: <state>, <one>, <action> are semantic colors,
// <b> is emphasis, {name} is a slot for a number or a live insert.
export const en: GatesContent = {
  lead: "So far the arrow was set by hand: you grabbed it and turned it where you wanted. A real qubit has no hand. There are a few well-tuned moves, and every program is put together from them, like a melody from notes.",
  intro:
    "Such a move is called a <action>gate</action>. A gate knows nothing about where the arrow is right now: it rotates the whole sphere around its own axis by its own angle. Let's look at the three main ones.",
  scene: {
    lines: [
      "The arrow points at zero. Every quantum program starts here.",
      "The <action>X</action> gate is a half-turn around a horizontal axis. Zero became one: this is the quantum relative of the ordinary NOT.",
      "X once more, and the arrow is back. Every gate behaves this way: a rotation can always be undone.",
      "The <action>H</action> gate, the Hadamard gate, is a half-turn around a slanted axis. From zero the arrow lands exactly on the equator: the chances are 50/50.",
      "Now the strange part. A second H doesn't smear the arrow even more; it returns it to zero. Randomness you can undo: a coin never does that.",
      "H again, followed by <action>Z</action>, a half-turn around the vertical. The arrow has moved to the other side of the equator. The chances are the same: 50/50.",
      "And one last H. The arrow arrives not at zero but at one. A turn that measurement didn't notice decided the outcome.",
    ],
  },
  legend: {
    title: "Three letters",
    intro: "The letters on the keys are not arbitrary. Here is what each one means.",
    // fixed order: X, H, Z
    items: [
      {
        name: "X — the X gate",
        does: "A half-turn around the horizontal axis. Swaps zero and one.",
        why: "The letter is the name of the axis: in physics the axis it rotates around is called the x axis. The gate's other name is the quantum NOT.",
      },
      {
        name: "H — the Hadamard gate",
        does: "A half-turn around the tilted axis. Takes the arrow from a pole to the equator and back.",
        why: "Named after the French mathematician Jacques Hadamard: the table of numbers used to write this gate down bears his name.",
      },
      {
        name: "Z — the Z gate",
        does: "A half-turn around the vertical axis. Leaves the tilt alone and changes only the turn.",
        why: "Also the name of an axis: the vertical axis that zero and one sit on is called the z axis.",
      },
    ],
    rule: "Under each letter is its rule: what the gate does to <f>|0⟩</f> and to <f>|1⟩</f>. A letter in front of a ket means “the gate was applied to this state”.",
    minus:
      "In the rule for Z a minus sign appears in front of a ket for the first time. It does not affect the chances: the square of a negative number is positive. What it does change is the subject of the next chapter.",
    also: "There is also a Y gate, a rotation around the third axis. It works the same way and will be needed later.",
  },
  notation: {
    title: "A gate as a table",
    parts:
      "The rules speak only about <f>|0⟩</f> and <f>|1⟩</f>. That is enough for any arrow: a gate acts on each part of the notation separately. We take this as a fact — all gates work this way.",
    column:
      "To make calculating easier, the state is written more compactly: two amplitudes one above the other. The amplitude of zero on top, of one below. It is the same notation, just without the kets.",
    matrix:
      "A gate is then written as a table of two columns. The first column is where the gate sends <f>|0⟩</f>, the second where it sends <f>|1⟩</f>. Such a table is called a matrix.",
    use: "Using it is simple: multiply the first column by <f>α</f>, the second by <f>β</f>, and add. Let us check with H and a familiar state.",
    check:
      "The squares of the new amplitudes are 0.98 and 0.02. They add up to one again: the gate changed the chances but lost nothing.",
  },
  bench: {
    title: "Control panel",
    text: "Now you try. The buttons add gates to the circuit, the arrow starts at zero, and the simulator works out the state after every gate. Try putting Z first and then H — and the other way round.",
    chain:
      "The same chain can be written in letters. The gate closest to the ket acts first, so the line is read right to left: <f>HZ|0⟩</f> means “first Z, then H”.",
    circuit:
      "A chain of gates is drawn as a line: the arrow at zero on the left, then the gates in the order they are applied, and the measurement on the right. This drawing is called a quantum circuit, and you read it left to right, like a line of text.",
    hint: "Click a gate in the circuit to remove it.",
    remove: "Remove gate {gate}",
    side: "side view",
    top: "top view",
    reset: "Reset",
    caption: "From the side you see the arrow's tilt, from above its turn. The chances depend only on the tilt.",
    after:
      "Order matters: H then Z is not the same as Z then H. Gates are rotations, and rotations around different axes can't be swapped. Take a book, rotate it first around one axis, then around another; then repeat in the opposite order. The book ends up lying differently.",
    note: "<b>Why these three?</b> There are infinitely many gates: you can rotate around any axis by any angle. X, H and Z are the most commonly used, and nearly everything in this book is built from them and a couple of others.",
  },
  versus: {
    title: "Gate versus measurement",
    paragraphs: [
      "A gate and a measurement are two different ways to touch a qubit. A gate rotates the arrow and tells you nothing: after it you haven't learned a single bit. But it can be undone. A measurement tells you one bit and erases everything else in return; it cannot be undone.",
      "Hence the shape of every quantum program: many gates in a row, blind, and a measurement at the very end.",
    ],
  },
  why: {
    title: "Why a rotation",
    paragraphs: [
      "Could a gate be anything at all? Try a “reset”: it puts any arrow at <f>|0⟩</f>. Its rule: <f>|0⟩</f> stays <f>|0⟩</f>, and <f>|1⟩</f> also becomes <f>|0⟩</f>.",
      "Apply it to <f>|+⟩</f>, part by part. Both parts turn into <f>|0⟩</f>, so the amplitude of zero becomes <f>2/√2 ≈ 1.41</f>. Its square is 2: a chance of two hundred percent. That cannot be.",
      "A real gate must keep the sum of the chances equal to one for every arrow. That is exactly what it means not to stretch or squeeze the sphere but only to rotate it. It also explains why a gate can be undone: a rotation can always be turned back.",
    ],
    identity: "Two H gates in a row return any arrow to where it was. The gate “do nothing” is written <f>I</f>.",
  },
  summary: [
    "A gate is a rotation of the whole sphere around its own axis. The axis of <action>X</action> is horizontal, of <action>Z</action> vertical, of <action>H</action> slanted.",
    "Any gate can be undone. Two X's, two Z's or two H's in a row put the arrow back in place.",
    "Z doesn't change the chances, but it changes where the next H will send the arrow.",
    "A gate is written as a matrix: the first column is where <f>|0⟩</f> goes, the second where <f>|1⟩</f> goes.",
  ],
  tasks: {
    noX: {
      title: "Without X",
      text: "The X button is broken. Take the arrow from zero to one using the two that are left.",
      idle: "One has to come up for certain.",
      done: "Done: H, Z, H together do the same as a single X.",
    },
    noZ: {
      title: "Without Z",
      text: "Set the arrow to the west of the equator, where H and Z brought it in the scene. Only this time the Z button doesn't work.",
      idle: "West is a turn of 180° at a tilt of 90°.",
      done: "Done. First X takes the arrow to one, and from there H sets it to the west.",
    },
    hundred: {
      title: "A hundred presses",
      text: "The arrow is at zero. The H gate was pressed a hundred times in a row. Where is it now?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "On the equator",
          reply: "That would be so after an odd number of presses. Every pair of H's brings the arrow back.",
        },
        {
          text: "At zero",
          reply: "Right. Two H's cancel each other, and a hundred is fifty such pairs.",
        },
        {
          text: "Somewhere random",
          reply: "Gates don't smear anything: randomness appears only at measurement.",
        },
      ],
    },
  },
  bridge:
    "The Z gate left a puzzle: the chances are the same, yet the outcome after H is different. So an arrow on the equator has a property that measurement can't see but gates can feel. It has a name: <action>phase</action>.",
};
