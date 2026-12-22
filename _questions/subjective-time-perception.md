---
layout: question
title: "Is 18 the halfway point of life?"
date: 2026-12-22
model: GPT-6.2
description: Subjective time perception, exponential decay, and the midpoint of a finite human lifespan
---

**Q:** Some people say that the halfway point of life is actually at age 18, rather than 40 or 50, because our perceived speed of time increases exponentially as we grow older. In a sense, age 18 might be considered the half-life of a person's life. However, exponential functions can have different rates of growth or decay, and a human lifespan is finite rather than infinite. If a person lives to 60, 80, or 100, could you calculate the three exponential functions for which age 18 corresponds to the halfway point of subjective life?
{: .question}

**A:** Your idea can be modeled as an **exponential decay model over a finite horizon**.

Suppose that the perceived speed of time increases exponentially with age. Then the subjective duration corresponding to each actual year decreases exponentially. We can work backward to calculate what the exponential decay coefficient should be for different actual lifespans if age 18 is exactly the midpoint of subjective life.

## 1. Establishing the mathematical model

Let $$t$$ be actual age, $$T$$ be actual lifespan, and $$k$$ be the exponential decay coefficient.

Define the subjective duration corresponding to one unit of objective time as

$$
w(t)=e^{-kt}.
$$

Then the perceived speed of time is its reciprocal:

$$
v(t)=e^{kt}.
$$

The proportion of the entire lifetime's subjective time experienced cumulatively from birth to age $$t$$ is

$$
F(t)=\frac{\int_0^t e^{-ks}\,ds}
{\int_0^T e^{-ks}\,ds}
=\frac{1-e^{-kt}}{1-e^{-kT}}.
$$

If age 18 is the midpoint of subjective life, then

$$
F(18)=\frac12.
$$

That is,

$$
\boxed{2e^{-18k}-e^{-Tk}=1}
$$

For different values of $$T$$, we can solve numerically for the positive root $$k$$.

## 2. Numerical results

| Actual lifespan $$T$$ | Decay coefficient $$k$$ (year⁻¹) | Exponential function |
| ---: | ---: | --- |
| 60 years | 0.030018 | $$e^{-0.030018t}$$ |
| 80 years | 0.035306 | $$e^{-0.035306t}$$ |
| 100 years | 0.037175 | $$e^{-0.037175t}$$ |

{::nomarkdown}
<figure id="subjective-life-figure" style="margin:1.5rem 0;padding:1rem;border:1px solid var(--global-divider-color,#8885);border-radius:8px;">
  <div style="font-weight:600;">Cumulative subjective life progress</div>
  <svg id="subjective-life-chart" viewBox="0 0 350 247" width="100%" role="img" aria-label="Cumulative subjective life progress for lifespans of 60, 80, and 100 years. All three curves pass through age 18 at 50 percent." style="display:block;max-width:640px;margin:auto;font-family:inherit;"></svg>
  <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;font-size:.85rem;">
    <span><span style="color:#16a34a;">■</span> Lifespan: 60 years</span>
    <span><span style="color:#3b82f6;">■</span> Lifespan: 80 years</span>
    <span><span style="color:#ea580c;">■</span> Lifespan: 100 years</span>
  </div>
  <div style="margin-top:1rem;padding-top:1rem;border-top:1px solid var(--global-divider-color,#8885);">
    <label for="subjective-life-age" style="display:flex;justify-content:space-between;font-weight:600;">Actual age <output id="subjective-life-age-value" for="subjective-life-age">18 years</output></label>
    <input id="subjective-life-age" type="range" min="0" max="100" step="1" value="18" style="width:100%;accent-color:#3b82f6;">
    <div style="display:flex;justify-content:space-between;font-size:.75rem;"><span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100</span></div>
    <div id="subjective-life-progress" aria-live="polite" style="margin-top:.75rem;"></div>
  </div>
