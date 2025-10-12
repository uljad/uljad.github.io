---
layout: page
title: The Pressure is on You
description: Semiautomated blood pressure and heart rate measuring device with real-time data visualization
img: assets/img/portfolio/pulse/analysis.png
importance: 4
category: Engineering
related_publications: false
---

This project was part of the Embedded Systems Class in Spring 2021. The objective was to build a semiautomated blood pressure and heart rate measuring device by interfacing with an I2C Honeywell ® Pressure Sensor through an ATmega32u4 microcontroller. In order to challenge ourselves further, our group decided to use pyserial in order to plot the pressure measurements in real time and create a user interface that allows for data to be imported from older time points or collected in real time from scratch.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/pulse/analysis.png" title="Data Analysis" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/pulse/I2C.jpg" title="I2C Communication" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/pulse/cuff_measurement.jpg" title="Cuff Measurement" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    System components and measurement setup for the blood pressure monitoring device.
</div>

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/portfolio/pulse/pressure_raw.jpg" title="Raw Pressure Data" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Real-time pressure measurement data visualization and analysis.
</div>

**Technologies Used:** C++, Arduino, Python

**Project Link:** [GitHub Repository](https://github.com/uljadberdica1000/Embedded_Challenge_Spr21)
