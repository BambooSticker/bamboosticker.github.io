---
layout: question
title: Protein bending and ionic concentration
date: 2026-12-03
model: GPT 6.1 Sol Medium
description: How a protein bends in an ionic solution, and how the ion concentration changes the bending
---

**Q:** Can you explain to me how a protein bends in a solution full of ions? And how does the ion concentration change the bending?
{: .question}

**A:** When a protein is dissolved in a solution full of ions, its conformation (whether it is extended, bent, or folded) is determined partly by the **electrostatic interactions between its amino acid residues and the surrounding ions**.

Changing the ion concentration changes the strength and effective range of these interactions, which in turn changes the energetically favorable conformation of the protein.

## 1. Why does a protein bend in the first place?

A protein is essentially a long polymer chain composed of amino acids connected by peptide bonds. Different amino acid side chains have different electrical properties:

- **Positively charged:** lysine, arginine.
- **Negatively charged:** aspartate, glutamate.
- **Neutral:** many other amino acids.
- **Hydrophobic:** residues that tend to avoid contact with water.

Oppositely charged residues attract each other, while similarly charged residues repel each other. The protein can bend to bring attractive residues closer together or to separate repulsive residues.

However, electrostatic interactions are only one contribution. Hydrogen bonding, hydrophobic interactions, steric constraints, and conformational entropy also influence the resulting structure.

## 2. What happens when ions are introduced?

Suppose the protein contains many negatively charged residues, and we dissolve it in a NaCl solution.

The positively charged Na⁺ ions tend to accumulate around the negatively charged residues, while Cl⁻ ions tend to be depleted from those regions.

This creates an **ionic atmosphere** around the protein, which reduces the electrostatic repulsion between its negatively charged residues. This phenomenon is called **electrostatic screening**.

