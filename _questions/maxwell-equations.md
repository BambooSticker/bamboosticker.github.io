---
layout: question
title: Maxwell's equations
date: 2026-12-21
model: GPT-6.2
description: Maxwell's equations, their physical meaning, electromagnetic waves, and the PDE and dynamical systems perspective
---

**Q:** Maxwell's equations of electromagnetic theory
{: .question}

**A:** **Maxwell's equations** are the foundation of classical electrodynamics. They consist of four coupled partial differential equations that provide a unified description of the interactions among electric fields, magnetic fields, electric charges, and electric currents.

## 1. Maxwell's equations

The following uses the microscopic form in the International System of Units (SI).

| Law | Differential form |
| --- | --- |
| Gauss's law for electricity | $$\displaystyle \nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0}$$ |
| Gauss's law for magnetism | $$\displaystyle \nabla\cdot\mathbf B=0$$ |
| Faraday's law of electromagnetic induction | $$\displaystyle \nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$ |
| Ampère–Maxwell law | $$\displaystyle \nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}$$ |

where:

- $$\mathbf E$$: electric field strength
- $$\mathbf B$$: magnetic flux density
- $$\rho$$: electric charge density
- $$\mathbf J$$: electric current density
- $$\varepsilon_0$$: vacuum permittivity
- $$\mu_0$$: vacuum permeability

## 2. The physical meaning of the four equations

{::nomarkdown}
<figure style="margin: 1rem 0;">
<svg viewBox="0 0 120 112" width="160" role="img" aria-label="Electric field radiating from a positive charge">
<path d="M 74.00 56.00 L 105.00 56.00 M 97.00 60.00 L 105.00 56.00 L 97.00 52.00" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 69.90 65.90 L 91.82 87.82 M 83.33 84.99 L 91.82 87.82 L 88.99 79.33" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 60.00 70.00 L 60.00 101.00 M 56.00 93.00 L 60.00 101.00 L 64.00 93.00" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 50.10 65.90 L 28.18 87.82 M 31.01 79.33 L 28.18 87.82 L 36.67 84.99" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 46.00 56.00 L 15.00 56.00 M 23.00 52.00 L 15.00 56.00 L 23.00 60.00" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 50.10 46.10 L 28.18 24.18 M 36.67 27.01 L 28.18 24.18 L 31.01 32.67" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 60.00 42.00 L 60.00 11.00 M 64.00 19.00 L 60.00 11.00 L 56.00 19.00" fill="none" stroke="#D97757" stroke-width="1.8"/>
<path d="M 69.90 46.10 L 91.82 24.18 M 88.99 32.67 L 91.82 24.18 L 83.33 27.01" fill="none" stroke="#D97757" stroke-width="1.8"/>
<circle cx="60" cy="56" r="12" fill="#D97757" fill-opacity=".2" stroke="#D97757"/>
<text x="60" y="61" text-anchor="middle" font-size="18" fill="#D97757">+</text>
</svg>
</figure>
{:/nomarkdown}

**Gauss's law for electricity**

$$
\nabla\cdot\mathbf E=\rho/\varepsilon_0
$$

Electric charges are sources or sinks of the electric field. Positive charges produce electric fields that diverge outward, while negative charges produce electric fields that converge inward.

---

{::nomarkdown}
<figure style="margin: 1rem 0;">
<svg viewBox="0 0 120 112" width="160" role="img" aria-label="Magnetic field lines around a bar magnet">
<path d="M80 49 C 114 5, 6 5, 40 49 M40 63 C 6 107, 114 107, 80 63" stroke="#4787C6" fill="none" stroke-width="1.3"/>
<path d="M80 49 C 118 0, 2 0, 40 49 M40 63 C 2 112, 118 112, 80 63" stroke="#4787C6" fill="none" stroke-width="1.3"/>
<path d="M80 49 C 122 -5, -2 -5, 40 49 M40 63 C -2 117, 122 117, 80 63" stroke="#4787C6" fill="none" stroke-width="1.3"/>
<path d="M64 15 L57 13 L63 9 M55 99 L62 101 L56 105" stroke="#4787C6" fill="none" stroke-width="1.5"/>
<rect x="26" y="44" width="34" height="24" rx="2" fill="#4787C6"/>
<rect x="60" y="44" width="34" height="24" rx="2" fill="#D97757"/>
<text x="43" y="60" text-anchor="middle" fill="white" font-size="12">S</text>
<text x="77" y="60" text-anchor="middle" fill="white" font-size="12">N</text>
</svg>
</figure>
{:/nomarkdown}

**Gauss's law for magnetism**

$$
\nabla\cdot\mathbf B=0
$$

