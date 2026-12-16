---
layout: gallery-page
title: 'Langmuir adsorption in the grand canonical ensemble'
description: 'atoms that bind to a solid and vibrate in harmonic wells, from one site to coverage fluctuations'
dek: 'Atoms bind to the sites of a rigid solid and vibrate in harmonic wells, while a gas reservoir supplies and removes them. One small model that touches partition functions, counting, thermodynamic potentials, and fluctuations.'
img: 'assets/img/gallery/adsorption-grand-canonical.svg'
importance: 6
permalink: /gallery/adsorption-grand-canonical/
head_title: 'Langmuir Adsorption in the Grand Canonical Ensemble'
head_description: 'Atoms adsorb on the sites of a rigid solid and vibrate in harmonic wells. A step-by-step walk through the canonical and grand canonical ensembles: partition functions, the Langmuir isotherm, particle-number fluctuations, and why two heat capacities differ.'
source: 'Worked out from a practice problem for a graduate thermodynamics course. The notation follows M. Scott Shell, <em>Thermodynamics and Statistical Mechanics: An Integrated Approach</em> (Cambridge, 2015).'
---

## The model: a solid that exchanges atoms with a gas

Picture a rigid porous solid, something like a zeolite, with $M$ equivalent binding sites at fixed, distinct places inside a fixed volume $V$. Each site is either empty or holds one atom of mass $m$ (Figure 1). The solid sits in a large gas, a reservoir that fixes the temperature $T$ and the chemical potential $\mu$. Atoms leave the gas, settle on sites, and leave again.

So the number of atoms in the solid, $N$, is not fixed. At equilibrium it keeps changing, but its statistics do not. The solid keeps gaining and losing atoms, and statistical mechanics tells us how often it holds each number. We want to know how many atoms the solid holds on average, and how much that number fluctuates.

\begin{figure}{model}
\caption{The model. The solid exchanges energy and atoms with the reservoir. An occupied site holds one atom that vibrates in its own harmonic well.}
\end{figure}

An empty site has energy zero. An atom on site $i$, at position $\mathbf r_i$ measured from the center of its site and with momentum $\mathbf p_i$, has energy

$$
\mathcal H_i=-\epsilon+\frac{\mathbf p_i^2}{2m}+\frac{\kappa\,\mathbf r_i^2}{2},\qquad \epsilon>0. 
$$

The $-\epsilon$ is the binding energy that makes the site attractive, and the other two terms are a three-dimensional harmonic oscillator. Atoms on different sites do not interact, and the wells are narrow and far enough apart that a bound atom vibrates only within its own well. Atoms still change sites, by leaving for the gas and landing elsewhere, so over time every pattern of filled sites is visited. We treat the motion classically. The energy and entropy of the solid itself are left out: it is only a frame that holds the sites.

\begin{figure}{site-energy}
\caption{The energy of a site along one direction. An empty site has energy 0; a bound atom sits in a harmonic well whose bottom lies $\epsilon$ lower. The faint lines mark where quantum levels would sit, $\hbar\omega_0$ apart.}
\end{figure}

| Symbol | Meaning |
|---|---|
| $M,\ V$ | Number of sites and volume of the solid, both fixed |
| $\epsilon,\ \kappa$ | Binding energy and spring constant of a site |
| $\omega_0=\sqrt{\kappa/m}$ | Vibration frequency of a bound atom |
| $\beta=1/k_BT$ | Inverse temperature |
| $z=e^{\beta\mu}$ | Activity of the reservoir |
| $q$, $Q_N$, $\Xi$ | Partition functions of one occupied site, of $N$ atoms on $M$ sites, and of the open solid |
| $\theta=\langle N\rangle/M$ | Mean coverage, the fraction of sites that are filled |
{: .sym}

We will build the answer from small to large. First one site, then $N$ atoms on $M$ sites with the door to the reservoir closed, and only then open the door and let the reservoir decide how many atoms come in.

## The partition function of one occupied site

Start with a single occupied site. It is a small system of its own: one atom with a position $\mathbf r$ and a momentum $\mathbf p$, both three-dimensional. Its classical partition function sums the Boltzmann factor over every point of its phase space:

