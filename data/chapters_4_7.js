window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QC.chapters.push(
  // =========================================================================
  // CHAPTER 4: SHOR'S FACTORING ALGORITHM & HIDDEN SUBGROUP PROBLEM
  // =========================================================================
  {
    id: "ch4", num: "04", part: "p2", tagColor: "amber",
    sourceBadge: { hu: "Shor (1994) & Rejtett Részcsoport Probléma", en: "Shor's Factoring (1994) & Hidden Subgroup Problem", zh: "Shor 大数分解与隐藏子群问题（HSP）", de: "Shors Faktorisierung & Hidden Subgroup Problem" },
    shortTitle: { hu: "4. Shor Faktorizálás & HSP", en: "4. Shor's Factoring & HSP", zh: "4. Shor 分解与隐藏子群 HSP", de: "4. Shors Faktorisierung & HSP" },
    title: {
      hu: "4. fejezet — Shor Faktorizálási Algoritmusa és a Rejtett Részcsoport Probléma (HSP)",
      en: "Chapter 4 — Shor's Factoring Algorithm & the Hidden Subgroup Problem (HSP)",
      zh: "第 4 章 — Shor 大数分解算法与隐藏子群问题（HSP）",
      de: "Kapitel 4 — Shors Faktorisierungsalgorithmus & das Hidden Subgroup Problem (HSP)"
    },
    lead: {
      hu: "Peter Shor 1994-es algoritmusa polinomiális időben (~(log N)² kapuval) bont fel nagy összetett számokat és old meg diszkrét logaritmust — veszélybe sodorva az RSA-t és a Diffie–Hellmant. Mögötte egy mély algebrai egység áll: az Abel-féle Rejtett Részcsoport Probléma!",
      en: "Peter Shor's 1994 breakthrough factors N in roughly (log N)² quantum gates—shattering RSA and Diffie–Hellman. Underneath lies a unifying algebraic engine: the Abelian Hidden Subgroup Problem (HSP).",
      zh: "Peter Shor（1994）的量子算法仅需约 (log N)² 个门即可分解大整数并求解离散对数，动摇了 RSA 与 Diffie–Hellman 的安全基石；其背后是高度统一的阿贝尔隐藏子群问题（HSP）。",
      de: "Peter Shors Algorithmus (1994) faktorisiert große Zahlen in ~(log N)² Quantengattern und bricht RSA sowie Diffie–Hellman — vereint unter dem algebraischen Dach des abelschen HSP."
    },
    sections: [
      {
        id: "ch4-s1", num: "4.1",
        title: {
          hu: "Faktorizálás Visszavezetése Perióduskeresésre & Lánctörtek",
          en: "Reducing Factoring to Period-Finding & Continued Fractions",
          zh: "分解归约为周期寻找与连分数后处理",
          de: "Reduktion auf Periodensuche & Kettenbrüche"
        },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="bold">SHOR'S FACTORING PIPELINE (CLASSICAL + QUANTUM HYBRID)</text>
              <rect x="16" y="42" width="130" height="62" rx="10" fill="#121c33" stroke="#94a3b8" stroke-width="1.8"/>
              <text x="81" y="66" text-anchor="middle" fill="#f1f5fb" font-family="monospace" font-size="11.5" font-weight="bold">1. Pick x &lt; N</text>
              <text x="81" y="86" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10.5">gcd(x,N)=1</text>
              <line x1="146" y1="73" x2="176" y2="73" stroke="#38bdf8" stroke-width="2"/><polygon points="176,68 186,73 176,78" fill="#38bdf8"/>
              <rect x="186" y="42" width="175" height="62" rx="10" fill="#13233b" stroke="#38bdf8" stroke-width="2.2"/>
              <text x="273" y="65" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5" font-weight="bold">2. Quantum ModExp</text>
              <text x="273" y="85" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">∑|a⟩|xᵃ mod N⟩ → |jr+s⟩</text>
              <line x1="361" y1="73" x2="391" y2="73" stroke="#a78bfa" stroke-width="2"/><polygon points="391,68 401,73 391,78" fill="#a78bfa"/>
              <rect x="401" y="42" width="150" height="62" rx="10" fill="#13233b" stroke="#a78bfa" stroke-width="2.2"/>
              <text x="476" y="65" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="11.5" font-weight="bold">3. QFT (F_q)</text>
              <text x="476" y="85" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Measure b ≈ c·q/r</text>
              <line x1="551" y1="73" x2="581" y2="73" stroke="#34d399" stroke-width="2"/><polygon points="581,68 591,73 581,78" fill="#34d399"/>
              <rect x="591" y="42" width="153" height="62" rx="10" fill="#121c33" stroke="#34d399" stroke-width="2"/>
              <text x="667" y="65" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="11.5" font-weight="bold">4. CF + GCD</text>
              <text x="667" y="85" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">r → gcd(x^{r/2}±1, N)</text>
              <rect x="186" y="122" width="365" height="36" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.2"/>
              <text x="368" y="145" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5">QUANTUM CORE (q = 2ˡ &gt; N² ⇒ ~3 log N qubits, O((log N)²) gates)</text>
            </svg>`,
            caption: {
              hu: "4.1. ábra — Shor hibrid algoritmusa: csak a perióduskeresés (moduláris hatványozás + QFT) fut kvantumgépen; a véletlen x választása, a lánctört-kifejtés (CF) és az Euklideszi gcd mind klasszikus!",
              en: "Fig. 4.1 — Shor's hybrid pipeline: only period-finding (modular exponentiation + QFT) is quantum; picking x, continued fractions (CF), and Euclid's gcd are purely classical.",
              zh: "图 4.1 — Shor 混合流程：仅周期寻找（模幂 + QFT）在量子计算机运行，选底数 x、连分数展开与欧几里得 gcd 均为经典计算。",
              de: "Abb. 4.1 — Shors hybrider Ablauf: Nur Periodensuche (modulare Exponentiation + QFT) ist quantenmechanisch; x-Wahl, Kettenbrüche und ggT laufen klassisch."
            }
          },
          {
            type: "formula",
            formula: "xʳ ≡ 1 (mod N)  ⇔  (x^{r/2} + 1)(x^{r/2} − 1) = kN   ⇒   gcd(x^{r/2} ± 1, N) = nontrivial factor",
            caption: {
              hu: "Páratlan, nem prímhatvány N esetén véletlen x-re legalább 1/2 eséllyel r páros és x^{r/2} ≢ ±1 (mod N).",
              en: "For odd non-prime-power N and random coprime x, with probability ≥ 1/2 the order r is even and x^{r/2} ≢ ±1 (mod N).",
              zh: "对于非素数幂的奇数 N，随机互质底数 x 有至少 1/2 的概率满足 r 为偶数且 x^{r/2} ≢ ±1 (mod N)。",
              de: "Für ungerades N (keine Primzahlpotenz) ist r mit Wahrscheinlichkeit ≥ 1/2 gerade und x^{r/2} ≢ ±1 (mod N)."
            }
          },
          { type: "simulator", simId: "shorLab" }
        ]
      },
      {
        id: "ch4-s2", num: "4.2",
        title: {
          hu: "A Rejtett Részcsoport Probléma (Abelian & Non-Abelian HSP)",
          en: "The Hidden Subgroup Problem (Abelian & Non-Abelian HSP)",
          zh: "隐藏子群问题（阿贝尔与非阿贝尔 HSP）",
          de: "Das Hidden Subgroup Problem (Abelsch & Nicht-Abelsch)"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Probléma", "Csoport G", "Rejtett részcsoport H ≤ G", "Kvantum-megoldhatóság"],
              en: ["Problem", "Group G", "Hidden Subgroup H ≤ G", "Quantum Status"],
              zh: ["问题", "群 G", "隐藏子群 H ≤ G", "量子复杂度现状"],
              de: ["Problem", "Gruppe G", "Versteckte Untergruppe H", "Quanten-Status"]
            },
            rows: {
              hu: [
                ["Simon-probléma", "ℤ₂ⁿ (Abel)", "H = {0, s}", "Hatékony: H⊗ⁿ + Gauss-elimináció"],
                ["Perióduskeresés / Faktorizálás", "ℤ_{φ(N)} ≈ ℤ_q (Abel)", "H = ⟨r⟩", "Hatékony: Shor (QFT + lánctörtek)"],
                ["Diszkrét logaritmus (DH / ECC)", "ℤ_N × ℤ_N (Abel)", "H = ⟨(a, 1)⟩", "Hatékony: F_q ⊗ F_q → (c, −ac)"],
                ["Gráfizomorfizmus (GI)", "S_{2n} (Nem-Abel!)", "H = Aut(G₁ ⊔ G₂)", "Nyitott időkomplexitásban! (Polylog lekérdezés, de nincs ismert polinomiális POVM-áramkör)"]
              ],
              en: [
                ["Simon's Problem", "ℤ₂ⁿ (Abelian)", "H = {0, s}", "Efficient: H⊗ⁿ + Gaussian elimination"],
                ["Order-Finding / Factoring", "ℤ_{φ(N)} ≈ ℤ_q (Abelian)", "H = ⟨r⟩", "Efficient: Shor (QFT + continued fractions)"],
                ["Discrete Logarithm (DH / ECC)", "ℤ_N × ℤ_N (Abelian)", "H = ⟨(a, 1)⟩", "Efficient: F_q ⊗ F_q → (c, −ac)"],
                ["Graph Isomorphism (GI)", "S_{2n} (Non-Abelian!)", "H = Aut(G₁ ⊔ G₂)", "Open in time! (Polylog queries via Ettinger–Høyer–Knill, but standard QFT fails)"]
              ],
              zh: [
                ["Simon 问题", "ℤ₂ⁿ（阿贝尔）", "H = {0, s}", "高效：H⊗ⁿ + 模 2 高斯消元"],
                ["周期寻找 / 大数分解", "ℤ_{φ(N)} ≈ ℤ_q（阿贝尔）", "H = ⟨r⟩", "高效：Shor（QFT + 连分数）"],
                ["离散对数（DH / ECC）", "ℤ_N × ℤ_N（阿贝尔）", "H = ⟨(a, 1)⟩", "高效：F_q ⊗ F_q → (c, −ac)"],
                ["图同构（GI）", "S_{2n}（非阿贝尔！）", "H = Aut(G₁ ⊔ G₂)", "时间复杂度尚未攻克！（查询仅多对数，但标准 QFT 失效）"]
              ],
              de: [
                ["Simons Problem", "ℤ₂ⁿ (Abelsch)", "H = {0, s}", "Effizient: H⊗ⁿ + Gauß-Elimination"],
                ["Periodensuche / Faktorisierung", "ℤ_{φ(N)} ≈ ℤ_q (Abelsch)", "H = ⟨r⟩", "Effizient: Shor (QFT + Kettenbrüche)"],
                ["Diskreter Logarithmus", "ℤ_N × ℤ_N (Abelsch)", "H = ⟨(a, 1)⟩", "Effizient: F_q ⊗ F_q → (c, −ac)"],
                ["Graphisomorphie (GI)", "S_{2n} (Nicht-Abelsch!)", "H = Aut(G₁ ⊔ G₂)", "In Zeit offen! (Polylog-Abfragen, aber Standard-QFT versagt)"]
              ]
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 5: GROVER'S SEARCH, AMPLITUDE AMPLIFICATION & QUANTUM WALKS
  // =========================================================================
  {
    id: "ch5", num: "05", part: "p2", tagColor: "emerald",
    sourceBadge: { hu: "Grover (1996), Amplitúdó-erősítés & Kvantumséták", en: "Grover (1996), Amplitude Amplification & Quantum Walks", zh: "Grover 搜索、振幅放大与量子行走", de: "Grover-Suche, Amplitudenverstärkung & Quantum Walks" },
    shortTitle: { hu: "5. Grover, Erősítés & Kvantumséták", en: "5. Grover, Amplification & Walks", zh: "5. Grover、振幅放大与量子行走", de: "5. Grover, Verstärkung & Walks" },
    title: {
      hu: "5. fejezet — Grover Keresőalgoritmusa, Amplitúdó-erősítés és Kvantumséták",
      en: "Chapter 5 — Grover's Search Algorithm, Amplitude Amplification & Quantum Walks",
      zh: "第 5 章 — Grover 搜索算法、振幅放大与量子行走",
      de: "Kapitel 5 — Grovers Suchalgorithmus, Amplitudenverstärkung & Quantum Walks"
    },
    lead: {
      hu: "Grover algoritmusa nem exponenciális, „csak” kvadratikus (O(√N) vs. Θ(N)) gyorsítást ad — viszont szinte minden keresési, optimalizálási és gráfelméleti feladatra alkalmazható. A mögötte lévő két-tükrözéses geometria általánosítása az Amplitúdó-erősítés és a Kvantumséta!",
      en: "Grover provides a quadratic rather than exponential speedup (O(√N) vs. Θ(N)), yet applies across almost all search, optimization, and graph problems. Its two-reflection geometry generalizes directly to Amplitude Amplification and Quantum Walks!",
      zh: "Grover 算法提供的是平方级而非指数级加速（O(√N) 对 Θ(N)），但其适用面极其广阔；背后的双反射几何原理直接推广为振幅放大与量子行走框架！",
      de: "Grover liefert einen quadratischen Speedup (O(√N) statt Θ(N)), ist aber extrem breit einsetzbar — seine Zwei-Spiegelungs-Geometrie verallgemeinert direkt zu Amplitudenverstärkung und Quantum Walks!"
    },
    sections: [
      {
        id: "ch5-s1", num: "5.1",
        title: {
          hu: "Grover Két-tükrözéses Geometriája & Amplitúdó-erősítés",
          en: "Grover's Two-Reflection Geometry & Amplitude Amplification",
          zh: "Grover 双反射几何与振幅放大",
          de: "Grovers Zwei-Spiegelungs-Geometrie & Amplitudenverstärkung"
        },
        blocks: [
          {
            type: "formula",
            formula: "G = (2|U⟩⟨U| − I) · O_{x,±}   ⇒   G^k |U⟩ = sin((2k+1)θ)|G⟩ + cos((2k+1)θ)|B⟩,   θ = arcsin(√(t/N))",
            caption: {
              hu: "Minden Grover-lépés 2θ szöggel elforgatja az állapotot a |G⟩ megoldás-altér felé. Az optimális lépésszám k ≈ (π/4)√(N/t).",
              en: "Each Grover iterate rotates the state by 2θ toward |G⟩ in the 2D span{|B⟩, |G⟩} plane; optimal k ≈ (π/4)√(N/t).",
              zh: "每次 Grover 迭代在 span{|B⟩,|G⟩} 二维平面内旋转 2θ，最优迭代次数 k ≈ (π/4)√(N/t)。",
              de: "Jede Grover-Iteration dreht den Zustand um 2θ Richtung |G⟩; optimal ist k ≈ (π/4)√(N/t)."
            }
          },
          {
            type: "callout", variant: "beginner",
            content: {
              hu: "<strong>Általános Amplitúdó-erősítés (Brassard–Høyer–Mosca–Tapp):</strong> Ha bármely mérés nélküli <span class=\"q-term\">A</span> kvantumalgoritmus <span class=\"q-term\">p</span> valószínűséggel talál jó megoldást (<span class=\"q-term\">A|0^m⟩ = √p|ψ₁⟩ + √(1−p)|ψ₀⟩</span>), klasszikusan <span class=\"q-term\">O(1/p)</span> ismétlés kellene. Kvantumosan az <span class=\"q-term\">AR₀A⁻¹ · R_G</span> kettős tükrözéssel mindössze <span class=\"q-term\">O(1/√p)</span> futtatás elég! Ha pedig <span class=\"q-term\">t</span> (vagy <span class=\"q-term\">p</span>) ismeretlen, exponenciálisan növekvő próbálkozásokkal akkor is megmarad az <span class=\"q-term\">O(√(N/t))</span> várható költség.",
              en: "<strong>Amplitude Amplification:</strong> Any measurement-free quantum subroutine <span class=\"q-term\">A</span> that succeeds with probability <span class=\"q-term\">p</span> can be boosted to probability ≈ 1 in just <span class=\"q-term\">O(1/√p)</span> calls to <span class=\"q-term\">A, A⁻¹</span> (instead of <span class=\"q-term\">O(1/p)</span> classical trials) by repeating <span class=\"q-term\">(A R₀ A⁻¹) R_G</span>!",
              zh: "<strong>振幅放大：</strong>任何成功概率为 <span class=\"q-term\">p</span> 的无测量量子子程序 <span class=\"q-term\">A</span>，通过重复双反射 <span class=\"q-term\">(A R₀ A⁻¹) R_G</span>，只需 <span class=\"q-term\">O(1/√p)</span> 次调用即可将成功率提升至接近 1（经典需 O(1/p) 次）！",
              de: "<strong>Amplitudenverstärkung:</strong> Jede messfreie Quantenroutine <span class=\"q-term\">A</span> mit Erfolgschance <span class=\"q-term\">p</span> lässt sich durch <span class=\"q-term\">O(1/√p)</span> Wiederholungen von <span class=\"q-term\">(A R₀ A⁻¹) R_G</span> auf ≈100% verstärken!"
            }
          },
          { type: "simulator", simId: "groverLab" }
        ]
      },
      {
        id: "ch5-s2", num: "5.2",
        title: {
          hu: "Kvantumséták (Quantum Walks): Ütközéskeresés & Háromszögkeresés",
          en: "Quantum Walks: Collision Finding & Triangle Finding",
          zh: "量子行走：碰撞查找与三角形查找",
          de: "Quantum Walks: Kollisionssuche & Dreieckssuche"
        },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">CLASSICAL RANDOM WALK VS. QUANTUM WALK (MNRS FRAMEWORK)</text>
              <rect x="20" y="40" width="340" height="58" rx="10" fill="#121c33" stroke="#fb7185" stroke-width="2"/>
              <text x="190" y="63" text-anchor="middle" fill="#fb7185" font-family="monospace" font-size="12" font-weight="bold">Classical Random Walk Cost</text>
              <text x="190" y="84" text-anchor="middle" fill="#f1f5fb" font-family="monospace" font-size="14">S  +  (1/ε) · (C  +  (1/δ) · U)</text>
              <rect x="395" y="40" width="345" height="58" rx="10" fill="#13233b" stroke="#34d399" stroke-width="2.2"/>
              <text x="567" y="63" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">Quantum Walk Cost (Square-Roots ε &amp; δ!)</text>
              <text x="567" y="84" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="14">S  +  (1/√ε) · (C  +  (1/√δ) · U)</text>
              <rect x="20" y="114" width="230" height="46" rx="8" fill="#0c1324" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="135" y="133" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5" font-weight="bold">Complete Graph K_N</text>
              <text x="135" y="150" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">δ≈1 ⇒ Grover O(√N)</text>
              <rect x="265" y="114" width="230" height="46" rx="8" fill="#0c1324" stroke="#a78bfa" stroke-width="1.5"/>
              <text x="380" y="133" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="11.5" font-weight="bold">Johnson J(n, n^{2/3})</text>
              <text x="380" y="150" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Collision: Θ(n^{2/3})</text>
              <rect x="510" y="114" width="230" height="46" rx="8" fill="#0c1324" stroke="#f59e0b" stroke-width="1.5"/>
              <text x="625" y="133" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11.5" font-weight="bold">Nested Johnson J(n, n^{3/5})</text>
              <text x="625" y="150" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Triangle: O(n^{13/10})→O(n^{5/4})</text>
            </svg>`,
            caption: {
              hu: "5.1. ábra — A kvantumséta (S: felállítás, U: lépés, C: ellenőrzés, δ: spektrális rés, ε: jelölt arány) egyszerre von gyököt ε-ból és δ-ból, így fázisbecsléssel (R(P)) elegánsan adja vissza Grovert és az optimális O(n^{2/3}) ütközéskeresést!",
              en: "Fig. 5.1 — The MNRS quantum walk framework quadratically accelerates both hitting fraction ε and mixing gap δ via phase-estimated reflection R(P), recovering Grover and yielding optimal O(n^{2/3}) collision finding.",
              zh: "图 5.1 — MNRS 量子行走框架通过相位估计反射 R(P) 对标记比例 ε 与谱隙 δ 同时开方，既还原 Grover 搜索，又给出最优 O(n^{2/3}) 碰撞算法与 O(n^{13/10}) 找三角形算法。",
              de: "Abb. 5.1 — Das MNRS-Quantum-Walk-Schema zieht Quadratwurzeln aus ε und Spektrallücke δ und liefert sowohl Grover als auch optimale O(n^{2/3})-Kollisionssuche."
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: HAMILTONIAN SIMULATION & THE HHL ALGORITHM
  // =========================================================================
  {
    id: "ch6", num: "06", part: "p3", tagColor: "sky",
    sourceBadge: { hu: "Trotter, LCU, QSVT & HHL Lineáris Rendszerek", en: "Trotter, LCU, QSVT & HHL Linear Systems", zh: "哈密顿模拟与 HHL 线性方程组算法", de: "Hamilton-Simulation & HHL-Algorithmus" },
    shortTitle: { hu: "6. Hamilton-szimuláció & HHL", en: "6. Hamiltonian Simulation & HHL", zh: "6. 哈密顿模拟与 HHL 算法", de: "6. Hamilton-Simulation & HHL" },
    title: {
      hu: "6. fejezet — Hamilton-szimuláció (Trotter, LCU, QSVT) és a HHL Lineáris Rendszermegoldó",
      en: "Chapter 6 — Hamiltonian Simulation (Trotter, LCU, QSVT) & the HHL Algorithm",
      zh: "第 6 章 — 哈密顿模拟（Trotter、LCU、QSVT）与 HHL 线性方程组算法",
      de: "Kapitel 6 — Hamilton-Simulation (Trotter, LCU, QSVT) & der HHL-Algorithmus"
    },
    lead: {
      hu: "Feynman eredeti álma a kvantumkémia és kvantumfizika hatékony szimulálása volt (U = e^{-iHt}). Ma három generációját ismerjük — a Lie–Suzuki–Trotter darabolástól az LCU-n át a modern blokk-kódolásos QSVT-ig —, amely ugyanazzal a polinom-transzformációs motorral a HHL lineáris egyenletrendszer-megoldót is felgyorsítja!",
      en: "Feynman's founding vision was simulating quantum dynamics U = e^{-iHt}. Three algorithmic generations—Lie–Suzuki–Trotter, Linear Combination of Unitaries (LCU), and Block-Encoding / QSVT—now achieve optimal scaling and directly supercharge the HHL linear-system solver!",
      zh: "费曼最初的梦想是用量子计算机模拟量子动力学 U = e^{-iHt}。从 Lie–Suzuki–Trotter 分裂、幺正线性组合（LCU）到块编码与 QSVT，三代算法不断突破精度极限，并直接革新了 HHL 线性方程组求解！",
      de: "Feynmans Ursprungsidee war die Simulation von U = e^{-iHt}. Drei Methodengenerationen — Trotter, LCU und Block-Encoding/QSVT — erreichen heute optimales Skalieren und beschleunigen zugleich HHL."
    },
    sections: [
      {
        id: "ch6-s1", num: "6.1",
        title: {
          hu: "A Hamilton-szimuláció 3 Generációja: Trotter, LCU és Blokk-kódolás (QSVT)",
          en: "Three Paradigms of Hamiltonian Simulation: Trotter, LCU & Block-Encoding (QSVT)",
          zh: "哈密顿模拟三大范式：Trotter、LCU 与块编码（QSVT）",
          de: "Drei Paradigmen der Hamilton-Simulation: Trotter, LCU & QSVT"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Módszer", "Alapötlet", "Kapu / Lekérdezési költség", "Fő előny / kompromisszum"],
              en: ["Method", "Core Idea", "Gate / Query Scaling", "Key Trade-Off"],
              zh: ["方法", "核心思想", "门 / 查询复杂度", "优势与权衡"],
              de: ["Methode", "Kernidee", "Gatter- / Abfragekomplexität", "Vorteil / Kompromiss"]
            },
            rows: {
              hu: [
                ["1. Lie–Suzuki–Trotter", "(e^{iH₁t/r} ··· e^{iH_mt/r})^r", "O(m³ t² / ε) (1. rend), O(t^{1.5}/√ε) (2. rend)", "Egyszerű, nem igényel extra segédqubiteket; gyakorlatban meglepően versenyképes"],
                ["2. LCU + Csonkolt Taylor", "e^{iHτ} ≈ ∑ (iHτ)^k/k! mint unitérek kombinációja + Oblivious AA", "O(t‖α‖₁ log(t‖α‖₁/ε))", "Lineáris t-ben, logaritmikus 1/ε-ban!"],
                ["3. Blokk-kódolás & QSVT", "U = [[H/s, ·],[·, ·]] + d-edfokú P(H/s) ≈ ¼ e^{iHt}", "O(s t + log(1/ε)) lekérdezés (optimális!)", "Additív t és log(1/ε), általános bármely f(A) mátrixfüggvényre (pl. A⁻¹)!"]
              ],
              en: [
                ["1. Lie–Suzuki–Trotter", "(e^{iH₁t/r} ··· e^{iH_mt/r})^r", "O(m³ t² / ε) (1st order), O(t^{1.5}/√ε) (2nd order)", "Simple, zero ancilla qubits; often very competitive in practice"],
                ["2. LCU + Truncated Taylor", "Expand e^{iHτ} as linear combination of Paulis + Oblivious AA", "O(t‖α‖₁ log(t‖α‖₁/ε))", "Linear in t and exponentially better log(1/ε) precision!"],
                ["3. Block-Encoding & QSVT", "Embed H/s inside unitary U; apply degree-d P(H/s) ≈ ¼e^{iHt}", "O(s t + log(1/ε)) queries (optimal!)", "Additive optimal scaling; generalizes to arbitrary f(A) like A⁻¹!"]
              ],
              zh: [
                ["1. Lie–Suzuki–Trotter", "(e^{iH₁t/r} ··· e^{iH_mt/r})^r", "一阶 O(m³t²/ε)，二阶 O(t^{1.5}/√ε)", "结构简洁、零辅助比特，实际小系统上非常有竞争力"],
                ["2. LCU + 截断泰勒级数", "把 e^{iHτ} 展开为泡利幺正线性组合 + 盲振幅放大", "O(t‖α‖₁ log(t‖α‖₁/ε))", "时间 t 线性，精度 log(1/ε) 指数提升！"],
                ["3. 块编码与 QSVT", "构造 H/s 的块编码 U，施加 d 次多项式 P(H/s)≈¼e^{iHt}", "O(st + log(1/ε)) 次查询（最优！）", "最优加性复杂度，且统一推广至任意矩阵函数 f(A)（如 A⁻¹）！"]
              ],
              de: [
                ["1. Lie–Suzuki–Trotter", "(e^{iH₁t/r} ··· e^{iH_mt/r})^r", "O(m³t²/ε) (1. Ordn.), O(t^{1.5}/√ε) (2. Ordn.)", "Einfach, keine Hilfsqubits; praktisch oft stark"],
                ["2. LCU + Taylor-Reihe", "e^{iHτ} als Linearkombination von Unitären + Oblivious AA", "O(t‖α‖₁ log(t‖α‖₁/ε))", "Linear in t, logarithmisch in 1/ε!"],
                ["3. Block-Encoding & QSVT", "Block-Encoding von H/s + Grad-d-Polynom P(H/s)", "O(st + log(1/ε)) Abfragen (optimal!)", "Optimale additive Skalierung; direkt auf A⁻¹ (HHL) übertragbar!"]
              ]
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">MODERN BLOCK-ENCODING → QSVT → HAMILTONIAN SIMULATION &amp; IMPROVED HHL</text>
              <rect x="20" y="42" width="165" height="96" rx="10" fill="#121c33" stroke="#38bdf8" stroke-width="2"/>
              <text x="102" y="65" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5" font-weight="bold">Block-Encoding U</text>
              <text x="102" y="92" text-anchor="middle" fill="#f1f5fb" font-family="monospace" font-size="13">⎡ A/s   · ⎤</text>
              <text x="102" y="114" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="13">⎣  ·    · ⎦</text>
              <line x1="185" y1="90" x2="225" y2="90" stroke="#a78bfa" stroke-width="2.2"/><polygon points="225,85 235,90 225,95" fill="#a78bfa"/>
              <rect x="235" y="42" width="215" height="96" rx="10" fill="#13233b" stroke="#a78bfa" stroke-width="2.2"/>
              <text x="342" y="68" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="12" font-weight="bold">QSVT Degree-d Transform</text>
              <text x="342" y="91" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="11">d calls to U, U⁻¹ + phases</text>
              <text x="342" y="116" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="12">⇒ Block-Encoding of P(A)</text>
              <line x1="450" y1="68" x2="495" y2="68" stroke="#34d399" stroke-width="2"/><polygon points="495,63 505,68 495,73" fill="#34d399"/>
              <line x1="450" y1="112" x2="495" y2="112" stroke="#f59e0b" stroke-width="2"/><polygon points="495,107 505,112 495,117" fill="#f59e0b"/>
              <rect x="505" y="42" width="235" height="44" rx="9" fill="#0c1324" stroke="#34d399" stroke-width="1.8"/>
              <text x="622" y="61" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="11.5" font-weight="bold">P(x) ≈ ¼ e^{ixt}  (Taylor)</text>
              <text x="622" y="77" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Hamiltonian Sim: O(st+log 1/ε)</text>
              <rect x="505" y="94" width="235" height="44" rx="9" fill="#0c1324" stroke="#f59e0b" stroke-width="1.8"/>
              <text x="622" y="113" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11.5" font-weight="bold">P(x) ≈ 1/(4κx) (Chebyshev)</text>
              <text x="622" y="129" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Improved HHL: O(κ²s log κ/ε)</text>
              <text x="380" y="164" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="11">+ Oblivious / Standard Amplitude Amplification boosts the |0^a⟩ success block to ≈ 1!</text>
            </svg>`,
            caption: {
              hu: "6.1. ábra — A QSVT nagy egyesítése: ugyanazzal a blokk-kódoló motorral e^{ixt}-t (Hamilton-szimuláció) vagy 1/x-et (javított HHL lineáris rendszermegoldó) is megvalósíthatunk logaritmikus ε-függéssel!",
              en: "Fig. 6.1 — The grand unification of QSVT: the same block-encoding engine evaluates either e^{ixt} (Hamiltonian simulation) or 1/x (improved HHL) with logarithmic 1/ε precision!",
              zh: "图 6.1 — QSVT 的大一统框架：同一套块编码引擎既可逼近 e^{ixt}（哈密顿模拟），也可逼近 1/x（改进版 HHL），均达到 log(1/ε) 误差依赖！",
              de: "Abb. 6.1 — Vereinheitlichung durch QSVT: Dieselbe Block-Encoding-Maschine approximiert e^{ixt} (Hamilton-Simulation) oder 1/x (verbessertes HHL) mit log(1/ε)-Genauigkeit!"
            }
          },
          { type: "simulator", simId: "hamiltonianHhlLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: QUERY LOWER BOUNDS & GENERALIZED ADVERSARY BOUND
  // =========================================================================
  {
    id: "ch7", num: "07", part: "p3", tagColor: "rose",
    sourceBadge: { hu: "Polinommódszer, Ellenfél-módszer & ADV± SDP", en: "Polynomial Method, Adversary Method & ADV± SDP", zh: "查询下界与广义对手界（ADV±）", de: "Query-Untergrenzen & Verallgemeinertes Adversary Bound" },
    shortTitle: { hu: "7. Lekérdezési Korlátok & ADV±", en: "7. Query Bounds & ADV±", zh: "7. 查询下界与广义对手界", de: "7. Query-Schranken & ADV±" },
    title: {
      hu: "7. fejezet — Kvantum Lekérdezési Alsó Korlátok és Algoritmusok az ADV± Korlátból",
      en: "Chapter 7 — Quantum Query Lower Bounds & Optimal Algorithms from the Generalized Adversary Bound",
      zh: "第 7 章 — 量子查询复杂度下界与来自广义对手界的最优算法",
      de: "Kapitel 7 — Quanten-Query-Untergrenzen & Algorithmen aus der verallgemeinerten Adversary-Schranke"
    },
    lead: {
      hu: "Honnan tudjuk biztosan, hogy Grover O(√N) algoritmusánál nem létezik gyorsabb keresés? A polinommódszer és az ellenfél-módszer pontos határokat szab a kvantumszámítógépek erejének — sőt a negatív súlyos ADV± SDP duálisa magukat az optimális kvantumalgoritmusokat is legyártja!",
      en: "How can we prove that no quantum algorithm can ever beat Grover's O(√N)? The polynomial and adversary methods establish rigorous ceilings—and remarkably, the dual SDP of the generalized adversary bound ADV± actually constructs optimal quantum algorithms!",
      zh: "我们如何严格证明任何量子算法都无法打破 Grover 的 O(√N) 极限？多项式方法与对手方法划定了量子加速的天花板——更神奇的是，广义对手界 ADV± 的对偶 SDP 竟能直接反推出最优量子算法！",
      de: "Wie beweist man, dass kein Quantenalgorithmus Grover O(√N) schlagen kann? Polynom- und Adversary-Methode setzen harte Grenzen — und das duale SDP von ADV± erzeugt selbst optimale Algorithmen!"
    },
    sections: [
      {
        id: "ch7-s1", num: "7.1",
        title: {
          hu: "Polinommódszer (deg ≤ 2T) vs. Ambainis Ellenfél-módszere",
          en: "Polynomial Method (deg ≤ 2T) vs. Ambainis's Adversary Method",
          zh: "多项式方法（deg ≤ 2T）与 Ambainis 对手方法",
          de: "Polynommethode (deg ≤ 2T) vs. Ambainis' Adversary-Methode"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A lekérdezési modellben a végállapot minden amplitúdója az <span class=\"q-term\">x₀, …, x_{N-1}</span> bitek legfeljebb <span class=\"q-term\">T</span>-edfokú többlíneáris polinomja, így a kimenet elfogadási valószínűsége <span class=\"q-term\">p(x) = ∑|α_z(x)|²</span> legfeljebb <span class=\"q-term\">2T</span> fokú! Szimmetrikus függvényeknél (OR, AND, Parity, Majority) a permutációkon való átlagolás egyetlen egyváltozós <span class=\"q-term\">r(|x|)</span> polinomra egyszerűsíti a problémát:</p><ul><li><strong>OR / Grover:</strong> Az <span class=\"q-term\">r(0) ≤ 1/3</span> és <span class=\"q-term\">r(1..N) ≥ 2/3</span> ugrás az Ehlich–Zeller / Rivlin–Cheney tétel miatt <span class=\"q-term\">deg(r) = Ω(√N)</span> ⇒ <span class=\"q-term\">T = Ω(√N)</span>.</li><li><strong>Parity:</strong> Minden <span class=\"q-term\">N</span>-bites paritáshoz pontosan <span class=\"q-term\">N/2</span> kvantumlekérdezés szükséges és elégséges!</li><li><strong>Totális függvények korlátja:</strong> Blokk-érzékenységgel (<span class=\"q-term\">bs(f)</span>) minden totális Boole-függvényre a kvantumgyorsítás legfeljebb polinomiális (klasszikus <span class=\"q-term\">O(bs³)</span> vs. kvantum <span class=\"q-term\">Ω(√bs)</span> ⇒ legfeljebb 6. hatványú, ma már még szorosabb!).</li><li><strong>Ellenfél-módszer (Ambainis):</strong> Unitaritást használ! Nehéz <span class=\"q-term\">(x,y) ∈ R ⊆ f⁻¹(0)×f⁻¹(1)</span> párokon követi az <span class=\"q-term\">S_t = ∑|⟨ψ_x^t|ψ_y^t⟩|</span> haladásmérőt, amiből azonnal kijön a 2-szintű AND-OR fa <span class=\"q-term\">Ω(√N)</span> alsó korlátja is.</li></ul>",
              en: "<p>In the query model, every final amplitude is a degree-≤T multilinear polynomial in <span class=\"q-term\">x₀,…,x_{N-1}</span>, so the acceptance probability <span class=\"q-term\">p(x)</span> has degree ≤ <span class=\"q-term\">2T</span>. Symmetrizing yields a univariate polynomial <span class=\"q-term\">r(|x|)</span>:</p><ul><li><strong>OR / Grover optimality:</strong> Jumping from ≤1/3 at 0 to ≥2/3 on {1..N} forces <span class=\"q-term\">deg(r) = Ω(√N)</span> (Ehlich–Zeller / Rivlin–Cheney).</li><li><strong>Parity:</strong> Exactly <span class=\"q-term\">N/2</span> quantum queries are necessary and sufficient.</li><li><strong>Total functions ceiling:</strong> Via block sensitivity <span class=\"q-term\">bs(f)</span>, no total Boolean function can achieve an exponential quantum speedup!</li><li><strong>Adversary method (Ambainis):</strong> Exploits unitarity by bounding how fast a single query decreases inner products <span class=\"q-term\">∑_{(x,y)∈R}|⟨ψ_x^t|ψ_y^t⟩|</span>, effortlessly proving <span class=\"q-term\">Ω(√N)</span> for 2-level AND-OR trees.</li></ul>",
              zh: "<p>在查询模型中，T 次查询后的末态振幅皆为关于 <span class=\"q-term\">x₀,…,x_{N-1}</span> 的 ≤T 次多线性多项式，故接受概率 <span class=\"q-term\">p(x)</span> 的次数 ≤ <span class=\"q-term\">2T</span>：</p><ul><li><strong>OR / Grover 最优性：</strong>对称化后的一元多项式在 0 与 1 之间剧烈跳变而在 {1..N} 保持平稳，逼近论定理迫使 <span class=\"q-term\">deg(r)=Ω(√N)</span>。</li><li><strong>奇偶校验（Parity）：</strong>严格需要并只需 <span class=\"q-term\">N/2</span> 次量子查询。</li><li><strong>全函数天花板：</strong>借助块敏感度 <span class=\"q-term\">bs(f)</span>，一切全布尔函数至多只能获得多项式级量子加速！</li><li><strong>对手方法（Ambainis）：</strong>利用幺正性追踪难分输入对的内积进度条 <span class=\"q-term\">∑|⟨ψ_x^t|ψ_y^t⟩|</span>，轻松给出两层 AND-OR 树的 <span class=\"q-term\">Ω(√N)</span> 下界。</li></ul>",
              de: "<p>Jede Endamplitude eines T-Abfrage-Algorithmus ist ein multilineares Polynom vom Grad ≤ T, die Akzeptanzwahrscheinlichkeit hat Grad ≤ <span class=\"q-term\">2T</span>:</p><ul><li><strong>OR / Grover-Optimalität:</strong> Ein Sprung zwischen 0 und 1 erzwingt <span class=\"q-term\">deg(r) = Ω(√N)</span>.</li><li><strong>Parität:</strong> Exakt <span class=\"q-term\">N/2</span> Quantenabfragen.</li><li><strong>Totale Funktionen:</strong> Über Blocksensitivität <span class=\"q-term\">bs(f)</span> existiert für keine totale Funktion ein exponentieller Speedup!</li><li><strong>Adversary-Methode:</strong> Nutzt Unitarität über den Fortschritt <span class=\"q-term\">∑|⟨ψ_x^t|ψ_y^t⟩|</span> auf schweren Paaren (x,y).</li></ul>"
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#fb7185" font-family="monospace" font-size="12" font-weight="bold">PRIMAL–DUAL SDP OF ADV±(f) &amp; PERFECT COMPOSITION</text>
              <rect x="20" y="40" width="235" height="72" rx="10" fill="#121c33" stroke="#fb7185" stroke-width="2"/>
              <text x="137" y="63" text-anchor="middle" fill="#fb7185" font-family="monospace" font-size="12" font-weight="bold">PRIMAL SDP (Lower Bound)</text>
              <text x="137" y="84" text-anchor="middle" fill="#f1f5fb" font-family="monospace" font-size="11.5">max ‖Γ‖   s.t.  ‖Γᵢ‖ ≤ 1</text>
              <text x="137" y="102" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10.5">Negative weights allowed!</text>
              <line x1="255" y1="76" x2="315" y2="76" stroke="#f59e0b" stroke-width="2.4"/>
              <text x="285" y="66" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="bold">STRONG</text>
              <text x="285" y="92" text-anchor="middle" fill="#f59e0b" font-family="monospace" font-size="11" font-weight="bold">DUALITY</text>
              <rect x="315" y="40" width="245" height="72" rx="10" fill="#13233b" stroke="#34d399" stroke-width="2.2"/>
              <text x="437" y="63" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">DUAL SDP (Algorithm!)</text>
              <text x="437" y="84" text-anchor="middle" fill="#f1f5fb" font-family="monospace" font-size="11.2">min maxₓ ∑‖u_{xj}‖², ∑‖v_{xj}‖²</text>
              <text x="437" y="102" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="10.5">∑_{x_j≠y_j} ⟨u_{xj}|v_{yj}⟩ = [f(x)≠f(y)]</text>
              <line x1="560" y1="76" x2="598" y2="76" stroke="#34d399" stroke-width="2"/><polygon points="598,71 608,76 598,81" fill="#34d399"/>
              <rect x="608" y="40" width="136" height="72" rx="10" fill="#121c33" stroke="#38bdf8" stroke-width="2"/>
              <text x="676" y="65" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5" font-weight="bold">QPE on Uₓ</text>
              <text x="676" y="85" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.5">Uₓ=(2Πₓ−I)(2Λ−I)</text>
              <text x="676" y="102" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="10.5">O(ADV±) queries!</text>
              <rect x="20" y="128" width="724" height="34" rx="8" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" stroke-width="1.3"/>
              <text x="382" y="150" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="12">PERFECT COMPOSITION:  ADV±(f ◦ gⁿ) = ADV±(f) · ADV±(g)   ⇒   Game Trees in ~√N queries!</text>
            </svg>`,
            caption: {
              hu: "7.1. ábra — A negatív súlyos ADV± szemidefinit program (Høyer–Lee–Špalek, Reichardt, Lee et al.): primálja alsó korlát, duálisa pedig U_x = (2Π_x−I)(2Λ−I) két tükrözés fázisbecslésével optimális kvantumalgoritmust épít!",
              en: "Fig. 7.1 — Strong SDP duality of ADV±: the primal yields tight lower bounds, while any dual solution constructs a two-reflection phase-estimation algorithm using O(ADV±) queries, with exact composition for game trees!",
              zh: "图 7.1 — ADV± 的强 SDP 对偶：原问题给出紧致下界，对偶解直接通过双反射相位估计构造出 O(ADV±) 查询算法，并完美复合求解博弈树！",
              de: "Abb. 7.1 — Starke SDP-Dualität von ADV±: Das Primal liefert optimale Untergrenzen, das Dual direkt einen O(ADV±)-Phasenschätzungs-Algorithmus mit perfekter Komposition."
            }
          },
          { type: "simulator", simId: "queryBoundsLab" }
        ]
      }
    ]
  }
);
