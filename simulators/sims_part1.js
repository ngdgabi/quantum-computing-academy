window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QC._u = {
  L(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.hu || obj.en || obj.de || "";
  },
  isLight() {
    return document.documentElement.getAttribute("data-theme") === "light";
  },
  pal() {
    const light = this.isLight();
    return {
      bg: light ? "#f8fafd" : "#080e1c",
      card: light ? "#eef3fa" : "#111b30",
      ink: light ? "#0f172a" : "#f1f5fb",
      muted: light ? "#475569" : "#94a3b8",
      grid: light ? "rgba(15,23,42,0.10)" : "rgba(148,163,184,0.14)",
      border: light ? "rgba(15,23,42,0.18)" : "rgba(148,163,184,0.28)",
      cyan: light ? "#0284c7" : "#38bdf8",
      violet: light ? "#6d28d9" : "#a78bfa",
      emerald: light ? "#059669" : "#34d399",
      amber: light ? "#d97706" : "#f59e0b",
      rose: light ? "#e11d48" : "#fb7185"
    };
  },
  setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.aspectRatio = `${w} / ${h}`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  },
  onTheme(fn) {
    const obs = new MutationObserver(() => { try { fn(); } catch {} });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  },
  fmtC(re, im) {
    const r = Math.abs(re) < 1e-4 ? 0 : re;
    const i = Math.abs(im) < 1e-4 ? 0 : im;
    if (i === 0) return r.toFixed(2);
    if (r === 0) return `${i.toFixed(2)}i`;
    return `${r.toFixed(2)}${i >= 0 ? "+" : ""}${i.toFixed(2)}i`;
  }
};

