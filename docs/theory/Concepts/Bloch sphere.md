---
tags: [concept]
chapter: 1
english: Bloch sphere
---
# Bloch sphere

**In one sentence.** The Bloch sphere is a map of all states of one qubit: each point of the sphere is one state, and the arrow from the center shows which.

## Notation
A point is given by two angles: the tilt $\theta$ from the top (from $0^\circ$ to $180^\circ$) and the turn $\varphi$ around the vertical. The amplitude of $\lvert0\rangle$ is $\cos\tfrac{\theta}{2}$; at $\lvert1\rangle$ stands a hand of length $\sin\tfrac{\theta}{2}$ with angle $\varphi$. In other books:

$$\lvert\psi\rangle=\cos\tfrac{\theta}{2}\lvert0\rangle+e^{i\varphi}\sin\tfrac{\theta}{2}\lvert1\rangle.$$

Examples: $\theta=0$ — $\lvert0\rangle$; $\theta=180^\circ$ — $\lvert1\rangle$; $\theta=90^\circ,\ \varphi=0$ — $\lvert+\rangle$; $\theta=90^\circ,\ \varphi=180^\circ$ — $\lvert-\rangle$.

## In the picture
The poles are the two measurement answers. Latitude sets the chances, longitude the phase. Gates are rotations of the sphere. Opposite points are states that a measurement along that axis tells apart with certainty.

## How the sources explain it
- [[Wong — one qubit]] — the sphere is built up point by point: poles, equator, six named points, then any point (2.2.1–2.2.2, pp. 74–79; 2.4, pp. 90–96).
- [[Watrous — algorithms and errors]] — points inside the ball are states spoiled by noise; the center is complete uncertainty (9.3, pp. 273–274).
- [[Source comparison]] — only Wong gives the sphere from the first page; the others pay for its absence with linear algebra.

## Common mistake
“$\lvert0\rangle$ and $\lvert1\rangle$ are perpendicular, so on the sphere they are $90^\circ$ apart.” On the sphere they are at opposite poles, $180^\circ$: angles on the sphere are twice the angles between states, hence the $\theta/2$ in the formula.

## Related
[[Qubit]], [[Phase]], [[X gate]], [[Z gate]], [[H gate]], [[Decoherence]]; chapters [[01 Bit and qubit]], [[03 Gates are rotations]].
