---
tags: [concept]
chapter: 12
english: Shor's algorithm
---
# Shor's algorithm

**In one sentence.** Shor's algorithm factors a number by reducing the problem to period finding — after how many steps the remainders of powers start to repeat.

## Notation
Take a number $a$ and look at the remainders of $a^1, a^2, a^3,\dots$ on division by $N$. The period $r$ is the smallest exponent for which

$$a^r \bmod N=1.$$

The symbol $\bmod$ is read “remainder on division by”. Example: $N=15$, $a=7$. Remainders: $7,\ 4,\ 13,\ 1$ — period $r=4$. Then ordinary arithmetic: $7^{2}=49$, and the greatest common divisors

$$\gcd(49-1,\,15)=3,\qquad \gcd(49+1,\,15)=5$$

give the factors. The quantum part is needed only to find $r$: the Fourier transform turns a repeating pattern into peaks.

## In the picture
A circle of remainders on which a point jumps and returns after $r$ steps; a spiral of phases and the peaks after the Fourier transform. A walkthrough of $N=15$ in three steps.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — a chain of problems: Fourier transform → phase estimation → period → factors (§7.9.1, pp. 327–328); the $N=15$ example (§7.10.3, pp. 341–344).
- [[Watrous — algorithms and errors]] — the hard and the easy side by side: factoring versus GCD (6.1, pp. 156–160); the last part is entirely classical (pp. 227–229).
- [[de Wolf]] — two parts and the “easy case” where the period fits a whole number of times (pp. 37–38, 40).

## Common mistake
“A quantum computer tries all divisors at once.” It looks for the period, not the divisors, and the answer is a hint that an ordinary computer finishes off. The count: the best classical methods for large numbers take prohibitive time, while Shor needs a number of steps growing as a power of the number's length.

## Related
[[Quantum Fourier transform]], [[Oracle]], [[Interference]], [[Grover's algorithm]], [[Error correction]]; chapter [[12 Shor]].
