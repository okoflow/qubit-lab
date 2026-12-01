---
tags: [index]
---
# Concepts

Index of the notes in the `Concepts` folder: one short note per concept. The order follows the book; the chapter number shows where the concept is first introduced (according to the notes [[Contents]] and [[Formula ladder]]). The language of the definitions follows the rules of the note [[Language]].

| Concept | Chapter | In one sentence |
| --- | --- | --- |
| [[Qubit]] | 1 | A qubit is the smallest unit of quantum information: an arrow that can point to any point on the sphere, but when measured answers only “0” or “1.” |
| [[Ket notation]] | 1 | A ket is a frame made of a bar and an angle bracket, into which the name of a state is written so that the state is not confused with a number. |
| [[Superposition]] | 1 | A superposition is a state in which the arrow points not at a pole but somewhere between $\lvert0\rangle$ and $\lvert1\rangle$. |
| [[Amplitude]] | 2 | An amplitude is the number in front of a ket; its square gives the chance of seeing that outcome when measuring. |
| [[Born rule]] | 2 | The chance of seeing an outcome equals the square of its amplitude; in the book this is the “square rule.” |
| [[Measurement]] | 2 | A measurement is the question “0 or 1?”, after which the arrow ends up at whichever pole came out. |
| [[Bloch sphere]] | 1 | The Bloch sphere is a map of all states of one qubit: each point of the sphere is one state, and the arrow from the center shows which one. |
| [[Phase]] | 4 | Phase is the angle of the amplitude's clock hand: the chances do not depend on it, but what the next gate does to the state does. |
| [[X gate]] | 3 | The X gate flips the qubit: it turns zero into one and one into zero. |
| [[H gate]] | 3 | The H gate (the Hadamard gate) moves a pole to the equator and back: it turns a definite answer into “equal parts,” and “equal parts” into a definite answer. |
| [[Z gate]] | 3 | The Z gate flips the sign in front of $\lvert1\rangle$ and touches nothing else. |
| [[Y, S, T gates]] | 4 | S and T are a “partial Z”: a quarter and an eighth of a turn about the vertical; Y is a half-turn about the third axis of the sphere. |
| [[Gate matrix]] | 3 | A gate matrix is a table of two columns: the first records what the gate turns $\lvert0\rangle$ into, the second what it turns $\lvert1\rangle$ into. |
| [[Unitarity]] | 3 | Unitarity is the requirement that a gate not change the length of the arrow: after the gate the chances must still add up to 100%. |
| [[Quantum circuit]] | 3 | A quantum circuit is how a program is written: qubit lines on which gates and measurements are placed from left to right. |
| [[Interference]] | 5 | Interference is the addition of amplitudes that reached the same outcome by different paths: they can reinforce each other or cancel out. |
| [[Two qubits]] | 7 | A pair of qubits is described by four amplitudes — one for each of the outcomes 00, 01, 10, and 11 — not by two pairs of two. |
| [[Tensor product]] | 7 | The tensor product is a way to write “the first qubit is in this state, and the second one next to it is in that state” in a single line. |
| [[CNOT]] | 7 | CNOT is a two-qubit gate: if the first (control) qubit is 1, it flips the second; otherwise it does nothing. |
| [[Entanglement]] | 8 | Two qubits are entangled if their joint state cannot be described as “the first has its own arrow, the second has its own.” |
| [[Bell states]] | 8 | The Bell states are the four most entangled states of two qubits: in two of them the answers always match, in the other two they always differ. |
| [[CHSH game]] | 8 | The CHSH game is a test of entanglement: two players with no communication answer a referee, and with an entangled pair they win more often than any agreed strategy allows. |
| [[No-cloning]] | 9 | There is no circuit that takes one qubit in an unknown state and makes two identical ones. |
| [[Teleportation]] | 9 | Teleportation transfers the unknown state of a qubit from Alice to Bob using a previously shared entangled pair and two ordinary bits. |
| [[Superdense coding]] | 9 | Superdense coding is teleportation in reverse: Alice sends one qubit, and Bob receives two ordinary bits, because they shared an entangled pair in advance. |
| [[Oracle]] | 10 | An oracle is a question box: you give it an input $x$, it answers $f(x)$, and you cannot look inside; an algorithm's work is measured by the number of questions. |
| [[Deutsch–Jozsa algorithm]] | 10 | The Deutsch–Jozsa algorithm learns with a single question to the box whether it always answers the same or answers with zeros and ones in equal parts. |
| [[Grover's algorithm]] | 11 | Grover's algorithm finds one desired option among $N$ in about $\sqrt N$ questions to the box instead of $N/2$. |
| [[Quantum Fourier transform]] | 12 | The quantum Fourier transform turns a repeating pattern of amplitudes into peaks from which one reads how often it repeats — like breaking a chord into notes. |
| [[Shor's algorithm]] | 12 | Shor's algorithm factors a number by reducing the task to finding a period — after how many steps the remainders of powers start repeating. |
| [[Universal gate set]] | 13 | A universal set is a few gates from which any circuit can be built to any desired accuracy. |
| [[Decoherence]] | 14 | Decoherence is the spoiling of a qubit's state because the environment gradually “peeks” at it; the arrow gets shorter as this happens. |
| [[Error correction]] | 14 | Error correction is a way of storing one qubit in several so that an error can be found and removed without learning the state itself. |
| [[Hardware]] | 13 | Hardware is the physical device in which a qubit lives: any system with two distinguishable states that can be both shielded from the world and made to obey. |