$$
q(T)=\frac{1}{h^3}\int d^3r\int d^3p\;e^{-\beta\mathcal H(\mathbf r,\mathbf p)}. 
$$

\begin{side}{Why divide by $h^3$}
A phase-space volume $d^3r\,d^3p$ has units of (length × momentum)³, and a partition function must be a pure number of states. Quantum mechanics says one state takes up a cell of size $h$ per coordinate–momentum pair, so we divide by $h^3$. The same factor puts $\Lambda^3$ in the ideal gas. More on this in <a href="/questions/planck-constant/">Planck's constant and the partition function</a>.
\end{side}

There is no $1/N!$ here: there is one atom, sitting in a specific site.

The integral looks six-dimensional, but it falls apart into easy pieces. The energy is a sum of terms, $-\epsilon$, then $p_x^2/2m$, $p_y^2/2m$, $p_z^2/2m$, then $\kappa x^2/2$, $\kappa y^2/2$, $\kappa z^2/2$, and each term depends on only one variable. There are no cross terms such as $x\,p_x$ or $x\,y$. So the Boltzmann factor is a product of one-variable factors, and the integral is a product of one-dimensional integrals:

$$
q=\frac{e^{\beta\epsilon}}{h^3}\left[\int_{-\infty}^{\infty}e^{-\beta p_x^2/2m}\,dp_x\right]^3\left[\int_{-\infty}^{\infty}e^{-\beta\kappa x^2/2}\,dx\right]^3. 
$$

Each bracket is a Gaussian integral. The momentum one has $a=\beta/2m$ and gives $\sqrt{2\pi m/\beta}$; the position one has $a=\beta\kappa/2$ and gives $\sqrt{2\pi/\beta\kappa}$. We may run the position integrals to $\pm\infty$ because the well is steep enough that an atom never wanders far from the center of its site: the Gaussian tails beyond the site boundary are negligible.

Multiplying them,

\begin{side}{Math trick · Gaussian integral}
$$\int_{-\infty}^{\infty}e^{-ax^2}dx=\sqrt{\pi/a}.$$

Match the exponent to $ax^2$ and read off $a$. For $e^{-\beta p^2/2m}$, $a=\beta/2m$, so the integral is $\sqrt{2\pi m/\beta}$.
\end{side}

$$
q=\frac{e^{\beta\epsilon}}{h^3}\left(\frac{2\pi m}{\beta}\cdot\frac{2\pi}{\beta\kappa}\right)^{3/2}=e^{\beta\epsilon}\left(\frac{2\pi}{h\beta\omega_0}\right)^3, 
$$

and with $h=2\pi\hbar$,

\begin{result}
$$
q(T)=e^{\beta\epsilon}\left(\frac{k_BT}{\hbar\omega_0}\right)^3. 
$$
\end{result}

Check the units: $k_BT$ and $\hbar\omega_0$ are both energies, and $\beta\epsilon$ is a pure number, so $q$ is dimensionless, as a partition function must be. The vibrational part even reads like a count of states. Each of the three directions contributes $k_BT/\hbar\omega_0$, roughly the number of oscillator levels, spaced $\hbar\omega_0$ apart, that fit within the thermal energy $k_BT$. The factor $e^{\beta\epsilon}$ is the reward for binding.

The mean energy of the atom follows from $\ln q=\beta\epsilon+3\ln(k_BT/\hbar\omega_0)=\beta\epsilon-3\ln(\beta\hbar\omega_0)$:

$$
\bar e_1\equiv-\frac{\partial\ln q}{\partial\beta}=-\epsilon+3k_BT. 
$$

\begin{side}{Check · equipartition}
The vibration has six quadratic terms, three in $\mathbf p$ and three in $\mathbf r$. Classically each one holds $\tfrac12k_BT$ on average, so the motion holds $3k_BT$, and the heat capacity of one bound atom is $3k_B$.
\end{side}

This is the binding energy plus the thermal energy of the vibration.

