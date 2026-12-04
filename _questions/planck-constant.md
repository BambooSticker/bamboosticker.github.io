---
layout: question
title: Planck’s constant and the partition function
date: 2026-12-04
model: GPT-6.2
description: The unit of Planck’s constant, and why it appears in the phase-space canonical partition function
---

**Q:** What is the unit of Planck's constant $$h$$, and why does it appear in the phase-space canonical ensemble partition function in the context of thermodynamics?
{: .question}

**A:** Planck's constant is

$$
\boxed{h=6.62607015\times10^{-34}\ \mathrm{J\cdot s}}
$$

In SI base units,

$$
[h]=\mathrm{kg\cdot m^2\cdot s^{-1}}.
$$

However, in statistical mechanics, it is more insightful to interpret its dimension as

$$
\boxed{[h]=[\text{position}]\times[\text{momentum}]}
$$

because

$$
\underbrace{\mathrm{m}}_{\text{position}}\times\underbrace{\mathrm{kg\cdot m/s}}_{\text{momentum}}=\mathrm{J\cdot s}.
$$

This is also the dimension of **action**.

## 1. Why does $$h$$ appear in the canonical partition function?

Recall that the discrete canonical partition function is

$$
Z=\sum_i e^{-\beta E_i},\qquad \beta=\frac{1}{k_BT}.
$$

Each term corresponds to a distinct microscopic state. Since we are summing dimensionless Boltzmann factors, $$Z$$ is dimensionless.

However, in classical mechanics, position and momentum are continuous variables. For a one-dimensional particle, we might naturally replace the summation with an integral:

$$
Z\overset{?}{=}\int_{\mathbb R^2}e^{-\beta H(x,p)}\,dx\,dp.
$$

There are two problems:

- The integral has units of $$\mathrm{J\cdot s}$$, whereas $$Z$$ should be dimensionless.
- Classical phase space contains infinitely many points, so we need a physically meaningful measure for counting microscopic states.

Quantum mechanics provides this measure. In the semiclassical limit, each quantum state occupies an effective phase-space area of $$h$$.

{::nomarkdown}
<figure>
<svg viewBox="0 0 340 245" width="440" role="img" aria-label="Position–momentum phase space, cell area h">
<rect x="52" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="71.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="52" y="62" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="71.5" cy="81.5" r="2.3" fill="#94a3b8"/>
<rect x="52" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="71.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="52" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="71.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<rect x="91" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="110.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="91" y="62" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="110.5" cy="81.5" r="2.3" fill="#94a3b8"/>
<rect x="91" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="110.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="91" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="110.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<rect x="130" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="149.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="130" y="62" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="149.5" cy="81.5" r="2.3" fill="#94a3b8"/>
<rect x="130" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="149.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="130" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="149.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<rect x="169" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="188.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="169" y="62" width="39" height="39" fill="var(--link)" fill-opacity="0.32" stroke="var(--link)" stroke-width="1.8"/>
<circle cx="188.5" cy="81.5" r="2.3" fill="var(--link)"/>
<rect x="169" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="188.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="169" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="188.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<rect x="208" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="227.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="208" y="62" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="227.5" cy="81.5" r="2.3" fill="#94a3b8"/>
<rect x="208" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="227.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="208" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="227.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<rect x="247" y="23" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="266.5" cy="42.5" r="2.3" fill="#94a3b8"/>
<rect x="247" y="62" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="266.5" cy="81.5" r="2.3" fill="#94a3b8"/>
<rect x="247" y="101" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="266.5" cy="120.5" r="2.3" fill="#94a3b8"/>
<rect x="247" y="140" width="39" height="39" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.7"/>
<circle cx="266.5" cy="159.5" r="2.3" fill="#94a3b8"/>
<path d="M 52 12 V 179 H 307" stroke="currentColor" stroke-width="1.5" fill="none"/>
<path d="M48 19 L52 11 L56 19 M300 175 L308 179 L300 183" stroke="currentColor" fill="none"/>
<text x="38" y="15" font-size="13" fill="currentColor" font-style="italic">p</text>
<text x="313" y="183" font-size="13" fill="currentColor" font-style="italic">x</text>
<path d="M169 62 V23 M208 62 V23 M208 62 H286 M208 101 H286" stroke="var(--link)" stroke-dasharray="3 3" fill="none"/>
<path d="M169 19 V14 H208 V19" stroke="var(--link)" fill="none"/>
<text x="188.5" y="10" font-size="11" fill="var(--link)" text-anchor="middle">Δx</text>
<path d="M290 62 H295 V101 H290" stroke="var(--link)" fill="none"/>
<text x="300" y="85" font-size="11" fill="var(--link)">Δp</text>
<path d="M208 101 L226 137" stroke="var(--link)" stroke-dasharray="3 3" fill="none"/>
<rect x="173" y="137" width="106" height="31" rx="5" fill="var(--bg)" stroke="var(--link)"/>
<text x="226" y="157" font-size="12" fill="var(--link)" text-anchor="middle">Δx Δp = h</text>
<text x="169" y="207" font-size="12" fill="currentColor" text-anchor="middle">Position–momentum phase space</text>
<text x="169" y="226" font-size="11" fill="currentColor" opacity="0.65" text-anchor="middle">Each cell represents one effective quantum state</text>
</svg>
<figcaption>Figure 1. Schematic semiclassical state counting. Quantum states do not literally occupy sharply bounded rectangular cells.</figcaption>
</figure>
{:/nomarkdown}