{::nomarkdown}
<figure>
<svg viewBox="0 0 340 245" width="440" role="img" aria-label="Low ion concentration: extended negatively charged chain. High ion concentration: screened repulsion and more compact chain."><text x="85" y="18" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">Low ion concentration</text>
<text x="255" y="18" font-size="12" font-weight="600" fill="currentColor" text-anchor="middle">High ion concentration</text>
<path d="M85 48 L85 197" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
<circle cx="85" cy="48" r="11" fill="#4479bd"/>
<text x="85" y="52" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="85" cy="78" r="11" fill="#4479bd"/>
<text x="85" y="82" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="85" cy="108" r="11" fill="#4479bd"/>
<text x="85" y="112" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="85" cy="138" r="11" fill="#4479bd"/>
<text x="85" y="142" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="85" cy="168" r="11" fill="#4479bd"/>
<text x="85" y="172" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="85" cy="198" r="11" fill="#4479bd"/>
<text x="85" y="202" fill="white" font-size="14" text-anchor="middle">−</text>
<path d="M80 63 L48 63 M90 63 L122 63" stroke="#c45b50" stroke-width="1.4" stroke-dasharray="3 3"/>
<path d="M54 59 L48 63 L54 67 M116 59 L122 63 L116 67" fill="none" stroke="#c45b50" stroke-width="1.4"/>
<path d="M80 123 L48 123 M90 123 L122 123" stroke="#c45b50" stroke-width="1.4" stroke-dasharray="3 3"/>
<path d="M54 119 L48 123 L54 127 M116 119 L122 123 L116 127" fill="none" stroke="#c45b50" stroke-width="1.4"/>
<path d="M80 183 L48 183 M90 183 L122 183" stroke="#c45b50" stroke-width="1.4" stroke-dasharray="3 3"/>
<path d="M54 179 L48 183 L54 187 M116 179 L122 183 L116 187" fill="none" stroke="#c45b50" stroke-width="1.4"/>
<path d="M215 65 Q285 25 291 91 Q300 133 254 125 Q198 112 213 170 Q230 207 280 174" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="215" cy="65" r="11" fill="#4479bd"/>
<text x="215" y="69" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="265" cy="51" r="11" fill="#4479bd"/>
<text x="265" y="55" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="292" cy="91" r="11" fill="#4479bd"/>
<text x="292" y="95" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="254" cy="125" r="11" fill="#4479bd"/>
<text x="254" y="129" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="213" cy="170" r="11" fill="#4479bd"/>
<text x="213" y="174" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="280" cy="174" r="11" fill="#4479bd"/>
<text x="280" y="178" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="195" cy="48" r="7" fill="#d89142"/>
<text x="195" y="51.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="241" cy="36" r="7" fill="#d89142"/>
<text x="241" y="39.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="286" cy="35" r="7" fill="#d89142"/>
<text x="286" y="38.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="311" cy="71" r="7" fill="#d89142"/>
<text x="311" y="74.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="271" cy="83" r="7" fill="#d89142"/>
<text x="271" y="86.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="311" cy="115" r="7" fill="#d89142"/>
<text x="311" y="118.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="253" cy="101" r="7" fill="#d89142"/>
<text x="253" y="104.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="236" cy="145" r="7" fill="#d89142"/>
<text x="236" y="148.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="195" cy="151" r="7" fill="#d89142"/>
<text x="195" y="154.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="229" cy="190" r="7" fill="#d89142"/>
<text x="229" y="193.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="270" cy="199" r="7" fill="#d89142"/>
<text x="270" y="202.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="297" cy="156" r="7" fill="#d89142"/>
<text x="297" y="159.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="181" cy="104" r="7" fill="#d89142"/>
<text x="181" y="107.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="261" cy="155" r="7" fill="#d89142"/>
<text x="261" y="158.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="36" cy="91" r="7" fill="#d89142"/>
<text x="36" y="94.5" fill="white" font-size="11" text-anchor="middle">+</text>
<circle cx="132" cy="160" r="7" fill="#d89142"/>
<text x="132" y="163.5" fill="white" font-size="11" text-anchor="middle">+</text>
<path d="M170 35 V208" stroke="currentColor" opacity="0.15" stroke-dasharray="4 4"/>
<text x="85" y="225" font-size="11" fill="currentColor" text-anchor="middle">Strong repulsion</text>
<text x="255" y="225" font-size="11" fill="currentColor" text-anchor="middle">Screened repulsion</text>
<text x="85" y="240" font-size="11" fill="currentColor" text-anchor="middle">Extended chain</text>
<text x="255" y="240" font-size="11" fill="currentColor" text-anchor="middle">More compact chain</text>
</svg>
<figcaption>Figure 1. Schematic of a predominantly negatively charged protein. Blue: charged residue. Orange: counterion. Co-ions are omitted for clarity.</figcaption>
</figure>
{:/nomarkdown}

At low ion concentrations, the protein tends to remain extended because bending would bring similarly charged residues closer together, increasing its electrostatic energy.

At higher ion concentrations, this energetic penalty becomes smaller. Thermal motion and other molecular interactions can therefore produce more compact conformations.

## 3. Mathematical explanation: Debye–Hückel theory

Without ionic screening, the electrostatic potential energy between two charged residues is given by Coulomb's law:

$$
U_{ij}(r)=\frac{q_iq_j}{4\pi\epsilon_0\epsilon_r r}.
$$

In an electrolyte solution, we can approximate the interaction using the **screened Coulomb potential**:

$$
\boxed{ U_{ij}(r)=\frac{q_iq_j}{4\pi\epsilon_0\epsilon_r r}e^{-r/\lambda_D} }
$$

where $$\lambda_D$$ is the **Debye screening length**.

The ionic strength of a solution is defined as

$$
I=\frac{1}{2}\sum_i c_i z_i^2,
$$

where $$c_i$$ is the molar concentration and $$z_i$$ is the charge number of ion species $$i$$.

For water at 25°C,

$$
\boxed{\lambda_D\approx\frac{0.304}{\sqrt{I}}\ \mathrm{nm}}
$$

