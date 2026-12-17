---
layout: gallery-page
title: 'The virial theorem and molecular dynamics simulation'
description: 'scaling, the virial pressure, and a molecular dynamics simulation of a particle hitting the walls of its container, built step by step'
dek: 'One particle, one dimension, one family of potentials. The virial theorem shows where pressure comes from, and a molecular dynamics simulation measures that pressure.'
img: 'assets/img/gallery/virial-pressure-well.svg'
importance: 8
permalink: /gallery/virial-pressure-well/
head_title: 'The Virial Theorem'
head_description: 'One classical particle in the potential a|x|^n: scaling gives its energy and heat capacity, and the virial pressure shows that the force on the walls is k_BT times the density there. Then a molecular dynamics tutorial: velocity Verlet, walls, a Langevin thermostat and the estimators that measure temperature and pressure, with a simulation of the particle hitting the walls.'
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
| $f=-dU/dx$ | Force from the potential (not from the walls) |
| $v,\ K=\tfrac12mv^2$ | Velocity and kinetic energy of the particle |
| $\delta t,\ \gamma$ | Time step and friction coefficient of the simulation |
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

<!-- 
| $n$ | $\langle U\rangle$ | $C_V$ | Picture |
|---|---|---|---|
| 1 | $k_BT$ | $\tfrac32k_B$ | V-shaped well: softer, so the particle climbs further |
| 2 | $\tfrac12k_BT$ | $k_B$ | Harmonic oscillator: equipartition |
| $\infty$ | $0$ | $\tfrac12k_B$ | Hard box: kinetic energy only, as in an ideal gas |

\next{Now put the particle in a container, $-L/2<x<L/2$. What pressure does it exert?} -->

## The virial pressure

In the container the particle is in the canonical ensemble, so the probability of finding it within $dx$ of $x$ is $\rho(x)\,dx$, with the Boltzmann factor of its potential energy normalized over the container. In molecular simulation this density is written $\mathcal P(\mathbf r^N)=e^{-\beta U(\mathbf r^N)}/Z(N,V,\beta)$, where $\mathbf r^N$ holds the positions of all $N$ particles. Here $N=1$ in one dimension, so $\mathbf r^N$ is just $x$, the gradient $\nabla$ is $d/dx$, and $Z(N,V,\beta)$ is $Z_{\text{conf}}$, now integrated over the container only:

$$
Z_{\text{conf}}=\int_{-L/2}^{L/2}e^{-\beta a|x|^n}\,dx=\frac2n(\beta a)^{-1/n}\,\Gamma\!\left(\tfrac1n,\ \beta a(L/2)^n\right).
$$

\begin{result}
$$
\rho(x)=\frac{e^{-\beta a|x|^n}}{Z_{\text{conf}}}.
$$

This is the exact answer the simulation is checked against: the histogram of positions it visits should converge to $\rho(x)$, and its pressure to the value derived from $\rho$ below.
\end{result}

\begin{side}{Math trick · $Z_{\text{conf}}$ in closed form}
With $u=(\beta a)^{1/n}x$ as before and then $t=u^n$, the integral becomes a lower incomplete gamma function, $\Gamma(s,y)=\int_0^y t^{s-1}e^{-t}\,dt$, with $s=1/n$ and $y=\beta a(L/2)^n$.
\end{side}

For one particle in one dimension, the virial theorem (the time average of $d(xp)/dt$ vanishes for bounded motion) gives the pressure through the virial expression

$$
PL=k_BT+\langle xf\rangle,
$$

where $f=-dU/dx$ is the force from the potential.
<!-- 
\begin{side}{Where it comes from · the virial}
The particle stays in a bounded region, so $xp$ stays bounded and the time average of $\frac{d}{dt}(xp)=mv^2+x(f+f_w)$ is zero. Here $f_w$ is the force from the walls. It acts only at $x=\pm L/2$ and points inward, so $\langle xf_w\rangle=-PL$, with $P$ the average force on one wall. With $\langle mv^2\rangle=k_BT$ this gives $PL=k_BT+\langle xf\rangle$.
\end{side} -->