Therefore, the number of microscopic states associated with an infinitesimal phase-space region is approximately

$$
d\Omega=\frac{dx\,dp}{h}.
$$

The transition from discrete summation to continuous integration becomes

$$
\sum_i\longrightarrow\frac{1}{h}\int dx\,dp.
$$

Consequently,

$$
\boxed{Z=\frac{1}{h}\int e^{-\beta H(x,p)}\,dx\,dp}
$$

is the semiclassical canonical partition function for one degree of freedom.

## 2. Generalization to an $$N$$-particle system

For $$N$$ particles in three-dimensional space, there are $$3N$$ position coordinates and $$3N$$ momentum coordinates.

Each conjugate position–momentum pair contributes a factor of $$h$$. Therefore,

$$
\boxed{Z(N,V,T)=\frac{1}{N!h^{3N}}\int e^{-\beta H(\mathbf q,\mathbf p)}\,d^{3N}\mathbf q\,d^{3N}\mathbf p}
$$

for identical particles in the classical Maxwell–Boltzmann limit.

The two normalization factors serve different purposes:

| Factor       | Physical purpose                                                              |
| ------------ | ----------------------------------------------------------------------------- |
| $$1/h^{3N}$$ | Converts continuous phase-space volume into a dimensionless state count.      |
| $$1/N!$$     | Corrects for overcounting due to permutations of indistinguishable particles. |

## 3. Where does the phase-space cell size $$h$$ come from?

Consider a quantum particle confined to a one-dimensional box of length $$L$$. Its allowed momentum magnitudes are

$$
p_n=\frac{nh}{2L},\qquad n=1,2,\ldots
$$

Therefore, the number of quantum states with momentum magnitude below $$P$$ is approximately

$$
\Omega(P)\approx\frac{2LP}{h}.
$$

Meanwhile, the corresponding classical phase-space region is

$$
0\leq x\leq L,\qquad -P\leq p\leq P.
$$

Its phase-space area is

$$
A_{\mathrm{phase}}=L(2P)=2LP.
$$

Comparing the quantum state count with the classical phase-space area,

$$
\boxed{\Omega(P)\approx\frac{A_{\mathrm{phase}}}{h}}.
$$

This is a more rigorous justification for the factor $$h$$ than simply invoking the Heisenberg uncertainty principle.

## 4. Does $$h$$ affect macroscopic thermodynamic properties?

This connects directly to the observation that an arbitrary grid spacing $$\Delta x$$ affects the partition function but does not necessarily affect the ensemble-averaged energy or heat capacity.

Suppose we write

$$
Z=\frac{1}{h^{3N}}\widetilde Z.
$$

Then

$$
\ln Z=\ln\widetilde Z-3N\ln h.
$$

Since $$h$$ is independent of temperature, its contribution disappears when we take derivatives with respect to $$\beta$$.

| Thermodynamic property | Expression                 | Does the normalization factor $$h^{-3N}$$ affect it? |
| ---------------------- | -------------------------- | ---------------------------------------------------- |
| Internal energy        | $$U=-\partial_\beta\ln Z$$ | No                                                   |
| Heat capacity          | $$C_V=\partial_T U$$       | No                                                   |
| Pressure               | $$P=k_BT\partial_V\ln Z$$  | No                                                   |
| Helmholtz free energy  | $$F=-k_BT\ln Z$$           | Yes                                                  |
| Entropy                | $$S=k_B(\ln Z+\beta U)$$   | Yes                                                  |
| Chemical potential     | $$\mu=\partial_N F$$       | Yes                                                  |

Thus, even though we can obtain many classical thermodynamic properties without knowing the absolute normalization of the partition function, we cannot correctly determine absolute entropy, free energy, or chemical potential without physically meaningful state counting.

**The key takeaway:** Planck's constant appears in classical statistical mechanics because the underlying microscopic states are quantum mechanical. We approximate their discrete summation using a continuous phase-space integral, while retaining $$h$$ as the fundamental normalization scale for counting states.

The appearance of $$h$$ does not mean that we are solving quantum-mechanical equations of motion. It means that we are using classical mechanics to describe the dynamics but quantum mechanics to justify the counting of microscopic states.