The classical integral stands in for a sum over quantum levels spaced $\hbar\omega_0$ apart (Figure 2), so it holds when many of them are thermally occupied, $k_BT\gg\hbar\omega_0$. It fails as $T\to0$: $q_{\text{vib}}=(k_BT/\hbar\omega_0)^3$ drops below 1, fewer states than the single quantum ground state, and the vibrational entropy turns negative. Everything below assumes the high-temperature regime.

\next{One site is solved. A real solid has $M$ of them, and the atoms are free to choose which ones to fill. Before letting atoms come and go, let us close the door and count.}

## The canonical partition function at fixed $N$

Suppose exactly $N$ atoms are inside, $0\le N\le M$, and no atom can enter or leave. The atoms can still explore every choice of occupied sites. A microstate is therefore two things: which $N$ sites are filled, and where in phase space each of those atoms is.

For a fixed set of filled sites, the atoms are independent, so the phase-space integral gives one factor of $q$ per filled site, $q^N$. Then we add up the occupancy patterns. Figure 3 lists them for 4 sites and 2 atoms.

\begin{figure}{distinct-states}
\caption{What counts as a different state. The sites are at different places, so the patterns are different. The atoms are identical, so swapping two of them does not create a new pattern.}
\end{figure}

\begin{result}
$$
Q_N(T)=\binom{M}{N}\,q^N. 
$$
\end{result}

\begin{side}{Math trick · counting patterns}
Choosing which $N$ of $M$ distinct sites are filled is choosing a subset, and there are $\binom MN=\dfrac{M!}{N!\,(M-N)!}$ subsets. For $M=4,N=2$: $4!/(2!\,2!)=6$.
\end{side}

Should we also divide by $N!$, as for an ideal gas? No. In an ideal gas we integrate each labelled particle over the whole volume, which counts every arrangement $N!$ times, once for each way of putting labels on the atoms, so $1/N!$ removes the overcount. Here we never labelled the atoms. We counted occupancy patterns, and a pattern is already label-free. If we had labelled them, there would be $M(M-1)\cdots(M-N+1)=M!/(M-N)!$ ways to place atoms 1 through $N$, and dividing by $N!$ gives exactly $\binom MN$. The $N!$ is already inside the binomial coefficient, and dividing again would undercount.

### Helmholtz energy, mean energy and entropy

The Helmholtz energy is

$$
A_N=-k_BT\ln Q_N=-k_BT\ln\binom MN-N\epsilon-3Nk_BT\ln\frac{k_BT}{\hbar\omega_0}. 
$$

The counting factor does not depend on $\beta$, so it drops out of every $\beta$ derivative. The mean energy and heat capacity come from the vibrations and binding alone:

$$
\langle E\rangle_N=-\left(\frac{\partial\ln Q_N}{\partial\beta}\right)_N=N\,(3k_BT-\epsilon),\qquad C_{V,N}=\left(\frac{\partial\langle E\rangle_N}{\partial T}\right)_N=3Nk_B. 
$$

That is $N$ copies of the single atom. Where the counting does matter is the entropy. From $S=(\langle E\rangle-A)/T$,

$$
S_N=\underbrace{k_B\ln\binom MN}_{\text{configurational}}+\underbrace{3Nk_B\Big[1+\ln\frac{k_BT}{\hbar\omega_0}\Big]}_{\text{vibrational}}. 
$$

The first piece is the entropy of not knowing which sites are filled. For large $M$, $N$, and $M-N$, Stirling's approximation turns it into a smooth function of the fraction $\theta=N/M$ of filled sites:

$$
S_{\text{conf}}=k_B\ln\binom MN\approx-Mk_B\big[\theta\ln\theta+(1-\theta)\ln(1-\theta)\big]. 
$$

\begin{side}{Math trick · Stirling}
For large $n$, $\ln n!\approx n\ln n-n$. Apply it to all three factorials in $\ln\binom MN$. The $-n$ terms cancel because $M-N-(M-N)=0$, and what is left is

$-N\ln\frac NM-(M-N)\ln\frac{M-N}{M}$.
\end{side}

Per site, this is largest at half filling, where it equals $k_B\ln2$: each site is then a fair coin. It is also symmetric under $\theta\to1-\theta$, because atoms and vacancies play the same role.