The average $\langle xf\rangle$ follows from $\rho$. Since $\rho\propto e^{-\beta U}$, its slope is $d\rho/dx=-\beta U'\rho=\beta f\rho$, so $f\rho=k_BT\,d\rho/dx$ and

$$
\langle xf\rangle=\int_{-L/2}^{L/2}xf\rho\,dx=k_BT\int_{-L/2}^{L/2}x\,\frac{d\rho}{dx}\,dx.
$$

Integrate by parts:

$$
\int_{-L/2}^{L/2}x\,\frac{d\rho}{dx}\,dx=\Big[x\rho\Big]_{-L/2}^{L/2}-\int_{-L/2}^{L/2}\rho\,dx= L \rho_w -1.
$$

The last integral is 1 because $\rho$ is normalized. In the boundary term, $\rho_w=\rho(\pm L/2)$ is the density at the walls, the same at both since $\rho$ is symmetric. Then $\langle xf\rangle=k_BT\,L\rho_w-k_BT$, and the virial expression gives

\begin{result}
$$
P=k_BT\,\rho_w.
$$

**The boundary term is the pressure**: the force on a wall is $k_BT$ times the density of the particle in contact with it.
\end{result}

The kinetic term $k_BT$ pushes outward and the virial term pulls inward. The walls supply whatever is left over. When the potential confines the particle by itself, $\rho_w=0$ and $P=0$.

As an extreme case, $n\to\infty$, the well becomes a box with hard walls at $|x|=1$. If we take these
as the container ($L=2$), the particle is free inside, $f=0$, and $\rho= 1/L$ is uniform, so
$$
P=\frac{k_BT}{L},
$$

which is the ideal-gas law. All of the pressure now comes from the boundary term. 


## Molecular dynamics simulation

The potential $U(x)$ is simple enough to compute the pressure analytically with the virial theorem. When the potential is complicated, we need simulation to measure it instead: it follows the particle in time and averages what it sees. Here we conduct a full molecular dynamics (MD) simulation of the single particle and approximate its pressure.

\begin{figure}{md-loop}
\caption{The structure of an MD program. Each box is one step, numbered by the section that explains it; the five in the dashed frame repeat every time step.}
\end{figure}

### Initialize

Start the particle at the bottom of the well, $x(0)=0$, where the force vanishes. Draw its velocity from the Maxwell distribution at the target temperature,

$$
v(0)=\sqrt{\frac{k_BT}{m}}\,R,
$$

where $R$ is a standard normal random number.

\begin{side}{Recall · the Maxwell distribution}
In the canonical ensemble the velocity follows the Maxwell distribution, the Boltzmann factor of the kinetic energy:

$$\mathcal P(v)=\sqrt{\frac{m}{2\pi k_BT}}\,e^{-mv^2/2k_BT}.$$

In one dimension this is a Gaussian with mean 0 and variance $k_BT/m$, hence the $\sqrt{k_BT/m}$ above. Drawing from it is the standard way MD programs assign initial velocities; with many particles they then remove the net momentum and rescale to hit $T$ exactly.
\end{side}

### Compute the force

In MD the potential is called the force field, and it is the whole model: everything about the system is in $U(\mathbf r^N)=a|x|^n$. Its negative gradient is the force on the particle,

$$
f(t)=-\nabla U(\mathbf r^N(t))=-na|x|^{n-1}\operatorname{sgn}x.
$$

<!-- 
\begin{side}{Check · the hard box}
As $n\to\infty$, $f=0$ everywhere inside $|x|<1$. The program then computes no force at all, and the walls in the next steps do all the work.
\end{side} -->

### Propagate: velocity Verlet

Newton's equations of motion,

$$
\frac{dp}{dt}=-\nabla U(\mathbf r^N),\qquad m\frac{dx}{dt}=p,
$$

