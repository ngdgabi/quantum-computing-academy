window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

// =========================================================================
// LAB 10: COMPLEXITY CLASS EXPLORER & KITAEV HISTORY-STATE PENALTY LAB
// =========================================================================
window.QC.simulators.complexityKitaevLab = {
  cat: "sim_comp", ch: "ch8",
  title: {
    hu: "10. Labor — Komplexitási Osztályok & Kitaev Történet-Állapot Energia-Büntetés",
    en: "Lab 10 — Complexity Class Explorer & Kitaev History-State Penalty Lab",
    zh: "实验 10 — 量子复杂性类图谱与 Kitaev 历史态能量惩罚实验",
    de: "Labor 10 — Komplexitätsklassen-Explorer & Kitaev-History-State-Labor"
  },
  desc: {
    hu: "(1) Kattints bármely komplexitási osztályra (P, BPP, NP, BQP, QMA, PP, QIP, PSPACE) a bizonyított tartalmazásokhoz és teljes problémákhoz; (2) Szimuláld Kitaev H = H_in + H_prop + H_out + H_clock óra-Hamiltoniját: szúrj be hamis tanút vagy kapuhíbát, és nézd, hogyan ugrik meg az alapállapot-energia!",
    en: "(1) Explore proven inclusions and complete problems across P, BPP, NP, BQP, QMA, PP, QIP, and PSPACE; (2) Test Kitaev's clock Hamiltonian H = H_in + H_prop + H_out + H_clock by injecting witness, gate, or clock faults and watching the energy jump!",
    zh: "(1) 交互浏览 P、BPP、NP、BQP、QMA、PP、QIP、PSPACE 的包含关系与完全问题；(2) 在 Kitaev 时钟哈密顿量 H = H_in + H_prop + H_out + H_clock 中注入初态、门传播或时钟故障，观察能量惩罚跃升！",
    de: "(1) Erkunde P, BPP, NP, BQP, QMA, PP, QIP und PSPACE; (2) Injiziere Fehler in Kitaevs Uhr-Hamiltonian H = H_in + H_prop + H_out + H_clock und beobachte den Energiesprung!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let tab = "classes"; // classes | kitaev
    let clsKey = "QMA";
    let faults = { init: false, prop: false, out: false, clock: false };

    const CLASSES = {
      P: { sub: ["BPP", "NP", "BQP", "QMA", "PP", "PSPACE"], ex: "Primes, Linear Programming, Circuit Value", note: { hu: "Determinisztikus polinomiális idő — a hatékony klasszikus számítás alapja.", en: "Deterministic polynomial time—baseline of efficient classical computation.", zh: "确定性多项式时间——经典高效计算基准。", de: "Deterministische Polynomzeit — Basis effizienter klassischer Berechnung." } },
      BPP: { sub: ["BQP", "QMA", "PP", "PSPACE"], ex: "Polynomial Identity Testing (PIT)", note: { hu: "Valószínűségi polinomiális idő (hiba ≤ 1/3). Sejtés szerint P = BPP.", en: "Randomized polynomial time (error ≤ 1/3); widely conjectured to equal P.", zh: "随机化多项式时间（误差 ≤ 1/3），广泛猜想 P = BPP。", de: "Randomisierte Polynomzeit (Fehler ≤ 1/3), vermutlich gleich P." } },
      NP: { sub: ["QMA", "PP", "PSPACE"], ex: "3-SAT, Clique, Hamiltonian Cycle", note: { hu: "Klasszikus tanúval polinomiális időben ellenőrizhető. A legtöbb kutató szerint NP ⊈ BQP!", en: "Verifiable with a classical witness in poly-time. Widely believed NP ⊈ BQP!", zh: "可用经典见证在多项式时间验证。主流观点认为 NP ⊈ BQP！", de: "Mit klassischem Zeugen effizient prüfbar. Vermutlich NP ⊈ BQP!" } },
      BQP: { sub: ["QMA", "PP", "PSPACE"], ex: "Factoring, Discrete Log, Hamiltonian Simulation, Jones Polynomial", note: { hu: "Kvantum polinomiális idő (hiba ≤ 1/3). Feynman útvonal-összeggel BQP ⊆ PP ⊆ PSPACE!", en: "Quantum polynomial time (error ≤ 1/3). Feynman path sums prove BQP ⊆ PP ⊆ PSPACE!", zh: "量子多项式时间（误差 ≤ 1/3），Feynman 路径求和证明 BQP ⊆ PP ⊆ PSPACE！", de: "Quanten-Polynomzeit (Fehler ≤ 1/3). Feynman-Pfadsummen zeigen BQP ⊆ PP ⊆ PSPACE!" } },
      QMA: { sub: ["PP", "PSPACE"], ex: "k-Local Hamiltonian (Kitaev), Quantum Circuit Equivalence", note: { hu: "Merlin kvantum-tanút |ψ⟩ küld Arthur kvantum-ellenőrzőjének. Teljes problémája a k-Local Hamiltonian!", en: "Merlin sends a quantum witness |ψ⟩ to Arthur's quantum verifier; k-Local Hamiltonian is QMA-complete!", zh: "Merlin 向量子验证者 Arthur 发送量子态见证 |ψ⟩；k-局部哈密顿量是其完全问题！", de: "Merlin sendet Quantenzeugen |ψ⟩ an Arthur; k-Local Hamiltonian ist QMA-vollständig!" } },
      PP: { sub: ["PSPACE"], ex: "MAJSAT (#P-döntési változat)", note: { hu: "Többségi szavazás exponenciálisan sok úton — a BQP és QMA Feynman-összege mind belefér!", en: "Majority vote over exponentially many paths—contains both BQP and QMA via path-sum counting!", zh: "对指数级路径做多数表决——通过路径求和包含 BQP 与 QMA！", de: "Mehrheitsentscheid über exponentiell viele Pfade — enthält BQP und QMA!" } },
      QIP: { sub: ["PSPACE"], ex: "QIP = QIP(3) = IP = PSPACE (TQBF)", note: { hu: "Többkörös kvantum interaktív bizonyítás: 3 körre tömöríthető, és pontosan megegyezik a PSPACE-szel (Jain–Ji–Upadhyay–Watrous, 2010)!", en: "Quantum interactive proofs collapse to 3 messages and equal PSPACE exactly (Jain–Ji–Upadhyay–Watrous 2010)!", zh: "量子交互式证明可压缩至 3 轮，且严格等于 PSPACE（2010）！", de: "Quanten-interaktive Beweise kollabieren auf 3 Runden und sind exakt gleich PSPACE (2010)!" } },
      PSPACE: { sub: [], ex: "TQBF (Quantified Boolean Formulas), Generalized Chess", note: { hu: "Polinomiális tárkomplexitás: a BQP, QMA, IP és QIP mind benne vannak!", en: "Polynomial space: contains BQP, QMA, PP, and equals IP = QIP!", zh: "多项式空间：同时包含 BQP、QMA、PP，且等于 IP = QIP！", de: "Polynomieller Speicher: enthält BQP, QMA, PP und gleicht IP = QIP!" } }
    };

    el.innerHTML = `
      <div class="sim-tabs" id="ckTabs">
        <button class="sim-tab active" data-t="classes">${T({ hu: "1) Komplexitási Osztályok", en: "1) Complexity Classes", zh: "1) 复杂性类图谱", de: "1) Komplexitätsklassen" })}</button>
        <button class="sim-tab" data-t="kitaev">${T({ hu: "2) Kitaev Óra-Hamiltoni Büntetés", en: "2) Kitaev Clock Penalty", zh: "2) Kitaev 历史态惩罚", de: "2) Kitaev-Uhr-Strafterme" })}</button>
      </div>
      <div class="sim-controls" id="ckCtrls"></div>
      <div class="sim-canvas-wrap"><canvas id="ckCanvas"></canvas></div>
      <div class="sim-metrics" id="ckMetrics"></div>
      <div class="sim-log" id="ckLog"></div>
    `;

    const tabsEl = el.querySelector("#ckTabs");
    const ctrlsEl = el.querySelector("#ckCtrls");
    const canvas = el.querySelector("#ckCanvas");
    const metricsEl = el.querySelector("#ckMetrics");
    const logEl = el.querySelector("#ckLog");

    tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      tab = b.dataset.t;
      tabsEl.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
      renderCtrls();
      draw();
    }));

    function renderCtrls() {
      if (tab === "classes") {
        ctrlsEl.innerHTML = `<div class="btn-row" style="gap:6px;">${Object.keys(CLASSES).map((k) => `<button class="${k === clsKey ? "primary-btn" : "secondary-btn"} small" data-c="${k}">${k}</button>`).join("")}</div>`;
        ctrlsEl.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { clsKey = b.dataset.c; renderCtrls(); draw(); }));
      } else {
        ctrlsEl.innerHTML = `
          <div class="btn-row" style="gap:8px;">
            <button class="${faults.init ? "primary-btn" : "secondary-btn"} small" data-f="init">${T({ hu: "H_in: Rossz ancilla (|1⟩≠|0⟩)", en: "H_in: Bad Ancilla (|1⟩≠|0⟩)", zh: "H_in: 辅助比特初态错", de: "H_in: Falsches Ancilla" })}</button>
            <button class="${faults.prop ? "primary-btn" : "secondary-btn"} small" data-f="prop">${T({ hu: "H_prop: Kapu-csalás (U_t hibás)", en: "H_prop: Gate Cheat (U_t wrong)", zh: "H_prop: 门演化作弊", de: "H_prop: Gatter-Betrug" })}</button>
            <button class="${faults.out ? "primary-btn" : "secondary-btn"} small" data-f="out">${T({ hu: "H_out: Elutasító kimenet (|0⟩)", en: "H_out: Rejecting Output (|0⟩)", zh: "H_out: 输出拒绝态 |0⟩", de: "H_out: Ablehnende Ausgabe" })}</button>
            <button class="${faults.clock ? "primary-btn" : "secondary-btn"} small" data-f="clock">${T({ hu: "H_clock: Érvénytelen unáris óra", en: "H_clock: Illegal Unary Clock", zh: "H_clock: 非法一元时钟", de: "H_clock: Ungültige Uhr" })}</button>
          </div>
        `;
        ctrlsEl.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.f; faults[k] = !faults[k]; renderCtrls(); draw();
        }));
      }
    }

    function draw() {
      const W = 740, H = 250;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      if (tab === "classes") {
        const pos = {
          P: [90, 125], BPP: [190, 125], NP: [315, 72], BQP: [315, 178],
          QMA: [440, 125], PP: [548, 125], QIP: [648, 72], PSPACE: [648, 178]
        };
        const edges = [
          ["P", "BPP"], ["P", "NP"], ["BPP", "BQP"], ["NP", "QMA"], ["BQP", "QMA"],
          ["QMA", "PP"], ["PP", "PSPACE"], ["QIP", "PSPACE"]
        ];
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(T({ hu: "Bizonyított tartalmazási gráf (A → B jelenti: A ⊆ B; QIP = PSPACE)", en: "Proven Inclusion DAG (A → B means A ⊆ B; QIP = PSPACE)", zh: "已证明的复杂性包含有向图（A → B 表示 A ⊆ B）", de: "Bewiesener Inklusionsgraph (A → B bedeutet A ⊆ B)" }), 18, 22);

        const supers = new Set(CLASSES[clsKey].sub);
        edges.forEach(([a, b]) => {
          const [x1, y1] = pos[a], [x2, y2] = pos[b];
          const hi = a === clsKey || (supers.has(a) && supers.has(b));
          ctx.strokeStyle = hi ? P.cyan : P.border;
          ctx.lineWidth = hi ? 2.4 : 1.5;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        });

        Object.entries(pos).forEach(([k, [x, y]]) => {
          const isSel = k === clsKey;
          const isSup = supers.has(k);
          ctx.fillStyle = isSel ? P.cyan : (isSup ? P.violet : P.card);
          ctx.strokeStyle = isSel ? P.ink : (isSup ? P.violet : P.border);
          ctx.lineWidth = isSel ? 2.6 : 1.6;
          ctx.beginPath(); ctx.roundRect(x - 36, y - 20, 72, 40, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = isSel || isSup ? "#ffffff" : P.ink;
          ctx.font = "bold 12.5px monospace"; ctx.textAlign = "center";
          ctx.fillText(k, x, y + 5);
          ctx.textAlign = "left";
        });

        const info = CLASSES[clsKey];
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Kiválasztott osztály", en: "Selected Class", zh: "当前复杂性类", de: "Gewählte Klasse" })}</div><div class="metric-val info">${clsKey}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Tartalmazza (⊆)", en: "Contained In (⊆)", zh: "被包含于 (⊆)", de: "Enthalten in (⊆)" })}</div><div class="metric-val good">${info.sub.length ? info.sub.join(", ") : "Top (PSPACE)"}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Tipikus / teljes problémák", en: "Canonical Problems", zh: "代表性 / 完全问题", de: "Kanonische Probleme" })}</div><div class="metric-val">${info.ex}</div></div>
        `;
        logEl.innerHTML = `<strong>${clsKey}:</strong> ${T(info.note)}`;
      } else {
        // Kitaev 4-step history state energy breakdown
        const Tsteps = 4;
        const eIn = faults.init ? 1 / (Tsteps + 1) : 0;
        const eProp = faults.prop ? 1 / (Tsteps + 1) : 0;
        const eOut = faults.out ? 1 / (Tsteps + 1) : 0;
        const eClock = faults.clock ? 0.5 : 0;
        const total = eIn + eProp + eOut + eClock;
        const thresholdA = 0.05, thresholdB = 0.16;

        const terms = [
          { lbl: "⟨H_in⟩", val: eIn, col: P.cyan },
          { lbl: "⟨H_prop⟩", val: eProp, col: P.violet },
          { lbl: "⟨H_out⟩", val: eOut, col: P.amber },
          { lbl: "⟨H_clock⟩", val: eClock, col: P.rose },
          { lbl: "TOTAL ⟨H⟩", val: total, col: total <= thresholdA ? P.emerald : P.rose }
        ];

        const padL = 56, padR = 26, baseY = 206, maxH = 148;
        const colW = (W - padL - padR) / terms.length;
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText(`Kitaev Clock Hamiltonian Energy (T = ${Tsteps} gates, YES ≤ ${thresholdA}, NO ≥ ${thresholdB})`, padL, 24);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

        // Threshold lines
        const yB = baseY - (thresholdB / 1.1) * maxH;
        ctx.strokeStyle = P.rose; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(padL, yB); ctx.lineTo(W - padR, yB); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.rose; ctx.font = "10.5px monospace";
        ctx.fillText(`Soundness threshold b = ${thresholdB}`, W - padR - 180, yB - 6);

        terms.forEach((tm, i) => {
          const x = padL + i * colW + 18;
          const bw = colW - 36;
          const h = Math.min(1, tm.val / 1.1) * maxH;
          ctx.fillStyle = tm.val === 0 ? P.grid : tm.col;
          ctx.fillRect(x, baseY - Math.max(h, 4), bw, Math.max(h, 4));
          ctx.fillStyle = P.ink; ctx.font = "bold 11.5px monospace"; ctx.textAlign = "center";
          ctx.fillText(tm.val.toFixed(2), x + bw / 2, baseY - Math.max(h, 4) - 8);
          ctx.fillStyle = P.muted;
          ctx.fillText(tm.lbl, x + bw / 2, baseY + 18);
          ctx.textAlign = "left";
        });

        const pass = total <= thresholdA;
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Összenergia ⟨η|H|η⟩", en: "Total Energy ⟨η|H|η⟩", zh: "总能量 ⟨η|H|η⟩", de: "Gesamtenergie ⟨η|H|η⟩" })}</div><div class="metric-val ${pass ? "good" : "bad"}">${total.toFixed(3)}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Ígéret-döntés", en: "Promise Decision", zh: "承诺问题判定", de: "Promise-Urteil" })}</div><div class="metric-val ${pass ? "good" : "bad"}">${pass ? "YES (≤ a)" : "NO (≥ b)"}</div></div>
        `;
        logEl.innerHTML = pass
          ? T({
              hu: "Hibamentes elfogadó történet-állapot |η⟩: minden 5-lokális büntetőtag nulla energiát ad (⟨η|H|η⟩ = 0 ≤ a), tehát Merlin érvényes QMA-tanút mutatott be!",
              en: "Valid accepting history state |η⟩: every 5-local penalty term evaluates to zero (⟨η|H|η⟩ = 0 ≤ a), certifying a valid QMA witness!",
              zh: "合法接受历史态 |η⟩：所有 5-局部惩罚项能量均为 0（⟨η|H|η⟩ = 0 ≤ a），验证 Merlin 提供了有效 QMA 见证！",
              de: "Gültiger akzeptierender History State |η⟩: Alle Strafterme sind Null (⟨η|H|η⟩ = 0 ≤ a) — gültiger QMA-Zeuge!"
            })
          : T({
              hu: "Csalás észlelve! Ha Merlin bármely ponton megszegi az ancilla-inicializálást (H_in), a kapuátmenetet (H_prop), az elfogadó kimenetet (H_out) vagy az unáris órát (H_clock), a teljes energia Ω(1/T²) értékkel a küszöb fölé ugrik!",
              en: "Cheat penalized! Violating initialization (H_in), gate propagation (H_prop), output acceptance (H_out), or unary clock structure (H_clock) forces energy strictly above the soundness bound b!",
              zh: "检测到作弊！无论 Merlin 在初始化、门演化、输出结果还是时钟编码上造假，总能量都会被抬升至可靠阈值 b 之上！",
              de: "Betrug bestraft! Jede Verletzung von H_in, H_prop, H_out oder H_clock treibt die Energie strikt über die Schranke b!"
            });
      }
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 11: CHSH NON-LOCALITY GAME & MERMIN-PERES MAGIC SQUARE
// =========================================================================
window.QC.simulators.chshMagicLab = {
  cat: "crypto_qec", ch: "ch9",
  title: {
    hu: "11. Labor — Bell / CHSH Non-Lokalitás & Mermin–Peres Mágikus Négyzet",
    en: "Lab 11 — Bell / CHSH Non-Locality & Mermin–Peres Magic Square",
    zh: "实验 11 — Bell / CHSH 非局域博弈与 Mermin–Peres 魔方实验",
    de: "Labor 11 — Bell / CHSH-Nichtlokalität & Mermin–Peres Magisches Quadrat"
  },
  desc: {
    hu: "(1) Hangold Alice és Bob mérési szögeit egy megosztott EPR-páron, és törd át a 75%-os klasszikus Bell-határt a 85,36%-os Tsirelson-korlátig! (2) Játssz a 3×3-as Mágikus Négyzettel, ahol 2 szingulett pár 100%-os nyerési arányt ad kommunikáció nélkül!",
    en: "(1) Tune Alice's and Bob's measurement angles on a shared Bell pair to shatter the 75% classical Bell bound up to Tsirelson's 85.36% limit! (2) Test the 3×3 Mermin–Peres Magic Square achieving 100% quantum win rate with zero communication!",
    zh: "(1) 调节共享贝尔态上 Alice 与 Bob 的测量角度，亲手打破 75% 经典贝尔上限并触及 85.36% Tsirelson 界；(2) 体验 3×3 Mermin–Peres 魔方博弈的 100% 量子伪心灵感应！",
    de: "(1) Stelle Alices und Bobs Messwinkel am EPR-Paar ein und durchbrich die klassische 75%-Bell-Grenze bis zu Tsirelsons 85,36%! (2) Teste das 3×3-Mermin–Peres-Quadrat mit 100% Quanten-Gewinnrate!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let tab = "chsh"; // chsh | magic
    // Angles in degrees: Optimal CHSH: A0=0, A1=45, B0=22.5, B1=-22.5
    let a0 = 0, a1 = 45, b0 = 22.5, b1 = -22.5;
    let simStats = { wins: 0, total: 0 };
    let msRow = 0, msCol = 0, msLast = null;

    // 3x3 Mermin-Peres Pauli observables (rows have product +I, cols 0,1 +I, col 2 -I)
    const MS_OPS = [
      ["XI", "IX", "XX"],
      ["IZ", "ZI", "ZZ"],
      ["XZ", "ZX", "−YY"]
    ];

    function pWinPair(thA, thB, needDiff) {
      // On |Phi+>, measuring in basis rotated by theta_A and theta_B gives Pr(a=b) = cos^2(thA - thB)
      const rad = ((thA - thB) * Math.PI) / 180;
      const pEq = Math.cos(rad) * Math.cos(rad);
      return needDiff ? 1 - pEq : pEq;
    }

    el.innerHTML = `
      <div class="sim-tabs" id="chTabs">
        <button class="sim-tab active" data-t="chsh">1) CHSH Game (75% vs 85.36%)</button>
        <button class="sim-tab" data-t="magic">2) Mermin–Peres Magic Square (8/9 vs 100%)</button>
      </div>
      <div class="sim-controls" id="chCtrls"></div>
      <div class="sim-canvas-wrap"><canvas id="chCanvas"></canvas></div>
      <div class="sim-metrics" id="chMetrics"></div>
      <div class="sim-log" id="chLog"></div>
    `;

    const tabsEl = el.querySelector("#chTabs");
    const ctrlsEl = el.querySelector("#chCtrls");
    const canvas = el.querySelector("#chCanvas");
    const metricsEl = el.querySelector("#chMetrics");
    const logEl = el.querySelector("#chLog");

    tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      tab = b.dataset.t;
      tabsEl.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
      renderCtrls();
      draw();
    }));

    function runMagicRound() {
      // Simulate valid quantum joint eigenvalues on 2 Bell pairs:
      // Row products = +1 (even # of -1), Col products = -1 (odd # of -1), intersection matches!
      // Pick random ±1 for the 2 independent entries in row, determine 3rd so product=+1
      const rowVals = [Math.random() < 0.5 ? 1 : -1, Math.random() < 0.5 ? 1 : -1, 1];
      rowVals[2] = rowVals[0] * rowVals[1]; // product = +1
      const shared = rowVals[msCol];
      // For the column: 2 other cells chosen randomly so column product = -1
      const colVals = [1, 1, 1];
      colVals[msRow] = shared;
      const others = [0, 1, 2].filter((i) => i !== msRow);
      colVals[others[0]] = Math.random() < 0.5 ? 1 : -1;
      colVals[others[1]] = -(shared * colVals[others[0]]); // col product = -1!
      msLast = { row: msRow, col: msCol, rowVals, colVals };
      draw();
    }

    function renderCtrls() {
      if (tab === "chsh") {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>θ_A0 <span id="cA0V">${a0}°</span></label><input type="range" id="cA0" min="-90" max="90" step="2.5" value="${a0}"></div>
          <div class="ctrl"><label>θ_A1 <span id="cA1V">${a1}°</span></label><input type="range" id="cA1" min="-90" max="90" step="2.5" value="${a1}"></div>
          <div class="ctrl"><label>θ_B0 <span id="cB0V">${b0}°</span></label><input type="range" id="cB0" min="-90" max="90" step="2.5" value="${b0}"></div>
          <div class="ctrl"><label>θ_B1 <span id="cB1V">${b1}°</span></label><input type="range" id="cB1" min="-90" max="90" step="2.5" value="${b1}"></div>
          <div class="btn-row" style="gap:6px;">
            <button class="primary-btn small" id="cOpt">${T({ hu: "Optimális Tsirelson", en: "Optimal Tsirelson", zh: "最优 Tsirelson", de: "Optimal Tsirelson" })}</button>
            <button class="secondary-btn small" id="cRun1000">${T({ hu: "1000 kör teszt", en: "Run 1,000 Rounds", zh: "运行 1000 轮", de: "1000 Runden" })}</button>
          </div>
        `;
        const bind = (id, vid, setter) => ctrlsEl.querySelector(id).addEventListener("input", (e) => { setter(+e.target.value); ctrlsEl.querySelector(vid).textContent = `${e.target.value}°`; simStats = { wins: 0, total: 0 }; draw(); });
        bind("#cA0", "#cA0V", (v) => a0 = v);
        bind("#cA1", "#cA1V", (v) => a1 = v);
        bind("#cB0", "#cB0V", (v) => b0 = v);
        bind("#cB1", "#cB1V", (v) => b1 = v);
        ctrlsEl.querySelector("#cOpt").addEventListener("click", () => { a0 = 0; a1 = 45; b0 = 22.5; b1 = -22.5; simStats = { wins: 0, total: 0 }; renderCtrls(); draw(); });
        ctrlsEl.querySelector("#cRun1000").addEventListener("click", () => {
          const ps = [pWinPair(a0, b0, false), pWinPair(a0, b1, false), pWinPair(a1, b0, false), pWinPair(a1, b1, true)];
          for (let i = 0; i < 1000; i++) {
            const p = ps[Math.floor(Math.random() * 4)];
            simStats.total++;
            if (Math.random() < p) simStats.wins++;
          }
          draw();
        });
      } else {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Alice sora x", en: "Alice Row x", zh: "Alice 行号 x", de: "Alices Zeile x" })}</label>
            <select id="msR"><option value="0" ${msRow === 0 ? "selected" : ""}>Row 1 (even)</option><option value="1" ${msRow === 1 ? "selected" : ""}>Row 2 (even)</option><option value="2" ${msRow === 2 ? "selected" : ""}>Row 3 (even)</option></select>
          </div>
          <div class="ctrl"><label>${T({ hu: "Bob oszlopa y", en: "Bob Column y", zh: "Bob 列号 y", de: "Bobs Spalte y" })}</label>
            <select id="msC"><option value="0" ${msCol === 0 ? "selected" : ""}>Col 1 (odd)</option><option value="1" ${msCol === 1 ? "selected" : ""}>Col 2 (odd)</option><option value="2" ${msCol === 2 ? "selected" : ""}>Col 3 (odd)</option></select>
          </div>
          <div class="btn-row"><button class="primary-btn small" id="msGo">${T({ hu: "Kvantum-mérés végrehajtása!", en: "Measure Entangled Pairs!", zh: "执行纠缠测量！", de: "Verschränkte Messung!" })}</button></div>
        `;
        ctrlsEl.querySelector("#msR").addEventListener("change", (e) => { msRow = +e.target.value; runMagicRound(); });
        ctrlsEl.querySelector("#msC").addEventListener("change", (e) => { msCol = +e.target.value; runMagicRound(); });
        ctrlsEl.querySelector("#msGo").addEventListener("click", runMagicRound);
      }
    }

    function draw() {
      const W = 740, H = 255;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      if (tab === "chsh") {
        const ps = [
          { lbl: "(0,0): a=b", p: pWinPair(a0, b0, false) },
          { lbl: "(0,1): a=b", p: pWinPair(a0, b1, false) },
          { lbl: "(1,0): a=b", p: pWinPair(a1, b0, false) },
          { lbl: "(1,1): a≠b", p: pWinPair(a1, b1, true) }
        ];
        const avg = (ps[0].p + ps[1].p + ps[2].p + ps[3].p) / 4;
        const padL = 54, padR = 26, baseY = 212, maxH = 162;
        const cols = [...ps, { lbl: "AVERAGE", p: avg }];
        const colW = (W - padL - padR) / cols.length;

        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText("CHSH Quantum Win Probability vs. Classical Bell Limit (75%) & Tsirelson Bound (85.36%)", padL, 22);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, baseY); ctx.lineTo(W - padR, baseY); ctx.stroke();

        // 75% Bell line & 85.36% Tsirelson line
        const y75 = baseY - 0.75 * maxH;
        const y85 = baseY - 0.85355 * maxH;
        ctx.strokeStyle = P.rose; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(padL, y75); ctx.lineTo(W - padR, y75); ctx.stroke();
        ctx.strokeStyle = P.emerald;
        ctx.beginPath(); ctx.moveTo(padL, y85); ctx.lineTo(W - padR, y85); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.rose; ctx.font = "10.5px monospace"; ctx.fillText("Bell 75%", 4, y75 + 4);
        ctx.fillStyle = P.emerald; ctx.fillText("85.4%", 8, y85 + 4);

        cols.forEach((c, i) => {
          const x = padL + i * colW + 18;
          const bw = colW - 36;
          const h = c.p * maxH;
          ctx.fillStyle = i === 4 ? (avg > 0.7501 ? P.emerald : P.amber) : P.cyan;
          ctx.fillRect(x, baseY - h, bw, h);
          ctx.fillStyle = P.ink; ctx.font = "bold 11.5px monospace"; ctx.textAlign = "center";
          ctx.fillText(`${(c.p * 100).toFixed(1)}%`, x + bw / 2, baseY - h - 7);
          ctx.fillStyle = P.muted; ctx.font = "11px monospace";
          ctx.fillText(c.lbl, x + bw / 2, baseY + 18);
          ctx.textAlign = "left";
        });

        const violates = avg > 0.7501;
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Elméleti nyerési arány", en: "Exact Quantum Win Rate", zh: "理论量子胜率", de: "Exakte Gewinnrate" })}</div><div class="metric-val ${violates ? "good" : "warn"}">${(avg * 100).toFixed(2)}%</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Bell-egyenlőtlenség", en: "Bell Inequality (≤75%)", zh: "贝尔不等式（≤75%）", de: "Bell-Ungleichung" })}</div><div class="metric-val ${violates ? "good" : "bad"}">${violates ? T({ hu: "MEGSÉRTVE! (Non-lokális)", en: "VIOLATED! (Non-local)", zh: "成功违背！（非局域性）", de: "VERLETZT! (Nichtlokal)" }) : T({ hu: "Klasszikus tartomány", en: "Classical Regime", zh: "经典范围", de: "Klassischer Bereich" })}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Szimulált körök", en: "Simulated Rounds", zh: "模拟轮次统计", de: "Simulierte Runden" })}</div><div class="metric-val info">${simStats.total ? `${simStats.wins}/${simStats.total} (${(100 * simStats.wins / simStats.total).toFixed(1)}%)` : "—"}</div></div>
        `;
        logEl.innerHTML = T({
          hu: "Optimális szögekkel (A: 0°, 45°; B: 22.5°, −22.5°) minden (x,y) párnál pontosan 22,5° (vagy 67,5°) az eltérés, így mind a 4 eset <strong>cos²(π/8) = 85,36%</strong> eséllyel nyer — kommunikáció nélkül, megcáfolva minden lokális rejtett változós elméletet!",
          en: "At optimal angles (A: 0°, 45°; B: 22.5°, −22.5°), every input pair achieves <strong>cos²(π/8) = 85.36%</strong> win probability—refuting all local hidden-variable models without any faster-than-light signaling!",
          zh: "在最优角度（A: 0°, 45°；B: 22.5°, −22.5°）下，四种输入均达到 <strong>cos²(π/8) = 85.36%</strong> 胜率，零通信违背贝尔不等式，证伪局域隐变量理论！",
          de: "Bei optimalen Winkeln (0°, 45° vs. 22,5°, −22,5°) erreicht jedes Paar <strong>cos²(π/8) = 85,36%</strong> — ein direkter Beweis gegen lokale verborgene Variablen!"
        });
      } else {
        if (!msLast) runMagicRound();
        const cellW = 112, cellH = 58, sx = 196, sy = 42;
        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText("Mermin–Peres 3×3 Quantum Magic Square (Row prod = +1, Col prod = −1)", 18, 22);

        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const x = sx + c * (cellW + 8), y = sy + r * (cellH + 8);
            const inR = r === msLast.row, inC = c === msLast.col;
            ctx.fillStyle = (inR && inC) ? "rgba(52,211,153,0.24)" : (inR ? "rgba(56,189,248,0.16)" : (inC ? "rgba(167,139,250,0.16)" : P.card));
            ctx.strokeStyle = (inR && inC) ? P.emerald : (inR ? P.cyan : (inC ? P.violet : P.border));
            ctx.lineWidth = (inR || inC) ? 2.2 : 1.2;
            ctx.beginPath(); ctx.roundRect(x, y, cellW, cellH, 8); ctx.fill(); ctx.stroke();

            ctx.fillStyle = P.muted; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
            ctx.fillText(MS_OPS[r][c], x + cellW / 2, y + 20);
            if (inR || inC) {
              const val = inR ? msLast.rowVals[c] : msLast.colVals[r];
              ctx.fillStyle = val === 1 ? P.emerald : P.amber;
              ctx.font = "bold 17px monospace";
              ctx.fillText(val === 1 ? "+1" : "−1", x + cellW / 2, y + 44);
            }
            ctx.textAlign = "left";
          }
        }
        ctx.fillStyle = P.cyan; ctx.font = "bold 11px monospace";
        ctx.fillText(`Alice Row ${msLast.row + 1}: prod = +1 ✓`, 18, sy + msLast.row * 66 + 34);
        ctx.fillStyle = P.violet;
        ctx.fillText(`Bob Col ${msLast.col + 1}: prod = −1 ✓`, sx + msLast.col * 120 + 6, H - 10);

        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Alice sora (szorzat = +1)", en: "Alice Row (prod = +1)", zh: "Alice 行乘积 = +1", de: "Alices Zeile (Prod = +1)" })}</div><div class="metric-val info">[${msLast.rowVals.map((v) => v > 0 ? "+1" : "−1").join(", ")}] ✓</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Bob oszlopa (szorzat = −1)", en: "Bob Col (prod = −1)", zh: "Bob 列乘积 = −1", de: "Bobs Spalte (Prod = −1)" })}</div><div class="metric-val info">[${msLast.colVals.map((v) => v > 0 ? "+1" : "−1").join(", ")}] ✓</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Metszéspont egyezés", en: "Intersection Match", zh: "交点一致性", de: "Schnittpunkt" })}</div><div class="metric-val good">${msLast.rowVals[msLast.col] > 0 ? "+1 = +1" : "−1 = −1"} (100%!)</div></div>
        `;
        logEl.innerHTML = T({
          hu: "Klasszikusan lehetetlen mind a 9 mezőt előre ±1-gyel kitölteni (a sorok szorzata (+1)³ = +1, míg az oszlopoké (−1)³ = −1: ellentmondás ⇒ max. 8/9)! Kvantumosan viszont minden sor és oszlop 3 <em>kommutáló</em> 2-qubites Pauli-operátor, így 2 szingulett párral <strong>100%-ban nyernek</strong>!",
          en: "Classically, pre-filling all 9 cells with ±1 is mathematically impossible (product of rows is +1, product of columns is −1 ⇒ at most 8/9)! Quantumly, each row and column consists of 3 commuting 2-qubit Pauli operators—yielding <strong>100% deterministic wins</strong>!",
          zh: "经典上无法预先填满 3×3 的 ±1 矩阵（行乘积总为 +1，列乘积总为 −1，矛盾 ⇒ 最高 8/9）；量子上每行每列的双比特 Pauli 算子相互对易，借助 2 对单态可实现 <strong>100% 必胜</strong>！",
          de: "Klassisch ist eine ±1-Belegung unmöglich (Zeilenprodukt +1 ≠ Spaltenprodukt −1 ⇒ max. 8/9). Quantenmechanisch kommutieren die Pauli-Operatoren je Zeile/Spalte und gewinnen <strong>100%</strong>!"
        });
      }
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 12: BB84 QUANTUM KEY DISTRIBUTION & EAVESDROPPER DETECTOR
// =========================================================================
window.QC.simulators.bb84Lab = {
  cat: "crypto_qec", ch: "ch10",
  title: {
    hu: "12. Labor — BB84 Kvantum Kulcsszétosztás (QKD) & Lehallgatás-Detektor",
    en: "Lab 12 — BB84 Quantum Key Distribution (QKD) & Eavesdropper Detector",
    zh: "实验 12 — BB84 量子密钥分发（QKD）与窃听检测实验室",
    de: "Labor 12 — BB84-Quantenkryptographie & Lauschangriff-Detektor"
  },
  desc: {
    hu: "Állítsd be a küldött fotonok számát és Éva lehallgatási arányát (0%–100%), majd válassz támadási stratégiát (Intercept-Resend vagy optimális π/8 bázis)! Nézd meg élőben, hogyan ugrik a QBER a ~11%-os biztonsági küszöb fölé, amint Éva belehallgat!",
    en: "Set the photon count n, Eve's interception rate p_Eve (0%–100%), and attack strategy (Intercept-Resend vs. Optimal π/8 Breidbart basis); run the protocol and watch QBER breach the ~11% Shor–Preskill security threshold!",
    zh: "调节光子数 n、Eve 窃听比例 p_Eve（0%–100%）与攻击策略（截获重发 vs. 最优 π/8 基），实时运行 BB84 协议，观察误码率 QBER 如何突破 ~11% 安全红线并触发警报！",
    de: "Stelle Photonenanzahl n, Eves Abhörrate p_Eve und Angriffstyp ein und beobachte live, wie die QBER die ~11%-Sicherheitsschwelle überschreitet und den Lauschangriff entlarvt!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let nPhotons = 200, eveRate = 50, attack = "ir"; // ir | breidbart
    let lastRun = null;

    function simulate() {
      let sifted = 0, errors = 0, eveCorrect = 0, eveTotal = 0;
      const sampleLog = [];
      for (let i = 0; i < nPhotons; i++) {
        const aBit = Math.random() < 0.5 ? 0 : 1;
        const aBas = Math.random() < 0.5 ? 0 : 1; // 0=Z, 1=X
        let bBas = Math.random() < 0.5 ? 0 : 1;
        let bBit = aBit;
        let eveHit = false;

        if (Math.random() * 100 < eveRate) {
          eveHit = true;
          eveTotal++;
          if (attack === "ir") {
            const eBas = Math.random() < 0.5 ? 0 : 1;
            const eBit = (eBas === aBas) ? aBit : (Math.random() < 0.5 ? 0 : 1);
            if (eBit === aBit) eveCorrect++;
            // Bob measures Eve's resent state
            if (bBas === eBas) bBit = eBit;
            else bBit = Math.random() < 0.5 ? 0 : 1;
          } else {
            // Optimal π/8 basis: Eve guesses aBit with cos^2(pi/8) ≈ 85.36% and disturbs Bob with sin^2(pi/8) ≈ 14.64% when aBas==bBas
            const c8 = Math.pow(Math.cos(Math.PI / 8), 2);
            const eBit = Math.random() < c8 ? aBit : 1 - aBit;
            if (eBit === aBit) eveCorrect++;
            if (bBas === aBas) bBit = Math.random() < c8 ? aBit : 1 - aBit;
            else bBit = Math.random() < 0.5 ? 0 : 1;
          }
        } else {
          if (bBas !== aBas) bBit = Math.random() < 0.5 ? 0 : 1;
        }

        if (aBas === bBas) {
          sifted++;
          const isErr = aBit !== bBit;
          if (isErr) errors++;
          if (sampleLog.length < 18) sampleLog.push({ aBit, aBas, bBit, isErr, eveHit });
        }
      }
      const qber = sifted ? errors / sifted : 0;
      const eveAcc = eveTotal ? eveCorrect / eveTotal : 0.5;
      lastRun = { sifted, errors, qber, eveAcc, sampleLog };
      draw();
    }

    el.innerHTML = `
      <div class="sim-controls">
        <div class="ctrl"><label>${T({ hu: "Fotonok n", en: "Photons n", zh: "光子数 n", de: "Photonen n" })} <span id="bbNV">200</span></label><input type="range" id="bbN" min="60" max="600" step="20" value="200"></div>
        <div class="ctrl"><label>${T({ hu: "Éva lehallgatás", en: "Eve Intercept %", zh: "Eve 窃听比例", de: "Eve Abhörrate" })} <span id="bbEV">50%</span></label><input type="range" id="bbE" min="0" max="100" step="5" value="50"></div>
        <div class="ctrl"><label>${T({ hu: "Éva stratégiája", en: "Eve Strategy", zh: "Eve 攻击策略", de: "Eves Strategie" })}</label>
          <select id="bbAtk">
            <option value="ir" selected>Intercept-Resend (25% QBER @100%)</option>
            <option value="breidbart">Optimal π/8 Basis (14.6% QBER @100%)</option>
          </select>
        </div>
        <div class="btn-row"><button class="primary-btn small" id="bbRun">${T({ hu: "Protokoll futtatása", en: "Run BB84 Protocol", zh: "运行 BB84 协议", de: "BB84 starten" })}</button></div>
      </div>
      <div class="sim-canvas-wrap"><canvas id="bbCanvas"></canvas></div>
      <div class="sim-metrics" id="bbMetrics"></div>
      <div class="sim-log" id="bbLog"></div>
    `;

    const canvas = el.querySelector("#bbCanvas");
    const metricsEl = el.querySelector("#bbMetrics");
    const logEl = el.querySelector("#bbLog");

    el.querySelector("#bbN").addEventListener("input", (e) => { nPhotons = +e.target.value; el.querySelector("#bbNV").textContent = nPhotons; simulate(); });
    el.querySelector("#bbE").addEventListener("input", (e) => { eveRate = +e.target.value; el.querySelector("#bbEV").textContent = `${eveRate}%`; simulate(); });
    el.querySelector("#bbAtk").addEventListener("change", (e) => { attack = e.target.value; simulate(); });
    el.querySelector("#bbRun").addEventListener("click", simulate);

    function draw() {
      if (!lastRun) return;
      const W = 740, H = 250;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      // Top: QBER meter vs 11% Shor-Preskill threshold
      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText("Measured QBER vs. Shor–Preskill Security Threshold (~11%)", 18, 24);
      const bx = 18, by = 38, bw = W - 36, bh = 32;
      ctx.fillStyle = P.card; ctx.fillRect(bx, by, bw, bh);
      const maxQ = 0.35;
      const fillW = Math.min(1, lastRun.qber / maxQ) * bw;
      const safe = lastRun.qber < 0.11;
      ctx.fillStyle = safe ? P.emerald : P.rose;
      ctx.fillRect(bx, by, fillW, bh);

      const thX = bx + (0.11 / maxQ) * bw;
      ctx.strokeStyle = P.amber; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(thX, by - 5); ctx.lineTo(thX, by + bh + 6); ctx.stroke();
      ctx.fillStyle = P.amber; ctx.font = "bold 11px monospace";
      ctx.fillText("11% ABORT THRESHOLD", thX + 6, by + bh + 18);
      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(`QBER = ${(lastRun.qber * 100).toFixed(1)}%`, bx + 10, by + 21);

      // Bottom: First 18 sifted photons strip
      ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
      ctx.fillText(T({ hu: "Első 18 bázis-egyező (szűrt) foton (Z=+ / X=×, piros = Éva által elrontott bit!)", en: "First 18 Sifted Photons (Z=+ / X=×, red = bit flipped by Eve!)", zh: "前 18 个筛选后光子（红框 = Eve 窃听导致的误码！）", de: "Erste 18 gesiebte Photonen (Rot = durch Eve gestörtes Bit!)" }), 18, 122);

      const cw = (W - 36) / 18;
      lastRun.sampleLog.forEach((s, i) => {
        const x = 18 + i * cw;
        const y = 138;
        ctx.fillStyle = s.isErr ? "rgba(251,113,133,0.25)" : (s.eveHit ? "rgba(245,158,11,0.16)" : "rgba(52,211,153,0.14)");
        ctx.strokeStyle = s.isErr ? P.rose : (s.eveHit ? P.amber : P.emerald);
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(x + 2, y, cw - 4, 88, 6); ctx.fill(); ctx.stroke();

        ctx.fillStyle = P.muted; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
        ctx.fillText(s.aBas === 0 ? "+" : "×", x + cw / 2, y + 18);
        ctx.fillStyle = P.cyan; ctx.fillText(`A:${s.aBit}`, x + cw / 2, y + 40);
        ctx.fillStyle = s.isErr ? P.rose : P.emerald; ctx.fillText(`B:${s.bBit}`, x + cw / 2, y + 60);
        ctx.fillStyle = s.eveHit ? P.amber : P.muted; ctx.font = "9.5px monospace";
        ctx.fillText(s.eveHit ? "EVE" : "ok", x + cw / 2, y + 79);
        ctx.textAlign = "left";
      });

      const theoQ = (eveRate / 100) * (attack === "ir" ? 0.25 : Math.pow(Math.sin(Math.PI / 8), 2));
      metricsEl.innerHTML = `
        <div class="metric-card"><div class="metric-label">${T({ hu: "Szűrt kulcshossz", en: "Sifted Key Bits", zh: "筛选密钥位数", de: "Gesiebte Bits" })}</div><div class="metric-val info">${lastRun.sifted} / ${nPhotons}</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Mért / Elméleti QBER", en: "Measured / Theory QBER", zh: "实测 / 理论误码率", de: "QBER (Ist / Theorie)" })}</div><div class="metric-val ${safe ? "good" : "bad"}">${(lastRun.qber * 100).toFixed(1)}% / ${(theoQ * 100).toFixed(1)}%</div></div>
        <div class="metric-card"><div class="metric-label">${T({ hu: "Protokoll döntés", en: "Protocol Verdict", zh: "协议安全判定", de: "Protokoll-Urteil" })}</div><div class="metric-val ${safe ? "good" : "bad"}">${safe ? T({ hu: "BIZTONSÁGOS (OK)", en: "SECURE (KEEP KEY)", zh: "安全（保留密钥）", de: "SICHER (OK)" }) : T({ hu: "LEHALLGATÁS! (ABORT)", en: "EAVESDROPPER! (ABORT)", zh: "发现窃听！（中止）", de: "LAUSCHANGRIFF! (ABBRUCH)" })}</div></div>
      `;
      logEl.innerHTML = safe
        ? T({
            hu: "A mért QBER a ~11%-os határ alatt maradt — Alice és Bob hibajavítással + titok-erősítéssel (privacy amplification) információelméletileg biztonságos kulcsot nyer ki!",
            en: "QBER is below the ~11% Shor–Preskill bound—Alice and Bob proceed to classical error reconciliation and privacy amplification to extract an information-theoretically secure key!",
            zh: "实测误码率低于 ~11% 安全阈值，Alice 与 Bob 可执行经典纠错与隐私放大，提取信息论安全的最终密钥！",
            de: "QBER unter ~11% — Alice und Bob extrahieren per Fehlerkorrektur und Privacy Amplification einen informationstheoretisch sicheren Schlüssel!"
          })
        : T({
            hu: `<strong>Lehallgatás lebuktatva!</strong> Éva csak a bitek ${(lastRun.eveAcc * 100).toFixed(0)}%-át tudta kiolvasni, miközben ${(lastRun.qber * 100).toFixed(1)}%-os megsemmisíthetetlen zavart hagyott a csatornán — Alice és Bob azonnal eldobja a kulcsot!`,
            en: `<strong>Eavesdropper caught!</strong> While extracting ${(lastRun.eveAcc * 100).toFixed(0)}% accuracy on intercepted qubits, Eve left an unmistakable ${(lastRun.qber * 100).toFixed(1)}% disturbance—Alice and Bob immediately abort!`,
            zh: `<strong>成功抓获窃听者！</strong>Eve 试图窃取信息时在信道留下高达 ${(lastRun.qber * 100).toFixed(1)}% 的不可消除扰动，Alice 与 Bob 立即废弃密钥！`,
            de: `<strong>Lauschangriff entlarvt!</strong> Eves Messstörung erzeugte ${(lastRun.qber * 100).toFixed(1)}% QBER — Alice und Bob brechen sofort ab!`
          });
    }

    simulate();
    return U.onTheme(draw);
  }
};

