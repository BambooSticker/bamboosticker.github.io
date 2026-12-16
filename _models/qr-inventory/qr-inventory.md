---
layout: gallery-page
title: '(Q, R) inventory control'
description: 'fixed-point solution of the continuous-review (Q, R) inventory model'
dek: 'The classical continuous-review <a href="https://en.wikipedia.org/wiki/(Q,r)_model">(Q, R) inventory model</a>, solved by a fixed-point iteration between the order quantity \(Q\) and the reorder point \(R\).'
img: 'assets/img/gallery/qr_inventory.jpg'
importance: 5
github: 'https://github.com/BambooSticker/Model-Gallery/blob/main/QR_inventory.ipynb'
permalink: /gallery/qr-inventory/
head_title: '(Q, R) Inventory Control'
head_description: 'The classical continuous-review (Q, R) inventory model, solved by a fixed-point iteration between the order quantity and the reorder point.'
outline: false
shared_style: false
---

## The problem

We watch the inventory level continuously. When it falls to the reorder point $R$, we order $Q$ units, which arrive after a lead time. A large $Q$ or $R$ is expensive to hold, and a small one means frequent orders or stockouts. We want the pair with the lowest average annual cost.

The model assumes that

- the inventory level is known at all times,
- demand is random but stationary, and the demand over the lead time is normally distributed,
- there is a positive lead time,
- unmet demand is backlogged.

<div class="tbl">
   <table class="sym">
    <thead><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr></thead>
    <tbody>
     <tr><td>\(\lambda\)</td><td>Demand rate, per year</td><td>\(200\)</td></tr>
     <tr><td>\(\tau\)</td><td>Lead time, in years</td><td>\(0.5\)</td></tr>
     <tr><td>\(\mu=\lambda\tau\)</td><td>Average demand over the lead time</td><td>\(100\)</td></tr>
     <tr><td>\(\sigma\)</td><td>Standard deviation of demand over the lead time</td><td>\(25\)</td></tr>
     <tr><td>\(K\)</td><td>Set-up cost, per order</td><td>\(50\)</td></tr>
     <tr><td>\(c\)</td><td>Unit cost</td><td>\(10\)</td></tr>
     <tr><td>\(h\)</td><td>Holding cost, per unit per year</td><td>\(0.2\,c=2\)</td></tr>
     <tr><td>\(p\)</td><td>Penalty cost, per unit of unmet demand</td><td>\(25\)</td></tr>
     <tr class="sep"><td>\(Q\)</td><td>Decision: order quantity</td><td></td></tr>
     <tr><td>\(R\)</td><td>Decision: reorder point</td><td></td></tr>
    </tbody>
   </table>
  </div>

## Average annual cost

\begin{problem}
$$
\min_{Q,\,R}\ G(Q,R)=\underbrace{h\Big(\frac Q2+R-\mu\Big)}_{\text{holding}}+\underbrace{\frac{K\lambda}{Q}}_{\text{set-up}}+\underbrace{\frac{p\lambda\,n(R)}{Q}}_{\text{penalty}} 
$$
\end{problem}

There are $\lambda/Q$ order cycles per year, and each one pays the set-up cost once. The function $n(R)$ is the expected number of stockouts (unmet units) per cycle. For normal demand,

$$
n(R)=\sigma L(z),\qquad z=\frac{R-\mu}{\sigma},\qquad L(z)=\int_z^\infty(t-z)\,\phi(t)\,dt, 
$$

where $\phi$ is the standard normal density and $L$ is the standard loss function. The cost of buying the units, $c\lambda$, does not depend on $Q$ or $R$, so it is left out.

## Optimality conditions

Let $F$ be the distribution function of the demand over the lead time, so that $n'(R)=-(1-F(R))$. Setting both partial derivatives of $G$ to zero,

$$
\begin{aligned} \frac{\partial G}{\partial Q}&=\frac h2-\frac{\lambda\,(K+p\,n(R))}{Q^2}=0,\\ \frac{\partial G}{\partial R}&=h-\frac{p\lambda\,(1-F(R))}{Q}=0, \end{aligned} 
$$

gives two equations:

\begin{result}
$$
Q=\sqrt{\frac{2\lambda\,(K+p\,n(R))}{h}}\tag{1} 
$$

$$
1-F(R)=\frac{Qh}{p\lambda}\tag{2} 
$$
\end{result}

Equation 1 gives $Q$ if we know $R$, and equation 2 gives $R$ if we know $Q$. The optimal solution is where the two curves meet.

\begin{figure}{optimality-conditions}
\caption{The two optimality conditions. Both are highly nonlinear, and they cross once, at $R^*\approx142.6$ and $Q^*\approx110.8$.}
\end{figure}

## Fixed-point algorithm

Neither equation can be solved alone, so we alternate between them.

### <span class="n">1</span>Start from the economic order quantity

Ignoring stockouts, $n(R)=0$, equation 1 gives the <a href="https://en.wikipedia.org/wiki/Economic_order_quantity">economic order quantity</a> (EOQ):

$$
Q_0=\sqrt{\frac{2K\lambda}{h}}=100. 
$$

### <span class="n">2</span>Update the reorder point

Use equation 2 with the current $Q$:

$$
R_i=F^{-1}\Big(1-\frac{Q_ih}{p\lambda}\Big). 
$$

### <span class="n">3</span>Update the order quantity

Use equation 1 with the new $R$:

$$
Q_{i+1}=\sqrt{\frac{2\lambda\,(K+p\,n(R_i))}{h}}. 
$$

Return to step 2 until both $Q$ and $R$ change by less than 0.1.

\begin{lab}{Fixed-point iterations}

## The iterations

Move the slider to follow the algorithm. Each vertical step goes to equation 1 and updates $Q$. Each horizontal step goes to equation 2 and updates $R$.

\begin{figure}{lab}
\end{figure}

Figure 2. The fixed-point iteration, zoomed in around the optimal solution. It starts at the EOQ, $Q_0=100$.
{: .note}

\begin{figure}{lab-table}
\end{figure}

A fourth iteration changes both values by less than 0.1, so the algorithm stops.
{: .note}

\end{lab}

## Result

The algorithm settles at $Q^*\approx110.8$ and $R^*\approx142.6$ after a few iterations: order about 111 units whenever the inventory falls to about 143.

- $Q^*$ is larger than the EOQ of 100. Each order cycle carries a risk of stockouts, so it pays to order a little more, a little less often.
- $R^*$ is larger than the average lead-time demand of 100. The difference, about 43 units, is the safety stock.
