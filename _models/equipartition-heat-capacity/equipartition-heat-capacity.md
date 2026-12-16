---
layout: gallery-page
title: 'Equipartition and molecular heat capacities'
description: 'count the ways a molecule moves, and why vibrations switch on with temperature'
dek: 'Every quadratic term in the energy stores ½ k<sub>B</sub>T. If you count the ways a molecule can move, you get its heat capacity, until quantization freezes the vibrations.'
img: 'assets/img/gallery/equipartition-heat-capacity.svg'
importance: 7
permalink: /gallery/equipartition-heat-capacity/
head_title: 'Equipartition and Molecular Heat Capacities'
head_description: 'The classical equipartition theorem and the heat capacity of molecules: translation, rotation and vibration, and why vibrations switch on as temperature rises.'
source: 'Worked out from the lecture notes of a graduate thermodynamics course.'
---

## Each quadratic term holds ½ k<sub>B</sub>T

Let a coordinate $x$ enter the Hamiltonian as $ax^2$.

$$
q_x=\int_{-\infty}^{\infty}e^{-\beta ax^2}\,dx=\left(\frac{\pi}{\beta a}\right)^{1/2},\qquad \langle ax^2\rangle=-\frac{\partial\ln q_x}{\partial\beta}=\frac{1}{2\beta}=\frac12k_BT. 
$$

\begin{side}{Math trick · Gaussian integral}
$\int_{-\infty}^{\infty}e^{-\beta ax^2}dx=\sqrt{\pi/\beta a}$, so $\ln q_x=\tfrac12\ln(\pi/a)-\tfrac12\ln\beta$. Only the last term depends on $\beta$, and $-\partial/\partial\beta$ of it is $1/2\beta.$
\end{side}

The result does not depend on $a$. It holds just as well for a momentum term $p^2/2m$, and for every independent normal coordinate of a quadratic Hamiltonian. This is the **classical equipartition theorem**. A monatomic ideal gas has three momentum terms per particle:

$$
\langle K\rangle=\tfrac32Nk_BT,\qquad C_V=\left(\frac{\partial\langle K\rangle}{\partial T}\right)_V=\tfrac32Nk_B,\qquad c_V=\tfrac32R. 
$$

\next{A molecule can also turn and vibrate. Which quadratic terms does it add?}

## Counting the motions of a molecule

A molecule of $M$ atoms has $3M$ coordinates, which split into three kinds of motion:

$$
3M \;=\; \underbrace{3}_{\text{translation}} \;+\; \underbrace{r}_{\text{rotation}} \;+\; \underbrace{n_{\text{vib}}}_{\text{vibration}}. 
$$

### Translation

\begin{figure}{translation}
\caption{Translation of the center of mass along *x*, *y* and *z*. Each is a kinetic quadratic term worth $\tfrac12k_BT$.}
\end{figure}

### Rotation

$$
r=\begin{cases}2, & \text{linear molecule}\\ 3, & \text{nonlinear molecule}\end{cases} 
$$

\begin{figure}{rotation}
\caption{Rotation about *z*, *y* and *x*. Each rotation is a kinetic quadratic term worth $\tfrac12k_BT$.}
\end{figure}

### Vibration

$$
n_{\text{vib}}=\begin{cases}3M-5, & \text{linear molecule}\\ 3M-6, & \text{nonlinear molecule}\end{cases} 
$$

In the harmonic approximation, each mode is an effective oscillator with a kinetic and a potential quadratic term. Each mode therefore contributes $k_BT$, which is $R$ per mole.

\begin{side}{Recall · harmonic oscillator}
For $\mathcal H=\dfrac{p^2}{2m}+\dfrac{\kappa x^2}{2}$, each term holds $\tfrac12k_BT$, so $\langle\mathcal H\rangle=k_BT$ and the heat capacity is $k_B$. The result does not depend on $m$ or $\kappa$.
\end{side}

\begin{side}{Counting terms · kinetic vs potential}
A vibration is one coordinate with two quadratic terms: a kinetic term for the atoms moving relative to each other, and a potential term for the bond being stretched or bent. Translation and rotation move the molecule as a rigid body, so they carry kinetic terms only.

All kinetic terms together: $3+r+n_{\text{vib}}=3M$, one per velocity component. Diatomic: 6 kinetic + 1 potential = 7 terms, so $c_v=\tfrac72R$ at high $T$.
\end{side}

\begin{figure}{vibrational-modes}
\caption{The vibrational modes. The arrows show how the atoms move.}
\end{figure}

### Two limits of the heat capacity

At low $T$ only translation and rotation contribute. The vibrations join at high $T$ (Section 3):

$$
c_v(\text{low }T)=\frac{3+r}{2}R,\qquad c_v(\text{high }T)=\frac{3+r}{2}R+n_{\text{vib}}R. 
$$

| Molecule | $M$ | $3M$ | Rotation $r$ | Vibration $n_{\text{vib}}$ | $c_v/R$, low $T$ | $c_v/R$, high $T$ |
|---|---|---|---|---|---|---|
| Atom | 1 | 3 | 0 | 0 | 3/2 | 3/2 |
| Diatomic | 2 | 6 | 2 | 1 | 5/2 | 7/2 |
| Linear triatomic | 3 | 9 | 2 | 4 | 5/2 | 13/2 |
| Bent triatomic | 3 | 9 | 3 | 3 | 3 | 6 |

\next{Why would the vibrations stay silent at low temperature? Because their energies are quantized.}

## Why vibrations switch on

A harmonic mode of angular frequency $\omega$ has quantum levels $\epsilon_n=\hbar\omega\,(n+\tfrac12)$. Its partition function and mean energy are:

$$
q_{\text{vib}}=\frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}},\qquad \langle E_{\text{vib}}\rangle=\hbar\omega\left[\frac12+\frac{1}{e^{\beta\hbar\omega}-1}\right]. 
$$

\begin{side}{Math trick · geometric series}
With $y=e^{-\beta\hbar\omega}$, $q_{\text{vib}}=e^{-\beta\hbar\omega/2}\sum_{n\ge0}y^n$, and $\sum_{n\ge0}y^n=\dfrac{1}{1-y}$. Then $\langle E_{\text{vib}}\rangle=-\partial\ln q_{\text{vib}}/\partial\beta$.
\end{side}

The $\tfrac12$ is the zero-point energy. It does not change with $T$, so it adds nothing to the heat capacity. Define $\theta_{\text{vib}}=\hbar\omega/k_B$ and differentiate:

$$
c_V^{\text{vib}}(T)=R\left(\frac{\theta_{\text{vib}}}{T}\right)^2\frac{e^{\theta_{\text{vib}}/T}}{\left(e^{\theta_{\text{vib}}/T}-1\right)^2}. 
$$

\begin{side}{Math trick · the two limits}
Let $x=\theta_{\text{vib}}/T$.

When $T\gg\theta_{\text{vib}}$, $x$ is small, so $e^x\approx1$ and $e^x-1\approx x$. Then $c_V^{\text{vib}}\to R\,x^2/x^2=R$.

When $T\ll\theta_{\text{vib}}$, $c_V^{\text{vib}}\approx R\,x^2e^{-x}\to0$.
\end{side}

A mode is frozen when its quantum spacing is large compared with $k_BT$. Once $T\gg\theta_{\text{vib}}$, the mode recovers its two classical quadratic terms.

\begin{figure}{one-mode}
\caption{One vibrational mode.}
\end{figure}

A molecule has several vibrational frequencies, so its $c_v$ rises across a range of temperatures as the modes become accessible.