are integrated in small steps $\delta t$. A Taylor expansion in time gives the new position,

$$
x(t+\delta t)=x(t)+v(t)\,\delta t+\frac{f(t)}{2m}\delta t^2+\mathcal O(\delta t^3).
$$

How the velocity is updated decides whether the algorithm is good or bad. The obvious update, forward Euler,

$$
v(t+\delta t)=v(t)+\frac{f(t)}{m}\delta t,
$$

uses only the force at the start of the step, and its energy keeps growing. Velocity Verlet averages the forces at both ends of the step,

$$
v(t+\delta t)=v(t)+\frac{f(t+\delta t)+f(t)}{2m}\delta t.
$$

A program carries it out in four lines, so that the force is computed only once per step:

$$
\begin{aligned}
x(t+\delta t)&\leftarrow x(t)+v(t)\,\delta t+\frac{f(t)}{2m}\delta t^2\\
v^*(t+\delta t)&\leftarrow v(t)+\frac{f(t)}{2m}\delta t\\
f(t+\delta t)&=-\nabla U(\mathbf r^N(t+\delta t))\\
v(t+\delta t)&\leftarrow v^*(t+\delta t)+\frac{f(t+\delta t)}{2m}\delta t
\end{aligned}
$$

Update the position, update the velocity halfway with the old force, compute the new force at the new position, and finish the velocity with it. The first line is the same as $x(t+\delta t)=x(t)+v^*(t+\delta t)\,\delta t$, so $v^*$ is the velocity the particle moves with during the step.

<!-- \begin{side}{Recall · integrators}
An integrator is a rule for stepping the equations of motion forward by $\delta t$. Forward Euler, Verlet, leapfrog and velocity Verlet are all such rules; velocity Verlet is the most common in MD. It is time reversible (run with $-\delta t$, it retraces its path) and symplectic (it preserves phase-space volume, as the exact motion does), so its energy error stays bounded over long runs instead of drifting.
\end{side} -->

### The bouncing walls

A wall is a rule applied right after the position update. If the particle has crossed $x=L/2$, put it back by reflection and reverse its velocity:

$$
x\leftarrow L-x,\qquad v^*\leftarrow-v^*.
$$

The wall at $x=-L/2$ works the same way, with $x\leftarrow-L-x$. Each reflection gives the wall the momentum $2m|v^*|$.

### Langevin thermostat

Velocity Verlet alone keeps the energy $K+U$ constant: it samples the microcanonical ($NVE$) ensemble. For one particle in one dimension that is not enough. At fixed energy it shuttles between the same two turning points forever, so it never samples the canonical distribution. We fix this with the Langevin thermostat, which adds friction and random kicks to the equation of motion:

$$
\frac{dp}{dt}=-\nabla U(\mathbf r^N)-\frac{\gamma}{m}p+\sqrt{2\gamma k_BT}\,R(t),
$$

where $R(t)$ is white noise that adds randomness to the particle motion. The friction coefficient $\gamma$ is a parameter that needs to be tuned. 
Too little friction and the particle takes long to forget its energy; too much and it crawls, so it explores the well slowly. 


<!-- The lab uses $\gamma=0.5$ with $m=1$: the velocity is forgotten in about $m/\gamma=2$, half a period of the harmonic well. -->

Velocity Verlet takes care of $-\nabla U$; after it, one more line applies the friction and the kicks. That part of the equation can be solved exactly over a step:

$$
v(t+\delta t)\leftarrow e^{-\gamma\delta t/m}\,v(t+\delta t)+\sqrt{\frac{k_BT}{m}\left(1-e^{-2\gamma\delta t/m}\right)}\,R,
$$

