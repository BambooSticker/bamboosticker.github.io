---
layout: gallery-page
title: "Sentence-case title"
description: "one lowercase line for the gallery list, no final period"
dek: "Two sentences under the title: the system, and the question the page answers."
importance: 0
permalink: /gallery/new-page/
source: "Worked out from (course, paper or book)."
published: false
---

<!--
Starter for a gallery page you write yourself. Never published (Jekyll skips files in _models/ that start with "_").
Make a new page with:  bin/new-page <slug> "Title"   and preview it with:  bin/preview
Delete this comment and the example text below once you start writing.

Quick reference
  ## Section / ### Subsection     numbered automatically, listed in the outline
  $x$  or  \(x\)                   inline math
  $$ ... $$  or  \[ ... \]         display math (no blank line needed around it)
  \begin{equation} ... \label{eq:a} \end{equation}   numbered equation; cite with \eqref{eq:a}
  \begin{side}{Label} ... \end{side}                margin note, lined up with the block just above it
  \begin{figure}{id} \caption{...} \request{...} \end{figure}
                                   figure; the drawing lives in _models/<slug>/<id>.html. Ask Claude:
                                   "build figure <id>". Until then the preview shows the request in a dashed box.
  \begin{table}{id} \caption{...}  then a Markdown table  \end{table}
  \begin{result} ... \end{result}  the key result, in a box
  \begin{problem} ... \end{problem}  problem statement between two rules
  \next{...}                       italic one-line lead-in to the next section
  \begin{lab}{label} ... \end{lab} grey full-width band for an interactive lab; text after it starts a new band
                                   (\begin{lab}[wide]{label} for the wide column; \begin{wide} ... \end{wide} inside a band)
  \begin{figure}{id} \end{figure} with no \caption: an unnumbered block, e.g. a lab's sliders and plots
  {: .note}  on the line under a paragraph gives it a class (.note = small grey hint)
  _models/<slug>/_style.html, _script.html   extra CSS for the page; one script that draws several figures
  Figure~\ref{id}, Table~\ref{id}  number of a figure or table, as a link
  Side-note labels: "Math trick · ...", "Recall · ...", "Check · ...".
  When the page is ready, delete the line "published: false".
-->

## The model

Describe the system in words first, then state the problem.

\begin{problem}
$$ \min_x\ f(x)\quad\text{s.t.}\quad g(x)\le 0 $$
\end{problem}

\begin{table}{symbols}
\caption{Symbols.}
| Symbol | Meaning |
|---|---|
| $x$ | Decision or state variable |
| $f,\ g$ | Objective and constraint |
\end{table}

\next{One-line question that leads into the next section?}

## A step of the derivation

Say what this step does and why, then do it:
$$ y(x)=\frac{a}{1+e^{-x}}. $$

\begin{side}{Math trick · name of the trick}
The identity used in the line above, $\int_{-\infty}^{\infty}e^{-ax^2}dx=\sqrt{\pi/a}$, and how to apply it.
\end{side}

### A subsection

Interpret the result before moving on. Figure~\ref{curve} shows it.

\begin{result}
$$ y(x)\to a\quad\text{as } x\to\infty. $$
\end{result}

\begin{figure}{curve}
\caption{What the plot shows.}
\request{Plot y(x) for x in [-6, 6], with a slider for a from 0.5 to 2 and the limit a as a dashed line.}
\end{figure}
