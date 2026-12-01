import type { MeasureContent } from "./ru";

// Chapter 2 "Measurement". Markup in strings: <state>, <one>, <action> are semantic colors, <b> is emphasis,
// {name} is a slot for a number or a live insert.
export const en: MeasureContent = {
  lead: "In the last chapter we set the arrow ourselves, so we knew where it pointed. Now the honest case: the qubit is handed to you ready-made. How do you find out where its arrow points?",
  intro:
    "Directly, you can't. A qubit has no little window through which to see the arrow. There is a single action: ask the question \"zero or one?\" and get one bit. That action is called <action>measurement</action>, and it is cruder than you'd like.",
  scene: {
    lines: [
      "The arrow stands at 60° from the top. We know that because we set it that way ourselves. The qubit says nothing about it.",
      "We ask the question. <action>The arrow snaps to the pole</action>, and the answer is zero. At three-to-one odds that is how it should have gone, but a one could have come up too.",
      "Something else matters more: the arrow stayed there. Its former direction, shown as a dashed line, is erased. Ask again and you get the same zero, now for certain.",
      "To learn more you need a new arrow, set in exactly the same way. And another. Prepare, ask, write down.",
      "A thousand questions, a thousand arrows spent. But now you can see it: <state>zero</state> came up in about three cases out of four.",
      "One answer tells you almost nothing about the arrow. A thousand answers tell you almost everything about its tilt. And about its turn, still nothing.",
    ],
    shots: "measurements",
    zeros: "zeros",
    ones: "ones",
  },
  collapse: {
    title: "A question that breaks things",
    text: "Try it yourself. Here is a qubit with its arrow at {tilt}. Measure it, then measure it again without preparing it anew.",
    tiltLabel: "Tilt of the arrow from the top",
    measure: "Measure",
    prepare: "Prepare again",
    idle: "The arrow is prepared. No answers yet.",
    answers: "Answers in a row: {answers}",
    caption: "Dashed: where the arrow stood before the first question. Solid: where it is now.",
    after:
      'The first answer is random. The second, third, tenth are not: they repeat the first. Measurement doesn\'t peek at the arrow, it moves it. After the answer "zero" the qubit really is in zero, whatever was there before.',
    note: "<b>This isn't crude equipment.</b> It's not that the sensor pushes the qubit too hard and will one day be made gentler. Learning the answer without changing the arrow is impossible in principle: that is how the theory itself is built, and experiments confirm it.",
  },
  amplitude: {
    title: "Amplitude",
    text: "Now let us write the state so that the chances can be read from the notation. Start with the arrow on the equator, at the point <f>|+⟩</f>: zero and one come up equally often.",
    read: "It reads: “one over root two ket zero, plus one over root two ket one”. <f>|0⟩</f> and <f>|1⟩</f> are the two possible answers. The number in front of each is called its <b>amplitude</b>. The plus says that both answers take part in the state; such a sum is called a superposition. The word means only “a sum with numbers”, nothing more.",
    rule: "Why the square root? Because of the rule that ties the notation to experiment: <b>the chance of an answer is the square of its amplitude</b>.",
    why: "Why the square and not the number itself? We do not derive this. That is how the world works, and every experiment confirms it.",
  },
  letters: {
    title: "From numbers to letters",
    text: "Take another state and read its chances straight from the notation.",
    numbers: "Zero comes up in <state>36%</state> of measurements, one in <one>64%</one>. Together exactly a hundred.",
    general:
      "The numbers could be different, so the general form uses letters: <f>α</f>, “alpha”, is the amplitude of zero, and <f>β</f>, “beta”, is the amplitude of one.",
    norm: "The letters are not completely free. There is no third answer: one of the two always comes up. So the chance of zero and the chance of one add up to one, that is, to a hundred percent.",
    after:
      "After a measurement the notation gets simpler. If zero came up, the amplitudes became 1 and 0, and the state is now just <f>|0⟩</f>. If one came up, it is <f>|1⟩</f>.",
  },
  half: {
    title: "Where α and β come from",
    text: "It remains to connect the amplitudes with the tilt of the arrow. The rule: the amplitude of zero is the cosine of half the tilt, the amplitude of one is the sine of half the tilt. Move the tilt and watch the numbers.",
    label: "Tilt of the arrow θ",
    caption: "The amplitudes are computed from the tilt; the chances are their squares.",
    why: "Why half? On the sphere the way from <f>|0⟩</f> to <f>|1⟩</f> is half a turn, 180°. Over the same journey the amplitudes go from “all in zero” to “all in one”, which is a quarter turn, 90°. One path is half as long as the other, hence half the angle. This shows that the ends and the middle agree; the formula itself we take as a rule.",
    note: "<b>That is where 85 to 15 comes from.</b> In the previous chapter the chances at 45° looked odd. Now they can be computed: <f>cos(22.5°) ≈ 0.92</f>, and its square is 0.85.",
  },
  converge: {
    title: "How many times to ask",
    text: "Since one answer isn't enough, what's left is statistics: prepare many identical qubits and count the share of zeros. Add measurements and watch the share close in on the true chance.",
    add: "+{count}",
    reset: "Start over",
    shots: "measurements",
    share: "share of zeros",
    truth: "true chance",
    caption:
      "Horizontally: the number of measurements, each tick ten times larger. Dashed: the chance set by the arrow's tilt.",
    after:
      "At first the line thrashes about: three answers in a row can turn out to be zeros by chance. Then it settles, but slowly. To make the estimate ten times sharper you need a hundred times more measurements.",
    math: "If the chance of zero is p, then after N measurements the share of zeros differs from p by √(p(1−p)/N) on average. For p = 0.5 and N = 100 that is 5%, for N = 10,000 it is 0.5%.",
  },
  blind: {
    title: "What measurement cannot see",
    text: "And even endless statistics gives you only one number of the two: the tilt. All arrows at the same height answer the same, whichever way they are turned. To get at the turn, you will have to rotate the arrow before measuring. With what is in the next chapter.",
  },
  summary: [
    "Measurement is the only way to learn anything about a qubit, and it answers with one bit.",
    "The answer is random, and afterwards the arrow stands at a pole: the former state is erased.",
    "Chances are found by statistics over many identical qubits. Precision grows slowly: as the square root of the number of measurements.",
    "A state is written <f>α|0⟩ + β|1⟩</f>. The numbers α and β are amplitudes; their squares are the chances.",
  ],
  tasks: {
    boxes: {
      title: "Two boxes",
      text: "In one box the arrow is just above the equator, at 80°; in the other just below, at 100°. Which is which is unknown. Measure both and decide which box has the higher arrow.",
      box: "Box {name}",
      measure: "Measure {batch} times",
      tally: "{zeros} zeros out of {shots}",
      empty: "not measured yet",
      pick: "Higher in box {name}",
      idle: "The difference between the boxes is small. A dozen measurements won't show it.",
      right: "Right: in box {name} more than half are zeros, so the arrow is above the equator.",
      wrong: "No. Where more than half are zeros, the arrow is higher. If the shares are close, measure some more.",
    },
    again: {
      title: "The second question",
      text: "The arrow lay on the equator. It was measured and the result was one. It was measured again right away. What comes up?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "50/50 again",
          reply:
            "That would be so for a fresh arrow on the equator. But this one has already been measured: it is no longer on the equator.",
        },
        {
          text: "One, for certain",
          reply:
            "Right. After the first answer the arrow stands at the south pole, and the second question finds it there.",
        },
        {
          text: "Zero, for certain",
          reply: "No. Measurement puts the arrow at the pole that came up, and what came up was one.",
        },
      ],
    },
    price: {
      title: "The price of precision",
      text: "A hundred measurements give the share of zeros with an error of about 5%. How many measurements does it take to bring the error down to 0.5%?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "1,000",
          reply: "Too few. Ten times more measurements cut the error only a little over threefold.",
        },
        {
          text: "10,000",
          reply:
            "Right. The error falls as the square root of the number of measurements: a hundred times more work, ten times the precision.",
        },
        {
          text: "100,000",
          reply:
            "More than needed. Ten thousand would do: the error falls as the square root of the number of measurements.",
        },
      ],
    },
  },
  bridge:
    "We have learned to measure, but so far we have set the arrow by hand. In a real computer it is rotated by commands, and those commands have a name: <action>gates</action>.",
};