// =========================================================================
// LAB 13: SHOR 9-QUBIT ERROR CORRECTION & FAULT-TOLERANCE THRESHOLD
// =========================================================================
window.QC.simulators.qecThresholdLab = {
  cat: "crypto_qec", ch: "ch11",
  title: {
    hu: "13. Labor — Shor 9-Qubites Hibajavítás & Hibatűrő Küszöbtétel",
    en: "Lab 13 — Shor 9-Qubit Error Correction & Fault-Tolerance Threshold",
    zh: "实验 13 — Shor 9 比特量子纠错与容错阈值定理实验室",
    de: "Labor 13 — Shors 9-Qubit-Fehlerkorrektur & Schwellenwertsatz"
  },
  desc: {
    hu: "(1) Szúrj be X, Z, Y vagy folytonos R_z(φ) fázis-sodródást bármelyik qubitre a 9-ből, mérd meg a 6 bit-flip és 2 fázis-flip szindrómát, és figyeld a hibadiszkretizációt + 100%-os visszaállítást! (2) Vizsgáld a konkatenált küszöbgörbét (p_k ≤ (Cp)^{2ᵏ}/C)!",
    en: "(1) Inject X, Z, Y, or continuous phase drift R_z(φ) on any of the 9 physical qubits, read the 6 bit-flip + 2 phase-flip syndromes, and watch continuous errors discretize and recover with 100% fidelity! (2) Explore concatenated threshold curves p_k vs. p!",
    zh: "(1) 向 9 个物理比特中的任意一个注入 X、Z、Y 或连续相位漂移 R_z(φ)，读取 6 个比特翻转与 2 个相位翻转校验子，见证连续错误离散化与 100% 复原！(2) 绘制级联容错阈值曲线 p_k vs. p！",
    de: "(1) Injiziere X, Z, Y oder kontinuierliche Phasendrift R_z(φ) auf eines der 9 Qubits, lies die Syndrome aus und erlebe Fehlerdiskretisierung + 100%-Wiederherstellung! (2) Erkunde die Konkatenations-Schwellenkurve p_k!"
  },
  mount(el, lang) {
    const U = window.QC._u;
    const T = (o) => U.L(o, lang);
    let tab = "shor9"; // shor9 | threshold
    let targetQ = 4; // 0..8
    let errType = "Y"; // I | X | Z | Y | Rz
    let driftDeg = 35;
    let collapsedTo = null;
    let physP = 0.008; // 0.8%

    el.innerHTML = `
      <div class="sim-tabs" id="qeTabs">
        <button class="sim-tab active" data-t="shor9">${T({ hu: "1) Shor 9-Qubites Szindróma & Diszkretizáció", en: "1) Shor 9-Qubit Syndrome & Discretization", zh: "1) Shor 9 比特校验子与离散化", de: "1) Shor 9-Qubit-Syndrom & Diskretisierung" })}</button>
        <button class="sim-tab" data-t="threshold">${T({ hu: "2) Küszöbtétel (Konkatenációs Görbe)", en: "2) Threshold Theorem (Concatenation)", zh: "2) 容错阈值曲线", de: "2) Schwellenwertsatz (Konkatenation)" })}</button>
      </div>
      <div class="sim-controls" id="qeCtrls"></div>
      <div class="sim-canvas-wrap"><canvas id="qeCanvas"></canvas></div>
      <div class="sim-metrics" id="qeMetrics"></div>
      <div class="sim-log" id="qeLog"></div>
    `;

    const tabsEl = el.querySelector("#qeTabs");
    const ctrlsEl = el.querySelector("#qeCtrls");
    const canvas = el.querySelector("#qeCanvas");
    const metricsEl = el.querySelector("#qeMetrics");
    const logEl = el.querySelector("#qeLog");

    tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => {
      tab = b.dataset.t;
      tabsEl.querySelectorAll(".sim-tab").forEach((x) => x.classList.toggle("active", x.dataset.t === tab));
      renderCtrls();
      draw();
    }));

    function renderCtrls() {
      if (tab === "shor9") {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Sérült qubit", en: "Corrupted Qubit", zh: "出错物理比特", de: "Betroffenes Qubit" })}</label>
            <select id="qeQ">${Array.from({ length: 9 }, (_, i) => `<option value="${i}" ${i === targetQ ? "selected" : ""}>q${i + 1} (Block ${["A", "B", "C"][Math.floor(i / 3)]})</option>`).join("")}</select>
          </div>
          <div class="ctrl"><label>${T({ hu: "Hiba típusa", en: "Error Channel", zh: "错误类型", de: "Fehlertyp" })}</label>
            <select id="qeE">
              <option value="I" ${errType === "I" ? "selected" : ""}>I (No error)</option>
              <option value="X" ${errType === "X" ? "selected" : ""}>X (Bit flip)</option>
              <option value="Z" ${errType === "Z" ? "selected" : ""}>Z (Phase flip)</option>
              <option value="Y" ${errType === "Y" ? "selected" : ""}>Y = iXZ (Both!)</option>
              <option value="Rz" ${errType === "Rz" ? "selected" : ""}>R_z(φ) (Continuous drift!)</option>
            </select>
          </div>
          ${errType === "Rz" ? `<div class="ctrl"><label>φ <span id="qeDV">${driftDeg}°</span></label><input type="range" id="qeD" min="5" max="175" value="${driftDeg}"></div>` : ""}
          <div class="btn-row"><button class="primary-btn small" id="qeMeas">${T({ hu: "Szindróma mérése & Javítás!", en: "Measure Syndrome & Recover!", zh: "测量校验子并纠错！", de: "Syndrom messen & korrigieren!" })}</button></div>
        `;
        ctrlsEl.querySelector("#qeQ").addEventListener("change", (e) => { targetQ = +e.target.value; collapsedTo = null; draw(); });
        ctrlsEl.querySelector("#qeE").addEventListener("change", (e) => { errType = e.target.value; collapsedTo = null; renderCtrls(); draw(); });
        if (errType === "Rz") {
          ctrlsEl.querySelector("#qeD").addEventListener("input", (e) => { driftDeg = +e.target.value; ctrlsEl.querySelector("#qeDV").textContent = `${driftDeg}°`; collapsedTo = null; draw(); });
        }
        ctrlsEl.querySelector("#qeMeas").addEventListener("click", () => {
          if (errType === "Rz") {
            const pZ = Math.pow(Math.sin((driftDeg * Math.PI) / 360), 2);
            collapsedTo = Math.random() < pZ ? "Z" : "I";
          } else {
            collapsedTo = errType;
          }
          draw();
        });
      } else {
        ctrlsEl.innerHTML = `
          <div class="ctrl"><label>${T({ hu: "Fizikai kapuhiba p", en: "Physical Gate Error p", zh: "物理门错误率 p", de: "Physikalischer Fehler p" })} <span id="qePV">${(physP * 100).toFixed(2)}%</span></label><input type="range" id="qeP" min="0.001" max="0.025" step="0.0005" value="${physP}"></div>
        `;
        ctrlsEl.querySelector("#qeP").addEventListener("input", (e) => { physP = +e.target.value; ctrlsEl.querySelector("#qePV").textContent = `${(physP * 100).toFixed(2)}%`; draw(); });
      }
    }

    function draw() {
      const W = 740, H = 265;
      const ctx = U.setupCanvas(canvas, W, H);
      const P = U.pal();
      ctx.fillStyle = P.bg;
      ctx.fillRect(0, 0, W, H);

      if (tab === "shor9") {
        const effErr = collapsedTo || (errType === "Rz" ? "Rz" : errType);
        const hasX = effErr === "X" || effErr === "Y";
        const hasZ = effErr === "Z" || effErr === "Y";
        const blk = Math.floor(targetQ / 3);
        const posInBlk = targetQ % 3;

        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText("Shor [[9,1,3]] Code: 3 Blocks × 3 Qubits + Bit/Phase Stabilizer Syndromes", 18, 22);

        const blkNames = ["Block A (q1–q3)", "Block B (q4–q6)", "Block C (q7–q9)"];
        for (let b = 0; b < 3; b++) {
          const bx = 22 + b * 238, by = 40, bw = 220, bh = 122;
          const phaseHit = hasZ && b === blk;
          ctx.fillStyle = phaseHit ? "rgba(167,139,250,0.16)" : P.card;
          ctx.strokeStyle = phaseHit ? P.violet : P.border;
          ctx.lineWidth = phaseHit ? 2.2 : 1.3;
          ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 10); ctx.fill(); ctx.stroke();

          ctx.fillStyle = P.ink; ctx.font = "bold 11px monospace";
          ctx.fillText(blkNames[b], bx + 12, by + 20);

          for (let j = 0; j < 3; j++) {
            const qi = b * 3 + j;
            const qx = bx + 38 + j * 70, qy = by + 64;
            const isTarget = qi === targetQ && effErr !== "I";
            ctx.fillStyle = isTarget ? (effErr === "X" ? P.rose : effErr === "Z" ? P.violet : effErr === "Y" ? P.amber : P.cyan) : P.emerald;
            ctx.beginPath(); ctx.arc(qx, qy, 19, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
            ctx.fillText(`q${qi + 1}`, qx, qy + 4);
            if (isTarget) {
              ctx.fillStyle = P.ink; ctx.font = "bold 10.5px monospace";
              ctx.fillText(effErr === "Rz" ? `Rz(${driftDeg}°)` : effErr, qx, qy + 34);
            }
            ctx.textAlign = "left";
          }
          // Block bit-flip syndrome
          const s1 = (hasX && b === blk && (posInBlk === 0 || posInBlk === 1)) ? "−1" : "+1";
          const s2 = (hasX && b === blk && (posInBlk === 1 || posInBlk === 2)) ? "−1" : "+1";
          ctx.fillStyle = (s1 === "−1" || s2 === "−1") ? P.rose : P.muted;
          ctx.font = "10.5px monospace";
          ctx.fillText(`Bit synd: (${s1}, ${s2})`, bx + 12, by + bh - 8);
        }

        // Phase syndromes bar at bottom
        const pAB = (hasZ && (blk === 0 || blk === 1)) ? "−1" : "+1";
        const pBC = (hasZ && (blk === 1 || blk === 2)) ? "−1" : "+1";
        ctx.fillStyle = P.card; ctx.strokeStyle = (pAB === "−1" || pBC === "−1") ? P.violet : P.border; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(22, 180, W - 44, 66, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = P.ink; ctx.font = "bold 11.5px monospace";
        ctx.fillText(`Phase Syndromes:   X_A X_B = ${pAB}   |   X_B X_C = ${pBC}`, 38, 206);
        const recov = effErr === "I" ? "None (I)"
          : effErr === "Rz" ? T({ hu: "Kattints a Szindróma mérése gombra a diszkretizáláshoz!", en: "Click Measure Syndrome to discretize R_z(φ)!", zh: "点击“测量校验子”将连续误差离散化！", de: "Klicke auf Syndrom messen zur Diskretisierung!" })
          : `${hasX ? `X on q${targetQ + 1}` : ""}${hasX && hasZ ? " + " : ""}${hasZ ? `Z on Block ${["A", "B", "C"][blk]}` : ""}  →  100% Fidelity Restored!`;
        ctx.fillStyle = effErr === "Rz" ? P.amber : P.emerald;
        ctx.fillText(`Recovery Action:   ${recov}`, 38, 230);

        const cHalf = Math.cos((driftDeg * Math.PI) / 360), sHalf = Math.sin((driftDeg * Math.PI) / 360);
        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">${T({ hu: "Aktív hiba", en: "Injected / Collapsed", zh: "注入 / 坍缩后错误", de: "Fehlerzustand" })}</div><div class="metric-val info">${effErr === "Rz" ? `${cHalf.toFixed(2)}I − ${sHalf.toFixed(2)}iZ` : `${effErr} on q${targetQ + 1}`}</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Kiolvasott α, β információ", en: "Leaked Info about α, β", zh: "泄露的 α, β 信息", de: "Geleakte Info über α, β" })}</div><div class="metric-val good">0.00 bits!</div></div>
          <div class="metric-card"><div class="metric-label">${T({ hu: "Helyreállított hűség", en: "Recovered Fidelity", zh: "纠错后保真度", de: "Wiederhergestellte Fidelität" })}</div><div class="metric-val good">${effErr === "Rz" ? "Pending meas." : "100.0%"}</div></div>
        `;
        logEl.innerHTML = errType === "Rz"
          ? T({
              hu: `<strong>Hibadiszkretizáció akcióban!</strong> A folytonos R_z(${driftDeg}°) hiba valójában <code>${cHalf.toFixed(2)}I − ${sHalf.toFixed(2)}iZ</code> szuperpozíció! A szindróma-mérés ${(cHalf * cHalf * 100).toFixed(1)}% eséllyel <strong>I</strong>-re (nincs hiba), ${(sHalf * sHalf * 100).toFixed(1)}% eséllyel pedig tiszta <strong>Z</strong>-re omlasztja — így mindkét ágon 100%-osan javítható!`,
              en: `<strong>Error Discretization in action!</strong> Continuous R_z(${driftDeg}°) equals <code>${cHalf.toFixed(2)}I − ${sHalf.toFixed(2)}iZ</code>. Measuring the syndrome collapses it to clean <strong>I</strong> (${(cHalf * cHalf * 100).toFixed(1)}%) or discrete <strong>Z</strong> (${(sHalf * sHalf * 100).toFixed(1)}%)—restoring 100% fidelity either way!`,
              zh: `<strong>错误离散化演示！</strong>连续旋转 R_z(${driftDeg}°) 可分解为 <code>${cHalf.toFixed(2)}I − ${sHalf.toFixed(2)}iZ</code>，校验子测量会将其坍缩为无错 <strong>I</strong>（${(cHalf * cHalf * 100).toFixed(1)}%）或离散 <strong>Z</strong>（${(sHalf * sHalf * 100).toFixed(1)}%），两种结果均可 100% 修复！`,
              de: `<strong>Fehlerdiskretisierung live!</strong> R_z(${driftDeg}°) = <code>${cHalf.toFixed(2)}I − ${sHalf.toFixed(2)}iZ</code>. Die Syndrommessung projiziert es auf reines <strong>I</strong> oder diskretes <strong>Z</strong> — in beiden Fällen 100% korrigierbar!`
            })
          : T({
              hu: "Shor 9-qubites kódja 6 darab Z_i Z_j stabilizátorral pontosan beazonosítja, <em>melyik</em> qubit szenvedett bit-flipet, és 2 darab 6-qubites X-stabilizátorral azonosítja, <em>melyik blokk</em> szenvedett fázis-flipet — miközben semmit sem tud meg a logikai α|0̄⟩ + β|1̄⟩ állapotról!",
              en: "Shor's 9-qubit code pinpoints any single bit-flip via 6 Z_iZ_j checks and any phase-flip block via 2 six-qubit X checks—learning zero information about the encoded α|0̄⟩ + β|1̄⟩!",
              zh: "Shor 9 比特码通过 6 个 Z_iZ_j 校验精准定位任意单比特翻转，通过 2 个 6 比特 X 校验定位相位翻转块，同时完全不泄露逻辑态 α|0̄⟩ + β|1̄⟩！",
              de: "Shors 9-Qubit-Code lokalisiert jeden Bit-Flip über 6 Z_iZ_j-Checks und jeden Phase-Flip-Block über 2 X-Checks — ohne α oder β zu verraten!"
            });
      } else {
        // Threshold theorem curve: p_th = 0.01 (1%), C = 1/p_th = 100
        const pTh = 0.01, C = 1 / pTh;
        const padL = 62, padR = 26, padT = 36, padB = 38;
        const cw = W - padL - padR, ch = H - padT - padB;
        const pMax = 0.025;
        const xOf = (pv) => padL + (pv / pMax) * cw;
        const yOf = (pv) => {
          const lg = Math.max(-10, Math.min(0, Math.log10(Math.max(pv, 1e-10))));
          return (H - padB) - ((lg + 10) / 10) * ch;
        };

        ctx.fillStyle = P.ink; ctx.font = "bold 12px monospace";
        ctx.fillText("Fault-Tolerance Threshold Theorem: Logical Error p_k = (C·p)^{2ᵏ} / C  (p_th = 1.0%)", padL, 22);
        ctx.strokeStyle = P.border;
        ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();

        [-10, -8, -6, -4, -2, 0].forEach((e) => {
          const py = yOf(Math.pow(10, e));
          ctx.strokeStyle = P.grid; ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
          ctx.fillStyle = P.muted; ctx.font = "10px monospace"; ctx.fillText(`10^${e}`, 12, py + 4);
        });

        // p_th vertical line
        const tx = xOf(pTh);
        ctx.strokeStyle = P.amber; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(tx, padT); ctx.lineTo(tx, H - padB); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.amber; ctx.font = "bold 10.5px monospace";
        ctx.fillText("p_th = 1%", tx + 5, padT + 14);

        const cols = [P.muted, P.cyan, P.violet, P.emerald];
        for (let k = 0; k <= 3; k++) {
          ctx.strokeStyle = cols[k]; ctx.lineWidth = k === 0 ? 1.6 : 2.4;
          ctx.beginPath();
          for (let i = 1; i <= 120; i++) {
            const pv = (i / 120) * pMax;
            const pk = Math.min(1, Math.pow(C * pv, Math.pow(2, k)) / C);
            if (i === 1) ctx.moveTo(xOf(pv), yOf(pk)); else ctx.lineTo(xOf(pv), yOf(pk));
          }
          ctx.stroke();
        }

        // Current physP marker
        const mx = xOf(physP);
        ctx.strokeStyle = physP < pTh ? P.emerald : P.rose; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(mx, padT); ctx.lineTo(mx, H - padB); ctx.stroke();

        const p1 = Math.min(1, Math.pow(C * physP, 2) / C);
        const p2 = Math.min(1, Math.pow(C * physP, 4) / C);
        const p3 = Math.min(1, Math.pow(C * physP, 8) / C);
        const below = physP < pTh;

        metricsEl.innerHTML = `
          <div class="metric-card"><div class="metric-label">Level k=1</div><div class="metric-val ${below ? "info" : "bad"}">${p1.toExponential(2)}</div></div>
          <div class="metric-card"><div class="metric-label">Level k=2</div><div class="metric-val ${below ? "good" : "bad"}">${p2.toExponential(2)}</div></div>
          <div class="metric-card"><div class="metric-label">Level k=3</div><div class="metric-val ${below ? "good" : "bad"}">${p3.toExponential(2)}</div></div>
        `;
        logEl.innerHTML = below
          ? T({
              hu: `<strong>Küszöb alatt (p = ${(physP * 100).toFixed(2)}% &lt; 1,00%)!</strong> Minden konkatenációs szint négyzetesen csökkenti a hibát — már k = 3 szinten <code>${p3.toExponential(1)}</code> logikai hiba érhető el!`,
              en: `<strong>Below threshold (p = ${(physP * 100).toFixed(2)}% &lt; 1.00%)!</strong> Each concatenation level squares the error—by level k = 3 the logical error plunges to <code>${p3.toExponential(1)}</code>!`,
              zh: `<strong>低于容错阈值（p = ${(physP * 100).toFixed(2)}% &lt; 1.00%）！</strong>每增加一层级联，逻辑错误率平方衰减，仅 k = 3 层即可降至 <code>${p3.toExponential(1)}</code>！`,
              de: `<strong>Unterhalb der Schwelle (p = ${(physP * 100).toFixed(2)}% &lt; 1,00%)!</strong> Bereits bei Stufe k = 3 sinkt der logische Fehler auf <code>${p3.toExponential(1)}</code>!`
            })
          : T({
              hu: `<strong>Küszöb felett (p = ${(physP * 100).toFixed(2)}% ≥ 1,00%)!</strong> A javító áramkörök több új hibát vezetnek be, mint amennyit kijavítanak — a konkatenáció itt rontja a helyzetet! Csökkentsd p-t 1% alá!`,
              en: `<strong>Above threshold (p = ${(physP * 100).toFixed(2)}% ≥ 1.00%)!</strong> Syndrome-extraction gates inject more noise than they fix—concatenation makes errors worse! Slide p below 1% to cross the threshold.`,
              zh: `<strong>高于容错阈值（p = ${(physP * 100).toFixed(2)}% ≥ 1.00%）！</strong>纠错门引入的新噪声超过修复量，级联反而使错误率恶化！请将 p 降至 1% 以下。`,
              de: `<strong>Über der Schwelle (p = ${(physP * 100).toFixed(2)}% ≥ 1,00%)!</strong> Die Korrekturgatter erzeugen mehr Fehler als sie beheben — schiebe p unter 1%!`
            });
      }
    }

    renderCtrls();
    draw();
    return U.onTheme(draw);
  }
};