</figure>
<script>
(() => {
  const lifespans = [60, 80, 100];
  const rates = [0.03001786292314236, 0.03530552471729686, 0.03717455030540098];
  const colors = ['#16a34a','#3b82f6','#ea580c'];
  const svg = document.getElementById('subjective-life-chart');
  const slider = document.getElementById('subjective-life-age');
  const ageValue = document.getElementById('subjective-life-age-value');
  const progress = document.getElementById('subjective-life-progress');
  const ns = 'http://www.w3.org/2000/svg';
  const x = t => 43 + 2.87 * t;
  const y = f => 207 - 184 * f;
  const fraction = (t,i) => -Math.expm1(-rates[i]*Math.min(t,lifespans[i])) / -Math.expm1(-rates[i]*lifespans[i]);
  function element(tag,attrs,txt) {
    const el = document.createElementNS(ns,tag);
    Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
    if (txt !== undefined) el.textContent = txt;
    svg.appendChild(el);
    return el;
  }
  for (const f of [0,.25,.5,.75,1]) {
    element('line',{x1:43,x2:330,y1:y(f),y2:y(f),stroke:'currentColor',opacity:.18,'stroke-dasharray':f===.5?'4 3':'0'});
    element('text',{x:35,y:y(f)+4,'font-size':10,fill:'currentColor','text-anchor':'end'},Math.round(f*100)+'%');
  }
  for (let t=0;t<=100;t+=20) {
    element('text',{x:x(t),y:222,'font-size':10,fill:'currentColor','text-anchor':'middle'},t);
  }
  element('path',{d:'M43 23 V207 H330',stroke:'currentColor',opacity:.45,fill:'none'});
  element('line',{x1:x(18),x2:x(18),y1:23,y2:207,stroke:'currentColor','stroke-dasharray':'4 4',opacity:.4});
  lifespans.forEach((T,i) => {
    const d = Array.from({length:T+1},(_,t)=>(t===0?'M':'L')+x(t)+','+y(fraction(t,i))).join(' ');
    element('path',{d,fill:'none',stroke:colors[i],'stroke-width':2.4,'stroke-linecap':'round'});
    element('circle',{cx:x(T),cy:23,r:3.4,fill:colors[i]});
  });
  const cursor = element('line',{y1:23,y2:207,stroke:'currentColor','stroke-dasharray':'2 3',opacity:.45});
  const dots = lifespans.map((T,i) => element('circle',{r:4,fill:colors[i],stroke:'white','stroke-width':1.2}));
  element('text',{x:x(18)+7,y:126,fill:'currentColor','font-size':10},'Age 18, 50%');
  element('text',{x:185,y:241,fill:'currentColor','font-size':10,'text-anchor':'middle'},'Actual age (years)');
  const bars = lifespans.map((T,i) => {
    const row = document.createElement('div');
    row.style.marginBottom = '.6rem';
    const heading = document.createElement('div');
    heading.style.cssText = 'display:flex;justify-content:space-between;font-size:.85rem;';
    const name = document.createElement('span');
    name.textContent = 'Lifespan: '+T+' years';
    const value = document.createElement('strong');
    heading.append(name,value);
    const track = document.createElement('div');
    track.style.cssText = 'height:8px;border-radius:4px;background:#8883;overflow:hidden;';
    const bar = document.createElement('div');
    bar.style.cssText = 'height:100%;border-radius:4px;background:'+colors[i];
    track.appendChild(bar);
    row.append(heading,track);
    progress.appendChild(row);
    return {value,bar};
  });
  function update() {
    const t = Number(slider.value);
    ageValue.textContent = t+' years';
    cursor.setAttribute('x1',x(t));
    cursor.setAttribute('x2',x(t));
    lifespans.forEach((T,i) => {
      const f = fraction(t,i);
      dots[i].setAttribute('cx',x(Math.min(t,T)));
      dots[i].setAttribute('cy',y(f));
      bars[i].value.textContent = (100*f).toFixed(1)+'%';
      bars[i].bar.style.width = (100*f)+'%';
    });
  }
  slider.addEventListener('input',update);
  update();
})();
</script>
{:/nomarkdown}

