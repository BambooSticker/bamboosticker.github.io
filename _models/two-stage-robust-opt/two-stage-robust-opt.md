---
layout: gallery-page
title: 'Two-stage robust optimization'
description: 'column-and-constraint generation for a robust location–transportation problem'
dek: 'A reproduction of the column-and-constraint generation (C&amp;CG) algorithm of <a href="https://doi.org/10.1016/j.orl.2013.05.003">Zeng and Zhao (2013)</a> for two-stage <a href="https://en.wikipedia.org/wiki/Robust_optimization">robust optimization</a>, applied to their location–transportation problem.'
img: 'assets/img/gallery/two_stage_robust_opt.jpg'
importance: 2
github: 'https://github.com/BambooSticker/Model-Gallery/blob/main/two_stage_robust_opt.ipynb'
permalink: /gallery/two-stage-robust-opt/
head_title: 'Two-Stage Robust Optimization'
head_description: 'A reproduction of the column-and-constraint generation algorithm of Zeng and Zhao (2013) for two-stage robust optimization, with an interactive plot of the uncertainty set.'
source: 'The algorithm and the case study are from Zeng and Zhao (2013).'
outline: false
shared_style: false
---

## The problem

We decide which facilities to open and how much capacity to install before customer demand is known. Once the demand is realized, we ship from the facilities to the customers at the lowest cost. The first-stage decision should minimize the total cost under the worst demand in an uncertainty <span class="nb">set $\mathcal D$.</span>

\begin{problem}
$$
\min_{(y,z)\in\mathcal S_y}\ \sum_{i\in\mathcal I}f_iy_i+\sum_{i\in\mathcal I}a_iz_i+\underbrace{\max_{d\in\mathcal D}\ \min_{x\in\mathcal S_x(d;\,y,z)}\ \sum_{i\in\mathcal I}\sum_{j\in\mathcal J}c_{ij}x_{ij}}_{\text{worst-case recourse cost}} 
$$
\end{problem}

The case study has three facility sites and three customers, with the data of Zeng and Zhao (2013).

<div class="tbl">
   <table class="sym">
    <thead><tr><th>Symbol</th><th>Meaning</th><th>Case study</th></tr></thead>
    <tbody>
     <tr><td>\(i\in\mathcal I\)</td><td>Facility sites</td><td>\(\{1,2,3\}\)</td></tr>
     <tr><td>\(j\in\mathcal J\)</td><td>Customers</td><td>\(\{1,2,3\}\)</td></tr>
     <tr><td>\(f_i\)</td><td>Fixed cost of opening site \(i\)</td><td>\((400,\,414,\,326)\)</td></tr>
     <tr><td>\(a_i\)</td><td>Unit cost of installing capacity</td><td>\((18,\,25,\,20)\)</td></tr>
     <tr><td>\(K_i\)</td><td>Maximum capacity at site \(i\)</td><td>\(800\) for all \(i\)</td></tr>
     <tr><td>\(c_{ij}\)</td><td>Unit transportation cost, site \(i\) to customer \(j\)</td><td>\(\begin{pmatrix}22&33&24\\33&23&30\\20&25&27\end{pmatrix}\)</td></tr>
     <tr><td>\(\bar d_j\)</td><td>Nominal demand</td><td>\((206,\,274,\,220)\)</td></tr>
     <tr><td>\(\tilde d_j\)</td><td>Maximum increase in demand</td><td>\((40,\,40,\,40)\)</td></tr>
     <tr><td>\(\Gamma_1,\Gamma_2\)</td><td>Uncertainty budgets</td><td>\(1.8,\ 1.2\)</td></tr>
     <tr class="sep"><td>\(y_i\in\{0,1\}\)</td><td>First stage: open site \(i\) or not</td><td></td></tr>
     <tr><td>\(z_i\ge0\)</td><td>First stage: capacity installed at site \(i\)</td><td></td></tr>
     <tr><td>\(x_{ij}\ge0\)</td><td>Second stage: quantity shipped from \(i\) to \(j\)</td><td></td></tr>
    </tbody>
   </table>
  </div>

## Feasible sets

**Uncertainty set.** Each demand can rise above its nominal value, and the budgets $\Gamma_1$ and $\Gamma_2$ limit how much the demands can rise together:

$$
\mathcal D=\Big\{d\in\mathbb R^3_+:\ \begin{aligned}&d_j=\bar d_j+g_j\tilde d_j,\quad 0\le g_j\le1\quad\forall j,\\ &g_1+g_2+g_3\le\Gamma_1,\quad g_1+g_2\le\Gamma_2\end{aligned}\Big\}. 
$$

With three customers, $\mathcal D$ is a polyhedron that we can draw in three dimensions. Its faces follow from the limits on $g$. For example, $g_1+g_2+g_3\le1.8$ gives

$$
\begin{aligned} d_1+d_2+d_3&=(206+40g_1)+(274+40g_2)+(220+40g_3)\\ &=700+40\,(g_1+g_2+g_3)\\ &\le700+40\cdot1.8=772. \end{aligned} 
$$