when $$I$$ is expressed numerically in mol/L.

Therefore, increasing the ionic concentration decreases the effective range of electrostatic interactions.

{::nomarkdown}
<figure>
<svg viewBox="0 0 340 220" width="500" role="img" aria-label="Electrostatic screening versus distance, controlled by the concentration slider."><line x1="42" x2="320" y1="181" y2="181" stroke="currentColor" opacity=".12"/>
<text x="34" y="185" font-size="10" fill="currentColor" text-anchor="end">0.00</text>
<line x1="42" x2="320" y1="143.25" y2="143.25" stroke="currentColor" opacity=".12"/>
<text x="34" y="147.25" font-size="10" fill="currentColor" text-anchor="end">0.25</text>
<line x1="42" x2="320" y1="105.5" y2="105.5" stroke="currentColor" opacity=".12"/>
<text x="34" y="109.5" font-size="10" fill="currentColor" text-anchor="end">0.50</text>
<line x1="42" x2="320" y1="67.75" y2="67.75" stroke="currentColor" opacity=".12"/>
<text x="34" y="71.75" font-size="10" fill="currentColor" text-anchor="end">0.75</text>
<line x1="42" x2="320" y1="30" y2="30" stroke="currentColor" opacity=".12"/>
<text x="34" y="34" font-size="10" fill="currentColor" text-anchor="end">1.00</text>
<text x="42.0" y="196" font-size="10" fill="currentColor" text-anchor="middle">0</text>
<text x="97.6" y="196" font-size="10" fill="currentColor" text-anchor="middle">2</text>
<text x="153.2" y="196" font-size="10" fill="currentColor" text-anchor="middle">4</text>
<text x="208.8" y="196" font-size="10" fill="currentColor" text-anchor="middle">6</text>
<text x="264.4" y="196" font-size="10" fill="currentColor" text-anchor="middle">8</text>
<text x="320.0" y="196" font-size="10" fill="currentColor" text-anchor="middle">10</text>
<path d="M42 24 V181 H320" stroke="currentColor" opacity=".5" fill="none"/>
<path d="M42 30 H320" stroke="#888888" stroke-width="1.5" stroke-dasharray="5 4"/>
<path id="screened-curve" stroke="var(--link)" stroke-width="2.8" fill="none"/>
<g id="debye-marker"><path id="debye-guide" stroke="var(--link)" stroke-dasharray="3 3" opacity=".65" fill="none"/>
<circle id="debye-point" r="4" fill="var(--link)"/>
</g>
<text x="181" y="215" font-size="11" fill="currentColor" text-anchor="middle">Distance between residues (nm)</text>
<text x="11" y="105" transform="rotate(-90 11 105)" font-size="11" fill="currentColor" text-anchor="middle">U screened / U unscreened</text>
</svg>
<label for="salt-slider">NaCl concentration: <span id="concentration-value">10.0 mM</span></label>
<input id="salt-slider" type="range" min="-3" max="0" step="0.01" value="-2">
<div>Debye length: <span id="debye-value">3.04 nm</span></div>
<div>Remaining electrostatic interaction at a separation of 2 nm: <span id="remaining-value">51.8%</span></div>
<figcaption>Figure 2. Interactive electrostatic screening model. Move the slider to change the NaCl concentration from 1 mM to 1 M. Solid line: with ionic screening. Dashed line: without screening. The dot marks the Debye length. Idealized Debye–Hückel model; quantitative accuracy decreases at high salt concentrations.</figcaption>
</figure>
<script>
(() => {
  const el = id => document.getElementById(id);
  const slider = el('salt-slider');
  function update() {
    const I = Math.pow(10, Number(slider.value));
    const d = 0.304 / Math.sqrt(I);
    const remaining = 100 * Math.exp(-2 / d);
    const label = I < 0.9995 ? (I * 1000).toPrecision(3) + ' mM' : '1.00 M';
    el('concentration-value').textContent = label;
    el('debye-value').textContent = d.toFixed(2) + ' nm';
    el('remaining-value').textContent = remaining.toFixed(1) + '%';
    slider.setAttribute('aria-valuetext', label);
    el('screened-curve').setAttribute('d', Array.from({length:151}, (_,i) => `${i===0?'M':'L'}${42+278*i/150} ${181-151*Math.exp(-(10*i/150)/d)}`).join(' '));
    const marker = el('debye-marker');
    marker.style.display = d <= 10 ? '' : 'none';
    if (d <= 10) {
      const x = 42 + 27.8*d, y = 181 - 151/Math.E;
      el('debye-guide').setAttribute('d', `M${x} 181 V${y} H42`);
      el('debye-point').setAttribute('cx', x);
      el('debye-point').setAttribute('cy', y);
    }
  }
  slider.addEventListener('input', update);
  update();
})();
</script>
{:/nomarkdown}

