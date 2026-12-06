window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 6: SHOR'S FACTORING & CONTINUED FRACTIONS SIMULATOR
// =========================================================================
window.QC.simulators.shorLab = {
  cat: "core_alg", ch: "ch4",
  title: {
    hu: "6. Labor — Shor Faktorizálási Labor (ModExp + QFT + Lánctörtek + GCD)",
    en: "Lab 6 — Shor's Factoring Lab (ModExp + QFT + Continued Fractions + GCD)",
    zh: "实验 6 — Shor 大数分解全流程实验室（模幂 + QFT + 连分数 + GCD）",
    de: "Labor 6 — Shors Faktorisierungs-Labor (ModExp + QFT + Kettenbrüche + ggT)"
  },
  desc: {
    hu: "Válassz egy összetett N számot és egy hozzá relatív prím x alapot! Nézd meg az xᵃ mod N periodikus mintázatát, a QFT mérési csúcsait, és futtass élő lánctört-közelítést (Continued Fractions) + gcd(x^{r/2} ± 1, N) faktorizálást!",
    en: "Pick a composite N and coprime base x; inspect the periodic sequence xᵃ mod N alongside its QFT measurement spectrum, sample a peak b, run Continued Fractions to extract r, and factor N via gcd(x^{r/2} ± 1, N)!",
    zh: "选择合数 N 与互质底数 x，同时查看 xᵃ mod N 的周期波形与 QFT 频率尖峰，采样峰位 b，实时运行连分数算法恢复周期 r 并用 gcd(x^{r/2} ± 1, N) 分解 N！",
    de: "Wähle ein zusammengesetztes N und eine teilerfremde Basis x: Beobachte xᵃ mod N, das QFT-Spektrum, die Kettenbruch-Approximation von r und die Faktorisierung via ggT(x^{r/2} ± 1, N)!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    const CASES = {
      15: [2, 4, 7, 8, 11, 13, 14],
      21: [2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20],
      33: [2, 4, 5, 7, 8, 10, 13, 14, 16, 17, 20, 23, 25, 26, 28, 29, 31],
      35: [2, 3, 4, 6, 8, 9, 11, 12, 13, 16, 17, 18, 19, 22, 23, 24, 26, 27, 29, 31, 32, 33],
      39: [2, 4, 5, 7, 8, 10, 11, 14, 16, 17, 19, 20, 22, 23, 25, 28, 29, 31, 32, 34, 35, 37]
    };
    let N = 15, x = 7, sampledB = null;

    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
    function modPow(base, exp, mod) {
      let res = 1, b = base % mod, e = exp;
      while (e > 0) { if (e & 1) res = (res * b) % mod; b = (b * b) % mod; e >>= 1; }
      return res;
    }
    function findOrder(xv, Nv) {
      let cur = xv % Nv, r = 1;
      while (cur !== 1 && r <= Nv) { cur = (cur * xv) % Nv; r++; }
      return r;
    }
    function convergents(num, den) {
      const convs = [];
      let p0 = 0, q0 = 1, p1 = 1, q1 = 0;
      let a = num, b = den;
      while (b !== 0) {
        const q = Math.floor(a / b);
        const p2 = q * p1 + p0;
        const q2 = q * q1 + q0;
        convs.push([p2, q2]);
        p0 = p1; q0 = q1; p1 = p2; q1 = q2;
        [a, b] = [b, a - q * b];
      }
      return convs;
    }

    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${T({ hu: "Összetett szám N", en: "Composite N", zh: "合数 N", de: "Zusammengesetztes N" })}</label>
          <select id="shN"><option value="15" selected>N = 15 (3×5)</option><option value="21">N = 21 (3×7)</option><option value="33">N = 33 (3×11)</option><option value="35">N = 35 (5×7)</option><option value="39">N = 39 (3×13)</option></select>
        </div>
        <div class="ctrl"><label>${T({ hu: "Alap x (gcd=1)", en: "Base x (gcd=1)", zh: "互质底数 x", de: "Basis x (ggT=1)" })}</label>
          <select id="shX"></select>
        </div>
        <div class="btn-row">
          <button class="primary-btn small" id="shSample">${T({ hu: "QFT Mérés (Mintavétel |b⟩)", en: "Measure QFT Peak |b⟩", zh: "测量 QFT 峰位 |b⟩", de: "QFT-Peak |b⟩ messen" })}</button>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="shCanvas"></canvas></div>
      <div class="sim-metrics" id="shMetrics"></div>
      <div class="sim-log" id="shLog"></div>
    `;

    const selN = el.querySelector("#shN");
    const selX = el.querySelector("#shX");
    const canvas = el.querySelector("#shCanvas");
    const metricsEl = el.querySelector("#shMetrics");
    const logEl = el.querySelector("#shLog");

    function fillX() {
      const xs = CASES[N];
      if (!xs.includes(x)) x = xs[0];
      selX.innerHTML = xs.map((v) => `<option value="${v}" ${v === x ? "selected" : ""}>x = ${v}</option>`).join("");
    }
    selN.addEventListener("change", () => { N = +selN.value; sampledB = null; fillX(); draw(); });
    selX.addEventListener("change", () => { x = +selX.value; sampledB = null; draw(); });

    function qftProbs(r, Q) {
      const pts = [];
      for (let a = 0; a < Q; a += r) pts.push(a);
      const m = pts.length;
      const probs = [];
      for (let b = 0; b < Q; b++) {
        let re = 0, im = 0;
        for (const a of pts) {
          const ang = (2 * Math.PI * a * b) / Q;
          re += Math.cos(ang); im += Math.sin(ang);
        }
        probs.push((re * re + im * im) / (Q * m));
      }
      return probs;
    }

    el.querySelector("#shSample").addEventListener("click", () => {
      const r = findOrder(x, N);
      const Q = 64;
      const probs = qftProbs(r, Q);
      let u = Math.random(), acc = 0, pick = 0;
      for (let b = 0; b < Q; b++) { acc += probs[b]; if (u <= acc) { pick = b; break; } }
      sampledB = pick;
      draw();
    });

    function draw() {
      const r = findOrder(x, N);
      const Q = 64;
      const probs = qftProbs(r, Q);
      if (sampledB === null) {
        // default to first nonzero peak near Q/r
        sampledB = Math.round(Q / r);
      }

      const W = 740, H = 280;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      // Top panel: x^a mod N (a = 0..23)
      ctx.fillStyle = P.ink; ctx.font = "bold 11.5px monospace";
      ctx.fillText(`1) Periodic Function f(a) = ${x}ᵃ mod ${N}   (true period r = ${r})`, 18, 20);
      const aMax = 24;
      const padL = 42, padR = 20, topY0 = 114, topH = 82;
      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(padL, topY0); ctx.lineTo(W - padR, topY0); ctx.stroke();
      const stepX = (W - padL - padR) / aMax;
      ctx.strokeStyle = P.amber; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let a = 0; a < aMax; a++) {
        const val = modPow(x, a, N);
        const px = padL + a * stepX + stepX / 2;
        const py = topY0 - (val / N) * topH;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      for (let a = 0; a < aMax; a++) {
        const val = modPow(x, a, N);
        const px = padL + a * stepX + stepX / 2;
        const py = topY0 - (val / N) * topH;
        ctx.fillStyle = val === 1 ? P.emerald : P.amber;
        ctx.beginPath(); ctx.arc(px, py, val === 1 ? 4.5 : 3.2, 0, Math.PI * 2); ctx.fill();
        if (a % 4 === 0) { ctx.fillStyle = P.muted; ctx.font = "9.5px monospace"; ctx.fillText(String(a), px - 4, topY0 + 13); }
      }

      // Bottom panel: QFT spectrum on Q = 64
      ctx.fillStyle = P.ink; ctx.font = "bold 11.5px monospace";
      ctx.fillText(`2) QFT Measurement Spectrum on q = ${Q}  (selected peak b = ${sampledB})`, 18, 152);
      const botY0 = 252, botH = 84;
      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(padL, botY0); ctx.lineTo(W - padR, botY0); ctx.stroke();
      const maxP = Math.max(...probs, 0.01);
      const bw = (W - padL - padR) / Q;
      probs.forEach((pr, b) => {
        const h = (pr / maxP) * botH;
        ctx.fillStyle = b === sampledB ? P.emerald : (pr > 0.04 ? P.cyan : P.grid);
        ctx.fillRect(padL + b * bw + 1, botY0 - h, Math.max(bw - 2, 2), h);
        if (b % 8 === 0) { ctx.fillStyle = P.muted; ctx.font = "9.5px monospace"; ctx.fillText(String(b), padL + b * bw, botY0 + 14); }
      });

      // Continued fractions on sampledB / Q
      const convs = convergents(sampledB, Q);
      let recoveredR = null;
      for (const [, q] of convs) {
        if (q > 1 && q < N && modPow(x, q, N) === 1) { recoveredR = q; break; }
      }
      let factorMsg = "";
      let factorClass = "warn";
      if (recoveredR && recoveredR % 2 === 0) {
        const half = modPow(x, recoveredR / 2, N);
        if (half !== N - 1 && half !== 1) {
          const f1 = gcd(half - 1, N);
          const f2 = gcd(half + 1, N);
          factorMsg = `${f1} × ${f2} = ${N}`;
          factorClass = "good";
        } else {
          factorMsg = T({ hu: "Triviális (x^{r/2} ≡ −1) → új x!", en: "Trivial (x^{r/2} ≡ −1) → pick new x!", zh: "平凡解 (x^{r/2} ≡ −1) → 重选 x！", de: "Trivial (x^{r/2} ≡ −1) → neues x!" });
        }
      } else if (recoveredR) {
        factorMsg = T({ hu: `r = ${recoveredR} páratlan → új x!`, en: `r = ${recoveredR} is odd → pick new x!`, zh: `r = ${recoveredR} 为奇数 → 重选 x！`, de: `r = ${recoveredR} ungerade → neues x!` });
      } else {
        factorMsg = T({ hu: "b=0 vagy nem-redukált csúcs → mérj újra!", en: "b=0 or common divisor peak → re-sample!", zh: "b=0 或公因子峰 → 重新采样！", de: "b=0 oder gekürzter Peak → neu messen!" });
      }

      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Mért QFT csúcs b/q", en: "Sampled QFT Peak b/q", zh: "采样峰位 b/q", de: "Gemessener Peak b/q" })}</div><div class="metric-val info">${sampledB}/${Q} = ${(sampledB / Q).toFixed(4)}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Lánctört → r (valódi)", en: "CF Order r (true)", zh: "连分数还原 r（真实）", de: "Kettenbruch r (wahr)" })}</div><div class="metric-val ${recoveredR ? "good" : "warn"}">${recoveredR || "—"} (${r})</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Faktorizálás eredménye", en: "Factoring Outcome", zh: "分解结果", de: "Faktorisierung" })}</div><div class="metric-val ${factorClass}">${factorMsg}</div></div>
      `;

      const convStr = convs.map(([p, q]) => `${p}/${q}`).join(", ");
      logEl.innerHTML = `<strong>${T({ hu: "Lánctört-közelítők", en: "Continued-fraction convergents", zh: "连分数渐近分数", de: "Kettenbruch-Näherungsbrüche" })} (${sampledB}/${Q}):</strong> <code>${convStr}</code>. ${
        recoveredR && recoveredR % 2 === 0 && factorClass === "good"
          ? `<strong>gcd(${x}<sup>${recoveredR / 2}</sup> − 1, ${N}) &amp; gcd(${x}<sup>${recoveredR / 2}</sup> + 1, ${N}) ⇒ ${factorMsg}!</strong>`
          : T({ hu: "Kattints a QFT Mérés gombra vagy válassz másik x alapot!", en: "Click Measure QFT Peak again or try another base x!", zh: "可点击“测量 QFT 峰位”重试或更换底数 x！", de: "Klicke erneut auf QFT-Peak messen oder wähle eine andere Basis x!" })
      }`;
    }

    fillX();
    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 7: GROVER'S 2D GEOMETRIC ROTATION & OVER-ROTATION LAB
