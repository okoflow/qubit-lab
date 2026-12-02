import type { Titles } from "./ru";

// Part and chapter titles. Chapters go in numeric order, starting with the prologue.
export const en: Titles = {
  prologue: "Prologue",
  chapter: "Chapter {number}",
  lead: "From a single wall switch to an algorithm that breaks modern encryption. Each chapter introduces one new idea on top of the last, and every formula appears only after you have seen it play out in a live figure.",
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
      idea: "Why doubling outruns every classical machine",
    },
    {
      title: "Bit and qubit",
      idea: "State as the direction of an arrow",
    },
    {
      title: "Measurement",
      idea: "One answer, a thousand answers, and the cost of asking",
    },
    {
      title: "Gates are rotations",
      idea: "X, H, Z, and why applying H twice undoes itself",
    },
    {
      title: "Phase",
      idea: "The angle a single measurement can't see",
    },
    {
      title: "Amplitudes as clock hands",
      idea: "How quantum paths add up and cancel out",
    },
    {
      title: "The bomb you must not touch",
      idea: "Interaction-free measurement",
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
      title: "Teleportation and no-cloning",
      idea: "Moving a quantum state across three qubits",
    },
    {
      title: "The first advantage",
      idea: "Answering in one query instead of two",
    },
    {
      title: "Grover",
      idea: "Amplifying the right answer",
    },
    {
      title: "Shor",
      idea: "Periods, the Fourier transform, and breaking ciphers",
    },
    {
      title: "What it is made of",
      idea: "Cryostats, chips, and microwave pulses",
    },
    {
      title: "Noise and error correction",
      idea: "Decoherence and logical qubits",
    },
    {
      title: "What comes next",
      idea: "Where hardware stands today, without the hype",
    },
  ],
};
