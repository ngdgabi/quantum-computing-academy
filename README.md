# Quantum Computing Academy — Quadrilingual Interactive Study Platform (`HU / EN / 中文 / DE`)

**Live Demo (GitHub Pages):** https://ngdgabi.github.io/quantum-computing-academy/

An interactive, zero-dependency, offline-ready university-level study platform for **Quantum Computing**, covering the full journey from qubits, superposition, and entanglement through Shor's factoring, Grover's search, Hamiltonian simulation & QSVT/HHL, query lower bounds, `BQP`/`QMA` complexity, non-locality (CHSH & Mermin–Peres Magic Square), BB84 quantum cryptography, Quantum Machine Learning, and fault-tolerant Quantum Error Correction — with instant live switching across **Hungarian (`HU`)**, **English (`EN`)**, **Chinese (`中文`)**, and **German (`DE`)**.

---

## Highlights

- **4 Languages Live (`HU / EN / 中文 / DE`):** Instant switching across all UI chrome, 12 chapters, 40 glossary cards, 12 fundamental theorems, 6 myths, 24 pioneers, 24 mastery quizzes, SVG captions, and all 13 interactive simulators.
- **12 Chapters (4 Parts):**
  - **Part I — Quantum Foundations & Early Algorithms**
    - `00` Qubits, Superposition, Measurement, Gates, Entanglement & Teleportation
    - `01` Query Model, Phase Kickback, Deutsch–Jozsa & Bernstein–Vazirani
    - `02` Simon's Exponential Speedup & Hidden Mask Recovery
  - **Part II — Fourier Transform, Factoring & Quantum Search**
    - `03` Quantum Fourier Transform (QFT) & Quantum Phase Estimation (QPE)
    - `04` Shor's Factoring Algorithm, Continued Fractions & Abelian/Non-Abelian HSP
    - `05` Grover's Search, Amplitude Amplification, Counting & Quantum Walks
  - **Part III — Hamiltonian Simulation, Linear Systems & Complexity**
    - `06` Hamiltonian Simulation (Trotter, LCU, QSVT) & HHL Linear Systems
    - `07` Query Complexity Lower Bounds: Polynomial Method & Adversary Method
    - `08` Quantum Complexity Theory: `BQP`, `QMA`, Kitaev Clock Hamiltonian & `QIP = PSPACE`
  - **Part IV — Information, Non-Locality, Crypto, QML & Error Correction**
    - `09` Mixed States (`ρ`), Holevo's Bound, QRAC, SWAP-Test, CHSH & Magic Square
    - `10` BB84 QKD, Schmidt Decomposition, Quantum Bit Commitment, PAC QML & Dequantization
    - `11` Stabilizer Formalism, Gottesman–Knill, MBQC, Shor/Steane Codes & Threshold Theorem
- **13 Live Interactive Canvas Simulators:**
  1. **Bloch Sphere & Single-Qubit Gate Playground** (`H, X, Y, Z, S, T, Ry(π/4)`, Born probabilities, 100-shot histogram)
  2. **Quantum Teleportation Stepper** (3-qubit 8-basis amplitude tracker & `X^b Z^a` fidelity verification)
  3. **Deutsch–Jozsa & Bernstein–Vazirani Interference Lab** (signed amplitude bar chart showing exact cancellation)
  4. **Simon's Algorithm vs. Birthday Paradox Race** (live GF(2) Gaussian elimination vs. classical `Ω(√2ⁿ)` scaling)
  5. **QFT Spectrum & Quantum Phase Estimation (QPE) Lab** (shift-invariance & exact QPE distribution)
  6. **Shor's Factoring Lab** (`xᵃ mod N` + QFT spectrum + live Continued Fractions + `gcd(x^{r/2} ± 1, N)`)
  7. **Grover 2D Geometric Rotation & Over-Rotation Lab** (`|B⟩–|G⟩` circle + amplitude bars)
  8. **Hamiltonian Trotter Error & HHL/QSVT `1/x` Chebyshev Polynomial Lab**
  9. **Query Complexity Landscape** (`D(f)` vs `R(f)` vs `Q(f)` across 7 canonical problems)
  10. **Complexity Class Explorer & Kitaev History-State Penalty Visualizer**
  11. **Bell / CHSH Non-Locality Lab (75% vs 85.36%) & Mermin–Peres 3×3 Magic Square (8/9 vs 100%)**
  12. **BB84 QKD & Eavesdropper Detector** (Intercept-Resend vs. Optimal `π/8` attack & 11% QBER threshold)
  13. **Shor 9-Qubit Syndrome / Error Discretization & Fault-Tolerance Threshold Curve**
- **40 Quadrilingual Glossary Terms**, **12 Fundamental Theorems**, **6 Popular Myths vs. Realities**, **24 Pioneers**, **24 Mastery Quizzes**, **12 Custom Inline SVG Diagrams**, global search, Dark Observatory / Light Laboratory themes, and `localStorage` progress tracking.

---

## Run Locally

No build step or dependencies required — pure vanilla HTML/CSS/JavaScript:

```bash
python3 -m http.server 4220 --bind 127.0.0.1
```

Then open http://127.0.0.1:4220 in your browser.

---

## Original Authorship & Attribution Notice

All explanations, diagrams, interactive simulators, glossary definitions, theorems, and quiz questions in this repository are **100% independently and originally authored** in Hungarian, English, Chinese, and German for educational use.

This project is **NOT a translation** of Ronald de Wolf's *Quantum Computing: Lecture Notes* (`arXiv:1907.09415`, whose copyright explicitly prohibits unauthorized translations), nor does it reproduce copyrighted text or exercises from any textbook. Standard university quantum computing curricula and authoritative English references recommended for further reading include:

- Michael A. Nielsen & Isaac L. Chuang, *Quantum Computation and Quantum Information* (Cambridge University Press)
- Ronald de Wolf, *Quantum Computing: Lecture Notes* (CWI / University of Amsterdam, `arXiv:1907.09415` — original English notes)
- John Watrous, *The Theory of Quantum Information* (Cambridge University Press)
- John Preskill, *Lecture Notes for Physics 219: Quantum Computation* (Caltech)
