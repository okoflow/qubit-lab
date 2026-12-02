import type { MeasureContent } from "./ru";

// Chapter 2 "Measurement". Markup in strings: <state>, <one>, <action> are semantic colors, <b> is emphasis,
// {name} is a slot for a number or a live insert.
export const en: MeasureContent = {
  lead: "In chapter 1 you placed the arrow yourself, so you already knew which way it pointed. Now flip the situation around. Someone hands you an unknown qubit fresh out of a circuit. How do you find out where its arrow is pointing?",
  intro:
    'You can\'t just look at it. A qubit has no side window showing the arrow inside. All nature lets you do is ask the single question "zero or one?" and collect a one-bit answer, an act called <action>measurement</action> that turns out to be far more invasive than reading a dial.',
  scene: {
    lines: [
      "Suppose the arrow starts at 60° from the north pole. We know that angle only because we prepared it ourselves; the qubit volunteers nothing.",
      "Now we ask our question. <action>The arrow snaps straight to the pole</action> and reports zero. At three-to-one odds zero was the favorite, though one could easily have come up instead.",
      "Look at what happened to the arrow afterward. Its old 60° tilt, drawn as a dashed ghost, is gone for good. Ask the same qubit a second time and it is guaranteed to answer zero again.",
      "To learn anything more about the original angle, you need a fresh copy prepared the exact same way, then another, and another.",
      "Spend a thousand identically prepared arrows and a clear pattern emerges, with <state>zero</state> showing up roughly three quarters of the time.",
      "A single measurement tells you almost nothing about an unknown state. A thousand measurements pin down its tilt, while still leaving its horizontal turn completely in the dark.",
    ],
    shots: "measurements",
    zeros: "zeros",
    ones: "ones",
  },
  collapse: {
    title: "Asking changes the state",
    text: "Test this for yourself on a qubit prepared at {tilt}. Measure it once, then hit Measure again without preparing a fresh arrow.",
    tiltLabel: "Prepared tilt from the north pole",
    measure: "Measure",
    prepare: "Prepare fresh qubit",
    idle: "Fresh arrow ready. Run a measurement to ask it.",
    answers: "Outcomes in a row: {answers}",
    caption: "The dashed line marks the tilt before the first measurement; the solid arrow shows the state right now.",
    after:
      'Only the very first click is a coin toss. The second, third, and tenth clicks simply echo the first because measurement doesn\'t quietly peek at the arrow; it forces the arrow onto whichever pole came up. Once the readout says "zero", the qubit genuinely sits in the zero state.',
    note: "<b>Not a limitation of clumsy sensors.</b> Engineers aren't accidentally bumping the qubit with a noisy probe that future hardware will gentle down. Quantum mechanics itself forbids extracting an answer without collapsing the arrow, and every experiment ever run backs that up.",
  },
  amplitude: {
    title: "Amplitudes",
    text: "Next, let's write a qubit's state down in symbols that let us calculate its odds directly. Start with an arrow lying on the equator at <f>|+⟩</f>, where zero and one come up 50/50.",
    read: 'Read that line aloud as "one over root two ket zero, plus one over root two ket one". The kets <f>|0⟩</f> and <f>|1⟩</f> name the two possible outcomes, and the number in front of each ket is called its <b>amplitude</b>. Joining them with a plus sign means both outcomes participate in the state, a combination physicists call a superposition. Despite the sci-fi mystique around the word, superposition literally just means a weighted sum of states.',
    rule: "Why <f>1/√2</f> instead of <f>1/2</f>? Because nature links amplitudes to probabilities through the Born rule: <b>the probability of an outcome equals the square of its amplitude</b>.",
    why: "Nobody knows why nature squares amplitudes rather than using the numbers directly. Physicists treat the square rule as a bedrock law of the quantum world, verified in every lab test for a century.",
  },
  letters: {
    title: "From numbers to letters",
    text: "Pick a tilted state with unequal weights and read the measurement odds straight off the formula.",
    numbers: "Square both amplitudes and you get <state>36%</state> zeros and <one>64%</one> ones, adding up to 100%.",
    general:
      'To talk about any state at once, we swap specific numbers for Greek letters, writing <f>α</f> ("alpha") for the amplitude of zero and <f>β</f> ("beta") for the amplitude of one.',
    norm: "Those two letters can't be chosen arbitrarily. Every measurement has to land on either zero or one, so the two probabilities must always sum to 1 (100%).",
    after:
      "Notice how cleanly this notation captures collapse. When a measurement returns zero, the amplitudes jump to 1 and 0, leaving pure <f>|0⟩</f>; when it returns one, the state becomes <f>|1⟩</f>.",
  },
  half: {
    title: "Connecting α and β to the tilt",
    text: "One bridge remains: tying the amplitudes α and β back to the arrow's tilt θ on the sphere. The amplitude of zero is the cosine of half the tilt, and the amplitude of one is the sine of half the tilt. Slide the angle below and watch both pairs of numbers move together.",
    label: "Arrow tilt θ",
    caption: "Cosine and sine of θ/2 give the amplitudes; squaring them gives the measurement probabilities.",
    why: "Why half the angle? On the sphere, rotating from <f>|0⟩</f> at the north pole to <f>|1⟩</f> at the south pole sweeps through 180°. In amplitude space, though, <f>|0⟩</f> and <f>|1⟩</f> have zero overlap, so they sit at a 90° right angle to each other. Because the sphere opens every angle out to twice its width, converting back from sphere tilt to amplitudes divides <f>θ</f> by two.",
    note: "<b>Mystery from chapter 1 solved.</b> Remember how a 45° tilt gave 85% zeros instead of 75%? Plugging half of 45° into the rule gives <f>cos(22.5°) ≈ 0.92</f>, whose square is <f>0.85</f>.",
  },
  converge: {
    title: "How many runs are enough?",
    text: "Because one measurement destroys one arrow, estimating an unknown tilt becomes a statistics game across many identical copies. Fire batches of measurements below and watch the running share of zeros settle toward the true probability.",
    add: "+{count}",
    reset: "Reset",
    shots: "measurements",
    share: "observed zeros",
    truth: "true probability",
    caption:
      "Each vertical gridline multiplies the run count by ten; the dashed horizontal line marks the true probability set by the arrow's tilt.",
    after:
      "Early on the curve swings wildly because three or four zeros in a row happen all the time by luck. Gradually it calms down, yet narrowing the margin of error by a factor of ten costs a hundred times as many runs.",
    math: "For a true zero probability p, the typical statistical error after N measurements is √(p(1−p)/N). At p = 0.5, 100 runs leave roughly a 5% spread, while tightening that spread to 0.5% takes 10,000 runs.",
  },
  blind: {
    title: "What measurement still misses",
    text: "Even a million identical runs only reveal the tilt θ. Every arrow circling the sphere at the same height produces the exact same statistics regardless of its horizontal angle φ. To make that hidden turn show up in the readout, we first have to rotate the arrow before measuring it, which brings us to quantum gates.",
  },
  summary: [
    "Measuring a qubit is the only way to read anything out of it, and each measurement yields just one bit.",
    "The outcome is random, and measuring snaps the arrow onto whichever pole came up, erasing its prior tilt.",
    "Estimating probabilities requires measuring many identically prepared qubits, with precision improving only as √N.",
    "Writing a state as <f>α|0⟩ + β|1⟩</f> stores the amplitudes α and β, whose squares give the probabilities of 0 and 1.",
  ],
  tasks: {
    boxes: {
      title: "Two close boxes",
      text: "One box holds qubits tilted just above the equator at 80°; the other sits just below at 100°. Run batches on both boxes until you can tell which one points higher.",
      box: "Box {name}",
      measure: "Measure {batch} times",
      tally: "{zeros} zeros in {shots} runs",
      empty: "no runs yet",
      pick: "Box {name} points higher",
      idle: "80° and 100° have nearly even odds, so a handful of runs won't separate them reliably.",
      right: "Spot on. Box {name} produces noticeably more than 50% zeros, placing its arrow above the equator.",
      wrong:
        "Other box. Whichever arrow sits above the equator favors zero slightly over 50%; run a few more batches if the counts look close.",
    },
    again: {
      title: "Measuring twice in a row",
      text: "An arrow starts on the equator. You measure it once, get 1, and immediately measure the same qubit a second time. What happens?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "50/50 odds again",
          reply:
            "A fresh equator arrow would give 50/50, yes, except your first measurement already knocked this arrow off the equator.",
        },
        {
          text: "Guaranteed 1",
          reply:
            "Exactly. Getting 1 snapped the arrow to the south pole, so asking it again right away finds it still sitting at 1.",
        },
        {
          text: "Guaranteed 0",
          reply: "Measurement parks the arrow on whichever pole actually came up, which here was 1.",
        },
      ],
    },
    price: {
      title: "The cost of another decimal place",
      text: "Suppose 100 measurements estimate the share of zeros to within about 5%. Roughly how many measurements do you need to shrink that error tenfold, down to 0.5%?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "1,000",
          reply: "Ten times as many runs only trims the error by √10 (a bit over three times), not tenfold.",
        },
        {
          text: "10,000",
          reply:
            "Right. Statistical error shrinks with the square root of the sample size, so ten times the precision costs a hundred times the runs.",
        },
        {
          text: "100,000",
          reply:
            "That would get you even tighter than 0.5%. Ten thousand runs already deliver the tenfold improvement.",
        },
      ],
    },
  },
  bridge:
    "Up to now we have been dragging the arrow around by hand. Inside a real quantum processor, you steer qubits with precise rotation commands called <action>gates</action>, the subject of chapter 3.",
};