Notice how drastically the electrostatic interaction can decrease when you increase the concentration.

## 4. Does increasing ion concentration always make proteins bend more?

No. This depends on the charge distribution along the protein.

### Case A: Repulsion-dominated protein

{::nomarkdown}
<figure>
<svg viewBox="0 0 320 100" width="440" role="img" aria-label="Repulsion-dominated protein: extended at low salt, compact at high salt."><path d="M22 38 H130" stroke="#888" stroke-width="3"/>
<circle cx="22" cy="38" r="10" fill="#4479bd"/>
<text x="22" y="42" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="49" cy="38" r="10" fill="#4479bd"/>
<text x="49" y="42" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="76" cy="38" r="10" fill="#4479bd"/>
<text x="76" y="42" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="103" cy="38" r="10" fill="#4479bd"/>
<text x="103" y="42" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="130" cy="38" r="10" fill="#4479bd"/>
<text x="130" y="42" fill="white" font-size="14" text-anchor="middle">−</text>
<path d="M151 40 H181 L175 34 M181 40 L175 46" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M210 30 Q276 -10 284 30 Q290 55 255 40 Q214 24 223 64 Q244 92 280 64" fill="none" stroke="#888" stroke-width="3"/>
<circle cx="210" cy="30" r="10" fill="#4479bd"/>
<text x="210" y="34" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="253" cy="12" r="10" fill="#4479bd"/>
<text x="253" y="16" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="284" cy="30" r="10" fill="#4479bd"/>
<text x="284" y="34" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="223" cy="64" r="10" fill="#4479bd"/>
<text x="223" y="68" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="280" cy="64" r="10" fill="#4479bd"/>
<text x="280" y="68" fill="white" font-size="14" text-anchor="middle">−</text>
<text x="76" y="94" font-size="11" fill="currentColor" text-anchor="middle">Low salt · Extended</text>
<text x="248" y="94" font-size="11" fill="currentColor" text-anchor="middle">High salt · Compact</text>
</svg>
<figcaption>Figure 3. Polyelectrolyte-like behavior.</figcaption>
</figure>
{:/nomarkdown}

Increasing salt weakens repulsion, allowing the protein to become more compact.

### Case B: Attraction-dominated protein

