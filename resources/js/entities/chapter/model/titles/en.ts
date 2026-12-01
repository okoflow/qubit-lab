import type { Titles } from "./ru";

// Part and chapter titles. Chapters go in numeric order, starting with the prologue.
export const en: Titles = {
  prologue: "Prologue",
  chapter: "Chapter {number}",
  lead: "From a single switch to an algorithm that breaks ciphers. Each chapter adds one new idea and builds on the ones before it. Formulas arrive one at a time, always after the figure they describe.",
  parts: [
    "Prologue",
    "One qubit",
    "Interference",
    "Many qubits",
    "Algorithms",
    "Reality",
  ],
  chapters: [
    {
      title: "Why a quantum computer",
      idea: "A doubling no ordinary machine can keep up with",
    },
    {
      title: "Bit and qubit",
      idea: "A state is the direction of an arrow",
    },
    {
      title: "Measurement",
      idea: "One answer, a thousand answers and the price of asking",
    },
    {
      title: "Gates are rotations",
      idea: "X, H, Z and why two H's put everything back",
    },
    {
      title: "Phase",
      idea: "What measurement cannot see",
    },
    {
      title: "Amplitudes as little clocks",
      idea: "Paths add up and cancel each other",
    },
    {
      title: "The bomb you must not touch",
      idea: "Measurement without interaction",
    },
    {
      title: "Two qubits",
      idea: "Four amplitudes and the CNOT gate",
    },
    {
      title: "Entanglement",
      idea: "Bell states and a game against Einstein",
    },
    {
      title: "Teleportation and the no-copying rule",
      idea: "A protocol on three qubits",
    },
    {
      title: "The first advantage",
      idea: "One question instead of two",
    },
    {
      title: "Grover",
      idea: "Amplifying the right amplitude",
    },
    {
      title: "Shor",
      idea: "The period, the Fourier transform and ciphers",
    },
    {
      title: "What it is made of",
      idea: "A cryostat, a chip, pulses",
    },
    {
      title: "Noise and error correction",
      idea: "Decoherence and the logical qubit",
    },
    {
      title: "What comes next",
      idea: "Where we are now, honestly",
    },
  ],
};