\next{But we closed the door by hand. In the real solid nobody picks $N$; atoms arrive and leave, and every $N$ from 0 to $M$ happens with some probability. To find those probabilities we have to ask the reservoir.}

## The grand canonical ensemble from the reservoir's entropy

Treat the solid and the reservoir together as one isolated system with fixed total energy $E_{\text{tot}}$ and total number of atoms $N_{\text{tot}}$. For an isolated system we know the rule: every microstate of the whole is equally likely. Now fix the solid in one particular microstate $s$, with energy $E_s$ and $N_s$ atoms. The reservoir is left with $E_{\text{tot}}-E_s$ and $N_{\text{tot}}-N_s$, and it can be in any of its $\Omega_R$ microstates compatible with that. So the probability of $s$ is proportional to how many ways the reservoir can accommodate it (Figure 4):

\begin{figure}{reservoir}
\caption{The solid (the subsystem) and the reservoir together form an isolated system. The more ways the reservoir has to hold what is left, the more likely the state of the solid.}
\end{figure}

$$
P(s)\propto\Omega_R(E_{\text{tot}}-E_s,\;N_{\text{tot}}-N_s)=\exp\!\Big[S_R(E_{\text{tot}}-E_s,\;N_{\text{tot}}-N_s)/k_B\Big]. 
$$

The solid is tiny next to the reservoir, so $E_s$ and $N_s$ are small changes to the reservoir's arguments. Expand the reservoir entropy to first order:

$$
S_R(E_{\text{tot}}-E_s,N_{\text{tot}}-N_s)\approx S_R(E_{\text{tot}},N_{\text{tot}})-E_s\frac{\partial S_R}{\partial E}-N_s\frac{\partial S_R}{\partial N}=\text{const}-\frac{E_s}{T}+\frac{\mu N_s}{T}. 
$$

\begin{side}{Math trick · first-order Taylor expansion}
$$f(x-a,\,y-b)\approx f(x,y)-a\,\partial_xf-b\,\partial_yf$$

Why can we stop there? The second-order term in energy is $\tfrac12E_s^2\,\partial^2S_R/\partial E^2=-E_s^2/(2T^2C_R)$, and the reservoir's heat capacity $C_R$ grows with its size. For an infinitely large reservoir the correction vanishes.
\end{side}

The constant is the same for every $s$, so it goes into the normalization. Exponentiating,

\begin{side}{Recall · entropy derivatives}
From $dS=\frac1T\,dE+\frac PT\,dV-\frac\mu T\,dN$: $\partial S/\partial E=1/T$ and $\partial S/\partial N=-\mu/T$. The derivatives are the reservoir's, so $T$ and $\mu$ are the reservoir's temperature and chemical potential, which it imposes on the solid.
\end{side}

\begin{result}
$$
P(s)=\frac{e^{-\beta(E_s-\mu N_s)}}{\Xi}=\frac{z^{N_s}\,e^{-\beta E_s}}{\Xi},\qquad \Xi(T,\mu)=\sum_s z^{N_s}e^{-\beta E_s}. 
$$
\end{result}

This is the grand canonical ensemble. The reservoir imposes $T$ and $\mu$; the rigid solid fixes $M$ and $V$. What fluctuates is the energy $E$, the number of atoms $N$, and which sites are filled. For our solid, "sum over $s$" means a sum over occupancy patterns together with a phase-space integral, with its $1/h^3$, for each filled site, so $P(s)$ is really a probability density in phase space.

\next{We now have the weight of every state. Adding them up gives $\Xi$, and this solid lets us add them up in two different ways.}

## The grand partition function and the grand potential

### Summing over particle numbers

Collect all states with the same $N$. Their weights share the factor $z^N$, and the rest, $\sum e^{-\beta E_s}$ over states with $N$ atoms, is exactly the canonical $Q_N$ we just built:

$$
\Xi=\sum_{N=0}^{M}z^NQ_N=\sum_{N=0}^{M}\binom MN(zq)^N=(1+zq)^M. 
$$

\begin{side}{Math trick · binomial theorem}
$$(a+b)^M=\sum_{N=0}^{M}\binom MN a^N b^{M-N}.$$

