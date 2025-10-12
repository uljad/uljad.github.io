---
layout: page
title: Heart Rate Measurement PCB
description: ECG device implementation with instrumentation amplifier and active band-pass filter for heart rate monitoring
img: assets/img/portfolio/ECG/pcb.jpg
importance: 6
category: Engineering
related_publications: false
---

This project was the finalization of my Electronics I class. The heart rate monitor connects to the electrode and outputs the final QRS waveform that can be measured with an oscilloscope connected to the exposed pins. An extensive literature review was performed on the physiology of the generation of the cardiac muscle signal and the forms of its conduction. The ECG device was implemented with a right lec circuit for the common mode rejection, an instrumentation amplifier tested on Cadence Virtuoso and an active band-pass filter along with the necessary decoupling capacitors. Altium was used to prepare the final PCB for manufacture.

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/ECG/pcb.jpg" title="PCB Design" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/portfolio/ECG/schematic1.jpg" title="Schematic Design" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    PCB layout and schematic design for the heart rate measurement device with instrumentation amplifier and band-pass filter.
</div>

**Technologies Used:** Altium, Cadence, MATLAB

**Project Link:** [Google Drive Folder](https://drive.google.com/drive/folders/1FGnCuJrwKWiO48tweAPvH9bvPuundnva?usp=sharing)
