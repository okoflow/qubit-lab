import type { QubitContent } from "./ru";

// Chapter 1 "Bit and qubit". Markup in strings: <state>, <one>, <action> are semantic colors, <b> is emphasis,
// {name} is a slot for a number or a live insert.
export const en: QubitContent = {
  lead: "How much does it take to describe a coin on a table? One word, heads or tails. That single two-way choice is a bit, the smallest piece of information there is.",
  intro: [
    'Every computer you have ever used is built out of switches like that. Your phone packs hundreds of billions of them, each sitting in one of two states at any instant. A <state>qubit</state> works differently. Popular articles usually say "it is zero and one at the same time", which sounds mysterious and explains nothing, because you can\'t tell from that slogan what a qubit actually lets you do.',
    "Drop the slogan and look at the geometry instead. A classical bit has only two positions, so let's see how many a qubit has.",
  ],
  scene: {
    lines: [
      "Start with an ordinary bit, <state>zero at the top</state> and <one>one at the bottom</one>. The switch snaps straight from one to the other with nowhere to stop in between.",
      "Now pull those two points apart so a surface opens up between them. Zero and one stay at the poles while a whole sphere of new positions appears.",
      "A <state>qubit</state> is an arrow growing from the center of that sphere. It can point straight up at zero, straight down at one, or anywhere on the surface between them.",
      'Yet there is still only one question you can ask it: "zero or one?" Tilt the arrow closer to the north pole and zero comes up more often; tilt it toward the south pole and one takes over.',
      "<action>Your turn.</action> Drag the arrow until zero comes up about three times out of four.",
    ],
    solved: "Nice, right around 60° from the top",
  },
  names: {
    title: "Writing states down",
    poles:
      'Physicists give the arrow\'s two poles short labels. Pointing straight up is written <f><state>|0⟩</state></f> and read aloud as "ket zero"; pointing straight down is <f><one>|1⟩</one></f>, "ket one". The vertical bar and angle bracket form a single wrapper called a ket, with the state\'s label tucked inside, so you read the whole symbol at once like a letter.',
    note: '<b>Zero here is a label, not a quantity.</b> <f>|0⟩</f> doesn\'t mean "empty" or "nothing" any more than north means "no direction". It is a full-fledged state of the arrow, on equal footing with <f>|1⟩</f>.',
    equator:
      'We will also need names for two opposite spots on the equator, where zero and one come up equally often. They are written <f>|+⟩</f> and <f>|−⟩</f>, read "ket plus" and "ket minus". Think of plus and minus as compass labels like east and west for now; we will see how those signs earn their names in the chapters ahead.',
  },
  angle: {
    title: "Tilt and odds",
    text: "Most people first try to get 75% zeros by parking the arrow halfway to the equator at 45°, and miss. At 45° zero actually comes up 85% of the time, while three out of four sits lower down at 60°. Drag {tilt} in this sentence or slide the control under the cross-section; right now zero comes up in <state>{zero}%</state> of runs and one in <one>{one}%</one>.",
    tiltLabel: "Tilt from the north pole",
    caption:
      "Cross-section of the sphere. How high the arrow's tip sits between the two poles sets the share of zeros.",
    note: "<b>Why 45° gives 85%, not 75%.</b> On the equator at 90°, the odds split 50/50. Halfway up to the pole, though, zero already leads 85 to 15 because the probabilities follow the height of the tip rather than the angle itself.",
    after:
      "That uneven curve tells you right away that a qubit isn't a weighted coin in disguise. The same rule that bends those odds will later let quantum paths reinforce and cancel each other like the waves on the cover.",
    symbol:
      'We write the tilt from the north pole with the Greek letter <f>θ</f> ("theta"). At <f>θ = 0°</f> the arrow stands at <f>|0⟩</f>, at <f>θ = 90°</f> it lies flat on the equator, and at <f>θ = 180°</f> it points straight down to <f>|1⟩</f>.',
    promise:
      "We will derive the exact formula behind that curve in the next chapter. For now, reading the odds off the drawing is plenty.",
  },
  turn: {
    title: "Two knobs",
    intro:
      "Tilting from top to bottom is only one way to move an arrow on a sphere. You can also hold its tilt steady and spin it horizontally around the vertical axis, like a compass needle.",
    text: "Right now the tilt is {tilt} and the horizontal turn is {turn}. Sweep the turn slider around a full circle and watch the probability bars.",
    symbol:
      'This horizontal angle is written <f>φ</f> ("phi"), measured around the equator starting from <f>|+⟩</f>. An equator arrow sits at <f>|+⟩</f> when <f>φ = 0°</f> and points across to <f>|−⟩</f> when <f>φ = 180°</f>.',
    turnLabel: "Turn around the vertical axis",
    side: "side view",
    top: "top view",
    caption:
      "Spinning the arrow traces a flat circle at constant height, so the tip never moves closer to either pole and the odds stay put.",
    note: "<b>Why keep a hidden angle?</b> On a single measurement, spinning the arrow changes nothing at all. Yet interference runs entirely on this angle, and it returns in chapter 4 under its real name, phase.",
    after: [
      "The bars don't move a millimeter. Asking \"zero or one?\" only checks how high the arrow's tip sits between the poles, completely ignoring which way it faces around the circle.",
      "Pause on that mismatch for a second. Describing a classical bit takes a single choice between two words. Describing a qubit takes two continuous angles, tilt and turn, each adjustable to any precision you like, yet measuring it hands back just one bit and throws the second angle away.",
      "If measurement ignores that second angle, why carry it around at all, and how do quantum algorithms ever put it to work? Following where that hidden information goes is the thread running through the rest of this book.",
    ],
  },
  address: {
    title: "The arrow's coordinates",
    text: "Together, tilt and turn pin down any point on the sphere, just as latitude and longitude pin down any spot on Earth. Here are the coordinates for the four states we have named so far.",
    name: "State",
    tilt: "Tilt θ",
    turn: "Turn φ",
    any: "any",
    after:
      "At the north and south poles the horizontal turn makes no difference, for the same reason every meridian meets at the North Pole.",
  },
  summary: [
    "A classical bit has two states, while a <state>qubit</state> has a whole sphere of them, set by a tilt and a horizontal turn.",
    "Measuring a qubit yields a single random bit whose odds depend only on the tilt from the poles.",
    "Spinning the arrow around the vertical axis leaves measurement odds unchanged, though quantum gates and interference will soon put that hidden angle to work.",
  ],
  tasks: {
    target: {
      title: "Nine times out of ten",
      text: "Aim the arrow so that 1,000 measurements produce roughly 900 zeros. Remember how steeply the curve rises near the top: 90% won't be at 18°.",
      slider: "Tilt",
      button: "Run 1,000 measurements",
      idle: "The probability bars are hidden here. Pick an angle and run a batch.",
      hit: "Zero came up {zeros} times out of {shots}. Spot on: 90% sits right around 37° from the top.",
      high: "Zero came up {zeros} times out of {shots}, which is too high. Tilt the arrow further down from the pole.",
      low: "Zero came up {zeros} times out of {shots}, which is too low. Nudge the arrow closer to the north pole.",
    },
    guess: {
      title: "The hidden arrow",
      text: "Inside this box sits a qubit tilted at an unknown angle. Run as many batches of measurements as you want, then match the hidden tilt with your own arrow within {close}°.",
      measure: "Measure {batch} more times",
      slider: "Your estimate",
      check: "Check angle",
      idle: "You can't peek inside the box, so run a batch of measurements to start gathering clues.",
      tally: "{shots} runs so far: {zeros} zeros ({percent}%).",
      miss: "Off the mark. Run a few more batches so the percentage of zeros settles down.",
      hit: "Nailed it. The hidden arrow sits at {hidden}°, now shown as a dashed line.",
    },
    turn: {
      title: "East and west",
      text: "An arrow lies flat on the equator pointing east, then gets spun 180° around the vertical axis to point west. What happens to its measurement odds?",
      // the order of choices is fixed: the second one is correct
      choices: [
        {
          text: "Zero and one trade places",
          reply:
            "Swapping the odds takes a flip from north to south. Spinning from east to west keeps the arrow at the exact same height.",
        },
        {
          text: "Nothing changes, still 50/50",
          reply:
            "Right. Both states sit on the equator at 90° tilt, so single measurements can't tell them apart, even though a quantum computer can. We'll see how in chapter 4.",
        },
        {
          text: "One comes up every time",
          reply:
            "Getting one every time only happens at the south pole (180° tilt). West is still right on the equator.",
        },
      ],
    },
  },
  bridge:
    "What actually happens to the arrow at the instant you measure it, and why couldn't we just peek inside the box without disturbing it? We'll open that up in chapter 2, <action>\"Measurement\"</action>.",
};