With $a=zq$ and $b=1$, the sum collapses into one power.
\end{side}

### Summing site by site

Because the sites are independent, both $E$ and $N$ are sums over sites, and the weight $z^Ne^{-\beta E}$ is a product of one factor per site. A state is just a choice for every site. So sum over the options of one site and multiply. One site is either empty, with weight 1, or filled, with weight $z$ times the integral over its well, which is $zq$ (Figure 5):

\begin{figure}{one-site}
\caption{One site, two options. Because the sites are independent, their sums multiply.}
\end{figure}

$$
\Xi=\prod_{i=1}^{M}\big(1+zq\big)=(1+zq)^M. 
$$

The two answers agree because they are the same sum, grouped in two ways. Expanding the product $(1+zq)(1+zq)\cdots(1+zq)$ means choosing the $1$ or the $zq$ term from every factor, which is exactly choosing which sites are filled. Collecting the terms with $N$ factors of $zq$ gives $\binom MN(zq)^N$, the first route. Notice which one is easier. With $N$ fixed, the sites are coupled by the constraint that they must add up to $N$. Opening the door removes the constraint and the sites decouple. The grand canonical ensemble, which looks more complicated, is often the easier one to compute.

### The grand potential $\Phi=-k_BT\ln\Xi$

In the canonical ensemble $-k_BT\ln Q$ is the Helmholtz energy $A$. The open-system counterpart is the grand potential

\begin{result}
$$
\Phi\equiv-k_BT\ln\Xi=\langle E\rangle-TS-\mu\langle N\rangle=-Mk_BT\ln(1+zq). 
$$
\end{result}

\begin{side}{Why it is <span class="nt">Φ</span> · Gibbs entropy}
Put $P(s)$ into $S=-k_B\sum_sP(s)\ln P(s)$. Since $\ln P(s)=-\beta E_s+\beta\mu N_s-\ln\Xi$,

$S=\dfrac{\langle E\rangle-\mu\langle N\rangle}{T}+k_B\ln\Xi$,

which rearranges to $-k_BT\ln\Xi=\langle E\rangle-TS-\mu\langle N\rangle$.
\end{side}

Its differential follows from that of the energy. With the solid's geometry fixed (fixed $M$ and $V$, so no $P\,dV$ work),

$$
d\Phi=-S\,dT-\langle N\rangle\,d\mu,\qquad\text{so}\qquad S=-\left(\frac{\partial\Phi}{\partial T}\right)_{\mu},\qquad \langle N\rangle=-\left(\frac{\partial\Phi}{\partial\mu}\right)_{T}. 
$$

For a bulk fluid one would add $-P\,dV$ and find $\Phi=-PV$. Our solid is rigid, so $V$ and $M$ stay constant and the potential has only the two natural variables the reservoir sets, $T$ and $\mu$.

\next{Everything about the open solid is now inside $\Phi$. The first question we can answer is the one we started with: how many atoms does it hold?}

## Coverage and particle-number fluctuations

### Mean coverage: the Langmuir isotherm

Differentiate $\Phi=-Mk_BT\ln(1+zq)$ with respect to $\mu$, using $\partial z/\partial\mu=\beta z$:

$$
\langle N\rangle=-\left(\frac{\partial\Phi}{\partial\mu}\right)_T=M\,\frac{zq}{1+zq},\qquad\text{so}\qquad \theta=\frac{zq}{1+zq}. 
$$

This is the <a href="https://en.wikipedia.org/wiki/Langmuir_adsorption_model">Langmuir isotherm</a>. It has a clean reading: $\theta/(1-\theta)=zq$, so $zq$ is the odds that a given site is filled. The reservoir's push, $z=e^{\beta\mu}$, is weighed against what the site offers, $q$, which includes both the binding reward $e^{\beta\epsilon}$ and the room to vibrate. Figure 6 shows the S-shaped curve. Half the sites are filled when $zq=1$.

\begin{side}{Connection · Langmuir}
If the reservoir is an ideal gas, $\mu=\mu^\circ(T)+k_BT\ln(P/P^\circ)$, so $z\propto P$ and $\theta=KP/(1+KP)$: the Langmuir isotherm, with $K$ holding the binding energy and the vibrations.
\end{side}

