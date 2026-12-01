import type { QubitContent } from "./ru";

// Chapter 1 "Bit and qubit". Markup in strings: <state>, <one>, <action> are semantic colors, <b> is emphasis,
// {name} is a slot for a number or a live insert.
export const en: QubitContent = {
  lead: "How much do you have to say to describe a coin on a table? One word: heads or tails. That is one bit, the smallest piece of knowledge about the world there can be.",
  intro: [
    "All familiar technology is built from such coins. Your phone holds hundreds of billions of them, and at any moment each one lies either this way or that. A <state>qubit</state> works differently. The usual explanation is \"it's both zero and one at once\", but that explains nothing: it doesn't tell you what you can and can't do with a qubit.",
    "The difference is simpler and stranger. A bit has two positions. Let's see how many a qubit has and where they come from.",
  ],
  scene: {
    lines: [
      "Here is a bit. <state>Zero at the top</state>, <one>one at the bottom</one>, and the switch jumps between them. Two positions, no third.",
      "Let's stretch these two points apart. Zero and one stay where they were, and between them a surface appears: a whole sphere of new positions.",
      "A <state>qubit</state> is an arrow from the center of this sphere. It can point at zero, at one, or at any point in between.",
      'But there is only one thing you can ask a qubit: "zero or one?" The closer the arrow is to a pole, the more often it answers with that pole\'s value.',
      "<action>Now the arrow is yours.</action> Grab it and set it so that zero comes up three times out of four.",
    ],
    solved: "Got it: that's 60° from the top",
  },
  names: {
    title: "How it is written",
    poles:
      "The two main positions of the arrow have names. When the arrow points straight up, the state is written <f><state>|0⟩</state></f> and read “ket zero”. Straight down is <f><one>|1⟩</one></f>, “ket one”. The bar and the angle form one bracket, and that bracket is called a ket; the name of the state goes inside. Read the whole sign as a single letter.",
    note: "<b>This is not the number zero.</b> <f>|0⟩</f> does not mean “empty” or “nothing”. It is the name of a position of the arrow, just as real as <f>|1⟩</f>.",
    equator:
      "Two more names will be needed very soon. When the arrow lies on the equator, zero and one come up equally often. Two opposite points of the equator are called <f>|+⟩</f> and <f>|−⟩</f>: “ket plus” and “ket minus”. For now plus and minus are just names, like east and west. Where they come from will become clear in the next chapters.",
  },
  angle: {
    title: "Angle and chances",
    text: "If you hit three out of four, the arrow stood at 60° from the top. Here is the same sphere in cross-section. The arrow is tilted by {tilt}: zero comes up in <state>{zero}%</state> of measurements, one in <one>{one}%</one>. Change the tilt with the slider in the figure.",
    tiltLabel: "Tilt of the arrow from the top",
    caption: "The sphere in cross-section. The number in the text moves the arrow, the simulator computes the chances.",
    note: "<b>Notice something odd.</b> At 90° the chances are equal, 50/50. But halfway there, at 45°, you get not 75/25 but 85/15. The chances don't change evenly.",
    after:
      "This is the first thing that clashes with intuition: a qubit doesn't behave like a coin with an off-center weight. Behind the unevenness is the rule that turns a direction into chances, and the interference from the cover will later grow out of that same rule.",
    symbol:
      "The tilt of the arrow from the top is written with the Greek letter <f>θ</f>, “theta”. At <f>θ = 0°</f> the arrow is at <f>|0⟩</f>, at <f>θ = 180°</f> it is at <f>|1⟩</f>, and at <f>θ = 90°</f> it lies on the equator.",
    promise:
      "We will find the exact rule that turns tilt into chances in the next chapter. For now the picture is enough.",
  },
  turn: {
    title: "Two knobs",
    intro:
      "So far we have tilted the arrow in one direction only. But on a sphere it has two independent motions. You can change its tilt from the top, or, leaving the tilt alone, turn it around the vertical axis like a compass needle.",
    text: "The tilt is now {tilt}, the turn is {turn}. Move the turn slider and watch the chances.",
    symbol:
      "The turn is written <f>φ</f>, “phi”. It is counted from the point <f>|+⟩</f>: at <f>φ = 0°</f> an arrow on the equator points to <f>|+⟩</f>, at <f>φ = 180°</f> to <f>|−⟩</f>.",
    turnLabel: "Turn of the arrow around the vertical axis",
    side: "side view",
    top: "top view",
    caption:
      "The turn moves the arrow around a circle at one height. The height of the tip doesn't change, and neither do the chances.",
    note: '<b>Remember the turn.</b> Right now it looks redundant, but it is exactly what interference runs on. It comes back in chapter 4 under the name "phase".',
    after: [
      "The chances don't budge. The question \"zero or one?\" senses only the height of the arrow's tip and is completely blind to the turn.",
      "The bookkeeping comes out strange. One word is enough to describe a bit. Describing a qubit takes two numbers, tilt and turn, and each can be set to any precision. Yet when measured the qubit hands back the same single bit, and one of the two numbers plays no part in the answer at all.",
      "Where the rest goes, and what it is for then, is the question this whole book rests on.",
    ],
  },
  address: {
    title: "The arrow's address",
    text: "Two angles are the full address of the arrow, like latitude and longitude for a point on a globe. Here are the addresses of the four points that have names.",
    name: "Name",
    tilt: "Tilt θ",
    turn: "Turn φ",
    any: "any",
    after: "At the poles the turn is undefined, like longitude at the North Pole.",
  },
  summary: [
    "A bit has two positions. A <state>qubit</state> has a whole sphere of them: it is an arrow with a tilt and a turn.",
    "Measurement answers with one bit. The chance of getting zero depends only on the tilt.",
    "The turn doesn't affect the chances. That doesn't mean it affects nothing.",
  ],
  tasks: {
    target: {
      title: "Nine out of ten",
      text: "Set the arrow so that out of a thousand measurements zero comes up about 900 times. A hint from the text: the chances change unevenly, so 90% is not 18°.",
      slider: "Tilt",
      button: "Measure 1,000 times",
      idle: "The chances are hidden. Set the arrow and measure.",
      hit: "Zero came up {zeros} times out of {shots}. You got it: that's about 37° from the top.",
      high: "Zero came up {zeros} times out of {shots}. Too often. Tilt the arrow further.",
      low: "Zero came up {zeros} times out of {shots}. Too rarely. Raise the arrow toward the top.",
    },
    guess: {
      title: "The hidden arrow",
      text: "There is a qubit in the box, and you can't see its arrow. Measure as much as you like, then set your own arrow the way the hidden one stands. An error of up to {close}° counts.",
      measure: "Measure {batch} more times",
      slider: "My guess",
      check: "Check",
      idle: "The arrow is hidden. The only way to learn anything about it is to measure.",
      tally: "Measurements: {shots}. Zero came up {zeros} times, which is {percent}%.",
      miss: "Not it. Measure some more: the more runs, the more accurate the share of zeros.",
      hit: "Yes. The real arrow stands at {hidden}°. It is shown as a dashed line.",
    },
    turn: {
      title: "East and west",
      text: "The arrow lay on the equator, pointing east. It was turned around to point west. What happened to the chances on measurement?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "They swapped",
          reply: "That would be so if the arrow had been flipped from north to south. Here its height stayed the same.",
        },
        {
          text: "They didn't change: 50/50",
          reply:
            "Right: both arrows lie on the equator, at the same height. But the arrows are different, and a quantum computer can tell them apart. How exactly is in the chapter on phase.",
        },
        {
          text: "Now it always comes up one",
          reply: "Always one is an arrow at the south pole. West lies on the equator, just like east.",
        },
      ],
    },
  },
  bridge:
    "What's left is to understand what happens to the arrow at the very moment of the question, and why in the hidden-arrow problem you couldn't just look inside the box. That is the next chapter, <action>\"Measurement\"</action>.",
};
