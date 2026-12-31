<div align="center">

# ESD: Beyond Data and Model Scaling for Embodied Self-Driving

**Richer spatial, temporal, and behavioral supervision from the same driving logs — within a compact 64-token online BEV-to-trajectory planner.**

<!-- Keep teaser.webp as the top figure; badges link directly to arXiv, local PDF, and GitHub Pages -->
[![arXiv](https://img.shields.io/badge/arXiv-2612.48132-b31b1b?style=for-the-badge)](https://arxiv.org/abs/2612.48132)
[![Paper](https://img.shields.io/badge/Paper-PDF-0c2927?style=for-the-badge)](paper.pdf)
[![Project Page](https://img.shields.io/badge/Project_Page-GitHub_Pages-0e766e?style=for-the-badge)](https://coowai.github.io/ESD/)
[![Driving Demos](https://img.shields.io/badge/Demos-On--Vehicle_Clips-0c2927?style=for-the-badge)](#closed-loop-on-vehicle-demos)
[![Offline Demo](https://img.shields.io/badge/Offline_Bundle-HTML-2a6f68?style=for-the-badge)](ESD-standalone.html)
[![BibTeX](https://img.shields.io/badge/Cite-BibTeX-5d6c69?style=for-the-badge)](#citation)

<br>

<img src="assets/figures/teaser.webp" alt="ESD: Beyond Data and Model Scaling for Embodied Self-Driving overview" width="100%">

*Figure 1: One recorded scene, three complementary offline-concentrated supervision pathways — spatial (`32G+32N`), temporal (`+0.5 s` training-only residual world model), and behavioral (`DriveOptimizer`) — achieving large planning accuracy and safety gains with a nearly unchanged online footprint.*

</div>

---

## Highlights

- **−23.47% FDE₅ & −21.85% ADE₅**: Reduces five-second displacement error from `2.73 m → 2.09 m` (FDE₅) and `1.06 m → 0.83 m` (ADE₅) over a homogeneous 64-token baseline on a clip-disjoint **7,510-frame** validation benchmark (`1,935` clips; trained on `7.31M` planning frames across `402,703` clips).
- **+5.62 pp Collision-Free Rate**: Improves joint collision-free rate (Total NC) from `91.12% → 96.74%`, with dynamic collision-free rate rising from `94.15% → 98.71%` and static collision-free rate from `96.92% → 98.03%`.
- **Compact Online Footprint**: Keeps **10.21 M** active online parameters (`+1.34%`), **11.84 G** core MACs (`+0.26%`), **18.23 ms** A100 FP32 p50 latency (~55 Hz), and **276.9 MiB** peak memory.
- **Zero Inference Overhead for World Modeling & Post-Training**: Both the `0.623 M`-parameter `+0.5 s` residual world-model decoder and `DriveOptimizer` are strictly **training-only** and never execute onboard.

---

## Closed-Loop On-Vehicle Demos

Animated previews auto-play directly below. **Click any preview** to open the full-resolution `.mp4` clip, or explore all clips with the interactive lightbox player on the [project page](index.html) (and offline in [`ESD-standalone.html`](ESD-standalone.html)).

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="assets/video/left-turn.mp4"><img src="assets/video/left-turn.gif" alt="Complex left turn closed-loop demonstration" width="100%"></a>
      <br><strong>01 · Complex left turn</strong> (<code>0:06</code>) · <a href="assets/video/left-turn.mp4">MP4&nbsp;↗</a><br>
      Turning across oncoming e-bikes, scooters, and mixed cross traffic.
    </td>
    <td width="50%" valign="top">
      <a href="assets/video/pedestrian-yield.mp4"><img src="assets/video/pedestrian-yield.gif" alt="Yielding to a pedestrian closed-loop demonstration" width="100%"></a>
      <br><strong>02 · Yielding to a pedestrian</strong> (<code>0:04</code>) · <a href="assets/video/pedestrian-yield.mp4">MP4&nbsp;↗</a><br>
      Stops at a marked crossing at night until the pedestrian clears the lane.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="assets/video/intersection-merge.mp4"><img src="assets/video/intersection-merge.gif" alt="Intersection merge closed-loop demonstration" width="100%"></a>
      <br><strong>03 · Intersection merge</strong> (<code>0:08</code>) · <a href="assets/video/intersection-merge.mp4">MP4&nbsp;↗</a><br>
      Merging at night while a crossing SUV and oncoming traffic narrow the lane.
    </td>
    <td width="50%" valign="top">
      <a href="assets/video/cut-in-brake.mp4"><img src="assets/video/cut-in-brake.gif" alt="Hard braking for a cut-in closed-loop demonstration" width="100%"></a>
      <br><strong>04 · Hard braking for a cut-in</strong> (<code>0:08</code>) · <a href="assets/video/cut-in-brake.mp4">MP4&nbsp;↗</a><br>
      Extreme cut-in handled with a full stop short of the lead vehicle.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="assets/video/cyclist-avoidance.mp4"><img src="assets/video/cyclist-avoidance.gif" alt="Avoiding a stationary cyclist closed-loop demonstration" width="100%"></a>
      <br><strong>05 · Avoiding a stationary cyclist</strong> (<code>0:06</code>) · <a href="assets/video/cyclist-avoidance.mp4">MP4&nbsp;↗</a><br>
      Smooth lateral offset around a cyclist standing at the kerb at dusk.
    </td>
    <td width="50%" valign="top">
      <a href="assets/video/night-truck.mp4"><img src="assets/video/night-truck.gif" alt="Dusk stationary truck avoidance closed-loop demonstration" width="100%"></a>
      <br><strong>06 · Dusk: stationary truck</strong> (<code>0:04</code>) · <a href="assets/video/night-truck.mp4">MP4&nbsp;↗</a><br>
      Lateral offset around a truck parked in the driving lane at dusk.
    </td>
  </tr>
</table>

> **Scope & Privacy Notice:** These clips are qualitative closed-loop onboard demonstrations recorded outside the open-loop benchmark (not a statistical safety evaluation). On-screen telemetry overlays (timestamp, driving mode, ego speed) have been removed, legible third-party licence plates are pixelated, and the yellow stroke indicates the planner's intended path.

<!-- Optional maintainer note: GitHub strips relative `<video src="assets/video/...">` tags in Markdown READMEs, so optimized GIF previews are used here for immediate inline playback. To upgrade any clip to GitHub's native inline video player, drag and drop the `.mp4` into GitHub's web README editor to generate a `https://github.com/user-attachments/assets/...` URL. -->

---

## Real-Road Predicted Trajectory Comparisons

<p align="center">
  <img src="assets/figures/road-grid.webp" alt="2x2 real-road predicted trajectory comparison between Baseline and ESD-Rep + DriveOptimizer" width="100%">
</p>

*Five-second predicted trajectories (`0.2 s` markers) projected onto front-camera views comparing Baseline (orange) and ESD-Rep + DriveOptimizer (teal) across four real-road scenarios. Scope: open-loop visualization overlays, not executed vehicle paths.*

<details>
<summary><strong>Inspect individual scenes (full width)</strong></summary>

<br>

| **01 · Wet multi-lane road** — Following a braking lead sedan | **02 · Intersection approach** — Approaching a decelerating truck |
| :---: | :---: |
| <img src="assets/scenes/road-1.webp" alt="Wet multi-lane road trajectory comparison" width="100%"> | <img src="assets/scenes/road-2.webp" alt="Intersection approach trajectory comparison" width="100%"> |

| **03 · Urban traffic queue** — Multi-lane interaction | **04 · Wet tree-lined road** — Vehicle following |
| :---: | :---: |
| <img src="assets/scenes/road-3.webp" alt="Urban traffic queue trajectory comparison" width="100%"> | <img src="assets/scenes/road-4.webp" alt="Wet tree-lined road trajectory comparison" width="100%"> |

</details>

---

## Overview

End-to-end (E2E) autonomous driving typically scales by expanding dataset volume or enlarging online model capacity. Under standard trajectory imitation, however, each recorded frame is supervised predominantly by a single executed ego trajectory, leaving rich spatial corridor structure, short-horizon traffic dynamics, and multi-objective behavioral constraints under-exploited.

We formulate **supervision efficiency** — maximizing decision-relevant learning signals extracted per recorded frame under a fixed dataset, unchanged perception interface, and constant onboard inference budget — and instantiate it in **ESD (Embodied Self-Driving)** via three complementary mechanisms:

| Dimension | Mechanism | Online Cost | Core Idea |
| :--- | :--- | :---: | :--- |
| **01 · Spatial** | **Global + Navigation Queries (`32G + 32N`)** | `+1.34%` params, `+0.26%` MACs | Splits the 64-token bottleneck into 32 route-agnostic global tokens and 32 heading-anchored corridor tokens coupled via unidirectional `G → N` attention and group-wise anti-collapse regularization (SIGReg). |
| **02 · Temporal** | **Residual World Model (`+0.5 s`)** | **Zero** (training-only) | A lightweight `0.623 M` decoder trains global queries to predict `+0.5 s` dynamic-foreground residuals atop detached current geometry/features, distilling short-horizon foresight into the scene bottleneck and discarding the head at inference. |
| **03 · Behavioral** | **DriveOptimizer** | **Zero** (training-only) | Coordinates multi-objective post-training around the primary imitation anchor (`MAIN`: position + demonstration jerk), reinforcing aligned safety/kinematic tasks via positive projection (`BOOST`) and bounding curb/comfort updates in a conflict-averse trust region (`CORRECT`). |

---

## Main Results

### Open-Loop Planning Precision & Safety

Evaluated on the clip-disjoint **7,510-frame** validation benchmark (`1,935` clips) in FP32 precision (TF32 disabled). Displacement errors (`ADE`, `FDE`) are in meters (↓ lower is better); collision-free rates (`NC`), drivable-area compliance (`DAC`), time-to-collision safety (`TTC`), and normalized ego progress (`EP`) are in percent (↑ higher is better).

| Configuration | ADE₃ ↓ | ADE₅ ↓ | FDE₃ ↓ | FDE₅ ↓ | Dyn. NC ↑ | Stat. NC ↑ | Total NC ↑ | DAC ↑ | TTC ↑ | EP ↑ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Baseline (`64G`) | 0.46 | 1.06 | 1.19 | 2.73 | 94.15 | 96.92 | 91.12 | 98.48 | 82.94 | 95.77 |
| ESD-Nav (`32G+32N`) | 0.42 | 0.95 | 1.07 | 2.41 | 96.21 | 97.86 | 94.09 | 98.58 | 85.65 | 96.18 |
| ESD-Fut (`64G` + residual WM) | 0.44 | 1.02 | 1.14 | 2.61 | 95.18 | 97.40 | 92.60 | 98.27 | 83.38 | 95.56 |
| ESD-Rep (`32G+32N` + residual WM) | 0.41 | 0.92 | 1.04 | 2.33 | 97.31 | 97.96 | 95.27 | 98.43 | 87.35 | **96.44** |
| **ESD-Rep + DriveOptimizer (Full)** | **0.38** | **0.83** | **0.94** | **2.09** | **98.71** | **98.03** | **96.74** | **98.64** | **89.15** | 96.25 |

<details>
<summary><strong>Full behavioral post-training comparison (AdamW vs. DriveOptimizer, Manuscript Table 3)</strong></summary>

<br>

| Checkpoint | ADE₃ ↓ | ADE₅ ↓ | FDE₃ ↓ | FDE₅ ↓ | Dyn. NC ↑ | Stat. NC ↑ | Total NC ↑ | DAC ↑ | TTC ↑ | EP ↑ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Baseline (`64G`) | 0.46 | 1.06 | 1.19 | 2.73 | 94.15 | 96.92 | 91.12 | 98.48 | 82.94 | 95.77 |
| Baseline + AdamW | 0.46 | 1.05 | 1.18 | 2.67 | 95.98 | 97.60 | 93.60 | 98.06 | 84.46 | 96.36 |
| Baseline + DriveOptimizer | 0.44 | 1.01 | 1.13 | 2.58 | 95.86 | 97.46 | 93.32 | 98.55 | 85.31 | 95.91 |
| ESD-Rep (`32G+32N`) | 0.41 | 0.92 | 1.04 | 2.33 | 97.31 | 97.96 | 95.27 | 98.43 | 87.35 | 96.44 |
| ESD-Rep + AdamW | **0.38** | 0.84 | 0.95 | 2.10 | **98.85** | **98.32** | **97.18** | 98.58 | **90.07** | **96.50** |
| ESD-Rep + DriveOptimizer | **0.38** | **0.83** | **0.94** | **2.09** | 98.71 | 98.03 | 96.74 | **98.64** | 89.15 | 96.25 |

</details>

### Online Inference Complexity & Runtime Efficiency

Single-sample semantic-BEV planner invocation on one NVIDIA A100-SXM4-80GB (FP32, TF32 disabled, 400 synchronized invocations; Manuscript Table 6). `DriveOptimizer` modifies offline optimization only and leaves the deployed network identical to `ESD-Rep`.

| Configuration | Online Params (M) | Train-Only Params (M) | Core MACs (G) | GPU p50 / p95 (ms) | Peak Mem. (MiB) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Baseline (`64G`) | 10.073 | 0.000 | 11.808 | 15.060 / 15.326 | 273.8 |
| ESD-Nav (`32G+32N`) | 10.208 | 0.000 | 11.839 | 17.851 / 17.948 | 274.3 |
| ESD-Fut (`64G`) | 10.073 | 0.623 | 11.808 | 15.327 / 15.412 | 276.4 |
| **ESD-Rep / Full (`32G+32N`)** | **10.208** | **0.623** | **11.839** | **18.226 / 18.294** | **276.9** |

---

## Paper

The full 19-page technical report (*ESD Project, Model Innovation Team, COOWA Tech Co., Ltd.*) is available on **[arXiv:2612.48132](https://arxiv.org/abs/2612.48132)** and directly in this repository as **[`paper.pdf`](paper.pdf)**.

---

## Repository Structure

This repository contains the **public project page, technical report PDF, demonstration media assets, and offline presentation bundle** for ESD (no proprietary training, data-pipeline, or deployment code is included):

```text
.
├── index.html              # Dependency-free interactive project homepage (GitHub Pages entry)
├── styles.css              # Responsive layout and visual styling
├── script.js               # Scene switcher, results table, lightbox & video modal, BibTeX copy
├── favicon.svg             # Site icon
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── paper.pdf               # Full technical report (19 pages)
├── ESD-standalone.html     # Self-contained offline single-file page (embedded figures & videos)
├── assets/
│   ├── figures/            # Paper teaser (Figure 1), 2x2 road overview, and Open Graph preview
│   ├── scenes/             # Individual front-camera trajectory comparison panels (road-1..4)
│   └── video/              # Six closed-loop MP4 clips, WebP posters, and animated GIF previews
└── README.md               # Project showcase, demo gallery, and GitHub Pages guide
```

---

## Project Page & Local Preview

### GitHub Pages

The interactive project page is configured for direct GitHub Pages publishing from `main` / `/ (root)` (`.nojekyll` included):

- **arXiv**: [https://arxiv.org/abs/2612.48132](https://arxiv.org/abs/2612.48132)
- **Project Page**: [https://coowai.github.io/ESD/](https://coowai.github.io/ESD/)
- **Repository**: [https://github.com/COOWAI/ESD](https://github.com/COOWAI/ESD)

### Local Preview

No build step or package installation is required:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser, or open [`ESD-standalone.html`](ESD-standalone.html) directly for completely offline viewing (keeping `paper.pdf` in the same folder preserves the Paper download button).

---

## Citation

If you find ESD useful in your research, please cite:

```bibtex
@article{esd2026,
  title         = {ESD: Beyond Data and Model Scaling for Embodied Self-Driving},
  author        = {{ESD Project, Model Innovation Team}},
  journal       = {arXiv preprint arXiv:2612.48132},
  year          = {2026},
  eprint        = {2612.48132},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2612.48132}
}
```