// =========================================================================
window.QC.simulators.groverLab = {
  cat: "core_alg", ch: "ch5",
  title: {
    hu: "7. Labor — Grover 2D Forgatás, Amplitúdó-Erősítés & Túlforgatás",
    en: "Lab 7 — Grover 2D Rotation, Amplitude Amplification & Over-Rotation",
    zh: "实验 7 — Grover 二维几何旋转、振幅放大与过旋转实验室",
    de: "Labor 7 — Grovers 2D-Rotation, Amplitudenverstärkung & Überrotation"
  },
  desc: {
    hu: "Kövesd párhuzamosan a |B⟩–|G⟩ 2D kört (ahol minden Grover-lépés 2θ-val forgat!) és az egyes bázisállapotok amplitúdóit! Figyeld meg, hogyan csökken újra a sikervalószínűség, ha túlléped az optimális k* ≈ (π/4)√(N/t) lépésszámot!",
    en: "Watch both the 2D |B⟩–|G⟩ rotation circle (each Grover iterate rotates by 2θ!) and individual basis amplitudes side by side! Push k past the optimum k* ≈ (π/4)√(N/t) to witness quantum over-rotation!",
    zh: "同步观察 |B⟩–|G⟩ 二维旋转平面（每次迭代旋转 2θ）与全部基态振幅条形图！若迭代次数超过最优值 k* ≈ (π/4)√(N/t)，你将直观看到成功概率因“过旋转”而回落！",
    de: "Sieh gleichzeitig den 2D-|B⟩–|G⟩-Drehkreis (je Schritt +2θ!) und die Amplitudenbalken! Überschreite das Optimum k* ≈ (π/4)√(N/t), um die Quanten-Überrotation live zu erleben!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let N = 16, t = 1, k = 3;

    function optK() {
      const th = Math.asin(Math.sqrt(t / N));
      return Math.max(0, Math.round(Math.PI / (4 * th) - 0.5));
    }

    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>N</label>
          <select id="grN"><option value="8">N = 8</option><option value="16" selected>N = 16</option><option value="32">N = 32</option><option value="64">N = 64</option></select>
        </div>
        <div class="ctrl"><label>${T({ hu: "Megoldások t", en: "Solutions t", zh: "解的个数 t", de: "Lösungen t" })} <span id="grTV">1</span></label><input type="range" id="grT" min="1" max="4" value="1"></div>
        <div class="ctrl"><label>${T({ hu: "Iterációk k", en: "Iterations k", zh: "迭代次数 k", de: "Iterationen k" })} <span id="grKV">3</span></label><input type="range" id="grK" min="0" max="15" value="3"></div>
        <div class="btn-row" style="gap:6px;">
          <button class="primary-btn small" id="grOpt">${T({ hu: "Optimális k*", en: "Jump to k*", zh: "跳至最优 k*", de: "Optimum k*" })}</button>
          <button class="secondary-btn small" id="grStep">+1</button>
          <button class="ghost-btn small" id="grZero">k = 0</button>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="grCanvas"></canvas></div>
      <div class="sim-metrics" id="grMetrics"></div>
      <div class="sim-log" id="grLog"></div>
    `;

    const canvas = el.querySelector("#grCanvas");
    const metricsEl = el.querySelector("#grMetrics");
    const logEl = el.querySelector("#grLog");
    const kSlider = el.querySelector("#grK");

    el.querySelector("#grN").addEventListener("change", (e) => { N = +e.target.value; k = optK(); kSlider.value = k; el.querySelector("#grKV").textContent = k; draw(); });
    el.querySelector("#grT").addEventListener("input", (e) => { t = +e.target.value; el.querySelector("#grTV").textContent = t; draw(); });
    kSlider.addEventListener("input", (e) => { k = +e.target.value; el.querySelector("#grKV").textContent = k; draw(); });
    el.querySelector("#grOpt").addEventListener("click", () => { k = optK(); kSlider.value = k; el.querySelector("#grKV").textContent = k; draw(); });
    el.querySelector("#grStep").addEventListener("click", () => { k = Math.min(15, k + 1); kSlider.value = k; el.querySelector("#grKV").textContent = k; draw(); });
    el.querySelector("#grZero").addEventListener("click", () => { k = 0; kSlider.value = 0; el.querySelector("#grKV").textContent = 0; draw(); });

    function draw() {
      const W = 740, H = 275;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const theta = Math.asin(Math.sqrt(t / N));
      const ang = (2 * k + 1) * theta;
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const pGood = sinA * sinA;
      const ampGood = sinA / Math.sqrt(t);
      const ampBad = cosA / Math.sqrt(N - t);
      const kStar = optK();

      // Left: 2D |B>-|G> circle
      const cx = 148, cy = 148, R = 104;
      ctx.strokeStyle = P.grid; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(cx - R - 12, cy); ctx.lineTo(cx + R + 12, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - R - 12); ctx.lineTo(cx, cy + R + 12); ctx.stroke();

      ctx.fillStyle = P.muted; ctx.font = "bold 11.5px monospace";
      ctx.fillText("|B⟩ (bad)", cx + R - 18, cy + 16);
      ctx.fillStyle = P.emerald;
      ctx.fillText("|G⟩ (good)", cx - 32, cy - R - 16);

      // Initial vector |U>
      const ux = cx + R * Math.cos(theta), uy = cy - R * Math.sin(theta);
      ctx.strokeStyle = P.muted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ux, uy); ctx.stroke();
      ctx.setLineDash([]);

      // Arc from theta to ang
      ctx.strokeStyle = P.amber; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 34, -ang, -theta); ctx.stroke();

      // Current state vector
      const vx = cx + R * cosA, vy = cy - R * sinA;
      ctx.strokeStyle = P.cyan; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.fillStyle = P.cyan;
      ctx.beginPath(); ctx.arc(vx, vy, 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = P.ink; ctx.font = "11px monospace";
      ctx.fillText(`(2k+1)θ = ${(ang * 180 / Math.PI).toFixed(1)}°`, 24, H - 14);

      // Right: Bar chart of amplitudes (up to 32 bars shown; if N=64 show first 32)
      const rx = 315, rw = W - rx - 20, midY = 148, scaleY = 104;
      const showN = Math.min(N, 32);
      const bw = rw / showN;
      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(T({
        hu: `Amplitúdók (zöld = ${t} megjelölt megoldás${N > 32 ? ", első 32 elem" : ""})`,
        en: `Amplitudes (green = ${t} marked items${N > 32 ? ", first 32 shown" : ""})`,
        zh: `基态振幅（绿色 = ${t} 个目标解${N > 32 ? "，显示前 32 项" : ""}）`,
        de: `Amplituden (Grün = ${t} markierte Elemente${N > 32 ? ", erste 32" : ""})`
      }), rx, 24);
      ctx.strokeStyle = P.border;
      ctx.beginPath(); ctx.moveTo(rx, midY); ctx.lineTo(rx + rw, midY); ctx.stroke();

      for (let i = 0; i < showN; i++) {
        const isGood = i < t;
        const val = isGood ? ampGood : ampBad;
        const h = val * scaleY;
        ctx.fillStyle = isGood ? P.emerald : (val >= 0 ? P.violet : P.rose);
        if (h >= 0) ctx.fillRect(rx + i * bw + 1, midY - h, Math.max(bw - 2, 2), h);
        else ctx.fillRect(rx + i * bw + 1, midY, Math.max(bw - 2, 2), -h);
      }

      // Average line
      const avg = (t * ampGood + (N - t) * ampBad) / N;
      const avgY = midY - avg * scaleY;
      ctx.strokeStyle = P.amber; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(rx, avgY); ctx.lineTo(rx + rw, avgY); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = P.amber; ctx.font = "10.5px monospace";
      ctx.fillText(`mean = ${avg.toFixed(3)}`, rx + rw - 92, avgY - 6);

      const overRot = k > kStar;
      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Sikervalószínűség P(Good)", en: "Success Prob P(Good)", zh: "命中目标概率 P(Good)", de: "Erfolgswahrscheinlichkeit" })}</div><div class="metric-val ${pGood > 0.85 ? "good" : (overRot ? "bad" : "info")}">${(pGood * 100).toFixed(1)}%</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Optimális lépésszám k*", en: "Optimal Iterations k*", zh: "最优迭代数 k*", de: "Optimale Schritte k*" })}</div><div class="metric-val good">k* = ${kStar}  (vs. N/2 = ${N / 2})</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Megjelölt amplitúdó", en: "Marked Amplitude", zh: "目标项振幅", de: "Ziel-Amplitude" })}</div><div class="metric-val">${ampGood.toFixed(3)}</div></div>
      `;
      logEl.innerHTML = overRot
        ? `<strong style="color:var(--rose)">${T({ hu: "Túlforgatás (Over-rotation)!", en: "Over-rotation!", zh: "发生过旋转（Over-rotation）！", de: "Überrotation!" })}</strong> ${T({
            hu: `Túllépted az optimális k* = ${kStar} értéket, így a vektor már elfordult a |G⟩ tengelytől (sin²((2k+1)θ) = ${(pGood * 100).toFixed(1)}%). A kvantumkeresésben tudni kell, mikor álljunk meg!`,
            en: `You passed the optimal k* = ${kStar}, rotating past |G⟩ so P(Good) dropped to ${(pGood * 100).toFixed(1)}%. Knowing when to stop (or using randomized k when t is unknown) is vital!`,
            zh: `当前迭代数已超过 k* = ${kStar}，状态矢量越过了 |G⟩ 轴，成功概率跌至 ${(pGood * 100).toFixed(1)}%。当 t 未知时需采用指数随机步长策略！`,
            de: `Du hast das Optimum k* = ${kStar} überschritten — der Zustand dreht wieder von |G⟩ weg (P = ${(pGood * 100).toFixed(1)}%)!`
          })}`
        : T({
            hu: `Minden Grover-lépés (O_{x,±} + átlagra tükrözés) pontosan <strong>2θ = ${(2 * theta * 180 / Math.PI).toFixed(1)}°</strong>-kal forgat a |G⟩ megoldás-altér felé. Kattints az <em>Optimális k*</em> gombra vagy léptess túl rajta a túlforgatáshoz!`,
            en: `Each Grover iteration (phase flip + inversion about the mean) rotates the state by <strong>2θ = ${(2 * theta * 180 / Math.PI).toFixed(1)}°</strong> toward |G⟩. Try stepping past k* = ${kStar} to see over-rotation!`,
            zh: `每次 Grover 迭代（相位翻转 + 关于均值反演）都将状态向 |G⟩ 旋转 <strong>2θ = ${(2 * theta * 180 / Math.PI).toFixed(1)}°</strong>。尝试继续增加 k 观察过旋转！`,
            de: `Jeder Grover-Schritt dreht den Zustand um exakt <strong>2θ = ${(2 * theta * 180 / Math.PI).toFixed(1)}°</strong> Richtung |G⟩.`
          });
    }

    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 8: HAMILTONIAN TROTTERIZATION & HHL/QSVT POLYNOMIAL INVERSION
// =========================================================================
window.QC.simulators.hamiltonianHhlLab = {
  cat: "sim_comp", ch: "ch6",
  title: {
    hu: "8. Labor — Hamilton-Szimuláció (Trotter-Hiba) & HHL/QSVT 1/x Polinom-Közelítés",
    en: "Lab 8 — Hamiltonian Simulation (Trotter Error) & HHL/QSVT 1/x Polynomial",
    zh: "实验 8 — 哈密顿模拟（Trotter 误差）与 HHL/QSVT 1/x 多项式逼近",
    de: "Labor 8 — Hamiltonian-Simulation (Trotter-Fehler) & HHL/QSVT 1/x-Polynom"
  },
  desc: {
    hu: "Két kritikus eszköz a modern kvantumalgoritmusokból: (1) Mérd meg a nem-kommutáló H = X + Z operátor 1. és 2. rendű Trotter-hibáját az r szeletszám függvényében; (2) Közelítsd az 1/(κx) inverz függvényt páratlan Csebisev-polinommal a [−1, −1/κ] ∪ [1/κ, 1] tartományon (QSVT motorja)!",
    en: "Two modern engines side by side: (1) Measure exact operator-norm error ‖e^{i(X+Z)t} − U_Trotter‖ for 1st- vs. 2nd-order Suzuki–Trotter slices; (2) Approximate 1/(κx) on [−1, −1/κ] ∪ [1/κ, 1] with an odd Chebyshev polynomial (the core of QSVT & HHL)!",
    zh: "现代量子算法两大核心：(1) 精确计算非对易 H = X + Z 的一阶与二阶 Suzuki–Trotter 算子范数误差；(2) 用奇次切比雪夫多项式在 [−1,−1/κ]∪[1/κ,1] 上逼近 1/(κx)（QSVT 与 HHL 的数学核心）！",
    de: "Zwei moderne Quanten-Motoren: (1) Exakter Operatornorm-Fehler für Suzuki–Trotter 1. vs. 2. Ordnung bei H = X + Z; (2) Ungerade Tschebyschow-Polynome für 1/(κx) auf [−1,−1/κ]∪[1/κ,1] (Kern von QSVT & HHL)!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let tab = "trotter"; // trotter | qsvt
    let simT = 2.0, slices = 8;
    let kappa = 4, deg = 13;

    // 2x2 complex matrix helpers: [[a,b],[c,d]] where each entry is [re, im]
    const cmul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
    const cadd = (u, v) => [u[0] + v[0], u[1] + v[1]];
    function mmul(A, B) {
      return [
        [cadd(cmul(A[0][0], B[0][0]), cmul(A[0][1], B[1][0])), cadd(cmul(A[0][0], B[0][1]), cmul(A[0][1], B[1][1]))],
        [cadd(cmul(A[1][0], B[0][0]), cmul(A[1][1], B[1][0])), cadd(cmul(A[1][0], B[0][1]), cmul(A[1][1], B[1][1]))]
      ];
    }
    function mpow(A, n) {
      let R = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]];
      let B = A, e = n;
      while (e > 0) { if (e & 1) R = mmul(R, B); B = mmul(B, B); e >>= 1; }
      return R;
    }
    function expIX(a) { return [[[Math.cos(a), 0], [0, Math.sin(a)]], [[0, Math.sin(a)], [Math.cos(a), 0]]]; }
    function expIZ(a) { return [[[Math.cos(a), Math.sin(a)], [0, 0]], [[0, 0], [Math.cos(a), -Math.sin(a)]]]; }
    function expIXZ(t) {
      // H = X + Z = sqrt(2) * (X/sqrt(2) + Z/sqrt(2)), (X+Z)^2 = 2I
      const s2 = Math.SQRT2, ang = s2 * t;
      const c = Math.cos(ang), s = Math.sin(ang) / s2;
      return [[[c, s], [0, s]], [[0, s], [c, -s]]];
    }
    function frobDiff(A, B) {
      let sum = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const dr = A[i][j][0] - B[i][j][0], di = A[i][j][1] - B[i][j][1];
        sum += dr * dr + di * di;
      }
      return Math.sqrt(sum / 2); // normalized spectral/RMS diff for 2x2 unitaries
    }

    el.innerHTML = `
      <div class="sim-tabs" id="hhTabs">
        <button class="sim-tab active" data-t="trotter">${T({ hu: "1) Trotter-hiba: e^{i(X+Z)t}", en: "1) Trotter Error: e^{i(X+Z)t}", zh: "1) Trotter 模拟误差", de: "1) Trotter-Fehler: e^{i(X+Z)t}" })}</button>
        <button class="sim-tab" data-t="qsvt">${T({ hu: "2) HHL / QSVT 1/x Polinom", en: "2) HHL / QSVT 1/x Polynomial", zh: "2) HHL/QSVT 1/x 多项式", de: "2) HHL / QSVT 1/x-Polynom" })}</button>
      </div>
      <div class="sim-controls" id="hhCtrls"></div>
      <div class="sim-canvas-wrap"><canvas id="hhCanvas"></canvas></div>
      <div class="sim-metrics" id="hhMetrics"></div>
      <div class="sim-log" id="hhLog"></div>
    `;

    const tabsEl = el.querySelector("#hhTabs");
    const ctrlsEl = el.querySelector("#hhCtrls");
    const canvas = el.querySelector("#hhCanvas");
    const metricsEl = el.querySelector("#hhMetrics");
    const logEl = el.querySelector("#hhLog");

    tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      tab = b.dataset.t;
      tabsEl.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
      renderCtrls();
      draw();
    }));

    function renderCtrls() {
      if (tab === "trotter") {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Szimulációs idő t", en: "Evolution Time t", zh: "演化时间 t", de: "Zeit t" })} <span id="hhTV">${simT.toFixed(1)}</span></label><input type="range" id="hhT" min="0.5" max="5.0" step="0.5" value="${simT}"></div>
          <div class="ctrl"><label>${T({ hu: "Trotter-szeletek r", en: "Trotter Slices r", zh: "Trotter 分片数 r", de: "Trotter-Schritte r" })} <span id="hhRV">${slices}</span></label><input type="range" id="hhR" min="1" max="32" value="${slices}"></div>
        `;
        ctrlsEl.querySelector("#hhT").addEventListener("input", (e) => { simT = +e.target.value; ctrlsEl.querySelector("#hhTV").textContent = simT.toFixed(1); draw(); });
        ctrlsEl.querySelector("#hhR").addEventListener("input", (e) => { slices = +e.target.value; ctrlsEl.querySelector("#hhRV").textContent = slices; draw(); });
      } else {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Kondíciószám κ", en: "Condition Number κ", zh: "条件数 κ", de: "Konditionszahl κ" })} <span id="hhKV">${kappa}</span></label><input type="range" id="hhK" min="2" max="8" step="1" value="${kappa}"></div>
          <div class="ctrl"><label>${T({ hu: "Polinom fokszáma d", en: "Polynomial Degree d", zh: "多项式次数 d", de: "Polynomgrad d" })} <span id="hhDV">${deg}</span></label><input type="range" id="hhD" min="3" max="31" step="2" value="${deg}"></div>
        `;
        ctrlsEl.querySelector("#hhK").addEventListener("input", (e) => { kappa = +e.target.value; ctrlsEl.querySelector("#hhKV").textContent = kappa; draw(); });
        ctrlsEl.querySelector("#hhD").addEventListener("input", (e) => { deg = +e.target.value; ctrlsEl.querySelector("#hhDV").textContent = deg; draw(); });
      }
    }

    function draw() {
      const W = 740, H = 265;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      if (tab === "trotter") {
        const exact = expIXZ(simT);
        const errs1 = [], errs2 = [];
        const rMax = 32;
        for (let r = 1; r <= rMax; r++) {
          const dt = simT / r;
          const u1 = mpow(mmul(expIX(dt), expIZ(dt)), r);
          const u2 = mpow(mmul(mmul(expIX(dt / 2), expIZ(dt)), expIX(dt / 2)), r);
          errs1.push(frobDiff(exact, u1));
          errs2.push(frobDiff(exact, u2));
        }

        const padL = 62, padR = 24, padT = 36, padB = 38;
        const cw = W - padL - padR, ch = H - padT - padB;
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`Suzuki–Trotter Error on H = X + Z  ([X,Z] = −2iY ≠ 0, t = ${simT.toFixed(1)})`, padL, 22);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();

        const xOf = (r) => padL + ((r - 1) / (rMax - 1)) * cw;
        const yOf = (e) => {
          const lg = Math.max(-5, Math.min(0.3, Math.log10(Math.max(e, 1e-6))));
          return (H - padB) - ((lg + 5) / 5.3) * ch;
        };

        [-4, -3, -2, -1, 0].forEach((p) => {
          const py = yOf(Math.pow(10, p));
          ctx.strokeStyle = P.grid; ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
          ctx.fillStyle = P.muted; ctx.font = "10px monospace";
          ctx.fillText(`10^${p}`, 14, py + 4);
        });

        // 1st order curve
        ctx.strokeStyle = P.rose; ctx.lineWidth = 2.4; ctx.beginPath();
        errs1.forEach((e, idx) => { const x = xOf(idx + 1), y = yOf(e); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.stroke();
        // 2nd order curve
        ctx.strokeStyle = P.emerald; ctx.lineWidth = 2.4; ctx.beginPath();
        errs2.forEach((e, idx) => { const x = xOf(idx + 1), y = yOf(e); if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.stroke();

        // Marker for current r
        const cx = xOf(slices);
        ctx.strokeStyle = P.cyan; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, H - padB); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.cyan; ctx.font = "bold 11px monospace";
        ctx.fillText(`r=${slices}`, cx - 12, H - 14);

        ctx.fillStyle = P.rose; ctx.fillText("— 1st-order: (e^{iXΔ}e^{iZΔ})ʳ  ~ O(t²/r)", padL + 16, padT + 16);
        ctx.fillStyle = P.emerald; ctx.fillText("— 2nd-order: (e^{iXΔ/2}e^{iZΔ}e^{iXΔ/2})ʳ  ~ O(t³/r²)", padL + 16, padT + 34);

        const e1 = errs1[slices - 1], e2 = errs2[slices - 1];
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "1. rendű Trotter hiba", en: "1st-Order Error", zh: "一阶 Trotter 误差", de: "Fehler 1. Ordnung" })}</div><div class="metric-val bad">${e1.toExponential(2)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "2. rendű szimmetrikus hiba", en: "2nd-Order Error", zh: "二阶对称误差", de: "Fehler 2. Ordnung" })}</div><div class="metric-val good">${e2.toExponential(2)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "2. rendű előny", en: "2nd-Order Gain", zh: "二阶精度提升", de: "Gewinn 2. Ordnung" })}</div><div class="metric-val info">${(e1 / Math.max(e2, 1e-9)).toFixed(1)}×</div></div>
        `;
        logEl.innerHTML = T({
          hu: "Mivel X és Z <strong>nem kommutál</strong> ([X,Z] = −2iY), e^{i(X+Z)t} ≠ e^{iXt}e^{iZt}. A szimmetrikus 2. rendű Trotter-formula kioltja a Δ² kommutátor-tagot, a QSVT (Jacobi–Anger) pedig exponenciálisan jobb, O(t + log(1/ε)) skálázódást ér el!",
          en: "Because X and Z <strong>do not commute</strong> ([X,Z] = −2iY), e^{i(X+Z)t} ≠ e^{iXt}e^{iZt}. Symmetrizing into 2nd-order cancels the leading commutator term, while QSVT achieves optimal O(t + log(1/ε)) scaling!",
          zh: "因为 X 与 Z <strong>不对易</strong>（[X,Z]=−2iY），e^{i(X+Z)t} ≠ e^{iXt}e^{iZt}。二阶对称分解消去了主导对易子误差，而 QSVT 更进一步达到最优的 O(t + log(1/ε))！",
          de: "Da X und Z <strong>nicht kommutieren</strong>, entsteht Trotter-Fehler. Die symmetrische 2. Ordnung löscht den führenden Kommutator-Term, während QSVT optimales O(t + log(1/ε)) erreicht!"
        });
      } else {
        // Odd Chebyshev polynomial approximation to f(x) = 1/(kappa*x) smoothed at 0:
        // f_smooth(x) = (1 - exp(-(kappa*x*2.2)^2)) / (kappa*x)
        const M = 128;
        const coeffs = [];
        function fSmooth(x) {
          if (Math.abs(x) < 1e-7) return 0;
          const u = kappa * x * 1.9;
          return (1 - Math.exp(-u * u)) / (kappa * x);
        }
        for (let k = 0; k <= deg; k++) {
          if (k % 2 === 0) { coeffs.push(0); continue; }
          let sum = 0;
          for (let j = 0; j < M; j++) {
            const th = ((j + 0.5) * Math.PI) / M;
            sum += fSmooth(Math.cos(th)) * Math.cos(k * th);
          }
          coeffs.push((2 / M) * sum);
        }
        function evalP(x) {
          let val = 0;
          const th = Math.acos(Math.max(-1, Math.min(1, x)));
          for (let k = 1; k <= deg; k += 2) val += coeffs[k] * Math.cos(k * th);
          return val;
        }

        const padL = 54, padR = 24, padT = 34, padB = 34;
        const cw = W - padL - padR, ch = H - padT - padB;
        const xOf = (x) => padL + ((x + 1) / 2) * cw;
        const yOf = (y) => padT + ((1.25 - y) / 2.5) * ch;

        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`QSVT / HHL Matrix Inversion: Odd Degree-${deg} Polynomial ≈ 1/(${kappa}x) on |x| ≥ 1/${kappa}`, padL, 20);

        // Shade gap (-1/kappa, 1/kappa)
        ctx.fillStyle = "rgba(251,113,133,0.12)";
        ctx.fillRect(xOf(-1 / kappa), padT, xOf(1 / kappa) - xOf(-1 / kappa), ch);

        // Axes
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, yOf(0)); ctx.lineTo(W - padR, yOf(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xOf(0), padT); ctx.lineTo(xOf(0), H - padB); ctx.stroke();

        // Ideal 1/(kappa*x) on |x| >= 1/kappa
        ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        [-1, 1].forEach((sgn) => {
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const xv = sgn * (1 / kappa + (i / 80) * (1 - 1 / kappa));
            const yv = 1 / (kappa * xv);
            if (i === 0) ctx.moveTo(xOf(xv), yOf(yv)); else ctx.lineTo(xOf(xv), yOf(yv));
          }
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Polynomial curve
        let maxErr = 0, maxAbs = 0;
        ctx.strokeStyle = P.cyan; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let i = 0; i <= 240; i++) {
          const xv = -1 + (2 * i) / 240;
          const pv = evalP(xv);
          maxAbs = Math.max(maxAbs, Math.abs(pv));
          if (Math.abs(xv) >= 1 / kappa) maxErr = Math.max(maxErr, Math.abs(pv - 1 / (kappa * xv)));
          if (i === 0) ctx.moveTo(xOf(xv), yOf(pv)); else ctx.lineTo(xOf(xv), yOf(pv));
        }
        ctx.stroke();

        ctx.fillStyle = P.amber; ctx.font = "10.5px monospace";
        ctx.fillText(`--- target: 1/(${kappa}x)`, padL + 10, padT + 16);
        ctx.fillStyle = P.cyan;
        ctx.fillText(`— QSVT poly p(x), deg=${deg}`, padL + 10, padT + 32);

        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Max hiba |x| ≥ 1/κ-n", en: "Max Error on |x| ≥ 1/κ", zh: "区间 |x| ≥ 1/κ 最大误差", de: "Max. Fehler auf |x| ≥ 1/κ" })}</div><div class="metric-val ${maxErr < 0.08 ? "good" : "warn"}">${maxErr.toFixed(4)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Polinom normája max|p(x)|", en: "Boundedness max|p(x)|", zh: "有界性 max|p(x)|", de: "Schranke max|p(x)|" })}</div><div class="metric-val ${maxAbs <= 1.05 ? "good" : "warn"}">${maxAbs.toFixed(2)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "QSVT lekérdezések ~ O(κ log 1/ε)", en: "QSVT Degree Scaling", zh: "QSVT 次数缩放", de: "QSVT-Grad-Skalierung" })}</div><div class="metric-val info">d = ${deg} (κ = ${kappa})</div></div>
        `;
        logEl.innerHTML = T({
          hu: "A QSVT közvetlenül a blokk-kódolt A mátrix szinguláris értékeire alkalmazza a <strong>p(x) ≈ 1/(κx)</strong> polinomot — így fázisbecslés nélkül, O(κ log(1/ε)) lekérdezéssel állítja elő az |A⁻¹b⟩ állapotot! Növeld κ-t: látod, miért kell nagyobb fokszám d a meredekebb 1/x-hez!",
          en: "QSVT applies the bounded odd polynomial <strong>p(x) ≈ 1/(κx)</strong> directly to the singular values of block-encoded A—solving linear systems in O(κ log(1/ε)) without phase estimation! Increase κ to see why higher degree d is required for steeper 1/x curves.",
          zh: "QSVT 直接在块编码矩阵 A 的奇异值上施加有界奇多项式 <strong>p(x) ≈ 1/(κx)</strong>，无需相位估计即可以 O(κ log(1/ε)) 实现线性方程求解！调大 κ 可直观看到需要更高的多项式次数 d。",
          de: "QSVT wendet das ungerade Polynom <strong>p(x) ≈ 1/(κx)</strong> direkt auf die Singulärwerte von A an — lineares Gleichungssystem lösen in O(κ log(1/ε)) ohne QPE!"
        });
      }
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 9: QUERY COMPLEXITY BOUNDS & POLYNOMIAL DEGREE VISUALIZER
// =========================================================================
window.QC.simulators.queryBoundsLab = {
  cat: "sim_comp", ch: "ch7",
  title: {
    hu: "9. Labor — Lekérdezési Komplexitás Mátrix & Polinom-Fokszám Alsó Korlát",
    en: "Lab 9 — Query Complexity Landscape & Polynomial-Degree Lower Bound",
    zh: "实验 9 — 查询复杂度对比图谱与多项式次数下界可视化",
    de: "Labor 9 — Anfragekomplexität & Polynomgrad-Untergrenze"
  },
  desc: {
    hu: "Hasonlítsd össze a determinisztikus D(f), véletlenített R(f) és kvantum Q(f) lekérdezési komplexitást 7 kanonikus problémán, majd vizsgáld meg a szimmetrizált r(k) polinomot az OR függvényre (Markov–Bernstein-tétel ⇒ Q(OR) = Ω(√N))!",
    en: "Compare deterministic D(f), randomized R(f), and quantum Q(f) query complexity across 7 canonical problems at scale N, and inspect why a low-degree polynomial cannot jump from r(0)=0 to r(1..N)=1 (Markov–Bernstein ⇒ Q(OR) = Ω(√N))!",
    zh: "在 7 个经典问题上对比确定性 D(f)、随机化 R(f) 与量子 Q(f) 查询复杂度，并观察为何低次对称多项式无法从 r(0)=0 骤跃至 r(1..N)=1（Markov–Bernstein ⇒ Q(OR) = Ω(√N)）！",
    de: "Vergleiche D(f), R(f) und Q(f) für 7 kanonische Probleme und erlebe, warum ein Polynom niedrigen Grades nicht von r(0)=0 auf r(1..N)=1 springen kann (Markov–Bernstein ⇒ Q(OR) = Ω(√N))!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let N = 1024;
    let selected = 0;

    const PROBS = [
      { name: { hu: "OR / Keresés", en: "OR / Search", zh: "OR / 搜索", de: "OR / Suche" }, total: true, D: (n) => n, R: (n) => n, Q: (n) => Math.sqrt(n), formula: "D=N, R=Θ(N), Q=Θ(√N)", method: "Polynomial / Adversary" },
      { name: { hu: "Paritás (XOR)", en: "Parity (XOR)", zh: "奇偶校验 (XOR)", de: "Parität (XOR)" }, total: true, D: (n) => n, R: (n) => n, Q: (n) => n / 2, formula: "D=N, R=N, Q=N/2 (exact!)", method: "Exact deg = N" },
      { name: { hu: "Többség (MAJ)", en: "Majority (MAJ)", zh: "多数表决 (MAJ)", de: "Mehrheit (MAJ)" }, total: true, D: (n) => n, R: (n) => n, Q: (n) => n / 2, formula: "D=N, R=Θ(N), Q=Θ(N)", method: "Polynomial Method" },
      { name: { hu: "AND-OR Fa", en: "AND-OR Tree", zh: "AND-OR 博弈树", de: "AND-OR-Baum" }, total: true, D: (n) => n, R: (n) => Math.pow(n, 0.753), Q: (n) => Math.sqrt(n), formula: "D=N, R=Θ(N^{0.753}), Q=Θ(√N)", method: "Span Program / Adversary" },
      { name: { hu: "Elemkülönbözőség", en: "Element Distinctness", zh: "元素互异性", de: "Element Distinctness" }, total: true, D: (n) => n, R: (n) => n, Q: (n) => Math.pow(n, 2 / 3), formula: "D=N, R=Θ(N), Q=Θ(N^{2/3})", method: "Collision Poly + QWalk" },
      { name: { hu: "Simon (Ígéret!)", en: "Simon (Promise!)", zh: "Simon（承诺问题！）", de: "Simon (Promise!)" }, total: false, D: (n) => n / 2, R: (n) => Math.sqrt(n), Q: (n) => Math.log2(n), formula: "R=Θ(√N), Q=Θ(log N) — EXP!", method: "Partial function!" },
      { name: { hu: "Deutsch–Jozsa (Ígéret!)", en: "Deutsch–Jozsa (Promise!)", zh: "Deutsch–Jozsa（承诺！）", de: "Deutsch–Jozsa (Promise!)" }, total: false, D: (n) => n / 2 + 1, R: () => 2, Q: () => 1, formula: "D=N/2+1, R=O(1), Q=1", method: "Partial function!" }
    ];

    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${T({ hu: "Bemenet mérete N", en: "Input Size N", zh: "输入规模 N", de: "Eingabegröße N" })} <span id="qbNV">1024</span></label><input type="range" id="qbN" min="6" max="16" value="10"></div>
        <div class="ctrl"><label>${T({ hu: "Probléma", en: "Problem", zh: "问题", de: "Problem" })}</label>
          <select id="qbP">${PROBS.map((p, i) => `<option value="${i}">${T(p.name)}</option>`).join("")}</select>
        </div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="qbCanvas"></canvas></div>
      <div class="sim-metrics" id="qbMetrics"></div>
      <div class="sim-log" id="qbLog"></div>
    `;

    const canvas = el.querySelector("#qbCanvas");
    const metricsEl = el.querySelector("#qbMetrics");
    const logEl = el.querySelector("#qbLog");

    el.querySelector("#qbN").addEventListener("input", (e) => { N = 1 << (+e.target.value); el.querySelector("#qbNV").textContent = N; draw(); });
    el.querySelector("#qbP").addEventListener("change", (e) => { selected = +e.target.value; draw(); });

    function draw() {
      const W = 740, H = 275;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      const padL = 148, padR = 26, padT = 36, rowH = 31;
      const maxLog = Math.log2(N);
      const barMaxW = W - padL - padR;

      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(T({ hu: `Lekérdezési Komplexitás (log₂ skála, N = ${N}) — D(f) vs. R(f) vs. Q(f)`, en: `Query Complexity (log₂ scale, N = ${N}) — D(f) vs. R(f) vs. Q(f)`, zh: `查询复杂度对比（log₂ 尺度，N = ${N}）`, de: `Anfragekomplexität (log₂-Skala, N = ${N})` }), 18, 22);

      PROBS.forEach((p, i) => {
        const y = padT + i * rowH;
        const isSel = i === selected;
        if (isSel) {
          ctx.fillStyle = "rgba(56,189,248,0.10)";
          ctx.fillRect(8, y - 4, W - 16, rowH - 2);
        }
        ctx.fillStyle = isSel ? P.cyan : P.ink;
        ctx.font = isSel ? "bold 11.5px sans-serif" : "11px sans-serif";
        ctx.fillText(T(p.name), 14, y + 14);

        const vals = [
          { v: p.D(N), col: P.rose, dy: 0 },
          { v: p.R(N), col: P.amber, dy: 8 },
          { v: p.Q(N), col: P.emerald, dy: 16 }
        ];
        vals.forEach((item) => {
          const w = Math.max(4, (Math.log2(Math.max(1, item.v)) / maxLog) * barMaxW);
          ctx.fillStyle = item.col;
          ctx.fillRect(padL, y + item.dy, w, 6.5);
        });
      });

      // Legend at bottom
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = P.rose; ctx.fillText("■ Deterministic D(f)", padL, H - 10);
      ctx.fillStyle = P.amber; ctx.fillText("■ Randomized R(f)", padL + 165, H - 10);
      ctx.fillStyle = P.emerald; ctx.fillText("■ Quantum Q(f)", padL + 320, H - 10);

      const cur = PROBS[selected];
      const dv = Math.round(cur.D(N)), rv = Math.round(cur.R(N)), qv = Math.max(1, Math.round(cur.Q(N)));
      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Képlet", en: "Asymptotics", zh: "渐近复杂度", de: "Asymptotik" })}</div><div class="metric-val info">${cur.formula}</div></div>
        <div class="metric-card"><div class="metric-label">D / R / Q (N=${N})</div><div class="metric-val good">${dv} / ${rv} / ${qv}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Függvénytípus", en: "Domain Type", zh: "函数域类型", de: "Funktionstyp" })}</div><div class="metric-val ${cur.total ? "warn" : "good"}">${cur.total ? T({ hu: "Totális (max. poly előny!)", en: "Total (at most poly speedup!)", zh: "全函数（最多多项式加速！）", de: "Total (max. poly Vorteil!)" }) : T({ hu: "Parciális / Ígéret (EXP!)", en: "Partial / Promise (EXP!)", zh: "偏函数 / 承诺问题（指数！）", de: "Partiell / Promise (EXP!)" })}</div></div>
      `;
      logEl.innerHTML = `<strong>${T(cur.name)} (${cur.method}):</strong> ${
        cur.total
          ? T({
              hu: "Totális Boole-függvényeken a Beals–Buhrman–Cleve–Mosca–de Wolf tétel szerint D(f) = O(Q(f)⁴) (és R(f) = O(Q(f)⁴)) — tehát a kvantumgyorsítás <strong>soha nem lehet exponenciális</strong> struktúra (ígéret) nélkül!",
              en: "On total Boolean functions, BBCMW & Aaronson–Ben-David–Kothari–Rao–Tal prove D(f) = O(Q(f)⁴)—so quantum speedups on unstructured total functions are <strong>always at most polynomial</strong>!",
              zh: "在所有全布尔函数上，BBCMW 与后续定理严格证明 D(f) = O(Q(f)⁴)——无承诺结构时量子查询加速<strong>永远不可能是指数级</strong>！",
              de: "Auf totalen booleschen Funktionen gilt D(f) = O(Q(f)⁴) — ohne Strukturversprechen ist der Quantenvorteil <strong>höchstens polynomiell</strong>!"
            })
          : T({
              hu: "Ígéretproblémán (parciális függvényen, mint Simon vagy Shor perióduskeresése) a bemenet rejtett algebrai szerkezete áttöri a polinomiális korlátot — innen származnak a valódi <strong>exponenciális kvantumgyorsítások</strong>!",
              en: "On promise problems (partial functions like Simon or period-finding), hidden algebraic structure breaks the polynomial barrier—unlocking genuine <strong>exponential quantum speedups</strong>!",
              zh: "在承诺问题（偏函数，如 Simon 或周期寻找）中，隐藏的代数结构打破了多项式天花板，带来真正的<strong>指数级量子加速</strong>！",
              de: "Bei Promise-Problemen (wie Simon oder Periodensuche) durchbricht versteckte algebraische Struktur die polynomielle Schranke — echte <strong>exponentielle Quantenvorteile</strong>!"
            })
      }`;
    }

    draw();
    return U.onTheme(draw);
  }
};