\begin{figure}{coverage}
\caption{Coverage against the chemical potential at $k_BT=0.6\,\epsilon$. The dashed curve is the variance of $N$ per site, largest at half filling, where the coverage is also steepest. That is not a coincidence, as we will see below.}
\end{figure}

### The binomial distribution of $N$

The mean is only one number. The probability of finding exactly $N$ atoms adds up the probabilities of all states with $N$ atoms:

$$
P(N)=\frac{z^NQ_N}{\Xi}=\binom MN\frac{(zq)^N}{(1+zq)^M}=\binom MN\theta^N(1-\theta)^{M-N}. 
$$

This is a binomial distribution, as if each site were filled independently with probability $\theta$, which is exactly what is happening. It is worth separating three probabilities that are easy to mix up:

- one full microstate (a specific pattern *and* specific positions and momenta) has probability density $z^Ne^{-\beta E_s}/\Xi$;
- one occupancy pattern, after integrating over the motion, has probability $\theta^N(1-\theta)^{M-N}$;
- the event "$N$ atoms are inside" collects $\binom MN$ patterns, so $P(N)$ carries the binomial coefficient.

At half filling, every single pattern has probability $2^{-M}$, which vanishes exponentially as the solid grows. But the event $N=M/2$ collects $\binom{M}{M/2}$ of them, and by Stirling $\ln\binom{M}{M/2}\approx M\ln2$, so the count almost cancels the $2^{-M}$. A particular arrangement is essentially impossible; a particular count is not.

The binomial distribution has mean $M\theta$ and variance $M\theta(1-\theta)$:

\begin{side}{Math trick · sum of independent sites}
Write $N=\sum_i n_i$ with $n_i=1$ if site $i$ is filled. Each $n_i$ has mean $\theta$ and variance $\langle n_i^2\rangle-\theta^2=\theta-\theta^2$. For independent variables, means and variances add.
\end{side}

$$
\langle N\rangle=M\theta,\qquad\operatorname{Var}(N)=M\theta(1-\theta),\qquad\frac{\sigma_N}{\langle N\rangle}=\sqrt{\frac{1-\theta}{M\theta}}. 
$$

Two things follow. The relative fluctuation shrinks like $M^{-1/2}$, so a macroscopic solid has a sharp coverage. And at fixed $M$ it grows as $\theta\to0$: a nearly empty solid holds only a few atoms, and a few atoms come and go in large relative bursts.

### Number fluctuations set the response to $\mu$

Figure 6 hinted that the coverage rises fastest exactly where $N$ fluctuates most. Here is why, straight from the probabilities. Write the mean as a ratio of sums,

$$
\langle N\rangle=\frac{\sum_N N\,z^NQ_N}{\sum_N z^NQ_N}, 
$$

and differentiate with respect to $\mu$ at fixed $T$. Only $z^N=e^{\beta\mu N}$ depends on $\mu$, and $\partial z^N/\partial\mu=\beta N z^N$. The quotient rule gives

$$
\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_T=\beta\left[\frac{\sum N^2z^NQ_N}{\Xi}-\Big(\frac{\sum Nz^NQ_N}{\Xi}\Big)^2\right]=\beta\,\operatorname{Var}(N). 
$$

For our solid, $\beta M\theta(1-\theta)$, which matches the slope of the curve in Figure 6. The sign carries a stability statement. A variance cannot be negative, so $\langle N\rangle$ never decreases when the reservoir pushes harder. This is the statistical face of the stability condition $(\partial\mu/\partial N)_{T,V}>0$ (here also at fixed $M$): adding atoms to a stable system raises its chemical potential, so a solid that holds too many atoms pushes the extra ones back to the reservoir. If the slope were negative, an extra atom would invite still more, and the solid would run away from equilibrium instead of returning to it. The same fluctuation that makes $N$ noisy is what lets the solid respond to $\mu$.

