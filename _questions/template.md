---
# Copy this file to _questions/some-short-name.md, which becomes /questions/some-short-name/.
# Delete the "published: false" line when the page is ready to go online.
published: false
layout: question
title: "Template: why does hot coffee cool quickly at first and slowly later?"
date: 2026-12-03
model: "(name of the AI model)"
description: Sample page for the Questions section
---

Why does a cup of hot coffee lose most of its heat in the first few minutes, and then stay lukewarm for so long?
{: .question}

The rate of cooling depends on how much hotter the coffee is than the room. A fresh cup is far from room temperature, so it loses heat quickly. As it approaches room temperature, the difference that drives the heat flow shrinks, and the cooling slows down with it.

## The model

Treat the coffee as a single body at temperature $$T(t)$$ in a room at constant temperature $$T_a$$.

{::nomarkdown}
<figure>
<svg viewBox="60 30 340 100" width="340" role="img" aria-label="A cup of coffee at temperature T losing heat to a room at temperature T a">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M70 35 V105 Q70 125 90 125 H150 Q170 125 170 105 V35"/>
<path d="M70 50 H170"/>
<path d="M170 58 H182 Q198 58 198 78 Q198 98 182 98 H170"/>
<path d="M215 78 H291"/>
</g>
<path d="M300 78 L289 73 V83 Z" fill="currentColor"/>
<g font-size="16" text-anchor="middle">
<text x="120" y="93">T(t)</text>
<text x="256" y="66">heat</text>
<text x="350" y="83">room, T<tspan font-size="11" dy="4">a</tspan></text>
</g>
</svg>
<figcaption>Figure 1. Heat flows from the coffee to the room at a rate proportional to the temperature difference.</figcaption>
</figure>
{:/nomarkdown}

Newton's law of cooling says

$$
\frac{dT}{dt} = -\frac{T - T_a}{\tau},
$$

where $$\tau$$ is a time constant set by the cup, the amount of coffee and the air around it. Starting from $$T(0) = T_0$$, the solution is

$$
T(t) = T_a + (T_0 - T_a)\, e^{-t/\tau}.
$$

## What it predicts

For $$T_0 = 90$$ °C, $$T_a = 20$$ °C and $$\tau = 30$$ min, each ten minutes removes less heat than the ten before:

| Time (min) | Temperature (°C) | Drop over the last 10 min (°C) |
| ---------- | ---------------- | ------------------------------ |
| 0          | 90.0             |                                |
| 10         | 70.2             | 19.8                           |
| 20         | 55.9             | 14.2                           |
| 30         | 45.8             | 10.2                           |

{::nomarkdown}
<figure>
<svg viewBox="15 5 450 305" width="450" role="img" aria-label="Coffee temperature against time, decaying from 90 degrees towards a room temperature of 20 degrees">
<g stroke="currentColor" fill="none"><path d="M55 15 V260 H445"/><path d="M55 211 H445" stroke-dasharray="5 5" opacity="0.6"/></g>
<g font-size="15">
<g text-anchor="end"><text x="46" y="265">0</text><text x="46" y="216">20</text><text x="46" y="167">40</text><text x="46" y="118">60</text><text x="46" y="69">80</text></g>
<g text-anchor="middle"><text x="55" y="281">0</text><text x="152.5" y="281">30</text><text x="250" y="281">60</text><text x="347.5" y="281">90</text><text x="445" y="281">120</text><text x="250" y="304">time (min)</text></g>
<text x="66" y="25">temperature (°C)</text>
<text x="66" y="230">room temperature</text>
</g>
<path id="curve" fill="none" stroke="var(--link)" stroke-width="2.5"/>
</svg>
<label for="tau">Time constant τ = <span id="tau-value">30</span> min</label>
<input id="tau" type="range" min="10" max="60" step="1" value="30">
<figcaption>Figure 2. Coffee temperature over two hours. Move the slider to change the time constant.</figcaption>
</figure>
<script>
(() => {
  const slider = document.getElementById("tau");
  const draw = () => {
    const tau = Number(slider.value);
    let d = "";
    for (let t = 0; t <= 120; t++) {
      const temp = 20 + 70 * Math.exp(-t / tau);
      d += (t ? "L" : "M") + (55 + (390 * t) / 120).toFixed(1) + " " + (260 - 2.45 * temp).toFixed(1);
    }
    document.getElementById("curve").setAttribute("d", d);
    document.getElementById("tau-value").textContent = tau;
  };
  slider.addEventListener("input", draw);
  draw();
})();
</script>
{:/nomarkdown}

Would a lid help more than a thicker cup?
{: .question}

A follow-up question is set in italics like the first one, and its answer continues in plain text. Links look like [this one](https://en.wikipedia.org/wiki/Newton%27s_law_of_cooling), and short code can be included when it helps:

```python
T = Ta + (T0 - Ta) * np.exp(-t / tau)
```