**First stage.** Capacity can be installed only at open sites. The total capacity must also cover the largest total demand in $\mathcal D$, which is the 772 we just found:

$$
\mathcal S_y=\Big\{(y,z)\in\{0,1\}^3\times\mathbb R^3_+:\ z_i\le K_iy_i\ \ \forall i,\quad \sum_{i}z_i\ge\max_{d\in\mathcal D}\sum_jd_j\Big\}. 
$$

The last constraint gives **relatively complete recourse**: every first-stage decision in $\mathcal S_y$ has a feasible shipping plan for every $d\in\mathcal D$.

**Second stage.** For a realized demand $d$, shipments respect the installed capacities and meet the demand:

$$
\mathcal S_x(d;y,z)=\Big\{x\in\mathbb R^{3\times3}_+:\ \sum_jx_{ij}\le z_i\ \ \forall i,\quad \sum_ix_{ij}\ge d_j\ \ \forall j\Big\}. 
$$

## Master problem

The original problem has three nested levels, min–max–min, which a solver cannot handle directly. We rewrite it as a single minimization with finitely many constraints, one step at a time.

### <span class="n">1</span>Name the recourse cost

For a fixed first-stage decision and a fixed demand, let $\phi$ be the cost of the best shipping plan:

$$
\phi(d;y,z)=\min_{x\in\mathcal S_x(d;\,y,z)}\ \sum_{i,j}c_{ij}x_{ij}. 
$$

The original problem is then

$$
\min_{(y,z)\in\mathcal S_y}\ \sum_if_iy_i+\sum_ia_iz_i+\max_{d\in\mathcal D}\ \phi(d;y,z). 
$$

### <span class="n">2</span>Replace the max with an upper bound

A number $\eta$ is at least as large as the maximum exactly when it is at least as large as every value:

$$
\eta\ge\max_{d\in\mathcal D}\phi(d;y,z)\quad\Longleftrightarrow\quad\eta\ge\phi(d;y,z)\ \ \forall\,d\in\mathcal D. 
$$

The maximum itself is the smallest such number, so the max operator becomes a minimization over $\eta$:

$$
\max_{d\in\mathcal D}\phi(d;y,z)=\min_{\eta}\ \big\{\eta:\ \eta\ge\phi(d;y,z)\ \ \forall\,d\in\mathcal D\big\}. 
$$

This is the **epigraph** form, and $\eta$ is the epigraph variable.

### <span class="n">3</span>Merge the two minimizations

Now the outer problem minimizes over $(y,z)$ and the inner one over $\eta$. Two nested minimizations are one joint minimization:

$$
\begin{aligned} \min_{(y,z)\in\mathcal S_y,\,\eta}\quad&\sum_if_iy_i+\sum_ia_iz_i+\eta\\ \text{s.t.}\quad&\eta\ge\min_{x\in\mathcal S_x(d;\,y,z)}\sum_{i,j}c_{ij}x_{ij}\quad\forall\,d\in\mathcal D. \end{aligned} 
$$

Nothing is lost here. The objective pushes $\eta$ down until it touches the largest recourse cost, so at the optimum $\eta$ equals the worst case.

### <span class="n">4</span>Drop the inner min

Each constraint still contains a minimization over $x$. The cheapest shipping plan costs at most $\eta$ exactly when some feasible plan does:

$$
\eta\ge\min_{x\in\mathcal S_x(d;\,y,z)}\sum_{i,j}c_{ij}x_{ij}\quad\Longleftrightarrow\quad\exists\,x\in\mathcal S_x(d;y,z):\ \eta\ge\sum_{i,j}c_{ij}x_{ij}. 
$$

So we can remove the min and let the master problem choose $x$ itself, with a separate plan for each demand, because the shipments are decided after the demand is known.

\begin{result}
The two operators turn into different things. The **max** over $d$ becomes <strong>“for all $d$”</strong>, which adds constraints. The **min** over $x$ becomes <strong>“there exists an $x$”</strong>, which adds variables.
\end{result}

### <span class="n">5</span>Keep only the extreme points

The constraint must still hold for infinitely many $d\in\mathcal D$, but a worst-case demand always lies at an extreme point of the polytope $\mathcal D$, so the infinite domain reduces to a finite set of vertices. The master problem starts with a few of them, $d^1,\dots,d^k$, each with its own plan $x^l$:

$$
\begin{aligned} \min_{(y,z)\in\mathcal S_y,\,\eta,\,x}\quad&\sum_if_iy_i+\sum_ia_iz_i+\eta\\ \text{s.t.}\quad&\eta\ge\sum_{i,j}c_{ij}x^l_{ij},\quad x^l\in\mathcal S_x(d^l;y,z)\quad\forall\,l=1,\dots,k. \end{aligned} 
$$