with a new standard normal number $R$ at every step. Integrated over one step, the white noise $R(t)$ becomes a Gaussian random number, which is why the same letter appears.
<!-- 
\begin{side}{Why it works · fluctuation and dissipation}
The friction removes kinetic energy and the kicks add it back. Their sizes are tied together: if $v$ has the Maxwell variance $k_BT/m$ before the line above, it has $e^{-2\gamma\delta t/m}\,\frac{k_BT}{m}+\left(1-e^{-2\gamma\delta t/m}\right)\frac{k_BT}{m}=\frac{k_BT}{m}$ after it. With this pairing the particle samples the canonical distribution, $\rho\propto e^{-\beta U}$.
\end{side} -->

### Compute properties

An estimator is a quantity computed from the current state whose average is the property you want. From the kinetic energy $K(t)=\tfrac12mv(t)^2$, the temperature estimator is

$$
T(t)=\frac{2K(t)}{k_Bn_{\text{DOF}}},\qquad n_{\text{DOF}}=1.
$$

<!-- \begin{side}{Recall · instantaneous temperature}
$T(t)$ is not the temperature of the bath. It is computed from one velocity, so it jumps from step to step: for one particle it has mean $T$ and standard deviation $\sqrt2\,T$. Only its time average is the temperature.
\end{side} -->

The virial estimator of the pressure, written in three dimensions as $P(t)=\frac1{3V}\left[2K(t)+\sum_i\mathbf f_i(t)\cdot\mathbf r_i(t)\right]$, becomes in one dimension, with the length $L$ as the volume,

$$
P(t)=\frac1L\left[2K(t)+x(t)f(t)\right],
$$

where $f$ is the force from the potential only. Its average is the virial expression from before: $\langle2K\rangle=k_BT$, so $\langle P\rangle L=k_BT+\langle xf\rangle$. 

<!-- The other estimator counts momentum at the walls. With $J$ the momentum given to both walls up to time $t$, the force on one wall, averaged over time, is

$$
\bar P(t)=\frac{J}{2t}.
$$

\begin{side}{Check · units}
In one dimension the "area" of a wall is a point, so pressure is a force: $k_BT/L$, $k_BT\rho_w$ and $J/2t$ all have units of energy per length.
\end{side} -->

<!-- The wall count measures the boundary term directly. -->

MD gives time averages. Sampled every step, a run of $M$ steps gives

$$
\bar{\mathcal X}=\lim_{t\to\infty}\frac1t\int_0^t d\tau\,\mathcal X(\mathbf r^N(\tau))\approx\frac1M\sum_{k=1}^{M}\mathcal X\big(x(k\,\delta t)\big),
$$

and the thermostat makes them equal to the ensemble averages $\langle\mathcal X\rangle$: with it the motion is ergodic, visiting every state with its canonical probability over a long run. Successive steps are strongly correlated: the particle forgets its velocity only after a time of about $m/\gamma$, so the error falls like one over the square root of the number of such stretches, not of $M$.
<!-- 
\begin{side}{Check · how long to run}
Six runs of the program below, $10^7$ steps each ($t=2\times10^4$, about $10^4$ times $m/\gamma$), gave $T$ within 1.5% of 1 and $\bar P$ within 1.5% of the exact $k_BT\rho_w=0.652$; their mean was 0.654. A run ten times shorter should scatter about $\sqrt{10}\approx3$ times as much.
\end{side} -->

<!-- 
### The whole program

Put together, the loop is about thirty lines of Python. It uses the units of the lab, $m=k_BT=a=1$, with $n=2$ and walls at $\pm0.6$.

<details class="code" open markdown="1">
<summary>Python code</summary>

