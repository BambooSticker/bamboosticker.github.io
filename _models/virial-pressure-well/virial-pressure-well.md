---
layout: gallery-page
title: 'A particle in a |x|ⁿ well, and the pressure on its walls'
description: 'scaling, the virial pressure, and a particle that hits the walls of its container'
dek: 'One particle, one dimension, one family of potentials. Scaling gives its thermodynamics without doing an integral, and the virial shows where pressure comes from.'
img: 'assets/img/gallery/virial-pressure-well.svg'
importance: 8
permalink: /gallery/virial-pressure-well/
head_title: 'A Particle in a |x|ⁿ Well, and the Pressure on Its Walls'
head_description: 'One classical particle in the potential a|x|^n: scaling gives its energy and heat capacity, and the virial pressure shows that the force on the walls is k_BT times the density there. With a simulation of the particle hitting the walls.'
source: 'Worked out from an exam review problem for a graduate thermodynamics course.'
---

## The model

A classical particle of mass $m$ moves in one dimension in the potential

$$
U(x)=a|x|^n,\qquad a>0,\; n>0.
$$

The case $n=2$ is the harmonic oscillator. As $n$ grows, the sides steepen into a hard box. Later the particle is also put in a container with walls at $x=\pm L/2$.

\begin{figure}{potential}
\caption{The potential $a|x|^n$ for three exponents and its hard-box limit, inside a container of length $L$ ($a=1$).}
\end{figure}

| Symbol | Meaning |
|---|---|
| $m,\ x,\ p$ | Mass, position and momentum of the particle |
| $a,\ n$ | Strength and exponent of the potential |
| $L$ | Length of the container, walls at $x=\pm L/2$ |
| $\beta=1/k_BT$ | Inverse temperature |
| $F=-dU/dx$ | Force from the potential (not from the walls) |
| $\rho(x),\ \rho_w$ | Probability density of the position, and its value at a wall |
{: .sym}

\next{What do the energy and heat capacity depend on? Only on how the potential scales.}

## Partition function and scaling

The Hamiltonian $\mathcal H=p^2/2m+a|x|^n$ separates, so $q$ factors into a momentum part and a position part:

$$
q=\frac1h\int_{-\infty}^{\infty}e^{-\beta p^2/2m}\,dp\int_{-\infty}^{\infty}e^{-\beta a|x|^n}\,dx=\frac1h\sqrt{\frac{2\pi m}{\beta}}\;Z_{\text{conf}},\qquad Z_{\text{conf}}\propto\beta^{-1/n}.
$$

\begin{side}{Math trick · substitution}
Let $u=(\beta a)^{1/n}x$. Then $dx=(\beta a)^{-1/n}du$, and

$Z_{\text{conf}}=(\beta a)^{-1/n}\displaystyle\int_{-\infty}^{\infty}e^{-|u|^n}du.$

The last integral is a pure number ($\sqrt\pi$ for $n=2$), so its value is never needed.
\end{side}

Each factor of $\beta$ gives its own energy through $-\partial\ln q/\partial\beta$:

\begin{result}
$$
q\propto\beta^{-1/2-1/n}\quad\Longrightarrow\quad \langle K\rangle=\tfrac12k_BT,\qquad \langle U\rangle=\frac{k_BT}{n},\qquad C_V=k_B\left(\frac12+\frac1n\right).
$$
\end{result}

\begin{side}{Math trick · energies from ln q}
$\ln q=-\left(\tfrac12+\tfrac1n\right)\ln\beta+\text{const}$. The $\tfrac12$ comes from the momentum factor and the $\tfrac1n$ from $Z_{\text{conf}}$.
\end{side}

| $n$ | $\langle U\rangle$ | $C_V$ | Picture |
|---|---|---|---|
| 1 | $k_BT$ | $\tfrac32k_B$ | V-shaped well: softer, so the particle climbs further |
| 2 | $\tfrac12k_BT$ | $k_B$ | Harmonic oscillator: equipartition |
| $\infty$ | $0$ | $\tfrac12k_B$ | Hard box: kinetic energy only, as in an ideal gas |

\next{Now put the particle in a container, $-L/2<x<L/2$. What pressure does it exert?}

## The virial pressure, two ways

For one particle in one dimension, the virial expression is

$$
PL=k_BT+\langle xF\rangle,
$$

where $F=-dU/dx$ is the force from the potential, not from the walls.

### From the scaling result

