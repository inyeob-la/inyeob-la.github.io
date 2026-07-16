---
layout: portfolio
title: "Cloud Microphysics"
permalink: /
author_profile: false
lang: en
translation_key: home
description: "Inyeob La studies cloud microphysics, aerosol-cloud interactions, and numerical cloud modeling at the University of Hyogo."
redirect_from:
  - /about/
  - /about.html
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero__copy">
    <p class="eyebrow">Cloud microphysics · Numerical cloud modeling</p>
    <h1 id="home-title">Inyeob La</h1>
    <p class="home-hero__lead">Cloud microphysics across observation, simulation, and experiment.</p>
    <p class="home-hero__summary">I investigate how aerosols, turbulence, and mixing with surrounding air shape cloud particles and cloud structure through observations, laboratory experiments, and numerical models that track representative particles.</p>
    <p class="home-hero__role">
      <strong>Specially Appointed Assistant Professor</strong>
      Graduate School of Information Science, University of Hyogo · <a href="https://s-shima-lab.sakura.ne.jp/en/" target="_blank" rel="noopener noreferrer">Shima Research Group</a>
    </p>
    <div class="home-hero__actions">
      <a class="button-link" href="{{ '/research/' | relative_url }}">Explore research</a>
      <a class="button-link button-link--secondary" href="{{ '/publications/' | relative_url }}">View publications</a>
    </div>
  </div>

  <figure class="home-hero__visual">
    <img src="{{ '/images/clouds-pacific.jpg' | relative_url }}" alt="Satellite view of open-cell and closed-cell clouds over the Pacific Ocean">
    <figcaption>Terra MODIS image: <a href="https://visibleearth.nasa.gov/images/136245/open-cell-and-closed-cell-clouds-pacific-ocean/136247l" target="_blank" rel="noopener noreferrer">NASA Visible Earth</a> · LANCE/EOSDIS Rapid Response.</figcaption>
  </figure>
</section>

<section class="content-section" aria-labelledby="about-heading">
  <div class="content-section__label">
    <p class="eyebrow">Profile</p>
    <h2 id="about-heading">About</h2>
  </div>
  <div>
    <p class="prose-large">My work connects the microphysical life of cloud particles to the larger-scale structure and evolution of clouds.</p>
    <p class="prose-copy">At the University of Hyogo, I work with <a href="https://s-shima-lab.sakura.ne.jp/en/" target="_blank" rel="noopener noreferrer">Prof. Shin-ichiro Shima</a> on numerical and observational studies of cloud microphysical processes. My research focuses on how aerosols, turbulence, and mixing between clouds and surrounding air affect droplet growth, precipitation, and cloud optical properties.</p>
    {% include research-network.html %}
  </div>
</section>

<section class="content-section" aria-labelledby="directions-heading">
  <div class="content-section__label">
    <p class="eyebrow">Research</p>
    <h2 id="directions-heading">Core directions</h2>
  </div>
  <div class="research-list">
    <article class="research-brief">
      <span class="research-brief__index">01</span>
      <h3>Marine stratocumulus</h3>
      <p>Observational analysis of how surrounding air mixes into clouds and changes cloud particles from top to bottom.</p>
    </article>
    <article class="research-brief">
      <span class="research-brief__index">02</span>
      <h3>Particle-based cloud modeling</h3>
      <p>High-resolution numerical models track representative aerosol and cloud particles to explain droplet formation, growth, and variability.</p>
    </article>
    <article class="research-brief">
      <span class="research-brief__index">03</span>
      <h3>Laboratory cloud chambers</h3>
      <p>Numerical simulations of convection and expansion chambers for investigating aerosol–cloud interactions under controlled conditions.</p>
    </article>
  </div>
</section>

<section class="content-section" aria-labelledby="focus-heading">
  <div class="content-section__label">
    <p class="eyebrow">Now</p>
    <h2 id="focus-heading">Current focus</h2>
  </div>
  <div class="focus-panel">
    <h2>From individual particles to cloud systems</h2>
    <p>I am currently examining how aerosol conditions and turbulent transport influence droplet activation, condensational growth, cloud-top mixing, precipitation processes, and cloud optical properties.</p>
    <div class="page-actions">
      <a class="button-link" href="{{ '/research/' | relative_url }}">Research overview</a>
      <a class="button-link button-link--secondary" href="mailto:{{ site.author.email }}">Contact me</a>
    </div>
  </div>
</section>

<section class="content-section" aria-labelledby="record-heading">
  <div class="content-section__label">
    <p class="eyebrow">Output</p>
    <h2 id="record-heading">Recent first-author papers</h2>
  </div>
  <div>
    {% include selected-publications.html lang="en" %}
    <div class="page-actions">
      <a class="button-link" href="{{ '/publications/' | relative_url }}">View selected papers</a>
      <a class="button-link button-link--secondary" href="https://scholar.google.com/citations?user=bovpp6UAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>
    </div>
  </div>
</section>