```python
import math, random

# Model and units: m = k_B T = a = 1, U(x) = a|x|^n, walls at x = ±L/2
m, kT, a, n, L = 1.0, 1.0, 1.0, 2, 1.2
dt, gamma, steps = 0.002, 0.5, 1_000_000

def force(x):                        # f = -dU/dx
    return -n * a * abs(x) ** (n - 1) * math.copysign(1.0, x)

# Initialize: bottom of the well, velocity from the Maxwell distribution
x = 0.0
v = math.sqrt(kT / m) * random.gauss(0, 1)
f = force(x)
c = math.exp(-gamma * dt / m)
J = sum_2K = sum_xf = 0.0

for k in range(steps):
    # Velocity Verlet: position, partial velocity update
    v_star = v + f / (2 * m) * dt
    x = x + v_star * dt               # = x + v dt + f dt^2 / 2m
    # Walls: reflect, and add the momentum given to the wall
    if abs(x) > L / 2:
        x = math.copysign(L, x) - x
        v_star = -v_star
        J += 2 * m * abs(v_star)
    # New force, complete the velocity update
    f = force(x)
    v = v_star + f / (2 * m) * dt
    # Langevin thermostat: friction and random kick over dt
    v = c * v + math.sqrt(kT / m * (1 - c * c)) * random.gauss(0, 1)
    # Estimators
    sum_2K += m * v * v
    sum_xf += x * f

t = steps * dt
print("T          =", sum_2K / steps)            # k_B = 1, n_DOF = 1
print("P (walls)  =", J / (2 * t))
print("P (virial) =", (sum_2K + sum_xf) / steps / L)
```

</details>

It runs in about a second and prints a temperature near 1 and two pressures near the exact $k_BT\rho_w=0.652$. For the hard box, drop the force and set the walls at $\pm1$.

\next{Watch the particle hit the walls.} -->



\begin{lab}{Simulation}

## Simulation
<!-- 
\begin{side}{How it moves}
The program above, step for step: velocity Verlet, reflecting walls and the Langevin line, with $\delta t=0.002$ and $\gamma=0.5$. Turn the thermostat off and only velocity Verlet is left: an $NVE$ run.
\end{side}

\begin{side}{How P is measured · the virial estimator}
The time average of $P(t)=\frac1L\left[2K(t)+x(t)f(t)\right]$, accumulated every step. It should settle on the exact $k_BT\rho_w$.
\end{side} -->

The particle exchanges energy with a heat bath at temperature $T$. Pick an exponent and move the walls; the presets jump to the three cases above. Table~\ref{lab-params} lists the parameters.

\begin{figure}{lab}
\end{figure}

Each red number is the momentum $2m|v^*|$ a wall receives. At 20×, only some hits are shown. In the bottom panel, the running time average of the virial estimator (solid) settles onto the ensemble average (dashed): following one particle for long enough gives the same answer as averaging over the canonical ensemble. Turn the thermostat off and it no longer does: at fixed energy the particle shuttles between the same two turning points, so the histogram misses $\rho(x)$ and the pressure depends on the starting velocity, not on $T$.
{: .note}

\begin{table}{lab-params}
\caption{Parameters of the lab.}
| Parameter | Value |
|---|---|
| Units | $m=k_BT=a=1$ |
| Time step $\delta t$ | 0.002 |
| Friction coefficient $\gamma$ | 0.5 |
| Initial state | $x(0)=0$, $v(0)$ drawn from the Maxwell distribution |
| Exponent $n$ | 1, 2, 8 or $\infty$ (hard box with walls at $\pm1$) |
| Wall position $L/2$ | 0.3 to 3 |
\end{table}

\end{lab}

## Takeaways

- Scaling alone gives $\langle U\rangle=k_BT/n$ and $C_V=k_B(\tfrac12+\tfrac1n)$, without evaluating an integral.
- The virial and the walls share the pressure: $PL=k_BT+\langle xf\rangle$, and what the potential does not hold back, the walls must, $P=k_BT\rho_w$.
- An MD program is one loop: compute the force, take a velocity Verlet step, apply the boundaries and the thermostat, and accumulate estimators such as $T(t)=2K/k_Bn_{\text{DOF}}$ and $P(t)=[2K+xf]/L$. One particle in one dimension needs the thermostat: at fixed energy it never samples the canonical ensemble.
- Pressure is the force a system exerts on whatever is not included in $f$. A particle confined entirely by its potential exerts no pressure; the same particle in a box exerts the ideal-gas pressure.