\begin{side}{Math trick · slope of the isotherm}
From $\theta=zq/(1+zq)$, $d\theta=\theta(1-\theta)\,d\ln(zq)$. With $\ln(zq)=\beta\mu+\ln q$, $(\partial\theta/\partial\mu)_T=\beta\theta(1-\theta)$.
\end{side}

### The dilute limit and the Poisson distribution

For an ideal gas, the number of molecules in an open volume is Poisson distributed, with $\operatorname{Var}(N)=\langle N\rangle$. Our solid has $\operatorname{Var}(N)/\langle N\rangle=1-\theta$, always less than 1, because single occupancy forbids crowding: a filled site cannot take a second atom.

In the dilute limit, $\theta\ll1$, atoms almost never compete for a site, the exclusion becomes invisible, and $P(N)$ approaches the Poisson form. At fixed $0<\theta<1$ with $M\to\infty$, it does not: the distribution becomes a narrow Gaussian peak of relative width $\sqrt{(1-\theta)/M\theta}\to0$, but its variance stays a factor $1-\theta$ below the Poisson value (Figure 7). So a large solid has a sharp coverage, which is why thermodynamics can treat $N$ as a definite number, yet its fluctuations never become gas-like.

\begin{side}{Math trick · binomial to Poisson}
Let $M\to\infty$ and $\theta\to0$ with $\lambda=M\theta$ fixed. Then $\binom MN\theta^N\to\lambda^N/N!$ and $(1-\theta)^{M-N}\to e^{-\lambda}$, so

$P(N)\to\lambda^Ne^{-\lambda}/N!$.
\end{side}

\begin{side}{Math trick · why a Gaussian}
Expand $\ln P(N)$ to second order about its peak at $N^*=M\theta$, as for $p(E)$ in the canonical ensemble. Using Stirling, the second derivative is $-1/[M\theta(1-\theta)]$, so $P(N)\approx$ a Gaussian with variance $M\theta(1-\theta)$.
\end{side}

\begin{figure}{number-distribution}
\caption{$P(N)$ for $M=48$ sites. In the dilute case the binomial and the Poisson nearly coincide. At half filling the binomial is visibly narrower: its variance $M\theta(1-\theta)$ is half the Poisson value $M\theta$.}
\end{figure}

\next{That completes the story. The lab below lets you move the temperature, the chemical potential and the number of sites, and watch the coverage and the distribution of $N$ respond.}

\begin{lab}{Interactive lab}

## Interactive lab

All quantities are in reduced units: temperature $t=k_BT/\epsilon$, chemical potential $u=\mu/\epsilon$, and $\hbar\omega_0=0.02\,\epsilon$. Everything is computed from the formulas above.

\begin{figure}{lab}
\end{figure}

Try a dilute solid ($\mu$ low) and watch the binomial merge with the Poisson. Then raise $M$ at half filling: the distribution narrows relative to its mean, but it never becomes Poisson.
{: .note}

\end{lab}

## Summary of results

Each row lists the general result and the variables its derivatives hold fixed, next to what it gives for this solid.

| Quantity | General result | For this solid |
|---|---|---|
| One site | $q=\frac1{h^3}\int e^{-\beta\mathcal H}d^3r\,d^3p$ | $e^{\beta\epsilon}(k_BT/\hbar\omega_0)^3$ |
| Closed solid | $Q_N$, $A_N=-k_BT\ln Q_N$ | $\binom MNq^N$ |
| Open solid | $\Xi=\sum_Nz^NQ_N$, $\Phi=-k_BT\ln\Xi$ | $(1+zq)^M$ |
| Mean number | $\langle N\rangle=-(\partial\Phi/\partial\mu)_T$ | $M\,zq/(1+zq)$ |
| Number fluctuations | $\operatorname{Var}N=k_BT\,(\partial\langle N\rangle/\partial\mu)_T$ | $M\theta(1-\theta)$ |
| Closed-solid heat capacity | $C_{V,N}=(\partial\langle E\rangle_N/\partial T)_N$ | $3Nk_B$ |

The model is small enough to solve exactly, yet it carries the main ideas of equilibrium statistical mechanics: a partition function is a count of states, a reservoir sets the weights, independence turns sums into products, and every fluctuation is a response in disguise.