// =========================================================================
// LAB 1: BLOCH SPHERE & SINGLE-QUBIT GATE PLAYGROUND
// =========================================================================
window.QC.simulators.blochSphereLab = {
  cat: "foundations", ch: "ch0",
  title: {
    hu: "1. Labor — Bloch-gömb és Egyqubites Kapu Játszótér",
    en: "Lab 1 — Bloch Sphere & Single-Qubit Gate Playground",
    zh: "实验 1 — 布洛赫球与单量子比特门实验室",
    de: "Labor 1 — Bloch-Kugel & Ein-Qubit-Gatter-Labor"
  },
  desc: {
    hu: "Alkalmazz H, X, Y, Z, S, T és Ry(π/4) kapukat a |0⟩ állapotra, figyeld a 3D Bloch-vektor elfordulását, az interferenciát (H·Z·H = X!) és a Born-szabály szerinti mérés-összeomlást!",
    en: "Apply H, X, Y, Z, S, T, and Ry(π/4) gates starting from |0⟩; watch the 3D Bloch vector rotate, verify interference identities like H·Z·H = X, and run Born-rule measurements!",
    zh: "从 |0⟩ 出发施加 H、X、Y、Z、S、T 与 Ry(π/4) 门，实时观察三维布洛赫矢量旋转、干涉恒等式（H·Z·H = X）与玻恩规则测量坍缩！",
    de: "Wende H, X, Y, Z, S, T und Ry(π/4) auf |0⟩ an, beobachte den 3D-Bloch-Vektor, prüfe H·Z·H = X und simuliere Born-Messungen!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    // State: alpha = (ar, ai), beta = (br, bi)
    let st = { ar: 1, ai: 0, br: 0, bi: 0 };
    let trail = [[0, 0, 1]];
    let hist = { c0: 0, c1: 0 };
    let seq = ["|0⟩"];

    const s2 = Math.SQRT1_2;
    const c4 = Math.cos(Math.PI / 4), s4 = Math.sin(Math.PI / 4);
    const c8 = Math.cos(Math.PI / 8), s8 = Math.sin(Math.PI / 8);

    function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }

    const GATES = {
      H:  [[[s2, 0], [s2, 0]], [[s2, 0], [-s2, 0]]],
      X:  [[[0, 0], [1, 0]], [[1, 0], [0, 0]]],
      Y:  [[[0, 0], [0, -1]], [[0, 1], [0, 0]]],
      Z:  [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]],
      S:  [[[1, 0], [0, 0]], [[0, 0], [0, 1]]],
      T:  [[[1, 0], [0, 0]], [[0, 0], [c4, s4]]],
      Ry: [[[c8, 0], [-s8, 0]], [[s8, 0], [c8, 0]]]
    };

    function bloch() {
      // x = 2 Re(a* b), y = 2 Im(a* b), z = |a|^2 - |b|^2
      const x = 2 * (st.ar * st.br + st.ai * st.bi);
      const y = 2 * (st.ar * st.bi - st.ai * st.br);
      const p0 = st.ar * st.ar + st.ai * st.ai;
      const p1 = st.br * st.br + st.bi * st.bi;
      return { x, y, z: p0 - p1, p0, p1 };
    }

    function applyGate(name) {
      const M = GATES[name];
      const a = [st.ar, st.ai], b = [st.br, st.bi];
      const na = add(mul(M[0][0], a), mul(M[0][1], b));
      const nb = add(mul(M[1][0], a), mul(M[1][1], b));
      const norm = Math.hypot(na[0], na[1], nb[0], nb[1]) || 1;
      st = { ar: na[0] / norm, ai: na[1] / norm, br: nb[0] / norm, bi: nb[1] / norm };
      const bl = bloch();
      trail.push([bl.x, bl.y, bl.z]);
      if (trail.length > 18) trail.shift();
      seq.push(name);
      if (seq.length > 12) seq = ["…", ...seq.slice(-11)];
      draw();
    }

    el.innerHTML = `
      <div class="sim-controls">
        <div class="btn-row" style="gap:7px;">
          <button class="primary-btn small" data-g="H">H</button>
          <button class="secondary-btn small" data-g="X">X</button>
          <button class="secondary-btn small" data-g="Y">Y</button>
          <button class="secondary-btn small" data-g="Z">Z</button>
          <button class="secondary-btn small" data-g="S">S</button>
          <button class="secondary-btn small" data-g="T">T</button>
          <button class="secondary-btn small" data-g="Ry">R_y(π/4)</button>
          <button class="ghost-btn small" id="bsMeas1">${T({ hu: "Mérés (1×)", en: "Measure (1×)", zh: "测量 (1次)", de: "Messen (1×)" })}</button>
          <button class="ghost-btn small" id="bsMeas100">${T({ hu: "100 lövés", en: "100 Shots", zh: "采样 100 次", de: "100 Messungen" })}</button>
          <button class="ghost-btn small" id="bsReset">${T({ hu: "Reset |0⟩", en: "Reset |0⟩", zh: "重置 |0⟩", de: "Reset |0⟩" })}</button>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="bsCanvas"></canvas></div>
      <div class="sim-metrics" id="bsMetrics"></div>
      <div class="sim-log" id="bsLog"></div>
    `;

    const canvas = el.querySelector("#bsCanvas");
    const metricsEl = el.querySelector("#bsMetrics");
    const logEl = el.querySelector("#bsLog");

    el.querySelectorAll("[data-g]").forEach((btn) => btn.addEventListener("click", () => applyGate(btn.dataset.g)));
    el.querySelector("#bsReset").addEventListener("click", () => {
      st = { ar: 1, ai: 0, br: 0, bi: 0 };
      trail = [[0, 0, 1]];
      hist = { c0: 0, c1: 0 };
      seq = ["|0⟩"];
      draw();
    });
    el.querySelector("#bsMeas1").addEventListener("click", () => {
      const { p0 } = bloch();
      const out = Math.random() < p0 ? 0 : 1;
      if (out === 0) { st = { ar: 1, ai: 0, br: 0, bi: 0 }; hist.c0++; }
      else { st = { ar: 0, ai: 0, br: 1, bi: 0 }; hist.c1++; }
      const bl = bloch();
      trail.push([bl.x, bl.y, bl.z]);
      seq.push(`M→|${out}⟩`);
      draw();
    });
    el.querySelector("#bsMeas100").addEventListener("click", () => {
      const { p0 } = bloch();
      for (let i = 0; i < 100; i++) {
        if (Math.random() < p0) hist.c0++; else hist.c1++;
      }
      draw();
    });

    function proj(x, y, z, cx, cy, R) {
      // Isometric-like projection: x forward-left, y right, z up
      const px = cx + R * (y * 0.90 - x * 0.42);
      const py = cy + R * (-z * 0.92 + x * 0.34);
      return [px, py];
    }

    function draw() {
      const W = 740, H = 310;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const cx = 205, cy = 158, R = 112;
      // Sphere outline
      ctx.strokeStyle = P.border;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      // Equator ellipse
      ctx.strokeStyle = P.grid;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const ang = (a / 64) * Math.PI * 2;
        const [px, py] = proj(Math.cos(ang), Math.sin(ang), 0, cx, cy, R);
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      // Prime meridian (XZ)
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const ang = (a / 64) * Math.PI * 2;
        const [px, py] = proj(Math.cos(ang), 0, Math.sin(ang), cx, cy, R);
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Axes
      const axes = [
        { p: [1.18, 0, 0], n: [-1.05, 0, 0], lbl: "|+⟩ (X)", col: P.cyan },
        { p: [0, 1.18, 0], n: [0, -1.05, 0], lbl: "|+i⟩ (Y)", col: P.violet },
        { p: [0, 0, 1.18], n: [0, 0, -1.18], lbl: "|0⟩ (+Z)", col: P.emerald, nlbl: "|1⟩ (−Z)" }
      ];
      axes.forEach((ax) => {
        const [x1, y1] = proj(...ax.n, cx, cy, R);
        const [x2, y2] = proj(...ax.p, cx, cy, R);
        ctx.strokeStyle = P.grid; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = ax.col; ctx.font = "bold 11px monospace";
        ctx.fillText(ax.lbl, x2 + 4, y2 + 4);
        if (ax.nlbl) ctx.fillText(ax.nlbl, x1 - 24, y1 + 14);
      });

      // Trail
      if (trail.length > 1) {
        ctx.strokeStyle = P.amber;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        trail.forEach((pt, idx) => {
          const [px, py] = proj(pt[0], pt[1], pt[2], cx, cy, R);
          if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      // State vector
      const bl = bloch();
      const [vx, vy] = proj(bl.x, bl.y, bl.z, cx, cy, R);
      ctx.strokeStyle = P.cyan;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.fillStyle = P.cyan;
      ctx.beginPath(); ctx.arc(vx, vy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = P.bg; ctx.lineWidth = 2; ctx.stroke();

      // Right panel: Born probabilities & 100-shot histogram
      const rx = 400;
      ctx.fillStyle = P.ink; ctx.font = "bold 13px monospace";
      ctx.fillText(T({ hu: "Born-valószínűségek |α|², |β|²", en: "Born Probabilities |α|², |β|²", zh: "玻恩测量概率 |α|², |β|²", de: "Born-Wahrscheinlichkeiten" }), rx, 38);

      const bars = [
        { lbl: "|0⟩", val: bl.p0, col: P.emerald },
        { lbl: "|1⟩", val: bl.p1, col: P.violet }
      ];
      bars.forEach((b, i) => {
        const y = 56 + i * 44;
        ctx.fillStyle = P.muted; ctx.font = "bold 12px monospace";
        ctx.fillText(b.lbl, rx, y + 18);
        ctx.fillStyle = P.card;
        ctx.fillRect(rx + 36, y, 225, 24);
        ctx.fillStyle = b.col;
        ctx.fillRect(rx + 36, y, 225 * b.val, 24);
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`${(b.val * 100).toFixed(1)}%`, rx + 270, y + 17);
      });

      // Empirical histogram
      const tot = hist.c0 + hist.c1;
      ctx.fillStyle = P.ink; ctx.font = "bold 13px monospace";
      ctx.fillText(T({ hu: `Mérési hisztogram (N = ${tot})`, en: `Measurement Histogram (N = ${tot})`, zh: `实验采样直方图 (N = ${tot})`, de: `Mess-Histogramm (N = ${tot})` }), rx, 178);
      const hbars = [
        { lbl: "0", cnt: hist.c0, col: P.cyan },
        { lbl: "1", cnt: hist.c1, col: P.rose }
      ];
      hbars.forEach((b, i) => {
        const y = 196 + i * 40;
        const frac = tot ? b.cnt / tot : 0;
        ctx.fillStyle = P.muted; ctx.font = "bold 12px monospace";
        ctx.fillText(`|${b.lbl}⟩`, rx, y + 17);
        ctx.fillStyle = P.card;
        ctx.fillRect(rx + 36, y, 225, 22);
        ctx.fillStyle = b.col;
        ctx.fillRect(rx + 36, y, 225 * frac, 22);
        ctx.fillStyle = P.ink; ctx.font = "12px monospace";
        ctx.fillText(`${b.cnt} (${(frac * 100).toFixed(0)}%)`, rx + 268, y + 16);
      });

      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">|ψ⟩</div><div class="metric-val info">(${U.fmtC(st.ar, st.ai)})|0⟩ + (${U.fmtC(st.br, st.bi)})|1⟩</div></div>
        <div class="metric-card"><div class="metric-label">Bloch (x, y, z)</div><div class="metric-val">(${bl.x.toFixed(2)}, ${bl.y.toFixed(2)}, ${bl.z.toFixed(2)})</div></div>
        <div class="metric-card"><div class="metric-label">P(|0⟩) / P(|1⟩)</div><div class="metric-val good">${(bl.p0 * 100).toFixed(1)}% / ${(bl.p1 * 100).toFixed(1)}%</div></div>
      `;
      logEl.innerHTML = `<strong>${T({ hu: "Kapulánc:", en: "Gate sequence:", zh: "门序列：", de: "Gatterfolge:" })}</strong> <code>${seq.join(" → ")}</code> — ${T({
        hu: "Tipp: próbáld ki a <strong>H → Z → H</strong> sorozatot (pontosan <strong>X</strong>-et ad: a fázis-flip interferenciával bit-flippé alakul!).",
        en: "Tip: try <strong>H → Z → H</strong> (it equals <strong>X</strong>: phase flip becomes bit flip via interference!).",
        zh: "提示：试试 <strong>H → Z → H</strong>（等价于 <strong>X</strong> 门：相位翻转经干涉变为比特翻转！）。",
        de: "Tipp: Probiere <strong>H → Z → H</strong> (ergibt genau <strong>X</strong>: Phasen-Flip wird durch Interferenz zum Bit-Flip!)."
      })}`;
    }

    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 2: QUANTUM TELEPORTATION STEPPER (3-QUBIT AMPLITUDE TRACKER)
// =========================================================================
window.QC.simulators.teleportationLab = {
  cat: "foundations", ch: "ch0",
  title: {
    hu: "2. Labor — Kvantumteleportáció Léptető (3 Qubit & Bell-mérés)",
    en: "Lab 2 — Quantum Teleportation Stepper (3 Qubits & Bell Measurement)",
    zh: "实验 2 — 量子隐形传态分步模拟器（3 量子比特与贝尔测量）",
    de: "Labor 2 — Quantenteleportation Schritt-für-Schritt (3 Qubits)"
  },
  desc: {
    hu: "Állíts be tetszőleges |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩ állapotot Alice-nál, léptesd végig a 3-qubites áramkört, és nézd meg, hogyan állítja helyre Bob a klasszikus ab bitek (XᵇZᵃ) segítségével pontosan |ψ⟩-t!",
    en: "Choose any input |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩ at Alice, step through all 5 stages of the 3-qubit circuit, and watch Bob apply XᵇZᵃ using the 2 classical bits ab to recover |ψ⟩ with 100% fidelity!",
    zh: "设定 Alice 的任意初态 |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩，逐步演化 3 比特电路，观察 Bob 如何根据 2 比特经典结果 ab 施加 XᵇZᵃ 完美复原 |ψ⟩！",
    de: "Wähle ein beliebiges |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩ bei Alice, durchlaufe alle 5 Schritte und sieh, wie Bob mit XᵇZᵃ den Zustand exakt wiederherstellt!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let step = 0, thetaDeg = 60, phiDeg = 45, ab = "11";

    const stepLabels = [
      { hu: "0. Kezdőállapot |ψ⟩⊗|Φ⁺⟩", en: "0. Init |ψ⟩⊗|Φ⁺⟩", zh: "0. 初态 |ψ⟩⊗|Φ⁺⟩", de: "0. Start |ψ⟩⊗|Φ⁺⟩" },
      { hu: "1. Alice CNOT(1→2)", en: "1. Alice CNOT(1→2)", zh: "1. Alice CNOT(1→2)", de: "1. Alice CNOT(1→2)" },
      { hu: "2. Alice H(1)", en: "2. Alice H(1)", zh: "2. Alice H(1)", de: "2. Alice H(1)" },
      { hu: "3. Bell-mérés → ab", en: "3. Measure → ab", zh: "3. 测量 → ab", de: "3. Messung → ab" },
      { hu: "4. Bob XᵇZᵃ korrekció", en: "4. Bob XᵇZᵃ Fix", zh: "4. Bob XᵇZᵃ 修正", de: "4. Bob XᵇZᵃ Korrektur" }
    ];

    el.innerHTML = `
      <div class="sim-tabs" id="tpSteps"></div>
      <div class="sim-controls">
        <div class="ctrl"><label>θ <span id="tpThetaV">60°</span></label><input type="range" id="tpTheta" min="0" max="180" value="60"></div>
        <div class="ctrl"><label>φ <span id="tpPhiV">45°</span></label><input type="range" id="tpPhi" min="0" max="360" value="45"></div>
        <div class="ctrl"><label>${T({ hu: "Alice mérése (ab)", en: "Alice Outcome (ab)", zh: "Alice 测量结果 (ab)", de: "Alices Messergebnis (ab)" })}</label>
          <select id="tpAB"><option value="00">00 (I)</option><option value="01">01 (X)</option><option value="10">10 (Z)</option><option value="11" selected>11 (XZ)</option></select>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="tpCanvas"></canvas></div>
      <div class="sim-metrics" id="tpMetrics"></div>
      <div class="sim-log" id="tpLog"></div>
    `;

    const tabsEl = el.querySelector("#tpSteps");
    const canvas = el.querySelector("#tpCanvas");
    const metricsEl = el.querySelector("#tpMetrics");
    const logEl = el.querySelector("#tpLog");

    el.querySelector("#tpTheta").addEventListener("input", (e) => { thetaDeg = +e.target.value; el.querySelector("#tpThetaV").textContent = `${thetaDeg}°`; draw(); });
    el.querySelector("#tpPhi").addEventListener("input", (e) => { phiDeg = +e.target.value; el.querySelector("#tpPhiV").textContent = `${phiDeg}°`; draw(); });
    el.querySelector("#tpAB").addEventListener("change", (e) => { ab = e.target.value; draw(); });

    function computeAmps() {
      const th = (thetaDeg * Math.PI) / 180;
      const ph = (phiDeg * Math.PI) / 180;
      const a = [Math.cos(th / 2), 0];
      const b = [Math.sin(th / 2) * Math.cos(ph), Math.sin(th / 2) * Math.sin(ph)];
      const s2 = Math.SQRT1_2;
      // 8 basis states |q1 q2 q3>: 000..111
      let v = Array.from({ length: 8 }, () => [0, 0]);
      // Step 0: (a|0> + b|1>) (|00> + |11>)/sqrt(2)
      v[0] = [a[0] * s2, a[1] * s2]; // 000
      v[3] = [a[0] * s2, a[1] * s2]; // 011
      v[4] = [b[0] * s2, b[1] * s2]; // 100
      v[7] = [b[0] * s2, b[1] * s2]; // 111
      if (step >= 1) {
        // CNOT(1->2): swap 100<->110 (4<->6) and 101<->111 (5<->7)
        [v[4], v[6]] = [v[6], v[4]];
        [v[5], v[7]] = [v[7], v[5]];
      }
      if (step >= 2) {
        // H on q1: combine idx and idx^4
        const nv = Array.from({ length: 8 }, () => [0, 0]);
        for (let k = 0; k < 4; k++) {
          nv[k] = [(v[k][0] + v[k + 4][0]) * s2, (v[k][1] + v[k + 4][1]) * s2];
          nv[k + 4] = [(v[k][0] - v[k + 4][0]) * s2, (v[k][1] - v[k + 4][1]) * s2];
        }
        v = nv;
      }
      const aBit = +ab[0], bBit = +ab[1];
      const prefix = (aBit << 2) | (bBit << 1);
      if (step >= 3) {
        // Collapse to ab* and renormalize (*2)
        const nv = Array.from({ length: 8 }, () => [0, 0]);
        nv[prefix] = [v[prefix][0] * 2, v[prefix][1] * 2];
        nv[prefix + 1] = [v[prefix + 1][0] * 2, v[prefix + 1][1] * 2];
        v = nv;
      }
      if (step >= 4) {
        // Apply X^b then Z^a on Bob (q3)
        let b0 = v[prefix].slice(), b1 = v[prefix + 1].slice();
        if (bBit === 1) [b0, b1] = [b1, b0];
        if (aBit === 1) b1 = [-b1[0], -b1[1]];
        v[prefix] = b0;
        v[prefix + 1] = b1;
      }
      return { v, a, b, prefix, aBit, bBit };
    }

    function draw() {
      tabsEl.innerHTML = stepLabels.map((s, i) => `<button class="sim-tab ${i === step ? "active" : ""}" data-s="${i}">${T(s)}</button>`).join("");
      tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { step = +b.dataset.s; draw(); }));

      const W = 740, H = 260;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const { v, a, b, prefix, aBit, bBit } = computeAmps();
      const labels = ["000", "001", "010", "011", "100", "101", "110", "111"];
      const padL = 52, padR = 26, baseY = 205, maxH = 148;
      const colW = (W - padL - padR) / 8;

      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(T({ hu: "3-Qubites Bázisállapot-Amplitúdók |q₁ q₂ q₃⟩ (magasság = |amp|, szín = fázis)", en: "3-Qubit Basis Amplitudes |q₁ q₂ q₃⟩ (height = |amp|, badge = phase)", zh: "3 比特基态振幅 |q₁ q₂ q₃⟩（高度=|振幅|，颜色=相位）", de: "3-Qubit-Basisamplituden |q₁ q₂ q₃⟩ (Höhe = |Amp|, Farbe = Phase)" }), padL, 26);

      v.forEach((amp, i) => {
        const mag = Math.hypot(amp[0], amp[1]);
        const h = mag * maxH;
        const x = padL + i * colW + 10;
        const bw = colW - 20;
        const isSelected = i === prefix || i === prefix + 1;
        const phase = Math.atan2(amp[1], amp[0]);
        ctx.fillStyle = mag < 1e-4 ? P.grid : (isSelected ? P.cyan : P.violet);
        if (step >= 4 && isSelected) ctx.fillStyle = P.emerald;
        ctx.fillRect(x, baseY - h, bw, h);
        if (mag > 0.01) {
          ctx.fillStyle = P.ink; ctx.font = "10.5px monospace"; ctx.textAlign = "center";
          ctx.fillText(mag.toFixed(2), x + bw / 2, baseY - h - 18);
          ctx.fillStyle = P.amber;
          ctx.fillText(`${Math.round((phase * 180) / Math.PI)}°`, x + bw / 2, baseY - h - 5);
        }
        ctx.fillStyle = isSelected ? P.ink : P.muted; ctx.font = "bold 11.5px monospace"; ctx.textAlign = "center";
        ctx.fillText(`|${labels[i]}⟩`, x + bw / 2, baseY + 18);
        ctx.textAlign = "left";
      });

      const bob0 = v[prefix], bob1 = v[prefix + 1];
      const bobReady = step >= 3;
      const fid = bobReady ? Math.pow(Math.hypot(a[0] * bob0[0] + a[1] * bob0[1] + b[0] * bob1[0] + b[1] * bob1[1], a[0] * bob0[1] - a[1] * bob0[0] + b[0] * bob1[1] - b[1] * bob1[0]), 2) : 0;
      const fixStr = (aBit && bBit) ? "Z · X" : aBit ? "Z" : bBit ? "X" : "I (none)";

      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Eredeti |ψ⟩ (Alice)", en: "Original |ψ⟩ (Alice)", zh: "Alice 原始态 |ψ⟩", de: "Original |ψ⟩ (Alice)" })}</div><div class="metric-val info">(${U.fmtC(a[0], a[1])})|0⟩ + (${U.fmtC(b[0], b[1])})|1⟩</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Bob Korrekciója", en: "Bob Correction", zh: "Bob 修正门", de: "Bobs Korrektur" })}</div><div class="metric-val warn">${ab} → ${fixStr}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Bob Hűsége |⟨ψ|ψ_Bob⟩|²", en: "Bob Fidelity |⟨ψ|ψ_Bob⟩|²", zh: "Bob 态保真度", de: "Bobs Fidelität" })}</div><div class="metric-val ${step === 4 ? "good" : ""}">${step >= 3 ? (fid * 100).toFixed(1) + "%" : "—"}</div></div>
      `;

      const stepExplain = [
        { hu: "Alice ismeretlen |ψ⟩ qubitje és a megosztott EPR-pár (|00⟩+|11⟩)/√2 még függetlenek.", en: "Alice's unknown |ψ⟩ and the shared EPR pair (|00⟩+|11⟩)/√2 start unentangled.", zh: "Alice 的未知态 |ψ⟩ 与共享的 EPR 对 (|00⟩+|11⟩)/√2 初始时彼此独立。", de: "Alices unbekanntes |ψ⟩ und das geteilte EPR-Paar starten noch unverschränkt." },
        { hu: "Alice CNOT kapuja összefonja |ψ⟩-t az EPR-pár felével: a |100⟩ és |111⟩ komponensek átfordulnak |110⟩-ba és |101⟩-be.", en: "Alice's CNOT entangles |ψ⟩ with her half of the EPR pair.", zh: "Alice 施加 CNOT 将 |ψ⟩ 与自己持有的半个 EPR 对纠缠起来。", de: "Alices CNOT verschränkt |ψ⟩ mit ihrer Hälfte des EPR-Paares." },
        { hu: "Alice Hadamard-kapuja után mind a 4 kimenet (00, 01, 10, 11) pontosan 1/4 eséllyel jelenik meg, és Bob qubitje már tartalmazza |ψ⟩ egy Pauli-elforgatott mását!", en: "After Alice's H gate, all four outcomes (00,01,10,11) have equal probability 1/4, each pairing with a Pauli-rotated copy of |ψ⟩ at Bob!", zh: "施加 H 门后，四种测量结果（00、01、10、11）等概率各占 1/4，Bob 手中已是 |ψ⟩ 的 Pauli 变换版本！", de: "Nach Alices H-Gatter haben alle 4 Ergebnisse Wahrscheinlichkeit 1/4 und Bob hält eine Pauli-rotierte Kopie von |ψ⟩!" },
        { hu: `Alice megméri a saját két qubitjét (eredmény: ${ab}) — ezzel az eredeti |ψ⟩ megsemmisül (nincs klónozás!), és a 2 klasszikus bitet elküldi Bobnak (fénysebesség alatt!).`, en: `Alice measures her two qubits (outcome: ${ab})—destroying her copy (no-cloning!)—and sends the 2 classical bits to Bob (sub-luminal!).`, zh: `Alice 测量自己的两比特得到 ${ab}（原态销毁，不违背不可克隆定理），并通过经典信道把 2 比特发给 Bob。`, de: `Alice misst ihre zwei Qubits (Ergebnis: ${ab}) — das Original wird zerstört (No-Cloning!) — und sendet 2 klassische Bits.` },
        { hu: `Bob alkalmazza a ${fixStr} kaput, és pontosan 100,0%-os hűséggel visszakapja |ψ⟩-t!`, en: `Bob applies ${fixStr} and recovers |ψ⟩ with exact 100.0% fidelity!`, zh: `Bob 施加 ${fixStr} 门，以 100.0% 精确保真度恢复出 |ψ⟩！`, de: `Bob wendet ${fixStr} an und erhält |ψ⟩ mit exakt 100,0% Fidelität zurück!` }
      ];
      logEl.innerHTML = `<strong>${T(stepLabels[step])}:</strong> ${T(stepExplain[step])}`;
    }

    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 3: DEUTSCH-JOZSA & BERNSTEIN-VAZIRANI INTERFERENCE SIMULATOR
// =========================================================================
window.QC.simulators.djBvLab = {
  cat: "foundations", ch: "ch1",
  title: {
    hu: "3. Labor — Deutsch–Jozsa & Bernstein–Vazirani Interferencia-Szimulátor",
    en: "Lab 3 — Deutsch–Jozsa & Bernstein–Vazirani Interference Simulator",
    zh: "实验 3 — Deutsch–Jozsa 与 Bernstein–Vazirani 干涉模拟器",
    de: "Labor 3 — Deutsch–Jozsa & Bernstein–Vazirani Interferenz-Simulator"
  },
  desc: {
    hu: "Kövesd végig a |000⟩ → H⊗³ → O_{x,±} → H⊗³ lépéseket n = 3 qubiten! Nézd meg élőben, hogyan oltja ki egymást minden hamis ág destruktív interferenciával, hogy 1etlen lekérdezésből kiderüljön a globális tulajdonság vagy a titkos a kulcs!",
    en: "Step through |000⟩ → H⊗³ → O_{x,±} → H⊗³ on n = 3 qubits! Watch signed amplitudes flip under the phase oracle and destructively cancel every wrong branch in just 1 single query!",
    zh: "在 n = 3 比特上逐步演示 |000⟩ → H⊗³ → O_{x,±} → H⊗³：观察相位神谕如何翻转符号，以及最终 Hadamard 干涉如何在 1 次查询内精准聚焦到目标态！",
    de: "Durchlaufe |000⟩ → H⊗³ → O_{x,±} → H⊗³ auf n = 3 Qubits und beobachte live, wie konstruktive & destruktive Interferenz das Ergebnis in 1 einzigen Anfrage liefern!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let mode = "dj"; // dj | bv
    let djType = "bal_parity";
    let bvSecret = 5; // 101
    let step = 3;

    const steps = [
      { hu: "0. |000⟩", en: "0. |000⟩", zh: "0. |000⟩", de: "0. |000⟩" },
      { hu: "1. H⊗³ (szuperpozíció)", en: "1. H⊗³ (superposition)", zh: "1. H⊗³（均匀叠加）", de: "1. H⊗³ (Superposition)" },
      { hu: "2. O_{x,±} (fázis-orákulum)", en: "2. O_{x,±} (phase oracle)", zh: "2. O_{x,±}（相位神谕）", de: "2. O_{x,±} (Phasenorakel)" },
      { hu: "3. H⊗³ (interferencia!)", en: "3. H⊗³ (interference!)", zh: "3. H⊗³（量子干涉！）", de: "3. H⊗³ (Interferenz!)" }
    ];

    el.innerHTML = `
      <div class="sim-tabs" id="djModeTabs">
        <button class="sim-tab active" data-m="dj">Deutsch–Jozsa (n=3)</button>
        <button class="sim-tab" data-m="bv">Bernstein–Vazirani (n=3)</button>
      </div>
      <div class="sim-controls" id="djCtrls"></div>
      <div class="sim-tabs" id="djStepTabs"></div>
      <div class="sim-canvas-wrap"><canvas id="djCanvas"></canvas></div>
      <div class="sim-metrics" id="djMetrics"></div>
      <div class="sim-log" id="djLog"></div>
    `;

    const modeTabs = el.querySelector("#djModeTabs");
    const ctrlsEl = el.querySelector("#djCtrls");
    const stepTabs = el.querySelector("#djStepTabs");
    const canvas = el.querySelector("#djCanvas");
    const metricsEl = el.querySelector("#djMetrics");
    const logEl = el.querySelector("#djLog");

    modeTabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.m;
      modeTabs.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.m === mode));
      renderCtrls();
      draw();
    }));

    function renderCtrls() {
      if (mode === "dj") {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Orákulum típusa f(x)", en: "Oracle Function f(x)", zh: "神谕函数 f(x)", de: "Orakelfunktion f(x)" })}</label>
            <select id="djSel">
              <option value="const0" ${djType === "const0" ? "selected" : ""}>${T({ hu: "Konstans 0 (mind 0)", en: "Constant 0 (all 0)", zh: "常量 0（全为 0）", de: "Konstant 0 (alle 0)" })}</option>
              <option value="const1" ${djType === "const1" ? "selected" : ""}>${T({ hu: "Konstans 1 (mind 1)", en: "Constant 1 (all 1)", zh: "常量 1（全为 1）", de: "Konstant 1 (alle 1)" })}</option>
              <option value="bal_parity" ${djType === "bal_parity" ? "selected" : ""}>${T({ hu: "Kiegyensúlyozott (paritás)", en: "Balanced (parity x₀⊕x₁⊕x₂)", zh: "平衡函数（奇偶校验）", de: "Balanciert (Parität)" })}</option>
              <option value="bal_half" ${djType === "bal_half" ? "selected" : ""}>${T({ hu: "Kiegyensúlyozott (első 4 nulla)", en: "Balanced (first 4 zeros)", zh: "平衡函数（前 4 个为 0）", de: "Balanciert (erste 4 Nullen)" })}</option>
            </select>
          </div>`;
        ctrlsEl.querySelector("#djSel").addEventListener("change", (e) => { djType = e.target.value; draw(); });
      } else {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Titkos 3-bites kulcs a", en: "Secret 3-Bit String a", zh: "3 比特秘密串 a", de: "Geheimer 3-Bit-Schlüssel a" })}</label>
            <select id="bvSel">
              ${Array.from({ length: 8 }, (_, k) => `<option value="${k}" ${k === bvSecret ? "selected" : ""}>a = ${k.toString(2).padStart(3, "0")}</option>`).join("")}
            </select>
          </div>`;
        ctrlsEl.querySelector("#bvSel").addEventListener("change", (e) => { bvSecret = +e.target.value; draw(); });
      }
    }

    function popcount(x) { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
    function evalF(i) {
      if (mode === "bv") return popcount(i & bvSecret) & 1;
      if (djType === "const0") return 0;
      if (djType === "const1") return 1;
      if (djType === "bal_parity") return popcount(i) & 1;
      return i < 4 ? 0 : 1;
    }

    function hadamard3(arr) {
      const out = new Array(8).fill(0);
      const scale = 1 / Math.sqrt(8);
      for (let j = 0; j < 8; j++) {
        let sum = 0;
        for (let i = 0; i < 8; i++) sum += ((popcount(i & j) & 1) ? -1 : 1) * arr[i];
        out[j] = sum * scale;
      }
      return out;
    }

    function draw() {
      stepTabs.innerHTML = steps.map((s, i) => `<button class="sim-tab ${i === step ? "active" : ""}" data-s="${i}">${T(s)}</button>`).join("");
      stepTabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { step = +b.dataset.s; draw(); }));

      let amps = [1, 0, 0, 0, 0, 0, 0, 0];
      if (step >= 1) amps = hadamard3(amps);
      if (step >= 2) amps = amps.map((v, i) => (evalF(i) ? -v : v));
      if (step >= 3) amps = hadamard3(amps);

      const W = 740, H = 265;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const padL = 54, padR = 24, midY = 145, scaleY = 92;
      const colW = (W - padL - padR) / 8;

      ctx.strokeStyle = P.border; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(W - padR, midY); ctx.stroke();
      ctx.fillStyle = P.muted; ctx.font = "11px monospace";
      ctx.fillText("+1.0", 12, midY - scaleY + 4);
      ctx.fillText(" 0.0", 12, midY + 4);
      ctx.fillText("−1.0", 12, midY + scaleY + 4);

      amps.forEach((v, i) => {
        const x = padL + i * colW + 10;
        const bw = colW - 20;
        const bh = v * scaleY;
        ctx.fillStyle = Math.abs(v) < 1e-4 ? P.grid : (v >= 0 ? P.cyan : P.rose);
        if (v >= 0) ctx.fillRect(x, midY - bh, bw, bh);
        else ctx.fillRect(x, midY, bw, -bh);

        ctx.fillStyle = P.ink; ctx.font = "11px monospace"; ctx.textAlign = "center";
        if (Math.abs(v) > 0.01) {
          ctx.fillText((v >= 0 ? "+" : "") + v.toFixed(2), x + bw / 2, v >= 0 ? midY - bh - 7 : midY - bh + 14);
        }
        ctx.fillStyle = P.muted; ctx.font = "bold 11.5px monospace";
        ctx.fillText(`|${i.toString(2).padStart(3, "0")}⟩`, x + bw / 2, H - 14);
        ctx.textAlign = "left";
      });

      const p000 = amps[0] * amps[0];
      const bvStr = bvSecret.toString(2).padStart(3, "0");
      const verdict = mode === "dj"
        ? (p000 > 0.99 ? T({ hu: "KONSTANS (|000⟩ = 100%)", en: "CONSTANT (|000⟩ = 100%)", zh: "常量函数（|000⟩ = 100%）", de: "KONSTANT (|000⟩ = 100%)" })
                       : T({ hu: "KIEGYENSÚLYOZOTT (|000⟩ = 0%!)", en: "BALANCED (|000⟩ = 0%!)", zh: "平衡函数（|000⟩ = 0%！）", de: "BALANCIERT (|000⟩ = 0%!)" }))
        : `|${bvStr}⟩ → 100%`;

      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Kvantum lekérdezések", en: "Quantum Queries", zh: "量子查询次数", de: "Quantenanfragen" })}</div><div class="metric-val good">1</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Klasszikus determinisztikus", en: "Classical Deterministic", zh: "经典确定性查询", de: "Klassisch deterministisch" })}</div><div class="metric-val warn">${mode === "dj" ? "5 (2ⁿ⁻¹+1)" : "3 (n)"}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "3. lépés kimenete", en: "Step 3 Measurement", zh: "第 3 步测量输出", de: "Ergebnis (Schritt 3)" })}</div><div class="metric-val info">${step === 3 ? verdict : "…"}</div></div>
      `;
      logEl.innerHTML = mode === "dj"
        ? T({
            hu: "A kék sávok pozitív, a piros sávok negatív amplitúdót jeleznek! Kiegyensúlyozott függvénynél pontosan 4 pozitív és 4 negatív ág van a 2. lépésben, ezért a 3. lépésben a |000⟩ amplitúdója <strong>nullára oltja ki magát</strong>!",
            en: "Cyan bars are positive amplitudes and rose bars are negative! For any balanced function, Step 2 has 4 positive and 4 negative amplitudes—so in Step 3 the amplitude of |000⟩ <strong>cancels to exact zero</strong>!",
            zh: "青色代表正振幅，玫红代表负振幅！对任意平衡函数，第 2 步正好有 4 正 4 负，因此在第 3 步 |000⟩ 的振幅<strong>完全相消为零</strong>！",
            de: "Cyan = positive, Rosa = negative Amplitude! Bei balancierten Funktionen heben sich die 4 positiven und 4 negativen Zweige in Schritt 3 bei |000⟩ exakt auf Null weg!"
          })
        : T({
            hu: `Bernstein–Vazirani módban a 2. lépés fázismintázata pontosan a |${bvStr}⟩ Walsh–Hadamard bázisvektora — ezért a 3. lépés H⊗³ kapuja 100%-os konstruktív interferenciával egyetlen csúcsba (|${bvStr}⟩) fókuszálja a teljes amplitúdót!`,
            en: `In Bernstein–Vazirani mode, Step 2 imprints the exact Walsh–Hadamard column for a = ${bvStr}—so Step 3's H⊗³ focuses 100% of amplitude onto |${bvStr}⟩ in one single query!`,
            zh: `在 Bernstein–Vazirani 模式下，第 2 步印刻出 a = ${bvStr} 对应的 Walsh–Hadamard 特征向量，第 3 步 H⊗³ 将 100% 振幅精准聚焦于 |${bvStr}⟩！`,
            de: `Im Bernstein–Vazirani-Modus prägt Schritt 2 exakt den Walsh–Hadamard-Vektor von a = ${bvStr} auf — Schritt 3 bündelt 100% der Amplitude auf |${bvStr}⟩!`
          });
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 4: SIMON'S ALGORITHM VS. CLASSICAL BIRTHDAY PARADOX RACE
// =========================================================================
window.QC.simulators.simonBirthdayLab = {
  cat: "foundations", ch: "ch2",
  title: {
    hu: "4. Labor — Simon-Algoritmus vs. Klasszikus Születésnap-Paradoxon Verseny",
    en: "Lab 4 — Simon's Algorithm vs. Classical Birthday-Paradox Race",
    zh: "实验 4 — Simon 算法 vs. 经典生日悖论竞赛",
    de: "Labor 4 — Simon-Algorithmus vs. Klassisches Geburtstagsparadoxon"
  },
  desc: {
    hu: "Gyűjts kvantum-lekérdezésekkel j·s = 0 (mod 2) egyenleteket, figyeld a valós GF(2) Gauss-eliminációt, és hasonlítsd össze a klasszikus ütközéskeresés Ω(√2ⁿ) exponenciális robbanásával!",
    en: "Collect quantum samples satisfying j·s = 0 (mod 2), watch live GF(2) Gaussian elimination recover the hidden mask s in O(n) queries, and race against classical Ω(√2ⁿ) birthday sampling!",
    zh: "通过量子查询收集满足 j·s = 0 (mod 2) 的正交向量，实时运行 GF(2) 高斯消元在 O(n) 步解出秘密掩码 s，并与经典 Ω(√2ⁿ) 生日碰撞赛跑！",
    de: "Sammle Quantenproben mit j·s = 0 (mod 2), löse s live per GF(2)-Gauß-Elimination in O(n) Anfragen und vergleiche mit der klassischen Ω(√2ⁿ)-Kollisionssuche!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let n = 6;
    let secret = 0;
    let qQueries = 0, cQueries = 0;
    let basis = []; // GF(2) reduced row echelon basis
    let samples = [];
    let cSeen = new Map();
    let cFound = false;

    function popcount(x) { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
    function reset() {
      const N = 1 << n;
      secret = 1 + Math.floor(Math.random() * (N - 1));
      qQueries = 0; cQueries = 0; basis = []; samples = []; cSeen = new Map(); cFound = false;
      draw();
    }
    function insertGF2(v) {
      let x = v;
      for (const b of basis) {
        const msb = 31 - Math.clz32(b);
        if ((x >> msb) & 1) x ^= b;
      }
      if (x !== 0) {
        basis.push(x);
        basis.sort((a, b) => b - a);
        return true;
      }
      return false;
    }
    function runQuantumStep() {
      if (basis.length >= n - 1) return;
      const N = 1 << n;
      let j = 0;
      do { j = Math.floor(Math.random() * N); } while ((popcount(j & secret) & 1) !== 0);
      qQueries++;
      const indep = insertGF2(j);
      samples.push({ j, indep });
      draw();
    }
    function runClassicalBatch(k) {
      if (cFound) return;
      const N = 1 << n;
      for (let t = 0; t < k && !cFound; t++) {
        const x = Math.floor(Math.random() * N);
        const canonical = Math.min(x, x ^ secret);
        cQueries++;
        if (cSeen.has(canonical) && cSeen.get(canonical) !== x) {
          cFound = true;
        } else {
          cSeen.set(canonical, x);
        }
      }
      draw();
    }

    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>n (bits) <span id="smNV">6</span></label><input type="range" id="smN" min="4" max="10" value="6"></div>
        <div class="btn-row" style="gap:7px;">
          <button class="primary-btn small" id="smQ1">${T({ hu: "+1 Kvantum lekérdezés", en: "+1 Quantum Query", zh: "+1 量子查询", de: "+1 Quantenanfrage" })}</button>
          <button class="secondary-btn small" id="smC5">${T({ hu: "+5 Klasszikus próba", en: "+5 Classical Samples", zh: "+5 经典采样", de: "+5 Klassische Proben" })}</button>
          <button class="ghost-btn small" id="smReset">${T({ hu: "Új titkos s", en: "New Secret s", zh: "重新生成 s", de: "Neues s" })}</button>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="smCanvas"></canvas></div>
      <div class="sim-metrics" id="smMetrics"></div>
      <div class="sim-log" id="smLog"></div>
    `;

    const canvas = el.querySelector("#smCanvas");
    const metricsEl = el.querySelector("#smMetrics");
    const logEl = el.querySelector("#smLog");

    el.querySelector("#smN").addEventListener("input", (e) => { n = +e.target.value; el.querySelector("#smNV").textContent = n; reset(); });
    el.querySelector("#smQ1").addEventListener("click", runQuantumStep);
    el.querySelector("#smC5").addEventListener("click", () => runClassicalBatch(5));
    el.querySelector("#smReset").addEventListener("click", reset);

    function draw() {
      const W = 740, H = 260;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      // Scaling comparison chart: n = 4..16 (log scale)
      const padL = 58, padR = 26, padT = 36, padB = 40;
      const cw = W - padL - padR, ch = H - padT - padB;
      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(T({ hu: "Skálázódás (log₂ lekérdezésszám): Quantum O(n) vs. Classical Ω(√2ⁿ)", en: "Scaling (log₂ queries): Quantum O(n) vs. Classical Birthday Ω(√2ⁿ)", zh: "查询复杂度对比（log₂ 尺度）：量子 O(n) vs. 经典生日界 Ω(√2ⁿ)", de: "Skalierung (log₂ Anfragen): Quanten O(n) vs. Klassisch Ω(√2ⁿ)" }), padL, 22);

      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();

      const nMin = 4, nMax = 16, yMax = 9;
      const xOf = (nv) => padL + ((nv - nMin) / (nMax - nMin)) * cw;
      const yOf = (logv) => (H - padB) - (Math.min(logv, yMax) / yMax) * ch;

      for (let y = 0; y <= yMax; y += 3) {
        const py = yOf(y);
        ctx.strokeStyle = P.grid; ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
        ctx.fillStyle = P.muted; ctx.font = "10.5px monospace";
        ctx.fillText(`2^${y}`, 16, py + 4);
      }

      // Classical curve: 0.5*n (log2(sqrt(2^n)))
      ctx.strokeStyle = P.rose; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let nv = nMin; nv <= nMax; nv++) {
        const px = xOf(nv), py = yOf(nv / 2);
        if (nv === nMin) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Quantum curve: log2(n)
      ctx.strokeStyle = P.emerald; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let nv = nMin; nv <= nMax; nv++) {
        const px = xOf(nv), py = yOf(Math.log2(nv));
        if (nv === nMin) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Highlight current n vertical line
      const cx = xOf(n);
      ctx.strokeStyle = P.cyan; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, H - padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = P.cyan; ctx.font = "bold 11px monospace";
      ctx.fillText(`n=${n}`, cx - 12, H - 14);

      // Legend
      ctx.fillStyle = P.rose; ctx.fillText("— Classical Birthday: ~√2ⁿ", padL + 16, padT + 18);
      ctx.fillStyle = P.emerald; ctx.fillText("— Simon Quantum: ~n", padL + 16, padT + 36);

      const qSolved = basis.length >= n - 1;
      const secretStr = secret.toString(2).padStart(n, "0");
      const expectedC = Math.round(Math.sqrt(Math.PI * (1 << n) / 2));

      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Kvantum rang / cél", en: "Quantum Rank / Goal", zh: "量子矩阵秩 / 目标", de: "Quanten-Rang / Ziel" })}</div><div class="metric-val ${qSolved ? "good" : "info"}">${basis.length} / ${n - 1} (${qQueries} q)</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Klasszikus próbák", en: "Classical Samples", zh: "经典采样数", de: "Klassische Proben" })}</div><div class="metric-val ${cFound ? "warn" : "bad"}">${cQueries} ${cFound ? "✓" : `(~${expectedC})`}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Titkos s", en: "Hidden Mask s", zh: "隐藏掩码 s", de: "Geheimes s" })}</div><div class="metric-val good">${qSolved || cFound ? secretStr : "?".repeat(n)}</div></div>
      `;

      const recent = samples.slice(-5).map((s) => `<code>${s.j.toString(2).padStart(n, "0")}</code>${s.indep ? "✓" : "(dep)"}`).join(", ");
      logEl.innerHTML = qSolved
        ? `<strong>${T({ hu: "Kvantum győzelem!", en: "Quantum Solved!", zh: "量子求解成功！", de: "Quanten-Sieg!" })}</strong> ${T({
            hu: `Mindössze ${qQueries} lekérdezésből teljes lett az ${n - 1} független egyenlet, a GF(2) nulltér egyedi megoldása: <code>s = ${secretStr}</code>!`,
            en: `Only ${qQueries} queries yielded ${n - 1} linearly independent equations; the unique nonzero GF(2) nullspace vector is <code>s = ${secretStr}</code>!`,
            zh: `仅用 ${qQueries} 次量子查询即集齐 ${n - 1} 个线性无关方程，GF(2) 零空间唯一非零解为 <code>s = ${secretStr}</code>！`,
            de: `Nur ${qQueries} Anfragen lieferten ${n - 1} unabhängige Gleichungen; eindeutige GF(2)-Lösung: <code>s = ${secretStr}</code>!`
          })}`
        : `${T({ hu: "Utolsó j·s=0 minták:", en: "Recent j·s=0 samples:", zh: "最近采样的正交向量：", de: "Letzte j·s=0 Proben:" })} ${recent || "—"}`;
    }

    reset();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 5: QUANTUM FOURIER TRANSFORM (QFT) & PHASE ESTIMATION (QPE)
// =========================================================================
window.QC.simulators.qftQpeLab = {
  cat: "core_alg", ch: "ch3",
  title: {
    hu: "5. Labor — QFT Frekvenciaspektrum & Kvantum Fázisbecslés (QPE)",
    en: "Lab 5 — QFT Frequency Spectrum & Quantum Phase Estimation (QPE)",
    zh: "实验 5 — 量子傅里叶变换（QFT）频谱与相位估计（QPE）",
    de: "Labor 5 — QFT-Frequenzspektrum & Quantenphasenschätzung (QPE)"
  },
  desc: {
    hu: "Válts két mód között: (A) Nézd meg, hogyan alakítja a QFT az r-periodikus állapotot éles csúcsokká az N/r többszöröseinél (eltolás-invariancia!); (B) Állíts be tetszőleges φ ∈ [0,1) sajátfázist és n precíziós qubitet a QPE pontos valószínűségi eloszlásához!",
    en: "Switch between two labs: (A) Apply the QFT to an r-periodic state on N = 32 and verify shift-invariance + peaks at multiples of N/r; (B) Set any eigenphase φ ∈ [0,1) and precision qubits n to plot exact QPE output probabilities!",
    zh: "双模式交互：(A) 对 N = 32 上的 r-周期态施加 QFT，验证平移不变性与 N/r 倍数处的尖峰；(B) 调节真实本征相位 φ 与精度比特数 n，绘制 QPE 精确概率分布！",
    de: "Zwei Modi: (A) QFT eines r-periodischen Zustands auf N = 32 mit Spitzen bei Vielfachen von N/r (Shift-Invarianz!); (B) Wähle Eigenphase φ ∈ [0,1) und n Präzisions-Qubits für die exakte QPE-Verteilung!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let tab = "qft"; // qft | qpe
    let period = 4, shift = 1;
    let phi = 0.3125, nQ = 4;

    el.innerHTML = `
      <div class="sim-tabs" id="qfTabs">
        <button class="sim-tab active" data-t="qft">${T({ hu: "A) QFT Periódus-Spektrum (N=32)", en: "A) QFT Periodic Spectrum (N=32)", zh: "A) QFT 周期频谱 (N=32)", de: "A) QFT Periodenspektrum (N=32)" })}</button>
        <button class="sim-tab" data-t="qpe">${T({ hu: "B) Kvantum Fázisbecslés (QPE)", en: "B) Quantum Phase Estimation (QPE)", zh: "B) 量子相位估计 (QPE)", de: "B) Quantenphasenschätzung (QPE)" })}</button>
      </div>
      <div class="sim-controls" id="qfCtrls"></div>
      <div class="sim-canvas-wrap"><canvas id="qfCanvas"></canvas></div>
      <div class="sim-metrics" id="qfMetrics"></div>
      <div class="sim-log" id="qfLog"></div>
    `;

    const tabsEl = el.querySelector("#qfTabs");
    const ctrlsEl = el.querySelector("#qfCtrls");
    const canvas = el.querySelector("#qfCanvas");
    const metricsEl = el.querySelector("#qfMetrics");
    const logEl = el.querySelector("#qfLog");

    tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      tab = b.dataset.t;
      tabsEl.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
      renderCtrls();
      draw();
    }));

    function renderCtrls() {
      if (tab === "qft") {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Periódus r", en: "Period r", zh: "周期 r", de: "Periode r" })} <span id="qfRV">${period}</span></label><input type="range" id="qfR" min="2" max="11" value="${period}"></div>
          <div class="ctrl"><label>${T({ hu: "Eltolás s (offset)", en: "Shift offset s", zh: "平移偏移量 s", de: "Verschiebung s" })} <span id="qfSV">${shift}</span></label><input type="range" id="qfS" min="0" max="10" value="${shift}"></div>
        `;
        ctrlsEl.querySelector("#qfR").addEventListener("input", (e) => { period = +e.target.value; ctrlsEl.querySelector("#qfRV").textContent = period; draw(); });
        ctrlsEl.querySelector("#qfS").addEventListener("input", (e) => { shift = +e.target.value; ctrlsEl.querySelector("#qfSV").textContent = shift; draw(); });
      } else {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Valódi fázis φ", en: "True Phase φ", zh: "真实相位 φ", de: "Wahre Phase φ" })} <span id="qfPV">${phi.toFixed(4)}</span></label><input type="range" id="qfP" min="0" max="0.99" step="0.005" value="${phi}"></div>
          <div class="ctrl"><label>${T({ hu: "Precíziós qubitek n", en: "Precision Qubits n", zh: "精度量子比特 n", de: "Präzisions-Qubits n" })} <span id="qfNV">${nQ}</span></label><input type="range" id="qfN" min="3" max="6" value="${nQ}"></div>
        `;
        ctrlsEl.querySelector("#qfP").addEventListener("input", (e) => { phi = +e.target.value; ctrlsEl.querySelector("#qfPV").textContent = phi.toFixed(4); draw(); });
        ctrlsEl.querySelector("#qfN").addEventListener("input", (e) => { nQ = +e.target.value; ctrlsEl.querySelector("#qfNV").textContent = nQ; draw(); });
      }
    }

    function draw() {
      const W = 740, H = 260;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const padL = 46, padR = 20, baseY = 222, maxH = 170;

      if (tab === "qft") {
        const N = 32;
        const pts = [];
        for (let a = shift % period; a < N; a += period) pts.push(a);
        const m = pts.length;
        const probs = [];
        for (let k = 0; k < N; k++) {
          let re = 0, im = 0;
          for (const a of pts) {
            const ang = (2 * Math.PI * a * k) / N;
            re += Math.cos(ang); im += Math.sin(ang);
          }
          probs.push((re * re + im * im) / (N * m));
        }
        const maxP = Math.max(...probs, 0.01);
        const bw = (W - padL - padR) / N;
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`QFT |ψ_{r=${period}, s=${shift % period}}⟩  (N = 32, peaks near k ≈ c · 32/${period})`, padL, 24);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

        probs.forEach((pr, k) => {
          const h = (pr / maxP) * maxH;
          ctx.fillStyle = pr > 0.08 ? P.cyan : P.violet;
          ctx.fillRect(padL + k * bw + 2, baseY - h, Math.max(bw - 4, 3), h);
          if (k % 4 === 0) {
            ctx.fillStyle = P.muted; ctx.font = "10px monospace";
            ctx.fillText(String(k), padL + k * bw + 2, baseY + 15);
          }
        });

        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Periódus r & Eltolás s", en: "Period r & Shift s", zh: "周期 r 与偏移 s", de: "Periode r & Shift s" })}</div><div class="metric-val info">r = ${period}, s = ${shift % period}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Csúcsok távolsága (N/r)", en: "Peak Spacing (N/r)", zh: "频峰间距 (N/r)", de: "Spitzenabstand (N/r)" })}</div><div class="metric-val good">${(N / period).toFixed(2)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Eltolás hatása P(k)-ra", en: "Effect of Shift s on P(k)", zh: "平移 s 对 P(k) 影响", de: "Einfluss von s auf P(k)" })}</div><div class="metric-val good">${T({ hu: "0% (invariáns!)", en: "0% (invariant!)", zh: "0%（平移不变！）", de: "0% (invariant!)" })}</div></div>
        `;
        logEl.innerHTML = T({
          hu: "Húzd el az <strong>Eltolás s</strong> csúszkát: a mérési valószínűségek <strong>egyáltalán nem mozdulnak el</strong> (a globális eltolás csak fázistényezőt ad a QFT után)! Ha r nem osztója N = 32-nek, a csúcsok enyhén kiszélesednek, de továbbra is az N/r többszöröseinél koncentrálódnak.",
          en: "Drag the <strong>Shift offset s</strong> slider: the measurement probabilities stay <strong>completely invariant</strong> (time shifts become pure phases in Fourier space)! Even when r does not divide 32, probability still clusters tightly around multiples of 32/r.",
          zh: "拖动<strong>平移偏移量 s</strong>滑块：测量概率分布<strong>完全不变</strong>（时域平移仅在频域变为相位因子）！即使 r 不整除 32，概率峰依然高度集中在 32/r 的整数倍附近。",
          de: "Verschiebe den <strong>Offset s</strong>: Das Spektrum bleibt <strong>völlig unverändert</strong> (Zeitverschiebung wird zu reiner Phase)! Selbst wenn r kein Teiler von 32 ist, sammeln sich die Spitzen bei Vielfachen von 32/r."
        });
      } else {
        const M = 1 << nQ;
        const probs = [];
        let bestK = 0, bestP = -1;
        for (let k = 0; k < M; k++) {
          const d = phi - k / M;
          let p;
          if (Math.abs(Math.sin(Math.PI * d)) < 1e-10) p = 1;
          else p = Math.pow(Math.sin(Math.PI * M * d) / (M * Math.sin(Math.PI * d)), 2);
          probs.push(p);
          if (p > bestP) { bestP = p; bestK = k; }
        }
        const bw = (W - padL - padR) / M;
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`QPE Distribution (n = ${nQ}, M = ${M}, true 2ⁿφ = ${(M * phi).toFixed(2)})`, padL, 24);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

        probs.forEach((pr, k) => {
          const h = pr * maxH;
          ctx.fillStyle = k === bestK ? P.emerald : P.cyan;
          ctx.fillRect(padL + k * bw + 1, baseY - h, Math.max(bw - 2, 2), h);
          const stepLbl = M <= 16 ? 1 : (M <= 32 ? 4 : 8);
          if (k % stepLbl === 0) {
            ctx.fillStyle = P.muted; ctx.font = "9.5px monospace";
            ctx.fillText(String(k), padL + k * bw + 1, baseY + 15);
          }
        });

        const estPhi = bestK / M;
        const err = Math.abs(phi - estPhi);
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Legvalószínűbb k / 2ⁿ", en: "Peak Estimate k / 2ⁿ", zh: "最高概率估计 k / 2ⁿ", de: "Beste Schätzung k / 2ⁿ" })}</div><div class="metric-val good">${bestK}/${M} = ${estPhi.toFixed(4)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Csúcs valószínűsége", en: "Peak Probability", zh: "峰值概率", de: "Spitzenwahrscheinlichkeit" })}</div><div class="metric-val info">${(bestP * 100).toFixed(1)}%</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Becslési hiba |φ − φ̂|", en: "Error |φ − φ̂|", zh: "估计误差 |φ − φ̂|", de: "Fehler |φ − φ̂|" })}</div><div class="metric-val ${err < 1 / M ? "good" : "warn"}">${err.toFixed(4)}</div></div>
        `;
        logEl.innerHTML = T({
          hu: "Ha 2ⁿφ egész szám (pl. φ = 0,3125 = 5/16, n = 4), a QPE <strong>100%-os pontossággal</strong> találja el! Általános φ esetén legalább <strong>4/π² ≈ 40,5%</strong> eséllyel a legközelebbi rácsponthoz jut, és minden extra precíziós qubit megfelezi a hibát.",
          en: "Whenever 2ⁿφ is an exact integer (e.g., φ = 0.3125 = 5/16 at n = 4), QPE hits with <strong>100% certainty</strong>! For arbitrary φ, the nearest grid point always gets at least <strong>4/π² ≈ 40.5%</strong> probability, and each extra qubit halves the error.",
          zh: "当 2ⁿφ 恰为整数时（如 n=4, φ=5/16=0.3125），QPE 以 <strong>100% 概率</strong>命中！对一般 φ，最近格点至少获得 <strong>4/π² ≈ 40.5%</strong> 概率，每增加 1 个精度比特误差减半。",
          de: "Ist 2ⁿφ ganzzahlig (z. B. φ = 5/16 bei n = 4), trifft QPE mit <strong>100%</strong>! Für allgemeines φ erhält der nächste Gitterpunkt mindestens <strong>4/π² ≈ 40,5%</strong>; jedes weitere Qubit halbiert den Fehler."
        });
      }
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};