This is the master problem. It leaves out some of the extreme points, so its optimal value is a lower bound. The list grows one extreme point at a time: in each iteration, the subproblem finds the worst extreme point for the current decision, and we append it to the master problem.

## Subproblem

For the first-stage decision $(\hat y,\hat z)$ from the master problem, the subproblem finds the demand with the highest recourse cost. This demand is an extreme point of $\mathcal D$, so each subproblem gives one vertex:

$$
\mathcal Q(\hat z)=\max_{d\in\mathcal D}\ \min_{x\in\mathcal S_x(d;\,\hat y,\hat z)}\ \sum_{i,j}c_{ij}x_{ij}. 
$$

The inner problem is linear, so we can replace it with its optimality (KKT) conditions, where $\pi_i$ and $\lambda_j$ are the duals of the capacity and demand constraints:

$$
\begin{aligned} \max_{d,\,x,\,\pi,\,\lambda}\quad&\sum_{i,j}c_{ij}x_{ij}\\ \text{s.t.}\quad&d\in\mathcal D,\quad x\in\mathcal S_x(d;\hat y,\hat z),\\ &\lambda_j-\pi_i\le c_{ij},\quad \pi_i,\lambda_j\ge0&&\forall i,j,\\ &x_{ij}\,(c_{ij}-\lambda_j+\pi_i)=0&&\forall i,j,\\ &\textstyle\lambda_j\,\big(\sum_ix_{ij}-d_j\big)=0&&\forall j,\\ &\textstyle\pi_i\,\big(\hat z_i-\sum_jx_{ij}\big)=0&&\forall i. \end{aligned} 
$$

Each product is then linearized with a binary variable and a big-$M$ constant. For the first one, with $\alpha_{ij}\in\{0,1\}$,

$$
x_{ij}\le M\alpha_{ij},\qquad c_{ij}-\lambda_j+\pi_i\le M(1-\alpha_{ij}), 
$$

which makes the subproblem a mixed-integer linear program. The first-stage cost of $(\hat y,\hat z)$ plus $\mathcal Q(\hat z)$ is the true worst-case cost of that decision, so it is an upper bound. The original paper and its supplementary material give more details on both formulations.

## Column-and-constraint generation

Start with the nominal demand as the only scenario, $d^1=\bar d$, which is itself an extreme point of $\mathcal D$ (all $g_j=0$), and repeat:

### <span class="n">1</span>Solve the master problem

This gives a candidate first-stage decision and the lower bound.

### <span class="n">2</span>Solve the subproblem

This gives one extreme point, the worst demand for that decision. Update the upper bound if the new one is lower.

### <span class="n">3</span>Compare the bounds

If they are equal (within $10^{-4}$), stop. Otherwise, append this extreme point to the master problem as the new scenario $d^{k+1}$, with its own variables $x^{k+1}$ (the columns) and constraints, and return to step 1. The master problem grows by one extreme point per iteration. There are finitely many extreme points, so this ends after finitely many iterations.

\begin{lab}{Solution of the case study}

## The case study converges in two iterations

Choose an iteration to see which demand the subproblem finds. Drag the polyhedron or use the slider to turn it.

\begin{figure}{lab}
\end{figure}

|  | Iteration 1 | Iteration 2 |
|---|---|---|
| Open facilities | 1 and 3 | 1 and 3 |
| Capacities $\hat z$ | (292, 0, 480) | (458, 0, 314) |
| First-stage cost | 15,582 | 15,250 |
| Estimate $\eta$ | 16,250 | 18,430 |
| **Lower bound** | **31,832** | **33,680** |
| Worst demand | (206, 314, 252) | (206, 314, 252) |
| Worst-case recourse cost $\mathcal Q(\hat z)$ | 18,098 | 18,430 |
| **Upper bound** | **33,680** | **33,680** |
{: .res}

The optimal capacities are not unique: other splits of the 772 units between facilities 1 and 3 give the same optimal value. Both splits in the table have a worst-case total cost of 33,680, so the first decision is already optimal, and the second iteration proves it.
{: .note}

\end{lab}

## Takeaways

1. **C&amp;CG is extremely efficient for two-stage robust optimization.** In this case study, it converges in only two iterations.
1. **C&amp;CG exploits a key property of polyhedral uncertainty sets: a worst case always lies at one of the extreme points.** The algorithm solves the master problem for a candidate first-stage decision, passes it to the subproblem to identify a worst-case extreme point, and adds this realization back to the master problem. It continues until the optimality gap reaches zero, which means the worst realization has been found.

One beautiful thing about linear problems is that we can turn an infinite, continuous search into a finite search over extreme points, as the simplex algorithm already does.

## Reference

Zeng, B., &amp; Zhao, L. (2013). Solving two-stage robust optimization problems using a column-and-constraint generation method. *Operations Research Letters*, 41(5), 457–461. <a href="https://doi.org/10.1016/j.orl.2013.05.003">https://doi.org/10.1016/j.orl.2013.05.003</a>