$$
xF=-na|x|^n=-nU\quad\Longrightarrow\quad\langle xF\rangle=-n\langle U\rangle=-k_BT\quad\Longrightarrow\quad P=0.
$$

\begin{side}{Why $xF=-nU$}
$F=-na|x|^{n-1}\operatorname{sgn}x$, and $x\operatorname{sgn}x=|x|$.
\end{side}

The $n$ cancels: the shape of the well does not matter. This uses $\langle U\rangle$ from the well with no walls, so it holds when the walls are far enough that the particle never reaches them.

### By integrating by parts

$$
\langle xU'\rangle=-k_BT\int_{-L/2}^{L/2}x\,\frac{d\rho}{dx}\,dx=k_BT-k_BT\,L\rho_w,
$$

\begin{side}{Math trick · integration by parts}
With $\rho=e^{-\beta U}/Z_{\text{conf}}$, $Z_{\text{conf}}$ now taken over the container, $U'\rho=-k_BT\,d\rho/dx$. Then

$\int x\rho'\,dx=[x\rho]-\int\rho\,dx$.

The boundary term is $\tfrac L2\rho_w-\left(-\tfrac L2\right)\rho_w=L\rho_w$, and $\int\rho\,dx=1$.

Since $\langle xF\rangle=-\langle xU'\rangle$, $PL=k_BT-\langle xU'\rangle=k_BT\,L\rho_w$.
\end{side}

where $\rho_w=\rho(\pm L/2)$ is the density at the walls. So

\begin{result}
$$
P=k_BT\,\rho_w.
$$

**The boundary term is the pressure**: the force on a wall is $k_BT$ times the density of the particle in contact with it.
\end{result}

The kinetic term $k_BT$ pushes outward and the virial term pulls inward. The walls supply whatever is left over. When the potential confines the particle by itself, $\rho_w=0$ and $P=0$, as in the first route.

\next{What happens when the well itself becomes the container?}

## The hard box and periodic boundaries

As $n\to\infty$, the well becomes a box with hard walls at $|x|=1$. Take them as the container ($L=2$). Inside, $F=0$ and $\rho=1/L$ is uniform, so

$$
P=\frac{k_BT}{L},
$$

which is the ideal-gas law. All of the pressure now comes from the boundary term. At finite $n$, the same force appeared as the virial term, concentrated near $|x|=1$. It is the same force, booked in two different ways.

With periodic boundaries there are no walls, so a simulation cannot measure pressure as a force on one. The virial expression gives it from the kinetic energy and the interparticle forces. Repulsive forces raise the pressure above the ideal-gas value, and attractive forces lower it.

\next{Watch the particle hit the walls.}

\begin{lab}{Simulation}

## Simulation: watch the walls

\begin{side}{How it moves · Langevin heat bath}
$$m\dot v=F(x)-\gamma m v+\sqrt{2\gamma m k_BT}\,\xi(t)$$

Here $\xi$ is white noise. The friction drains energy and the random kicks add it back. Their sizes are matched, so the particle samples the canonical distribution, $\rho\propto e^{-\beta U}$. The page steps this with the BAOAB scheme, $\Delta t=0.002$, $\gamma=0.5$.
\end{side}

\begin{side}{How P is measured · impulse per time}
A hit reverses $v$ and gives the wall momentum $2m|v|$. With $J$ the total over all hits on both walls,

$$\bar P(t)=\frac{J}{2t},$$

the time-averaged force per wall: the boundary term, measured directly.
\end{side}

The particle exchanges energy with a heat bath at temperature $T$, in units $m=k_BT=a=1$. Pick an exponent and move the walls; the presets jump to the three cases above.

\begin{figure}{lab}
\end{figure}

Each red number is the momentum $2m|v|$ a wall receives. Their sum per unit time, per wall, is the measured $P$. At 20×, only some hits are shown. In the bottom panel, the running time average (solid) settles onto the ensemble average (dashed): following one particle for long enough gives the same answer as averaging over the canonical ensemble.
{: .note}

\end{lab}

## Takeaways

- Scaling alone gives $\langle U\rangle=k_BT/n$ and $C_V=k_B(\tfrac12+\tfrac1n)$, without evaluating an integral.
- The virial and the walls share the pressure: $PL=k_BT+\langle xF\rangle$, and what the potential does not hold back, the walls must, $P=k_BT\rho_w$.
- Pressure is the force a system exerts on whatever is not included in $F$. A particle confined entirely by its potential exerts no pressure; the same particle in a box exerts the ideal-gas pressure.
