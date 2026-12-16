---
layout: gallery-page
title: 'Benders decomposition for MPC'
description: 'a one-dimensional, one-step MPC solved by generalized Benders decomposition'
dek: 'A one-dimensional, one-step <a href="https://en.wikipedia.org/wiki/Model_predictive_control">model predictive control</a> problem that shows how generalized <a href="https://en.wikipedia.org/wiki/Benders_decomposition">Benders decomposition</a> works when the complicating variable is continuous.'
img: 'assets/img/gallery/benders_mpc.jpg'
importance: 1
github: 'https://github.com/BambooSticker/Model-Gallery/blob/main/benders_mpc.ipynb'
permalink: /gallery/benders-mpc/
head_title: 'Benders Decomposition for MPC'
head_description: 'A one-dimensional, one-step model predictive control problem solved by generalized Benders decomposition, with interactive plots of the cuts.'
outline: false
shared_style: false
---

## The problem

\begin{problem}
$$
\begin{aligned} \mathcal P(x):=\min_{u,\,x^+}\quad & Q\big[(x^+-x_s)^2+(x-x_s)^2\big]+R\,u^2\\ \text{s.t.}\quad & x^+=Ax+Bu,\\ & u\in\mathbb R,\quad x^+\in\mathbb R. \end{aligned} 
$$
\end{problem}

Given the current state $x$, we choose the control input $u$ that moves the next state $x^+$ toward the setpoint $x_s$ without using too much input. The term in $x$ is a constant, because $x$ is known. The example uses $Q=R=1$, $A=3$, $B=2.5$, $x=0.5$ and $x_s=0.2$.

The input $u$ is the complicating variable: once it is fixed, only the dynamics are left to evaluate. Benders decomposition keeps $u$ in a master problem and moves the dynamics and the state cost to a subproblem.

## Master problem

The master problem determines the control input $u$ and approximates its effect on the dynamic system. The calculated input is then evaluated in the subproblem.

$$
\begin{aligned} \min_{u,\,\eta}\quad & R\,u^2+\eta\\ \text{s.t.}\quad & \eta\ge\mathcal S(u^l)+\lambda^l\,(u-u^l)\quad\forall\,l\in\mathcal L,\\ & u\in\mathbb R,\quad \eta\in\mathbb R_+. \end{aligned} 
$$

The variable $\eta$ stands in for the state cost $\mathcal S(u)$. Each constraint is a Benders cut built at an earlier input $u^l$, and $\mathcal L$ collects the cuts found so far.

## Subproblem

The subproblem evaluates the effect of the given control input $u$.

$$
\begin{aligned} \mathcal S(u)=\min_{\bar u,\,x^+}\quad & Q\big[(x^+-x_s)^2+(x-x_s)^2\big]\\ \text{s.t.}\quad & x^+=Ax+B\bar u,\\ & \bar u=u\;:\;\lambda,\\ & \bar u\in\mathbb R,\quad x^+\in\mathbb R. \end{aligned} 
$$

The dual $\lambda$ of the constraint that fixes the input is the slope of $\mathcal S$ at $u$. Together with the value $\mathcal S(u)$, it is all a cut needs.

## The value function

For this problem, $\mathcal S(u)$ is just a quadratic function:

$$
\begin{aligned} \mathcal S(u)&=Q\,(Ax+Bu-x_s)^2+Q\,(x-x_s)^2,\\ \lambda=\mathcal S'(u)&=2QB\,(Ax+Bu-x_s). \end{aligned} 
$$

\begin{figure}{value-function}
\caption{The value function and the full objective. The dot marks the optimal input $u^*\approx-0.448$.}
\end{figure}

The master problem does not see this curve. It has to learn it from the cuts, and because $\mathcal S$ is convex, every cut is a tangent line that stays below it.

## Generalized Benders decomposition

Each iteration $l$ has three steps.

### <span class="n">1</span>Solve the master problem

This gives the next input $u^l$. In the first iteration, we can also skip this step and supply a starting input.

### <span class="n">2</span>Solve the subproblem

Fix $u=u^l$, and record the cost $\mathcal S(u^l)$ and the dual $\lambda^l$.

### <span class="n">3</span>Add the Benders cut

Add $\eta\ge\mathcal S(u^l)+\lambda^l(u-u^l)$ to the master problem, and return to step 1.

\begin{lab}[wide]{Benders iterations with and without initialization}

## Eight iterations, with and without initialization

Without initialization, the first master problem has no cuts, so it returns $u^1=0$, the cheapest input. With initialization, we set the first input to $u^1=-0.45$, close to the optimum. Move the sliders to step through the iterations or to try another starting input.

\begin{figure}{lab}
\end{figure}

Figure 2. The cuts added so far, and the piecewise affine approximation they form. The approximation is what the master problem uses in place of $\mathcal S(u)$: at each $u$, the largest of the cuts and zero. The dotted line marks $u^*$.
{: .note}

\begin{figure}{lab-table}
\end{figure}

\end{lab}

## Conclusions

1. **Generalized Benders decomposition converges much faster with a proper warm start.** After eight iterations, the run that starts from $u^1=-0.45$ is within 0.0001 of $u^*$, and the run without initialization is within 0.002.
1. **We don't need a very tight approximation to obtain the optimal solution, if the starting point is good.** The warm-started cuts follow $\mathcal S(u)$ only near $u^*$ and lie far below it elsewhere. Without initialization, the approximation is tighter over the whole range, but the solution is less accurate.