{::nomarkdown}
<figure>
<svg viewBox="0 0 320 100" width="440" role="img" aria-label="Attraction-dominated protein: compact at low salt, expanded at high salt."><path d="M35 15 H100 Q130 15 130 40 Q130 65 100 65 H35" stroke="#888" stroke-width="3" fill="none"/>
<circle cx="35" cy="15" r="10" fill="#4479bd"/>
<text x="35" y="19" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="35" cy="65" r="10" fill="#c45b50"/>
<text x="35" y="69" fill="white" font-size="14" text-anchor="middle">+</text>
<path d="M35 28 V52" stroke="#888" stroke-dasharray="3 3"/>
<circle cx="65" cy="15" r="10" fill="#4479bd"/>
<text x="65" y="19" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="65" cy="65" r="10" fill="#c45b50"/>
<text x="65" y="69" fill="white" font-size="14" text-anchor="middle">+</text>
<path d="M65 28 V52" stroke="#888" stroke-dasharray="3 3"/>
<circle cx="95" cy="15" r="10" fill="#4479bd"/>
<text x="95" y="19" fill="white" font-size="14" text-anchor="middle">−</text>
<circle cx="95" cy="65" r="10" fill="#c45b50"/>
<text x="95" y="69" fill="white" font-size="14" text-anchor="middle">+</text>
<path d="M95 28 V52" stroke="#888" stroke-dasharray="3 3"/>
<path d="M151 40 H181 L175 34 M181 40 L175 46" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M195 38 Q225 8 255 38 T310 38" stroke="#888" stroke-width="3" fill="none"/>
<circle cx="195" cy="38" r="9" fill="#4479bd"/>
<text x="195" y="42" fill="white" font-size="13" text-anchor="middle">−</text>
<circle cx="218" cy="23" r="9" fill="#4479bd"/>
<text x="218" y="27" fill="white" font-size="13" text-anchor="middle">−</text>
<circle cx="241" cy="27" r="9" fill="#4479bd"/>
<text x="241" y="31" fill="white" font-size="13" text-anchor="middle">−</text>
<circle cx="264" cy="46" r="9" fill="#c45b50"/>
<text x="264" y="50" fill="white" font-size="13" text-anchor="middle">+</text>
<circle cx="287" cy="52" r="9" fill="#c45b50"/>
<text x="287" y="56" fill="white" font-size="13" text-anchor="middle">+</text>
<circle cx="310" cy="38" r="9" fill="#c45b50"/>
<text x="310" y="42" fill="white" font-size="13" text-anchor="middle">+</text>
<text x="76" y="94" font-size="11" fill="currentColor" text-anchor="middle">Low salt · Compact</text>
<text x="250" y="94" font-size="11" fill="currentColor" text-anchor="middle">High salt · Expanded</text>
</svg>
<figcaption>Figure 4. Polyampholyte-like behavior.</figcaption>
</figure>
{:/nomarkdown}

Increasing salt weakens attraction between oppositely charged regions, allowing the protein to expand.

Both behaviors have been experimentally observed in intrinsically disordered proteins.

Furthermore, multivalent ions such as Ca²⁺ can bind to multiple negatively charged residues, creating **ionic bridges** that promote folding or compaction beyond what electrostatic screening alone predicts.

## 5. Understanding this from a thermodynamic perspective

You can formulate protein conformational behavior as a free-energy minimization problem.

Let $$\mathbf r$$ represent the spatial configuration of the protein. A simplified effective free-energy model is

$$
\begin{aligned} G(\mathbf r;I)=& G_{\mathrm{backbone}}(\mathbf r) +G_{\mathrm{hydrophobic}}(\mathbf r)\\ &+G_{\mathrm{electrostatic}}(\mathbf r;I) +G_{\mathrm{other}}(\mathbf r). \end{aligned}
$$

In particular,

$$
G_{\mathrm{electrostatic}}(\mathbf r;I) \approx \sum_{i < j} \frac{q_iq_j}{4\pi\epsilon_0\epsilon_r r_{ij}} e^{-r_{ij}/\lambda_D(I)}.
$$

The equilibrium probability of observing a particular configuration follows the Boltzmann distribution:

$$
p(\mathbf r\mid I)=\frac{e^{-\beta G(\mathbf r;I)}}{Z(I)}.
$$

Changing the ionic strength changes the free-energy landscape, which changes the probability distribution of protein conformations.

**The important insight is that ions do not necessarily physically push the protein into a bent shape. Instead, they modify the interaction energies within the protein, making certain conformations thermodynamically more favorable.**

Here I have primarily assumed a flexible protein, fixed pH, and nonspecific ionic screening. For a particular folded protein, its amino acid sequence, ion-binding sites, pH, and solvent interactions would also need to be considered.