The magnetic field has no independent sources or sinks. In classical electromagnetic theory, magnetic monopoles do not exist, and magnetic field lines have no starting or ending points.

---

{::nomarkdown}
<figure style="margin: 1rem 0;">
<svg viewBox="0 0 120 112" width="160" role="img" aria-label="Circulating electric field induced by a changing magnetic field">
<ellipse cx="60" cy="62" rx="48" ry="28" stroke="#D97757" stroke-width="1.8" fill="none"/>
<ellipse cx="60" cy="62" rx="29" ry="16" stroke="#D97757" stroke-width="1.5" fill="none"/>
<path d="M52 29 L60 34 L52 39 M54 41 L60 46 L54 51" stroke="#D97757" fill="none" stroke-width="1.5"/>
<path d="M45 82 V17 M41 24 L45 17 L49 24 M60 82 V17 M56 24 L60 17 L64 24 M75 82 V17 M71 24 L75 17 L79 24" stroke="#4787C6" stroke-width="1.7" fill="none"/>
<text x="87" y="20" font-size="11" fill="#4787C6">∂B/∂t</text>
<text x="105" y="86" font-size="13" fill="#D97757">E</text>
</svg>
</figure>
{:/nomarkdown}

**Faraday's law of electromagnetic induction**

$$
\nabla\times\mathbf E=-\partial_t\mathbf B
$$

A time-varying magnetic field produces an electric field with curl. The negative sign reflects Lenz's law.

---

{::nomarkdown}
<figure style="margin: 1rem 0;">
<svg viewBox="0 0 120 112" width="160" role="img" aria-label="Magnetic field circulating around an electric current">
<ellipse cx="60" cy="37" rx="40" ry="13" stroke="#4787C6" stroke-width="1.6" fill="none"/>
<ellipse cx="60" cy="58" rx="40" ry="13" stroke="#4787C6" stroke-width="1.6" fill="none"/>
<ellipse cx="60" cy="79" rx="40" ry="13" stroke="#4787C6" stroke-width="1.6" fill="none"/>
<path d="M55 46 L63 50 L55 54 M55 67 L63 71 L55 75 M55 88 L63 92 L55 96" stroke="#4787C6" fill="none" stroke-width="1.5"/>
<path d="M60 103 V9 M54 19 L60 9 L66 19" stroke="#D97757" stroke-width="3" fill="none"/>
<text x="71" y="15" font-size="13" fill="#D97757">J</text>
<text x="104" y="58" font-size="13" fill="#4787C6">B</text>
</svg>
</figure>
{:/nomarkdown}

**Ampère–Maxwell law**

$$
\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial_t\mathbf E
$$

Both electric currents and time-varying electric fields can produce magnetic fields with curl. The second term is the displacement current term introduced by Maxwell.

## 3. Integral forms

Using the divergence theorem and Stokes' theorem, the differential equations above can be converted into integral forms. For fixed integration regions:

$$
\oiint_{\partial V}\mathbf E\cdot d\mathbf S
=\frac{Q_{\mathrm{enc}}}{\varepsilon_0}
$$

$$
\oiint_{\partial V}\mathbf B\cdot d\mathbf S=0
$$

$$
\oint_{\partial S}\mathbf E\cdot d\mathbf l
=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf S
$$

$$
\oint_{\partial S}\mathbf B\cdot d\mathbf l
=\mu_0 I_{\mathrm{enc}}+
\mu_0\varepsilon_0\frac{d}{dt}\int_S\mathbf E\cdot d\mathbf S
$$

The differential forms describe the local properties of the fields, while the integral forms describe the fluxes and circulations over entire regions.

## 4. How Maxwell's equations predict electromagnetic waves

This is one of the most important achievements of Maxwell's electromagnetic theory.

In a vacuum without electric charges or currents, let

$$
\rho=0,\qquad \mathbf J=0
$$

Take the curl of both sides of Faraday's law:

$$
\nabla\times(\nabla\times\mathbf E)
=-\frac{\partial}{\partial t}(\nabla\times\mathbf B)
$$

Using the vector calculus identity:

$$
\nabla\times(\nabla\times\mathbf E)
=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E
$$

Combining the Ampère–Maxwell law with $$\nabla\cdot\mathbf E=0$$ gives:

$$
\boxed{
\frac{\partial^2\mathbf E}{\partial t^2}
=\frac{1}{\mu_0\varepsilon_0}\nabla^2\mathbf E
}
$$

Similarly, for the magnetic field:

$$
\boxed{
\frac{\partial^2\mathbf B}{\partial t^2}
=\frac{1}{\mu_0\varepsilon_0}\nabla^2\mathbf B
}
$$

