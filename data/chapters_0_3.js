window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QC.chapters.push(
  // =========================================================================
  // CHAPTER 0: QUANTUM MECHANICS, QUBITS, GATES & TELEPORTATION
  // =========================================================================
  {
    id: "ch0", num: "00", part: "p1", tagColor: "",
    sourceBadge: { hu: "Alapok • Lineáris Algebra & Kvantumállapotok", en: "Foundations • Linear Algebra & Quantum States", zh: "基础篇 • 线性代数与量子态", de: "Grundlagen • Lineare Algebra & Quantenzustände" },
    shortTitle: { hu: "0. Qubitek, Kapuk & Teleportáció", en: "0. Qubits, Gates & Teleportation", zh: "0. 量子比特、门与隐形传态", de: "0. Qubits, Gatter & Teleportation" },
    title: {
      hu: "0. fejezet — Kvantummechanika, Qubitek, Elemi Kapuk és Kvantumteleportáció",
      en: "Chapter 0 — Quantum Mechanics, Qubits, Elementary Gates & Quantum Teleportation",
      zh: "第 0 章 — 量子力学公设、量子比特、基本量子门与量子隐形传态",
      de: "Kapitel 0 — Quantenmechanik, Qubits, Elementare Gatter & Quantenteleportation"
    },
    lead: {
      hu: "A klasszikus számítógépek egyszerre egy állapotban vannak és lokálisan működnek. A kvantumszámítástan három forradalmi fizikai jelenséget használ ki: szuperpozíciót (komplex amplitúdók), interferenciát (amplitúdók erősítése és kioltása) és összefonódást (entanglement).",
      en: "Classical computers inhabit one definite state at a time. Quantum computation harnesses three non-classical pillars: superposition (complex amplitudes), interference (constructive/destructive cancellation), and entanglement.",
      zh: "经典计算机在任意时刻只处于单一确定状态。量子计算则利用三大非经典支柱：叠加（复振幅）、干涉（振幅相长与相消）以及量子纠缠。",
      de: "Klassische Computer befinden sich stets in einem einzigen Zustand. Quantencomputing nutzt drei Prinzipien: Superposition (komplexe Amplituden), Interferenz und Verschränkung."
    },
    sections: [
      {
        id: "ch0-s1", num: "0.1",
        title: {
          hu: "Szuperpozíció, Dirac-jelölés, Born-szabály és Mérések",
          en: "Superposition, Dirac Notation, Born's Rule & Measurements",
          zh: "叠加态、狄拉克记号、玻恩规则与量子测量",
          de: "Superposition, Dirac-Notation, Bornsche Regel & Messungen"
        },
        blocks: [
          {
            type: "callout", variant: "beginner",
            content: {
              hu: "Képzeld el a valószínűség-eloszlást úgy, hogy minden kimenethez egy nemnegatív szám tartozik, és ezek összege 1. A kvantumállapot egy szinttel mélyebb: minden <span class=\"q-term\">|j⟩</span> bázisállapothoz egy <strong>komplex amplitúdó</strong> <span class=\"q-term\">α_j ∈ ℂ</span> tartozik, és ezek <em>négyzetösszege</em> 1. Amíg nem mérünk, az amplitúdók hullámként összeadódhatnak és kiolthatják egymást; valószínűséggé csak a mérés pillanatában válnak (<span class=\"q-term\">|α_j|²</span>)!",
              en: "Think of a classical probability distribution as nonnegative weights summing to 1. A quantum state sits one layer deeper: every basis state <span class=\"q-term\">|j⟩</span> carries a <strong>complex amplitude</strong> <span class=\"q-term\">α_j ∈ ℂ</span> whose <em>squared magnitudes</em> sum to 1. Before measurement, amplitudes interfere like waves; they turn into probabilities <span class=\"q-term\">|α_j|²</span> only when observed!",
              zh: "经典概率分布是和为 1 的非负数，而量子态位于更深一层：每个基态 <span class=\"q-term\">|j⟩</span> 携带一个<strong>复振幅</strong> <span class=\"q-term\">α_j ∈ ℂ</span>，其<em>模平方之和</em>为 1。测量前复振幅像波一样相长相消，唯有测量瞬间才转化为概率 <span class=\"q-term\">|α_j|²</span>！",
              de: "Klassische Wahrscheinlichkeiten sind nichtnegativ mit Summe 1. Ein Quantenzustand liegt tiefer: Jeder Basiszustand <span class=\"q-term\">|j⟩</span> trägt eine <strong>komplexe Amplitude</strong> <span class=\"q-term\">α_j ∈ ℂ</span> mit ∑|α_j|² = 1. Vor der Messung interferieren Amplituden wie Wellen; erst beim Messen entstehen Wahrscheinlichkeiten <span class=\"q-term\">|α_j|²</span>."
            }
          },
          {
            type: "formula",
            formula: "|φ⟩ = α₀|0⟩ + α₁|1⟩ + … + α_{N-1}|N−1⟩,    ∑_{j=0}^{N-1} |α_j|² = 1,    ⟨φ|ψ⟩ = ∑ α_j* β_j",
            caption: {
              hu: "Tiszta kvantumállapot (ket oszlopvektor), normalizálási feltétel és belső szorzat (bra-ket)",
              en: "Pure quantum state (ket column vector), unit-norm condition, and Dirac inner product (bra-ket)",
              zh: "纯量子态（右矢 ket）、归一化条件与狄拉克内积（bra-ket）",
              de: "Reiner Quantenzustand (Ket-Spaltenvektor), Normierungsbedingung und Skalarprodukt (Bra-Ket)"
            }
          },
          {
            type: "html",
            content: {
              hu: "<p>A kvantumrendszerek kétdimenziós alapeleme a <strong>qubit</strong> (<span class=\"q-term\">ℂ²</span>), amelynek szabványos számítási bázisa <span class=\"q-term\">|0⟩ = (1,0)ᵀ</span> és <span class=\"q-term\">|1⟩ = (0,1)ᵀ</span>. Egy n qubitből álló kvantumregiszter a tenzorszorzat-térben (<span class=\"q-term\">(ℂ²)⊗ⁿ ≅ ℂ^{2ⁿ}</span>) él, tehát <span class=\"q-term\">2ⁿ</span> bázisállapot szuperpozíciója lehet.</p><ul><li><strong>Globális fázis irreleváns:</strong> Az <span class=\"q-term\">e^{iθ}|φ⟩</span> és <span class=\"q-term\">|φ⟩</span> állapotok minden mérésre azonos valószínűségeket adnak, de két komponens <em>relatív fázisa</em> (pl. <span class=\"q-term\">|+⟩</span> vs. <span class=\"q-term\">|−⟩</span>) fizikailag döntő!</li><li><strong>Projektív mérés &amp; Megfigyelhetők (Observables):</strong> Ortogonális projektorok <span class=\"q-term\">∑ P_j = I</span> mérésekor a j kimenet esélye <span class=\"q-term\">‖P_j|φ⟩‖² = ⟨φ|P_j|φ⟩</span>, a poszt-mérési állapot pedig <span class=\"q-term\">P_j|φ⟩ / ‖P_j|φ⟩‖</span>. Minden <span class=\"q-term\">M = ∑ λ_j P_j</span> Hermite-mátrix (<span class=\"q-term\">M = M*</span>) egy megfigyelhető, amelynek várható értéke <span class=\"q-term\">⟨φ|M|φ⟩ = Tr(M|φ⟩⟨φ|)</span>.</li><li><strong>POVM mérés:</strong> Ha csak a kimenetek valószínűsége számít, bármely <span class=\"q-term\">E_i ⪰ 0</span>, <span class=\"q-term\">∑ E_i = I</span> operátorcsalád megengedett (<span class=\"q-term\">Pr[i] = Tr(E_i|φ⟩⟨φ|)</span>) — ezzel pl. a nem-ortogonális <span class=\"q-term\">|0⟩</span> és <span class=\"q-term\">|+⟩</span> állapotok hibamentesen (de „nem tudom” kimenettel) megkülönböztethetők!</li></ul>",
              en: "<p>A single <strong>qubit</strong> lives in <span class=\"q-term\">ℂ²</span> with computational basis <span class=\"q-term\">|0⟩ = (1,0)ᵀ</span> and <span class=\"q-term\">|1⟩ = (0,1)ᵀ</span>. An n-qubit register lives in the tensor product space <span class=\"q-term\">ℂ^{2ⁿ}</span> spanned by all <span class=\"q-term\">2ⁿ</span> bitstrings.</p><ul><li><strong>Global vs. relative phase:</strong> <span class=\"q-term\">e^{iθ}|φ⟩</span> is physically identical to <span class=\"q-term\">|φ⟩</span>, whereas relative phase (e.g., <span class=\"q-term\">|+⟩</span> vs. <span class=\"q-term\">|−⟩</span>) drives interference.</li><li><strong>Projective measurements &amp; Observables:</strong> Orthogonal projectors summing to <span class=\"q-term\">I</span> produce outcome j with probability <span class=\"q-term\">⟨φ|P_j|φ⟩</span> and collapse to <span class=\"q-term\">P_j|φ⟩/‖P_j|φ⟩‖</span>. Every Hermitian matrix <span class=\"q-term\">M = ∑λ_j P_j</span> defines an observable with expectation <span class=\"q-term\">⟨φ|M|φ⟩</span>.</li><li><strong>POVM measurements:</strong> Positive semidefinite operators <span class=\"q-term\">E_i ⪰ 0</span> summing to <span class=\"q-term\">I</span> generalize projective measurements and enable unambiguous state discrimination between non-orthogonal states like <span class=\"q-term\">|0⟩</span> and <span class=\"q-term\">|+⟩</span>.</li></ul>",
              zh: "<p>单个<strong>量子比特</strong>位于二维复空间 <span class=\"q-term\">ℂ²</span>，计算基为 <span class=\"q-term\">|0⟩=(1,0)ᵀ</span> 与 <span class=\"q-term\">|1⟩=(0,1)ᵀ</span>。n 比特寄存器位于张量积空间 <span class=\"q-term\">ℂ^{2ⁿ}</span>，由全部 <span class=\"q-term\">2ⁿ</span> 个经典比特串张成。</p><ul><li><strong>全局相位 vs. 相对相位：</strong><span class=\"q-term\">e^{iθ}|φ⟩</span> 与 <span class=\"q-term\">|φ⟩</span> 物理不可区分，但相对相位（如 <span class=\"q-term\">|+⟩</span> 与 <span class=\"q-term\">|−⟩</span>）决定干涉结果！</li><li><strong>投影测量与可观测量：</strong>正交投影算符组 <span class=\"q-term\">∑P_j = I</span> 以概率 <span class=\"q-term\">⟨φ|P_j|φ⟩</span> 给出结果 j 并坍缩为 <span class=\"q-term\">P_j|φ⟩/‖P_j|φ⟩‖</span>；厄米矩阵 <span class=\"q-term\">M = ∑λ_j P_j</span> 的期望值为 <span class=\"q-term\">⟨φ|M|φ⟩</span>。</li><li><strong>POVM 广义测量：</strong>满足 <span class=\"q-term\">E_i ⪰ 0</span> 且 <span class=\"q-term\">∑E_i = I</span> 的算符族，可在允许“不确定”结果的前提下无误区分 <span class=\"q-term\">|0⟩</span> 与 <span class=\"q-term\">|+⟩</span> 等非正交态。</li></ul>",
              de: "<p>Ein einzelnes <strong>Qubit</strong> lebt in <span class=\"q-term\">ℂ²</span> mit Rechenbasis <span class=\"q-term\">|0⟩</span>, <span class=\"q-term\">|1⟩</span>; ein n-Qubit-Register im <span class=\"q-term\">2ⁿ</span>-dimensionalen Tensorproduktraum.</p><ul><li><strong>Globale vs. relative Phase:</strong> <span class=\"q-term\">e^{iθ}|φ⟩</span> ist physikalisch ununterscheidbar von <span class=\"q-term\">|φ⟩</span>, während relative Phasen Interferenz erzeugen.</li><li><strong>Projektive Messung &amp; Observablen:</strong> Orthogonale Projektoren <span class=\"q-term\">∑P_j = I</span> liefern Ergebnis j mit <span class=\"q-term\">⟨φ|P_j|φ⟩</span>; hermitesche Matrizen <span class=\"q-term\">M = ∑λ_j P_j</span> besitzen den Erwartungswert <span class=\"q-term\">⟨φ|M|φ⟩</span>.</li><li><strong>POVM:</strong> Positiv semidefinite Operatoren <span class=\"q-term\">∑E_i = I</span> erlauben eindeutige (aber gelegentlich unentschiedene) Diskriminierung nicht-orthogonaler Zustände.</li></ul>"
            }
          }
        ]
      },
      {
        id: "ch0-s2", num: "0.2",
        title: {
          hu: "Unitér Fejlődés, Elemi Kvantumkapuk és a Bloch-gömb",
          en: "Unitary Evolution, Elementary Quantum Gates & the Bloch Sphere",
          zh: "幺正演化、基本量子门与布洛赫球面",
          de: "Unitäre Evolution, Elementare Quantengatter & die Bloch-Kugel"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Kapu", "Mátrix / Hatás", "Geometriai jelentés", "Kulcsszerep"],
              en: ["Gate", "Matrix / Action", "Geometric Picture", "Core Role"],
              zh: ["量子门", "矩阵 / 作用", "几何意义", "核心作用"],
              de: ["Gatter", "Matrix / Wirkung", "Geometrische Deutung", "Kernrolle"]
            },
            rows: {
              hu: [
                ["<span class=\"q-term\">X</span> (Pauli-X / NOT)", "[[0,1],[1,0]]: |0⟩ ↔ |1⟩", "180° forgatás az X-tengely körül", "Bitflip (klasszikus NOT kvantumváltozata)"],
                ["<span class=\"q-term\">Z</span> (Pauli-Z)", "[[1,0],[0,-1]]: |1⟩ → −|1⟩", "180° forgatás a Z-tengely körül", "Fázisflip (|+⟩ ↔ |−⟩)"],
                ["<span class=\"q-term\">Y</span> (Pauli-Y)", "[[0,-i],[i,0]] = iXZ", "180° forgatás az Y-tengely körül", "Egyszerre bit- és fázisflip"],
                ["<span class=\"q-term\">H</span> (Hadamard)", "(1/√2)[[1,1],[1,-1]]", "180° forgatás az X+Z átló körül", "Szuperpozíció, interferencia, HXH = Z"],
                ["<span class=\"q-term\">S, T, R_φ</span>", "diag(1, e^{iφ}); S=R_{π/2}, T=R_{π/4}", "φ szögű forgatás a Z-tengely körül", "Relatív fázis; T teszi univerzálissá a Clifford-készletet"],
                ["<span class=\"q-term\">CNOT</span> (2-qubit)", "|c,t⟩ → |c, t⊕c⟩", "Feltételes X a célqubiten", "Összefonódás (EPR-pár) generálása"]
              ],
              en: [
                ["<span class=\"q-term\">X</span> (Pauli-X / NOT)", "[[0,1],[1,0]]: |0⟩ ↔ |1⟩", "π rotation around X-axis", "Bit-flip (quantum NOT)"],
                ["<span class=\"q-term\">Z</span> (Pauli-Z)", "[[1,0],[0,-1]]: |1⟩ → −|1⟩", "π rotation around Z-axis", "Phase-flip (|+⟩ ↔ |−⟩)"],
                ["<span class=\"q-term\">Y</span> (Pauli-Y)", "[[0,-i],[i,0]] = iXZ", "π rotation around Y-axis", "Combined bit & phase flip"],
                ["<span class=\"q-term\">H</span> (Hadamard)", "(1/√2)[[1,1],[1,-1]]", "π rotation around (X+Z)/√2", "Superposition & interference; HXH = Z"],
                ["<span class=\"q-term\">S, T, R_φ</span>", "diag(1, e^{iφ}); S=R_{π/2}, T=R_{π/4}", "φ rotation around Z-axis", "Relative phase; T unlocks universality"],
                ["<span class=\"q-term\">CNOT</span> (2-qubit)", "|c,t⟩ → |c, t⊕c⟩", "Controlled-X on target", "Entangles qubits (creates EPR pairs)"]
              ],
              zh: [
                ["<span class=\"q-term\">X</span>（泡利 X / NOT）", "[[0,1],[1,0]]: |0⟩ ↔ |1⟩", "绕 X 轴旋转 180°", "比特翻转门"],
                ["<span class=\"q-term\">Z</span>（泡利 Z）", "[[1,0],[0,-1]]: |1⟩ → −|1⟩", "绕 Z 轴旋转 180°", "相位翻转门（|+⟩ ↔ |−⟩）"],
                ["<span class=\"q-term\">Y</span>（泡利 Y）", "[[0,-i],[i,0]] = iXZ", "绕 Y 轴旋转 180°", "同时翻转比特与相位"],
                ["<span class=\"q-term\">H</span>（阿达马门）", "(1/√2)[[1,1],[1,-1]]", "绕 X+Z 对角线旋转 180°", "制造叠加与干涉，HXH = Z"],
                ["<span class=\"q-term\">S, T, R_φ</span>", "diag(1, e^{iφ}); S=R_{π/2}, T=R_{π/4}", "绕 Z 轴旋转 φ 角", "相对相位门；T 门带来通用性"],
                ["<span class=\"q-term\">CNOT</span>（两比特）", "|c,t⟩ → |c, t⊕c⟩", "受控 X 作用在目标比特", "制备纠缠态（如 EPR 对）"]
              ],
              de: [
                ["<span class=\"q-term\">X</span> (Pauli-X / NOT)", "[[0,1],[1,0]]: |0⟩ ↔ |1⟩", "π-Drehung um X-Achse", "Bit-Flip (Quanten-NOT)"],
                ["<span class=\"q-term\">Z</span> (Pauli-Z)", "[[1,0],[0,-1]]: |1⟩ → −|1⟩", "π-Drehung um Z-Achse", "Phasen-Flip (|+⟩ ↔ |−⟩)"],
                ["<span class=\"q-term\">Y</span> (Pauli-Y)", "[[0,-i],[i,0]] = iXZ", "π-Drehung um Y-Achse", "Kombinierter Bit- & Phasen-Flip"],
                ["<span class=\"q-term\">H</span> (Hadamard)", "(1/√2)[[1,1],[1,-1]]", "π-Drehung um (X+Z)/√2", "Superposition & Interferenz; HXH = Z"],
                ["<span class=\"q-term\">S, T, R_φ</span>", "diag(1, e^{iφ}); S=R_{π/2}, T=R_{π/4}", "φ-Drehung um Z-Achse", "Relative Phase; T sorgt für Universalität"],
                ["<span class=\"q-term\">CNOT</span> (2-Qubit)", "|c,t⟩ → |c, t⊕c⟩", "Kontrolliertes X", "Erzeugt Verschränkung (EPR-Paar)"]
              ]
            }
          },
          { type: "simulator", simId: "blochSphereLab" }
        ]
      },
      {
        id: "ch0-s3", num: "0.3",
        title: {
          hu: "Összefonódás, No-Cloning és Kvantumteleportáció",
          en: "Entanglement, No-Cloning & Quantum Teleportation",
          zh: "量子纠缠、不可克隆定理与量子隐形传态",
          de: "Verschränkung, No-Cloning & Quantenteleportation"
        },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="0" width="760" height="220" rx="12" fill="none"/>
              <text x="20" y="24" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">QUANTUM TELEPORTATION CIRCUIT (3 QUBITS: ALICE q0,q1 — BOB q2)</text>
              <!-- Wires -->
              <line x1="95" y1="65" x2="430" y2="65" stroke="#38bdf8" stroke-width="2"/>
              <line x1="95" y1="125" x2="430" y2="125" stroke="#38bdf8" stroke-width="2"/>
              <line x1="95" y1="180" x2="690" y2="180" stroke="#a78bfa" stroke-width="2.2"/>
              <!-- Classical double wires -->
              <line x1="470" y1="62" x2="615" y2="62" stroke="#f59e0b" stroke-width="1.5"/>
              <line x1="470" y1="68" x2="615" y2="68" stroke="#f59e0b" stroke-width="1.5"/>
              <line x1="615" y1="65" x2="615" y2="162" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
              <line x1="470" y1="122" x2="545" y2="122" stroke="#f59e0b" stroke-width="1.5"/>
              <line x1="470" y1="128" x2="545" y2="128" stroke="#f59e0b" stroke-width="1.5"/>
              <line x1="545" y1="125" x2="545" y2="162" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
              <!-- Input labels -->
              <text x="16" y="70" fill="#f1f5fb" font-family="monospace" font-size="13">|ψ⟩ (q0)</text>
              <text x="16" y="130" fill="#cbd5e7" font-family="monospace" font-size="13">|0⟩ (q1)</text>
              <text x="16" y="185" fill="#cbd5e7" font-family="monospace" font-size="13">|0⟩ (q2)</text>
              <!-- EPR Creation -->
              <rect x="115" y="108" width="34" height="34" rx="7" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
              <text x="132" y="130" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="15" font-weight="bold">H</text>
              <line x1="175" y1="125" x2="175" y2="180" stroke="#34d399" stroke-width="2"/>
              <circle cx="175" cy="125" r="5.5" fill="#34d399"/>
              <circle cx="175" cy="180" r="11" fill="#0c1324" stroke="#34d399" stroke-width="2"/>
              <line x1="168" y1="180" x2="182" y2="180" stroke="#34d399" stroke-width="2"/>
              <line x1="175" y1="173" x2="175" y2="187" stroke="#34d399" stroke-width="2"/>
              <text x="148" y="206" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="10.5">EPR pair</text>
              <!-- Alice Bell measurement -->
              <line x1="275" y1="65" x2="275" y2="125" stroke="#38bdf8" stroke-width="2"/>
              <circle cx="275" cy="65" r="5.5" fill="#38bdf8"/>
              <circle cx="275" cy="125" r="11" fill="#0c1324" stroke="#38bdf8" stroke-width="2"/>
              <line x1="268" y1="125" x2="282" y2="125" stroke="#38bdf8" stroke-width="2"/>
              <line x1="275" y1="118" x2="275" y2="132" stroke="#38bdf8" stroke-width="2"/>
              <rect x="330" y="48" width="34" height="34" rx="7" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
              <text x="347" y="70" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="15" font-weight="bold">H</text>
              <!-- Measurement boxes -->
              <rect x="425" y="48" width="46" height="34" rx="7" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="448" y="70" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="13" font-weight="bold">M→a</text>
              <rect x="425" y="108" width="46" height="34" rx="7" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="448" y="130" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="13" font-weight="bold">M→b</text>
              <!-- Bob corrections -->
              <rect x="526" y="162" width="38" height="36" rx="7" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/>
              <text x="545" y="185" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="14" font-weight="bold">Xᵇ</text>
              <rect x="596" y="162" width="38" height="36" rx="7" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/>
              <text x="615" y="185" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="14" font-weight="bold">Zᵃ</text>
              <text x="700" y="185" fill="#34d399" font-family="monospace" font-size="14" font-weight="bold">|ψ⟩!</text>
            </svg>`,
            caption: {
              hu: "0.1. ábra — Kvantumteleportáció: 1 megosztott EPR-pár + 2 klasszikus bit (a, b) tökéletesen átmozgatja |ψ⟩-t Alice-től Bobhoz, miközben Alice eredeti példánya megsemmisül (összhangban a No-Cloning tétellel).",
              en: "Fig. 0.1 — Quantum Teleportation: 1 shared EPR pair + 2 classical bits (a, b) transfer |ψ⟩ perfectly from Alice to Bob while destroying Alice's original copy (respecting No-Cloning).",
              zh: "图 0.1 — 量子隐形传态线路：1 对共享 EPR 态 + 2 比特经典通信 (a, b) 将未知态 |ψ⟩ 精确移至 Bob 处，同时销毁 Alice 原态（完全符合不可克隆定理）。",
              de: "Abb. 0.1 — Quantenteleportation: 1 EPR-Paar + 2 klassische Bits (a, b) übertragen |ψ⟩ exakt zu Bob und zerstören Alices Original (im Einklang mit No-Cloning)."
            }
          },
          {
            type: "callout", variant: "case",
            content: {
              hu: "<strong>Duális testvér — Szupersűrű kódolás (Superdense Coding):</strong> Teleportáció 1 EPR-pár + 2 klasszikus bit segítségével küld el 1 qubitet. Fordítva, a szupersűrű kódolás 1 EPR-pár + <strong>1etlen elküldött qubit</strong> segítségével juttat el <strong>2 klasszikus bitet</strong> (ab)! Alice a saját EPR-felére alkalmazza az I, X, Z vagy ZX kaput, elküldi Bobnak, aki CNOT + H méréssel pontosan kiolvassa ab-t.",
              en: "<strong>Dual twin — Superdense Coding:</strong> Teleportation uses 1 EPR pair + 2 classical bits to send 1 qubit. Conversely, superdense coding uses 1 EPR pair + <strong>1 transmitted qubit</strong> to send <strong>2 classical bits</strong> (ab) via local Pauli encoding (I, X, Z, ZX) and Bell-basis readout!",
              zh: "<strong>对偶协议 — 超密编码（Superdense Coding）：</strong>隐形传态消耗 1 对 EPR + 2 经典比特传输 1 量子比特；反过来，超密编码消耗 1 对 EPR + <strong>1 个量子比特</strong>，通过本地泡利编码即可传递 <strong>2 比特经典信息</strong>！",
              de: "<strong>Duales Gegenstück — Superdense Coding:</strong> Teleportation überträgt mit 1 EPR-Paar + 2 klassischen Bits 1 Qubit; umgekehrt überträgt Superdense Coding mit 1 EPR-Paar + <strong>1 Qubit</strong> genau <strong>2 klassische Bits</strong>!"
            }
          },
          { type: "simulator", simId: "teleportationLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 1: CIRCUIT MODEL, DEUTSCH-JOZSA & BERNSTEIN-VAZIRANI
  // =========================================================================
  {
    id: "ch1", num: "01", part: "p1", tagColor: "sky",
    sourceBadge: { hu: "Áramköri Modell & Korai Kvantumalgoritmusok", en: "Circuit Model & Early Quantum Algorithms", zh: "量子线路模型与早期算法", de: "Schaltkreismodell & Frühe Algorithmen" },
    shortTitle: { hu: "1. Áramkörök, Deutsch–Jozsa & BV", en: "1. Circuits, Deutsch–Jozsa & BV", zh: "1. 量子线路、DJ 与 BV 算法", de: "1. Schaltkreise, Deutsch–Jozsa & BV" },
    title: {
      hu: "1. fejezet — A Kvantumáramkör-modell, Párhuzamosság, Deutsch–Jozsa és Bernstein–Vazirani",
      en: "Chapter 1 — The Quantum Circuit Model, Parallelism, Deutsch–Jozsa & Bernstein–Vazirani",
      zh: "第 1 章 — 量子线路模型、量子并行性、Deutsch–Jozsa 与 Bernstein–Vazirani 算法",
      de: "Kapitel 1 — Das Quantenschaltkreismodell, Parallelismus, Deutsch–Jozsa & Bernstein–Vazirani"
    },
    lead: {
      hu: "Hogyan építünk tetszőleges kvantumszámítást néhány univerzális kapuból? És hogyan használja ki az első két kvantumalgoritmus a phase kick-back és a Hadamard-interferencia erejét, hogy egyetlen lekérdezéssel olvasson ki globális tulajdonságokat?",
      en: "How do we compile arbitrary quantum computations from a tiny finite gate set, and how do the first quantum algorithms combine phase kick-back with Hadamard interference to extract global properties in a single query?",
      zh: "如何用极小的有限门集搭建任意量子计算？首批经典量子算法又如何结合相位反冲与阿达马干涉，仅凭 1 次查询便提取函数的全局性质？",
      de: "Wie baut man beliebige Quantenberechnungen aus einem winzigen Gatterset — und wie extrahieren Deutsch–Jozsa und Bernstein–Vazirani globale Eigenschaften mit nur einer Abfrage?"
    },
    sections: [
      {
        id: "ch1-s1", num: "1.1",
        title: {
          hu: "Kvantumáramkörök, Univerzális Kapukészletek és a Solovay–Kitaev Tétel",
          en: "Quantum Circuits, Universal Gate Sets & Solovay–Kitaev",
          zh: "量子线路、通用门集与 Solovay–Kitaev 定理",
          de: "Quantenschaltkreise, Universelle Gattersets & Solovay–Kitaev"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong>kvantumáramkör</strong> (quantum circuit) balról jobbra haladó időbeli folyamatként ábrázolja a n input- és segéd- (<span class=\"q-term\">|0⟩</span> workspace) qubiten végzett 1-, 2- és 3-qubites unitér kapukat, végül pedig a számítási bázisban történő mérést. Mivel minden kapu unitér, a bemenő és kimenő vezetékek száma mindig azonos (nincs irreverzibilis 2→1 AND kapu; ehelyett 3-qubites reverzibilis <strong>Toffoli</strong> kaput használunk).</p><ul><li><strong>Folytonos univerzalitás:</strong> Minden 1-qubites kapu + <span class=\"q-term\">CNOT</span> egzaktul előállít bármely n-qubites unitért.</li><li><strong>Véges (Clifford+T) univerzalitás:</strong> A mindössze 3 elemű <span class=\"q-term\">{H, T, CNOT}</span> készlet tetszőleges ε pontossággal közelít bármely unitért; a <strong>Solovay–Kitaev tétel</strong> garantálja, hogy 1–2 qubites kapuhoz ehhez csak <span class=\"q-term\">polylog(1/ε)</span> kapu kell!</li><li><strong>Valós univerzalitás:</strong> <span class=\"q-term\">{H, Toffoli}</span> minden valós elemű unitérre közelítőleg univerzális — és mivel a komplex számok 1 extra qubittel szimulálhatók, teljes kvantumszámításra is elegendő!</li></ul>",
              en: "<p>A <strong>quantum circuit</strong> evolves n input qubits plus <span class=\"q-term\">|0⟩</span> ancillas from left to right via 1-, 2-, and 3-qubit unitaries, ending with computational-basis measurements. Because unitaries are reversible, wire count stays constant (classical irreversible logic is embedded via 3-qubit <strong>Toffoli</strong> gates).</p><ul><li><strong>Exact continuous universality:</strong> All 1-qubit gates + <span class=\"q-term\">CNOT</span> generate every n-qubit unitary exactly.</li><li><strong>Finite universality (Clifford+T):</strong> Just <span class=\"q-term\">{H, T, CNOT}</span> approximates any unitary within ε; by <strong>Solovay–Kitaev</strong>, approximating any 1- or 2-qubit gate takes only <span class=\"q-term\">polylog(1/ε)</span> gates!</li><li><strong>Real universality:</strong> <span class=\"q-term\">{H, Toffoli}</span> approximates all real-entry unitaries and suffices for universal BQP computation.</li></ul>",
              zh: "<p><strong>量子线路</strong>以从左到右的时间轴描绘作用在 n 个输入比特与辅助 <span class=\"q-term\">|0⟩</span> 比特上的单/双/三比特幺正门，并在末端进行计算基测量。因幺正门必可逆，线路比特数守恒（经典逻辑通过三比特 <strong>Toffoli</strong> 门可逆嵌入）。</p><ul><li><strong>精确通用集：</strong>全体单比特门 + <span class=\"q-term\">CNOT</span> 可精确合成任意 n 比特幺正算符。</li><li><strong>有限通用集（Clifford+T）：</strong>仅 <span class=\"q-term\">{H, T, CNOT}</span> 即可任意逼近所有幺正门；<strong>Solovay–Kitaev 定理</strong>保证逼近单/双比特门到 ε 精度仅需 <span class=\"q-term\">polylog(1/ε)</span> 个门！</li><li><strong>实数通用集：</strong><span class=\"q-term\">{H, Toffoli}</span> 对所有实矩阵幺正门通用，已足以覆盖整个 BQP。</li></ul>",
              de: "<p>Ein <strong>Quantenschaltkreis</strong> wendet von links nach rechts 1-, 2- und 3-Qubit-Gatter auf n Eingabe- und <span class=\"q-term\">|0⟩</span>-Hilfsqubits an, gefolgt von Messungen. Wegen der Reversibilität bleibt die Leitungszahl konstant (klassische Logik wird über <strong>Toffoli</strong>-Gatter eingebettet).</p><ul><li><strong>Exakte Universalität:</strong> Alle 1-Qubit-Gatter + <span class=\"q-term\">CNOT</span> erzeugen jede n-Qubit-Unitäre exakt.</li><li><strong>Endliche Universalität:</strong> <span class=\"q-term\">{H, T, CNOT}</span> approximiert jede Unitäre bis auf ε mit nur <span class=\"q-term\">polylog(1/ε)</span> Gattern (<strong>Solovay–Kitaev</strong>).</li><li><strong>Reelle Universalität:</strong> <span class=\"q-term\">{H, Toffoli}</span> genügt für alle reellen Unitären und universelles BQP.</li></ul>"
            }
          },
          {
            type: "formula",
            formula: "H⊗ⁿ |i⟩ = (1/√2ⁿ) ∑_{j ∈ {0,1}ⁿ} (−1)^{i·j} |j⟩      (i · j = ∑_{k=1}^n i_k j_k mod 2)",
            caption: {
              hu: "Az n-szeres Hadamard-transzformáció alapképlete — a korai kvantumalgoritmusok motorja",
              en: "The n-fold Hadamard transform identity — the engine of early quantum algorithms",
              zh: "n 重阿达马变换恒等式 —— 早期量子算法的核心引擎",
              de: "Grundidentität der n-fachen Hadamard-Transformation — Motor der frühen Quantenalgorithmen"
            }
          }
        ]
      },
      {
        id: "ch1-s2", num: "1.2",
        title: {
          hu: "Lekérdezési Modell, Phase Kick-Back, Deutsch–Jozsa és Bernstein–Vazirani",
          en: "Query Model, Phase Kick-Back, Deutsch–Jozsa & Bernstein–Vazirani",
          zh: "查询模型、相位反冲、Deutsch–Jozsa 与 Bernstein–Vazirani 算法",
          de: "Abfragemodell, Phase Kick-Back, Deutsch–Jozsa & Bernstein–Vazirani"
        },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg">
              <text x="20" y="22" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">DEUTSCH–JOZSA &amp; BERNSTEIN–VAZIRANI CIRCUIT (1 PHASE QUERY = H⊗ⁿ · O_{x,±} · H⊗ⁿ)</text>
              <!-- Top 3 address wires -->
              <line x1="90" y1="62" x2="625" y2="62" stroke="#38bdf8" stroke-width="2"/>
              <line x1="90" y1="104" x2="625" y2="104" stroke="#38bdf8" stroke-width="2"/>
              <line x1="90" y1="146" x2="625" y2="146" stroke="#38bdf8" stroke-width="2"/>
              <!-- Phase kickback wire -->
              <line x1="90" y1="186" x2="625" y2="186" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="16" y="67" fill="#f1f5fb" font-family="monospace" font-size="13">|0⟩ (q₁)</text>
              <text x="16" y="109" fill="#f1f5fb" font-family="monospace" font-size="13">|0⟩ (q₂)</text>
              <text x="16" y="151" fill="#f1f5fb" font-family="monospace" font-size="13">|0⟩ (q₃)</text>
              <text x="16" y="191" fill="#a78bfa" font-family="monospace" font-size="13">|1⟩ (anc)</text>
              <!-- First Hadamards -->
              <rect x="135" y="46" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="152" y="67" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <rect x="135" y="88" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="152" y="109" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <rect x="135" y="130" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="152" y="151" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <rect x="135" y="170" width="34" height="32" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/><text x="152" y="191" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <text x="220" y="38" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10.5">(1/√2ⁿ)∑|i⟩|−⟩</text>
              <!-- Oracle Box -->
              <rect x="295" y="44" width="115" height="158" rx="10" fill="#13233b" stroke="#34d399" stroke-width="2.4"/>
              <text x="352" y="114" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="16" font-weight="bold">Oₓ</text>
              <text x="352" y="136" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">|i⟩→(−1)ˣⁱ|i⟩</text>
              <!-- Second Hadamards -->
              <rect x="485" y="46" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="502" y="67" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <rect x="485" y="88" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="502" y="109" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <rect x="485" y="130" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="502" y="151" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <!-- Measure -->
              <rect x="570" y="46" width="46" height="116" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
              <text x="593" y="109" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="13" font-weight="bold">MEAS</text>
              <text x="635" y="84" fill="#34d399" font-family="monospace" font-size="11.5">DJ: |0ⁿ⟩ ⇔ const</text>
              <text x="635" y="112" fill="#7dd3fc" font-family="monospace" font-size="11.5">BV: |a⟩ (100%!)</text>
              <text x="635" y="191" fill="#a78bfa" font-family="monospace" font-size="11">|−⟩ unchanged</text>
            </svg>`,
            caption: {
              hu: "1.1. ábra — Ugyanaz az 1-lekérdezéses áramkör oldja meg a Deutsch–Jozsa és a Bernstein–Vazirani problémát: az orákulum fázisként kódolja x_i-t, a második H⊗ⁿ réteg pedig globális interferenciával kiolvassa a választ!",
              en: "Fig. 1.1 — The exact same 1-query circuit solves both Deutsch–Jozsa and Bernstein–Vazirani: phase kick-back imprints (−1)^{x_i} and the final H⊗ⁿ extracts the global pattern via interference.",
              zh: "图 1.1 — 同一条单查询线路同时解决 Deutsch–Jozsa 与 Bernstein–Vazirani 问题：相位反冲烙印 (−1)^{x_i}，末尾 H⊗ⁿ 通过干涉一举读出全局答案。",
              de: "Abb. 1.1 — Derselbe 1-Abfrage-Schaltkreis löst Deutsch–Jozsa und Bernstein–Vazirani durch Phase Kick-Back und finale Hadamard-Interferenz."
            }
          },
          {
            type: "callout", variant: "concept",
            content: {
              hu: "<strong>Miért csodás a Bernstein–Vazirani?</strong> Ha <span class=\"q-term\">x_i = i · a (mod 2)</span>, akkor a fázis-lekérdezés utáni állapot pontosan <span class=\"q-term\">(1/√2ⁿ)∑(−1)^{i·a}|i⟩ = H⊗ⁿ|a⟩</span>! Mivel <span class=\"q-term\">H⊗ⁿ</span> saját inverze, a második Hadamard-réteg 100%-os valószínűséggel visszaadja a teljes n-bites <span class=\"q-term\">|a⟩</span> titkos sztringet <strong>egyetlen</strong> lekérdezéssel — miközben klasszikusan (akár véletlenítve is) legalább <span class=\"q-term\">n</span> lekérdezés kell!",
              en: "<strong>Why Bernstein–Vazirani feels like magic:</strong> When <span class=\"q-term\">x_i = i·a (mod 2)</span>, the post-oracle state is literally <span class=\"q-term\">H⊗ⁿ|a⟩</span>! Because <span class=\"q-term\">H⊗ⁿ</span> is its own inverse, the second Hadamard layer immediately collapses the entire superposition onto <span class=\"q-term\">|a⟩</span> in <strong>1 query</strong> versus n classical queries.",
              zh: "<strong>Bernstein–Vazirani 的精妙之处：</strong>当 <span class=\"q-term\">x_i = i·a (mod 2)</span> 时，查询后的态恰好等于 <span class=\"q-term\">H⊗ⁿ|a⟩</span>！因为 <span class=\"q-term\">H⊗ⁿ</span> 自逆，末尾再施一次 <span class=\"q-term\">H⊗ⁿ</span> 便 100% 坍缩出全部 n 比特秘密串 <span class=\"q-term\">|a⟩</span>！",
              de: "<strong>Der Clou von Bernstein–Vazirani:</strong> Bei <span class=\"q-term\">x_i = i·a (mod 2)</span> entsteht exakt <span class=\"q-term\">H⊗ⁿ|a⟩</span>; die zweite Hadamard-Schicht invertiert dies in <strong>1 Abfrage</strong> deterministisch zu <span class=\"q-term\">|a⟩</span>!"
            }
          },
          { type: "simulator", simId: "djBvLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: SIMON'S ALGORITHM & CLASSICAL BIRTHDAY LOWER BOUND
  // =========================================================================
  {
    id: "ch2", num: "02", part: "p1", tagColor: "emerald",
    sourceBadge: { hu: "Exponenciális Elválasztás • Simon (1994)", en: "Exponential Separation • Simon (1994)", zh: "指数级查询加速 • Simon (1994)", de: "Exponentielle Trennung • Simon (1994)" },
    shortTitle: { hu: "2. Simon Algoritmusa & Születésnap-korlát", en: "2. Simon's Algorithm & Birthday Bound", zh: "2. Simon 算法与生日下界", de: "2. Simons Algorithmus & Geburtstagsschranke" },
    title: {
      hu: "2. fejezet — Simon Algoritmusa: Az Első Exponenciális Kvantumelőny Véletlenített Algoritmusokkal Szemben",
      en: "Chapter 2 — Simon's Algorithm: First Exponential Separation over Bounded-Error Classical Algorithms",
      zh: "第 2 章 — Simon 算法：首个相对经典有界误差随机算法的指数级加速",
      de: "Kapitel 2 — Simons Algorithmus: Erste exponentielle Trennung gegenüber randomisierten Algorithmen"
    },
    lead: {
      hu: "Deutsch–Jozsa csak a determinisztikus algoritmusok ellen adott exponenciális előnyt, Bernstein–Vazirani pedig polinomiálisat (1 vs. n). Daniel Simon 1994-es algoritmusa volt az első áttörés, amely korlátos hibájú klasszikus algoritmusokkal szemben is exponenciális (O(n) vs. Ω(√2ⁿ)) szakadékot bizonyított — közvetlenül ihletve Shor faktorizálását!",
      en: "Deutsch–Jozsa separated quantum only from deterministic classical algorithms, and BV gave a polynomial gap. Daniel Simon's 1994 algorithm proved the first exponential gap against bounded-error randomized algorithms—O(n) vs. Ω(√2ⁿ)—and directly inspired Shor's factoring algorithm.",
      zh: "Deutsch–Jozsa 仅超越确定性算法，BV 仅给出多项式差距；Simon 算法（1994）首次严格证明了量子相对经典有界误差随机算法的指数优势（O(n) 对 Ω(√2ⁿ)），并直接启发了 Shor 大数分解！",
      de: "Simons Algorithmus (1994) lieferte die erste bewiesene exponentielle Trennung gegenüber klassisch randomisierten Algorithmen — O(n) statt Ω(√2ⁿ) Abfragen — und inspirierte direkt Shors Faktorisierung."
    },
    sections: [
      {
        id: "ch2-s1", num: "2.1",
        title: {
          hu: "A 2-az-1-hez XOR-maszk Probléma és a Kvantum-alrutin",
          en: "The 2-to-1 Hidden XOR Mask & Quantum Subroutine",
          zh: "2 对 1 隐藏异或掩码问题与量子子程序",
          de: "Die 2-zu-1-XOR-Maske und die Quanten-Unterroutine"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Adott egy <span class=\"q-term\">x : {0,1}ⁿ → {0,1}ⁿ</span> függvény azzal az ígérettel, hogy létezik egy ismeretlen <span class=\"q-term\">s ∈ {0,1}ⁿ \\ {0ⁿ}</span> titkos maszk, amelyre <span class=\"q-term\">x_i = x_j ⇔ i = j vagy i = j ⊕ s</span>. A cél <span class=\"q-term\">s</span> megtalálása.</p><ol><li>Indulj <span class=\"q-term\">|0ⁿ⟩|0ⁿ⟩</span> állapotból, és alkalmazz <span class=\"q-term\">H⊗ⁿ</span>-t az első regiszterre: <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|0ⁿ⟩</span>.</li><li>Kérdezd le az orákulumot szuperpozícióban: <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|x_i⟩</span>.</li><li>Mérd meg a második regisztert (ez elemzési segédeszköz, akár el is hagyható): valamilyen <span class=\"q-term\">|x_i⟩</span> értéket kapsz, az első regiszter pedig a két azonos értékű bemenet szuperpozíciójára omlik: <span class=\"q-term\">(|i⟩ + |i ⊕ s⟩)/√2</span>.</li><li>Alkalmazz újra <span class=\"q-term\">H⊗ⁿ</span>-t az első regiszterre! Az interferencia minden <span class=\"q-term\">s · j = 1 (mod 2)</span> bázisállapotot kiolt, és egyenletesen csak a <span class=\"q-term\">s · j = 0 (mod 2)</span> hipersík pontjait hagyja meg!</li></ol>",
              en: "<p>Given <span class=\"q-term\">x : {0,1}ⁿ → {0,1}ⁿ</span> promised to be 2-to-1 with hidden nonzero mask <span class=\"q-term\">s</span> (<span class=\"q-term\">x_i = x_j ⇔ i = j or i = j ⊕ s</span>), find <span class=\"q-term\">s</span>:</p><ol><li>Prepare uniform superposition <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|0ⁿ⟩</span> via <span class=\"q-term\">H⊗ⁿ ⊗ I</span>.</li><li>Query the oracle once: <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|x_i⟩</span>.</li><li>Measure the second register: obtaining <span class=\"q-term\">x_i</span> collapses the first register to the coset state <span class=\"q-term\">(|i⟩ + |i ⊕ s⟩)/√2</span>.</li><li>Apply <span class=\"q-term\">H⊗ⁿ</span> to the first register: destructive interference zeroes out all <span class=\"q-term\">j</span> with <span class=\"q-term\">s·j = 1 (mod 2)</span>, leaving a uniform sample from <span class=\"q-term\">{j : s·j = 0 mod 2}</span>!</li></ol>",
              zh: "<p>给定 2 对 1 函数 <span class=\"q-term\">x : {0,1}ⁿ → {0,1}ⁿ</span>，承诺存在未知非零掩码 <span class=\"q-term\">s</span> 使得 <span class=\"q-term\">x_i = x_j ⇔ i = j 或 i = j ⊕ s</span>，目标是求出 <span class=\"q-term\">s</span>：</p><ol><li>在第一寄存器施加 <span class=\"q-term\">H⊗ⁿ</span> 得到 <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|0ⁿ⟩</span>。</li><li>执行一次查询：<span class=\"q-term\">(1/√2ⁿ)∑|i⟩|x_i⟩</span>。</li><li>测量第二寄存器得到某值 <span class=\"q-term\">x_i</span>，第一寄存器坍缩为陪集叠加态 <span class=\"q-term\">(|i⟩ + |i ⊕ s⟩)/√2</span>。</li><li>对第一寄存器再施 <span class=\"q-term\">H⊗ⁿ</span>：所有满足 <span class=\"q-term\">s·j = 1 (mod 2)</span> 的振幅相消为零，测量必均匀输出满足 <span class=\"q-term\">s·j = 0 (mod 2)</span> 的线性方程！</li></ol>",
              de: "<p>Gegeben eine 2-zu-1-Funktion <span class=\"q-term\">x : {0,1}ⁿ → {0,1}ⁿ</span> mit versteckter Maske <span class=\"q-term\">s ≠ 0ⁿ</span> (<span class=\"q-term\">x_i = x_j ⇔ i=j oder i=j⊕s</span>):</p><ol><li>Erzeuge <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|0ⁿ⟩</span> mittels <span class=\"q-term\">H⊗ⁿ</span>.</li><li>Führe eine Orakelabfrage aus: <span class=\"q-term\">(1/√2ⁿ)∑|i⟩|x_i⟩</span>.</li><li>Messung des 2. Registers kollabiert das 1. Register auf den Nebenklassen-Zustand <span class=\"q-term\">(|i⟩ + |i ⊕ s⟩)/√2</span>.</li><li>Erneutes <span class=\"q-term\">H⊗ⁿ</span> löscht alle <span class=\"q-term\">j</span> mit <span class=\"q-term\">s·j = 1 (mod 2)</span> aus — man sampelt gleichförmig lineare Gleichungen <span class=\"q-term\">s·j = 0 (mod 2)</span>!</li></ol>"
            }
          },
          {
            type: "formula",
            formula: "H⊗ⁿ · (|i⟩ + |i⊕s⟩)/√2  =  (1/√2^{n+1}) ∑_{j ∈ {0,1}ⁿ} (−1)^{i·j} (1 + (−1)^{s·j}) |j⟩",
            caption: {
              hu: "Ha s·j = 1 (mod 2), akkor 1 + (−1) = 0 (kioltás!); ha s·j = 0 (mod 2), akkor 1 + 1 = 2 (erősítés!).",
              en: "If s·j = 1 (mod 2), 1 + (−1) = 0 (cancellation); if s·j = 0 (mod 2), 1 + 1 = 2 (reinforcement)!",
              zh: "当 s·j = 1 (mod 2) 时 1+(−1)=0（完全相消）；当 s·j = 0 (mod 2) 时 1+1=2（相长增强）！",
              de: "Für s·j = 1 (mod 2) gilt 1+(−1)=0 (Auslöschung); für s·j = 0 (mod 2) gilt 1+1=2 (Verstärkung)!"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">SIMON'S QUANTUM LINEAR SYSTEM VS. CLASSICAL BIRTHDAY COLLISIONS</text>
              <!-- Quantum path -->
              <rect x="20" y="38" width="150" height="54" rx="10" fill="#121c33" stroke="#38bdf8" stroke-width="2"/>
              <text x="95" y="61" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">Coset Collapse</text>
              <text x="95" y="80" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">(|i⟩ + |i⊕s⟩)/√2</text>
              <line x1="170" y1="65" x2="215" y2="65" stroke="#38bdf8" stroke-width="2"/>
              <polygon points="215,60 225,65 215,70" fill="#38bdf8"/>
              <rect x="225" y="38" width="145" height="54" rx="10" fill="#121c33" stroke="#a78bfa" stroke-width="2"/>
              <text x="297" y="61" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="12" font-weight="bold">H⊗ⁿ Interference</text>
              <text x="297" y="80" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">j · s = 0 (mod 2)</text>
              <line x1="370" y1="65" x2="415" y2="65" stroke="#a78bfa" stroke-width="2"/>
              <polygon points="415,60 425,65 415,70" fill="#a78bfa"/>
              <rect x="425" y="38" width="175" height="54" rx="10" fill="#121c33" stroke="#34d399" stroke-width="2"/>
              <text x="512" y="61" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">O(n) Runs + Gauss</text>
              <text x="512" y="80" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">n−1 indep. eqs → s!</text>
              <text x="615" y="69" fill="#34d399" font-family="monospace" font-size="13" font-weight="bold">O(n) queries</text>
              <!-- Classical path -->
              <rect x="20" y="114" width="350" height="54" rx="10" fill="#121c33" stroke="#fb7185" stroke-width="2"/>
              <text x="195" y="137" text-anchor="middle" fill="#fb7185" font-family="monospace" font-size="12" font-weight="bold">Classical Randomized (Birthday Paradox)</text>
              <text x="195" y="156" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">Need collision x_i = x_j ⇒ Pr[hit] ≤ T² / 2ⁿ</text>
              <line x1="370" y1="141" x2="415" y2="141" stroke="#fb7185" stroke-width="2"/>
              <polygon points="415,136 425,141 415,146" fill="#fb7185"/>
              <rect x="425" y="114" width="175" height="54" rx="10" fill="#121c33" stroke="#fb7185" stroke-width="2"/>
              <text x="512" y="137" text-anchor="middle" fill="#fb7185" font-family="monospace" font-size="12" font-weight="bold">No Collision Yet?</text>
              <text x="512" y="156" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">Indistinguishable from s=0</text>
              <text x="615" y="145" fill="#fb7185" font-family="monospace" font-size="13" font-weight="bold">Ω(√2ⁿ) queries</text>
            </svg>`,
            caption: {
              hu: "2.1. ábra — Simon kvantumalgoritmusa O(n) lekérdezéssel gyűjt n−1 független mod 2 lineáris egyenletet, majd O(n³) klasszikus Gauss-eliminációval kiszámolja s-t; klasszikusan Ω(√2ⁿ) lekérdezés kell ütközéshez.",
              en: "Fig. 2.1 — Simon's algorithm gathers n−1 independent linear equations mod 2 in O(n) queries and solves for s classically in O(n³); any classical algorithm must hunt for birthday collisions in Ω(√2ⁿ) queries.",
              zh: "图 2.1 — Simon 算法仅用 O(n) 次查询收集 n−1 个模 2 线性无关方程再经 O(n³) 高斯消元解出 s；经典算法必须依赖生日碰撞，至少耗时 Ω(√2ⁿ)。",
              de: "Abb. 2.1 — Simon sammelt in O(n) Abfragen n−1 lineare Gleichungen mod 2 für Gauß-Elimination; klassisch sind Ω(√2ⁿ) Geburtstagskollisionen unvermeidlich."
            }
          },
          { type: "simulator", simId: "simonBirthdayLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: QUANTUM FOURIER TRANSFORM & PHASE ESTIMATION
  // =========================================================================
  {
    id: "ch3", num: "03", part: "p2", tagColor: "violet",
    sourceBadge: { hu: "Fourier-transzformáció & Fázisbecslés", en: "Fourier Transform & Phase Estimation", zh: "量子傅里叶变换与相位估计", de: "Quanten-Fourier-Transformation & Phasenschätzung" },
    shortTitle: { hu: "3. Kvantum Fourier (QFT) & QPE", en: "3. Quantum Fourier (QFT) & QPE", zh: "3. 量子傅里叶变换与相位估计", de: "3. Quanten-Fourier (QFT) & QPE" },
    title: {
      hu: "3. fejezet — A Kvantum Fourier-transzformáció (QFT) és a Kvantum Fázisbecslés (QPE)",
      en: "Chapter 3 — The Quantum Fourier Transform (QFT) & Quantum Phase Estimation (QPE)",
      zh: "第 3 章 — 量子傅里叶变换（QFT）与量子相位估计（QPE）",
      de: "Kapitel 3 — Die Quanten-Fourier-Transformation (QFT) & Quanten-Phasenschätzung (QPE)"
    },
    lead: {
      hu: "A Hadamard-kapu az N=2-es Fourier-mátrix. Általános N = 2ⁿ dimenzióban a komplex egységgyökök (ω_N = e^{2πi/N}) segítségével felépíthető az F_N unitér mátrix mindössze O(n²) kapuból — és ez hajtja meg a fázisbecslést, Shor algoritmusát, a kvantumsétákat és a HHL-t is!",
      en: "Hadamard is simply the N=2 Fourier matrix. Extending to N = 2ⁿ via complex roots of unity ω_N = e^{2πi/N} yields an O(n²)-gate unitary circuit that powers Phase Estimation, Shor's factoring, Quantum Walks, and HHL.",
      zh: "阿达马门本质上就是 N=2 的傅里叶矩阵。借助复单位根 ω_N = e^{2πi/N} 推广到 N = 2ⁿ，可仅用 O(n²) 个门实现 QFT——它正是相位估计、Shor、量子行走与 HHL 的共同心脏。",
      de: "Hadamard ist schlicht die N=2-Fouriermatrix. Über komplexe Einheitswurzeln ω_N = e^{2πi/N} entsteht für N = 2ⁿ ein O(n²)-Gatter-Schaltkreis, der QPE, Shor, Quantum Walks und HHL antreibt."
    },
    sections: [
      {
        id: "ch3-s1", num: "3.1",
        title: {
          hu: "Klasszikus DFT / FFT vs. a Szorzatállapotú QFT Áramkör",
          en: "Classical DFT / FFT vs. the Product-State QFT Circuit",
          zh: "经典 DFT / FFT 与乘积态 QFT 线路",
          de: "Klassische DFT / FFT vs. Produktzustands-QFT-Schaltkreis"
        },
        blocks: [
          {
            type: "formula",
            formula: "F_{2ⁿ}|k₁…k_n⟩ = ⊗_{ℓ=1}^{n} (|0⟩ + e^{2πi · 0.k_{n−ℓ+1}…k_n} |1⟩) / √2",
            caption: {
              hu: "A QFT meglepő faktorizációja: minden bázisállapotot szétválasztható szorzatállapotba visz (nincs összefonódás bázisállapoton!), ezért építhető fel O(n²) Hadamard és vezérelt R_s fáziskapuból!",
              en: "Remarkable product factorization of QFT: every basis state |k⟩ maps to an unentangled tensor product of single-qubit phases, enabling an O(n²) circuit of H and controlled-R_s gates!",
              zh: "QFT 的惊人分解：任何计算基态 |k⟩ 经 QFT 后均映射为无纠缠的单比特乘积态，从而可用 O(n²) 个 H 门和受控相位门 R_s 高效实现！",
              de: "Bemerkenswerte Faktorisierung der QFT: Jeder Basiszustand |k⟩ geht in ein unverschränktes Produkt über — umsetzbar mit O(n²) H- und kontrollierten R_s-Gattern!"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 195" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#a78bfa" font-family="monospace" font-size="12" font-weight="bold">3-QUBIT QUANTUM FOURIER TRANSFORM (QFT) CIRCUIT</text>
              <line x1="80" y1="58" x2="665" y2="58" stroke="#38bdf8" stroke-width="2"/>
              <line x1="80" y1="108" x2="665" y2="108" stroke="#38bdf8" stroke-width="2"/>
              <line x1="80" y1="158" x2="665" y2="158" stroke="#38bdf8" stroke-width="2"/>
              <text x="16" y="63" fill="#f1f5fb" font-family="monospace" font-size="13">|k₁⟩</text>
              <text x="16" y="113" fill="#f1f5fb" font-family="monospace" font-size="13">|k₂⟩</text>
              <text x="16" y="163" fill="#f1f5fb" font-family="monospace" font-size="13">|k₃⟩</text>
              <!-- q1 gates -->
              <rect x="120" y="42" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="137" y="63" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <line x1="205" y1="74" x2="205" y2="108" stroke="#a78bfa" stroke-width="2"/><circle cx="205" cy="108" r="5" fill="#a78bfa"/>
              <rect x="186" y="42" width="38" height="32" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/><text x="205" y="63" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="13" font-weight="bold">R₂</text>
              <line x1="275" y1="74" x2="275" y2="158" stroke="#a78bfa" stroke-width="2"/><circle cx="275" cy="158" r="5" fill="#a78bfa"/>
              <rect x="256" y="42" width="38" height="32" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/><text x="275" y="63" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="13" font-weight="bold">R₃</text>
              <!-- q2 gates -->
              <rect x="345" y="92" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="362" y="113" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <line x1="430" y1="124" x2="430" y2="158" stroke="#a78bfa" stroke-width="2"/><circle cx="430" cy="158" r="5" fill="#a78bfa"/>
              <rect x="411" y="92" width="38" height="32" rx="6" fill="#1e293b" stroke="#a78bfa" stroke-width="2"/><text x="430" y="113" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="13" font-weight="bold">R₂</text>
              <!-- q3 gate -->
              <rect x="495" y="142" width="34" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="512" y="163" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="bold">H</text>
              <!-- Swap 1 and 3 -->
              <line x1="590" y1="58" x2="590" y2="158" stroke="#34d399" stroke-width="2"/>
              <line x1="582" y1="50" x2="598" y2="66" stroke="#34d399" stroke-width="2.2"/><line x1="598" y1="50" x2="582" y2="66" stroke="#34d399" stroke-width="2.2"/>
              <line x1="582" y1="150" x2="598" y2="166" stroke="#34d399" stroke-width="2.2"/><line x1="598" y1="150" x2="582" y2="166" stroke="#34d399" stroke-width="2.2"/>
              <text x="590" y="185" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="10.5">SWAP(1,3)</text>
              <text x="676" y="63" fill="#34d399" font-family="monospace" font-size="11.5">(0+e^{2πi.0k₃}|1⟩)/√2</text>
              <text x="676" y="113" fill="#34d399" font-family="monospace" font-size="11.5">(0+e^{2πi.0k₂k₃}|1⟩)/√2</text>
              <text x="676" y="163" fill="#34d399" font-family="monospace" font-size="11.5">(0+e^{2πi.0k₁k₂k₃}|1⟩)/√2</text>
            </svg>`,
            caption: {
              hu: "3.1. ábra — 3-qubites QFT áramkör: H és vezérelt R_s = diag(1, e^{2πi/2ˢ}) fáziskapuk, a végén bit-sorrend megfordító SWAP kapuval. A pici R_s (s ≫ log n) kapuk elhagyásával O(n log n) kapu is elég!",
              en: "Fig. 3.1 — 3-qubit QFT circuit using Hadamards, controlled phase rotations R_s = diag(1, e^{2πi/2ˢ}), and a final bit-reversal SWAP. Dropping tiny R_s gates yields an O(n log n) approximate QFT.",
              zh: "图 3.1 — 3 比特 QFT 线路：由 H 门、受控相位旋转 R_s 与末尾比特反转 SWAP 构成；省略微小相位门后仅需 O(n log n) 门即可高精度近似。",
              de: "Abb. 3.1 — 3-Qubit-QFT-Schaltkreis aus Hadamards, kontrollierten R_s-Phasengattern und abschließendem Bit-Reversal-SWAP."
            }
          }
        ]
      },
      {
        id: "ch3-s2", num: "3.2",
        title: {
          hu: "Alkalmazás: Kvantum Fázisbecslés (Phase Estimation — Kitaev / Cleve et al.)",
          en: "Application: Quantum Phase Estimation (QPE)",
          zh: "核心应用：量子相位估计（QPE）",
          de: "Anwendung: Quanten-Phasenschätzung (QPE)"
        },
        blocks: [
          {
            type: "callout", variant: "beginner",
            content: {
              hu: "Ha van egy <span class=\"q-term\">U</span> unitér operátorod és annak egy <span class=\"q-term\">|ψ⟩</span> sajátállapota (<span class=\"q-term\">U|ψ⟩ = e^{2πiφ}|ψ⟩</span>), hogyan olvashatod le az ismeretlen <span class=\"q-term\">φ ∈ [0,1)</span> sajátfázist? A <strong>QPE</strong> trükkje: a felső n-qubites fázisregiszter <span class=\"q-term\">|j⟩</span> értékétől függően <span class=\"q-term\">Uʲ</span>-t alkalmazunk <span class=\"q-term\">|ψ⟩</span>-re (ez binárisan vezérelt <span class=\"q-term\">U^{2^{n-1}}, …, U², U</span> kapuk sora). Ekkor a fázis visszarúg a felső regiszterbe (<span class=\"q-term\">F_N|2ⁿφ⟩</span>), ahonnan az <strong>inverz QFT (<span class=\"q-term\">F_N⁻¹</span>)</strong> éles csúcsként kiolvassa <span class=\"q-term\">φ</span> n-bites bináris közelítését!",
              en: "Given unitary <span class=\"q-term\">U</span> and eigenstate <span class=\"q-term\">|ψ⟩</span> with <span class=\"q-term\">U|ψ⟩ = e^{2πiφ}|ψ⟩</span>, <strong>QPE</strong> applies controlled powers <span class=\"q-term\">U^{2^k}</span> from an n-qubit register in uniform superposition. Phase kick-back writes <span class=\"q-term\">(1/√N)∑ e^{2πiφj}|j⟩ = F_N|2ⁿφ⟩</span> into the top register; applying <strong>inverse QFT (<span class=\"q-term\">F_N⁻¹</span>)</strong> collapses it sharply onto an n-bit approximation of <span class=\"q-term\">φ</span>!",
              zh: "已知幺正算符 <span class=\"q-term\">U</span> 及其本征态 <span class=\"q-term\">|ψ⟩</span>（<span class=\"q-term\">U|ψ⟩ = e^{2πiφ}|ψ⟩</span>），<strong>QPE</strong> 通过受控幂次 <span class=\"q-term\">U^{2^k}</span> 将相位反冲至上方 n 比特寄存器，造出 <span class=\"q-term\">F_N|2ⁿφ⟩</span>；最后施加<strong>逆 QFT（<span class=\"q-term\">F_N⁻¹</span>）</strong>即可把概率尖锐汇聚到 φ 的 n 比特二进制近似上！",
              de: "Gegeben <span class=\"q-term\">U|ψ⟩ = e^{2πiφ}|ψ⟩</span>: <strong>QPE</strong> wendet kontrollierte Potenzen <span class=\"q-term\">U^{2^k}</span> an, präpariert durch Phase Kick-Back <span class=\"q-term\">F_N|2ⁿφ⟩</span> im oberen Register und liest über die <strong>inverse QFT (<span class=\"q-term\">F_N⁻¹</span>)</strong> die n-Bit-Näherung von φ aus!"
            }
          },
          { type: "simulator", simId: "qftQpeLab" }
        ]
      }
    ]
  }
);