You can drag the age slider above to observe the subjective life progress corresponding to different ages.

## 3. The exponential half-life in the strict sense

The point you raised about finite lifespan is crucial. The half-life of a standard exponential function is defined as

$$
t_{1/2}=\frac{\ln 2}{k}.
$$

It is not the same as the time at which the cumulative integral over a finite horizon reaches one half.

| Actual lifespan | Midpoint of subjective life | Standard exponential half-life |
| ---: | ---: | ---: |
| 60 years | Age 18 | 23.09 years |
| 80 years | Age 18 | 19.63 years |
| 100 years | Age 18 | 18.65 years |
| Infinity | Age 18 | 18.00 years |

Only when $$T\to\infty$$ do we have

$$
k=\frac{\ln 2}{18}\approx 0.038508.
$$

In this case, the midpoint of subjective life is strictly equal to the half-life of the exponential function.

## 4. What does this model imply?

Taking an 80-year lifespan as an example, we can calculate the proportion of subjective time occupied by different stages of life.

{::nomarkdown}
<figure style="margin:1.5rem 0;padding:1rem;border:1px solid var(--global-divider-color,#8885);border-radius:8px;">
  <div style="font-weight:600;margin-bottom:1rem;">Distribution of subjective time over an 80-year lifespan</div>
  <div id="subjective-life-distribution" role="img" aria-label="Bar chart showing the proportion of subjective life experienced during different age intervals."></div>
</figure>
<script>
(() => {
  const k = 0.03530552471729686;
  const intervals = [[0,18],[18,30],[30,40],[40,50],[50,60],[60,70],[70,80]];
  const chart = document.getElementById('subjective-life-distribution');
  intervals.forEach(([a,b],i) => {
    const f = (Math.exp(-k*a)-Math.exp(-k*b))/-Math.expm1(-k*80);
    const row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:75px minmax(0,1fr) 48px;align-items:center;gap:8px;margin:.5rem 0;font-size:.85rem;';
    const label = document.createElement('span');
    label.textContent = a+'–'+b+' years';
    const track = document.createElement('div');
    const bar = document.createElement('div');
    bar.style.cssText = 'height:23px;border-radius:3px;background:'+(i===0?'#2563eb':'#93b4e8')+';width:'+(200*f)+'%;';
    track.appendChild(bar);
    const value = document.createElement('span');
    value.style.textAlign = 'right';
    value.textContent = (100*f).toFixed(1)+'%';
    row.append(label,track,value);
    chart.appendChild(row);
  });
})();
</script>
{:/nomarkdown}

According to this model:

- At age 18, you have already experienced 50% of your subjective life.
- At age 30, you have already experienced 69.5% of your subjective life.
- At age 40, you have already experienced 80.4% of your subjective life.
- At age 60, you have already experienced 93.6% of your subjective life.

Moreover, at age 80, the perceived speed of time will be

$$
\frac{v(80)}{v(18)}
=e^{0.035306(80-18)}
\approx 8.93
$$

times that at age 18.

## 5. Is the exponential model really reasonable?

In fact, there is another very interesting hypothesis: the subjective length of each year is inversely proportional to the length of life already experienced:

$$
w(t)=\frac{1}{t+a}.
$$

Here, $$a>0$$ is used to avoid the singularity at birth.

In this case, cumulative subjective time is logarithmic rather than exponential:

$$
F(t)=\frac{\ln(1+t/a)}{\ln(1+T/a)}.
$$

There is a fundamental difference between the two models: the exponential model assumes that the perceived speed of time increases by the same percentage each year, whereas the logarithmic model assumes that the perceived speed of time increases linearly with age.

**The claim that age 18 is the halfway point of life does not prove that human time perception follows an exponential law.** It merely provides a boundary condition for fitting the model. The three exponential functions we calculated above are all solutions that mathematically satisfy this condition exactly under the stated assumption, rather than laws of time perception validated by psychological experiments.
