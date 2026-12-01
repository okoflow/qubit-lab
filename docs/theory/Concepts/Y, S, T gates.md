---
tags: [concept]
chapter: 4
english: Y, S and T gates
---
# Y, S, T gates

**In one sentence.** S and T are a “partial Z”: a quarter and an eighth of a turn around the vertical; Y is a half turn around the sphere's third axis.

## Notation
All three are described by turning the amplitude hand at $\lvert1\rangle$:

- **S** turns it by a quarter turn ($90^\circ$);
- **T** by an eighth ($45^\circ$);
- **Y** swaps the amplitudes, like X, and also turns them: the one that came to $\lvert1\rangle$ a quarter turn forward, the one that came to $\lvert0\rangle$ a quarter turn back.

Hence $TT=S$, $SS=Z$, $YY=I$. Example: $S\lvert+\rangle$ is the point of the equator on the $y$ axis, the chances are still 50/50.

Other books write it like this:

$$S=\begin{pmatrix}1&0\\0&i\end{pmatrix},\quad T=\begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix},\quad Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}.$$

## In the picture
S and T turn the sphere around the vertical by $90^\circ$ and $45^\circ$: the arrow moves along the equator, the bars stay still. Y is a half turn around the horizontal $y$ axis: the poles swap places, and so do $\lvert+\rangle$ and $\lvert-\rangle$.

## How the sources explain it
- [[Wong — one qubit]] — the three gates are remembered as one with different angles: $S^2=Z$, $T^2=S$, $T^4=Z$ (pp. 103–105; ex. 2.28).
- [[Watrous — foundations]] — “square root of NOT”: $HSH$ applied twice gives $X$ (pp. 22–23).
- [[de Wolf]] — Y is not discussed in the main text, S is not mentioned (§1.4, pp. 9–10): you can get by without them for a long time.

## Common mistake
“T is a trifle, you can do without it.” It is precisely T that takes the arrow out of the small set of points that H and S can reach; without it the gate set is not universal.

## Related
[[Z gate]], [[Phase]], [[Bloch sphere]], [[Universal gate set]]; chapter [[04 Phase]].
