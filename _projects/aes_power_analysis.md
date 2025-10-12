---
layout: page
title: Hardware Design and Power Analysis Attack of AES
description: Breaking AES encryption through side-channel vulnerability analysis using Correlation Power Analysis (CPA) attacks
img: assets/img/portfolio/Capstone/GoodScheme.png
importance: 2
category: Engineering
related_publications: false
---

This project seeks to break the most widely used symmetric cipher, the Advanced Encryption Standard (AES) by exploiting it's side-channel vulnerability when operational in hardware, thus enabling an attacker to implement side-channel analysis techniques like the Correlation Power Analysis (CPA) attack to retrieve the encryption key. A successful CPA attack can replace an exhaustive key search, which would need 2^128 computations in the worst case scenario. An iterative key search in CPA would run 256 times for each key byte, ultimately reducing the computationally secure problem to a trivial one.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/GoodScheme.png" title="Attack Scheme" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/ActualModel.jpg" title="Actual Model" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/Attack_Last_Round.png" title="Attack Last Round" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Overview of the AES power analysis attack methodology and implementation.
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/bitwise_success_real.png" title="Bitwise Success" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/hamming_distances_2.png" title="Hamming Distances" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/Capstone/table.png" title="Results Table" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Analysis results showing successful key recovery through power analysis techniques.
</div>

**Technologies Used:** Python, C++, LaTeX

**Project Link:** [GitHub Repository](https://github.com/uljadberdica1000/SCA11_AES)