This is the standard hyperbolic partial differential equation — the **wave equation**.

Its propagation speed is:

$$
\boxed{
c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}
\approx 3.0\times10^8\ \mathrm{m/s}
}
$$

{::nomarkdown}
<figure>
<div style="font-weight: 600; margin-bottom: .5rem;">Propagation of a plane electromagnetic wave</div>
<canvas id="maxwell-emwave" width="640" height="240" style="width:100%;height:240px;display:block;" role="img" aria-label="Animated electric and magnetic fields oscillating in perpendicular planes and propagating along the x direction.">The electric field, magnetic field, and direction of propagation are mutually perpendicular.</canvas>
<div style="display:flex;justify-content:center;gap:1.5rem;flex-wrap:wrap;font-size:1rem;">
<span><span style="color:#D97757;">■</span> Electric field E</span>
<span><span style="color:#4787C6;">■</span> Magnetic field B</span>
</div>
<figcaption>The electric field, magnetic field, and direction of propagation are mutually perpendicular.</figcaption>
</figure>
<script>
(() => {
  const canvas = document.getElementById('maxwell-emwave');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function draw(t) {
    const w = canvas.clientWidth, h = 240, dpr = window.devicePixelRatio || 1;
    if (!w) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const gray = getComputedStyle(document.body).color;
    const ox = 36, oy = 133, L = w - 72, A = 52;
    function p(x, e, b) { return [ox + x * L + b * .55, oy - e + b * .39 - x * 15]; }
    function line(a, b, color, width = 1) {
      ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
    line(p(0, 0, 0), p(1.05, 0, 0), gray);
    line(p(0, -78, 0), p(0, 95, 0), gray);
    line(p(0, 0, -46), p(0, 0, 78), gray);
    for (let k = 0; k <= 1; k++) {
      const color = k === 0 ? '#D97757' : '#4787C6';
      for (let j = 0; j <= 24; j++) {
        const x = j / 24, v = A * Math.sin(x * Math.PI * 4 - t * .0025);
        line(p(x, 0, 0), p(x, k === 0 ? v : 0, k === 1 ? v : 0), color + '55');
      }
      ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 2.4;
      for (let j = 0; j <= 180; j++) {
        const x = j / 180, v = A * Math.sin(x * Math.PI * 4 - t * .0025);
        const q = p(x, k === 0 ? v : 0, k === 1 ? v : 0);
        if (j === 0) ctx.moveTo(...q); else ctx.lineTo(...q);
      }
      ctx.stroke();
    }
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#D97757'; ctx.fillText('E', ox - 12, 32);
    ctx.fillStyle = '#4787C6'; ctx.fillText('B', ox + 43, oy + 41);
    ctx.fillStyle = gray; ctx.fillText('x →', w - 36, oy - 22);
  }
  let frame = 0;
  function animate(t) {
    draw(reducedMotion.matches ? 0 : t);
    frame = reducedMotion.matches ? 0 : requestAnimationFrame(animate);
  }
  frame = requestAnimationFrame(animate);
  window.addEventListener('resize', () => { if (reducedMotion.matches) draw(0); });
  reducedMotion.addEventListener('change', () => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(animate);
  });
})();
</script>
{:/nomarkdown}

Maxwell found that this theoretically predicted propagation speed agreed with the experimentally measured speed of light, leading him to a remarkably profound conclusion: **light itself is a kind of electromagnetic wave.**

## 5. Understanding Maxwell's equations from the perspective of PDEs and dynamical systems

From the perspective of dynamical systems, Maxwell's equations can actually be divided into two categories:

**Evolution equations:**

$$
\begin{cases}
\displaystyle\frac{\partial\mathbf E}{\partial t}
=c^2\nabla\times\mathbf B-\frac{\mathbf J}{\varepsilon_0}\\[6pt]
\displaystyle\frac{\partial\mathbf B}{\partial t}
=-\nabla\times\mathbf E
\end{cases}
$$

**Constraint equations:**

$$
\begin{cases}
\nabla\cdot\mathbf E=\rho/\varepsilon_0\\
\nabla\cdot\mathbf B=0
\end{cases}
$$

The former determine how the system state $$(\mathbf E,\mathbf B)$$ evolves over time, while the latter restrict the system's admissible state space.

As long as the initial conditions satisfy the constraints and the electric charge and current satisfy the continuity equation

$$
\boxed{\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0}
$$

the exact continuous-time dynamics will automatically preserve these divergence constraints.

Therefore, Maxwell's equations are also a very typical example of an **infinite-dimensional dynamical system with invariant constraints**.
