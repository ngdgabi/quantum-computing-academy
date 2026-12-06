window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QC.chapters.push(
  // =========================================================================
  // CHAPTER 8: QUANTUM COMPLEXITY THEORY (BQP, QMA, KITAEV, QIP)
  // =========================================================================
  {
    id: "ch8", num: "08", part: "p3", tagColor: "violet",
    sourceBadge: { hu: "BQP, QMA, Kitaev-óra & QIP = PSPACE", en: "BQP, QMA, Kitaev Clock & QIP = PSPACE", zh: "BQP、QMA、Kitaev 历史态与 QIP = PSPACE", de: "BQP, QMA, Kitaev-Uhr & QIP = PSPACE" },
    shortTitle: { hu: "8. Kvantum Komplexitáselmélet", en: "8. Quantum Complexity Theory", zh: "8. 量子计算复杂性理论", de: "8. Quantenkomplexitätstheorie" },
    title: {
      hu: "8. fejezet — Kvantum Komplexitáselmélet: BQP, QMA, Kitaev-tétel és QIP = PSPACE",
      en: "Chapter 8 — Quantum Complexity Theory: BQP, QMA, Kitaev's Theorem & QIP = PSPACE",
      zh: "第 8 章 — 量子计算复杂性理论：BQP、QMA、Kitaev 定理与 QIP = PSPACE",
      de: "Kapitel 8 — Quantenkomplexitätstheorie: BQP, QMA, Kitaevs Satz & QIP = PSPACE"
    },
    lead: {
      hu: "Hol helyezkednek el a kvantumszámítógépek a számítási komplexitás térképén? Miért nincs bizonyítottan NP ⊆ BQP, miért szimulálható a BQP polinomiális tárban (PSPACE), és hogyan lesz a fizika alapállapot-problémája (k-Local Hamiltonian) a kvantum-NP (QMA) teljes problémája?",
      en: "Where do quantum computers sit on the map of computational complexity? Why is NP ⊆ BQP widely doubted, why does BQP fit inside PSPACE via Feynman path sums, and how does the physical k-Local Hamiltonian ground-energy problem become QMA-complete?",
      zh: "量子计算机位于计算复杂性版图的何处？为何主流观点怀疑 NP ⊈ BQP、为何 Feynman 路径求和能证明 BQP ⊆ PSPACE，以及物理基态能量问题（k-Local Hamiltonian）如何成为 QMA 完全问题？",
      de: "Wo liegt die Quantenberechnung auf der Landkarte der Komplexitätstheorie? Warum ist BQP ⊆ PSPACE über Feynman-Pfade beweisbar, warum gilt NP ⊆ BQP als unwahrscheinlich, und wie wird das k-Local-Hamiltonian-Problem QMA-vollständig?"
    },
    sections: [
      {
        id: "ch8-s1", num: "8.1",
        title: {
          hu: "Áramköri Hatékonyság, BQP és a P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE Lánc",
          en: "Circuit Counting, BQP & the Chain P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE",
          zh: "电路计数下界、BQP 与 P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE 谱系",
          de: "Schaltkreis-Zählung, BQP & die Kette P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Bár a 7. fejezetben <em>orákulumos lekérdezéseket</em> számoltunk, a gyakorlatban az <strong>elemi kvantumkapuk száma</strong> (időkomplexitás) számít. Egy elemi számlálási érv (Riordan–Shannon-elv) gyorsan kijózanít: n biten 2<sup>2ⁿ</sup> Boole-függvény létezik, míg S méretű klasszikus (vagy diszkrét kapukészletből épített kvantum-) áramkörből lényegesen kevesebb — ezért <em>szinte minden</em> Boole-függvényhez exponenciális, Ω(2ⁿ/n) kapu szükséges!</p>
                   <p>A gyakorlatban érdekes, strukturált problémák osztálya a <span class="q-term">BQP</span> (Bounded-Error Quantum Polynomial Time): azok a döntési problémák, amelyeket egy polinomiálisan generálható (uniform) kvantumáramkör-család n-ből polinomiális számú kapuval és ≥ 2/3 sikervalószínűséggel eldönt.</p>`,
              en: `<p>While Chapter 7 counted <em>oracle queries</em>, real algorithms are judged by <strong>elementary gate count</strong> (time complexity). A classic counting argument (Riordan–Shannon) is sobering: there are 2<sup>2ⁿ</sup> Boolean functions on n bits, vastly outnumbering circuits of size S—so <em>almost every</em> Boolean function requires exponential Ω(2ⁿ/n) gates, even on a quantum computer!</p>
                   <p>Structured, tractable quantum decision problems define <span class="q-term">BQP</span> (Bounded-Error Quantum Polynomial Time): languages decided by a polynomial-time-uniform family of polynomial-size quantum circuits with error probability ≤ 1/3 (amplifiable to 2<sup>−poly(n)</sup> by majority vote).</p>`,
              zh: `<p>第 7 章衡量的是<em>神谕查询次数</em>，而真实算法取决于<strong>基本量子门数量</strong>（时间复杂度）。经典的 Riordan–Shannon 计数论证令人清醒：n 比特上共有 2<sup>2ⁿ</sup> 个布尔函数，远远超过多项式规模电路的数量，因此<em>几乎所有</em>布尔函数即使在量子计算机上也需要指数级 Ω(2ⁿ/n) 个门！</p>
                   <p>实际可高效求解的量子判定问题构成 <span class="q-term">BQP</span>（有界误差量子多项式时间）：由多项式时间一致生成、多项式规模的量子电路以 ≥ 2/3 正确率判定的语言。</p>`,
              de: `<p>Während Kapitel 7 <em>Orakelanfragen</em> zählte, zählt real die <strong>Anzahl elementarer Gatter</strong> (Zeitkomplexität). Ein Zählargument nach Riordan–Shannon ernüchtert: Auf n Bits gibt es 2<sup>2ⁿ</sup> boolesche Funktionen, weshalb <em>fast jede</em> Funktion selbst quantenmechanisch Ω(2ⁿ/n) Gatter benötigt!</p>
                   <p>Die effizient lösbaren Quanten-Entscheidungsprobleme bilden <span class="q-term">BQP</span> (Bounded-Error Quantum Polynomial Time): Sprachen, die durch eine uniform erzeugbare Familie polynomiell großer Quantenschaltkreise mit Fehler ≤ 1/3 entschieden werden.</p>`
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#a78bfa" font-family="monospace" font-size="12" font-weight="bold">QUANTUM COMPLEXITY LANDSCAPE (PROVEN INCLUSIONS)</text>
              <rect x="20" y="34" width="720" height="178" rx="18" fill="rgba(148,163,184,0.06)" stroke="#94a3b8" stroke-width="1.8"/>
              <text x="724" y="55" text-anchor="end" fill="#cbd5e7" font-family="monospace" font-size="12" font-weight="bold">PSPACE = IP = QIP = QIP(3)</text>

              <rect x="42" y="54" width="560" height="144" rx="16" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.8"/>
              <text x="588" y="75" text-anchor="end" fill="#fbbf24" font-family="monospace" font-size="11.5" font-weight="bold">PP (Majority Path Sum)</text>

              <rect x="64" y="74" width="435" height="112" rx="15" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="2"/>
              <text x="485" y="95" text-anchor="end" fill="#c4b5fd" font-family="monospace" font-size="11.5" font-weight="bold">QMA (k-Local Hamiltonian)</text>

              <ellipse cx="215" cy="136" rx="135" ry="44" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="2.2"/>
              <text x="275" y="122" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">BQP</text>
              <text x="255" y="140" fill="#cbd5e7" font-family="monospace" font-size="10">Factoring, HHL</text>

              <ellipse cx="348" cy="144" rx="108" ry="34" fill="rgba(251,113,133,0.13)" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="5,3"/>
              <text x="386" y="141" fill="#fda4af" font-family="monospace" font-size="11.5" font-weight="bold">NP / MA</text>
              <text x="366" y="157" fill="#cbd5e7" font-family="monospace" font-size="9.5">3-SAT, Clique</text>

              <ellipse cx="168" cy="144" rx="76" ry="27" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.8"/>
              <text x="168" y="141" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="bold">P ⊆ BPP</text>
              <text x="168" y="157" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="9.5">Primes, LP</text>
            </svg>`,
            caption: {
              hu: "8.1. ábra — Bizonyított komplexitási tartalmazások: a BQP tartalmazza a BPP-t, benne van a QMA-ban, a PP-ben és a PSPACE-ben, de a BQP és az NP viszonya (tartalmazás vagy összehasonlíthatatlanság) máig nyitott!",
              en: "Fig. 8.1 — Proven complexity inclusions: BPP ⊆ BQP ⊆ QMA ⊆ PP ⊆ PSPACE = IP = QIP. Whether NP and BQP overlap strictly or one contains the other remains open (most theorists expect NP ⊈ BQP).",
              zh: "图 8.1 — 已证明的复杂性包含关系：BPP ⊆ BQP ⊆ QMA ⊆ PP ⊆ PSPACE = IP = QIP；NP 与 BQP 是否相互包含仍未解决（主流认为 NP ⊈ BQP）。",
              de: "Abb. 8.1 — Bewiesene Komplexitätsinklusionen: BPP ⊆ BQP ⊆ QMA ⊆ PP ⊆ PSPACE = IP = QIP. Das genaue Verhältnis zwischen NP und BQP bleibt offen."
            }
          },
          {
            type: "formula",
            formula: "⟨y| U_T … U_1 |0ⁿ⟩ = ∑_{z₁,…,z_{T−1} ∈ {0,1}ⁿ} ⟨y|U_T|z_{T−1}⟩ ⋯ ⟨z₁|U_1|0ⁿ⟩   ⇒   BQP ⊆ PP ⊆ PSPACE",
            caption: {
              hu: "Feynman útvonal-összege: bár exponenciálisan sok köztes bázisállapot-út (z₁,…,z_{T−1}) van, mindegyik egyedi termék polinomiális tárban kiszámítható és egyetlen akkumulátorban összegezhető!",
              en: "Feynman path-sum simulation: although there are exponentially many intermediate paths (z₁,…,z_{T−1}), each amplitude product takes only polynomial space and can be accumulated sequentially—proving BQP ⊆ PSPACE!",
              zh: "Feynman 路径求和模拟：尽管中间基态路径 (z₁,…,z_{T−1}) 呈指数级，但每条路径的振幅乘积仅需多项式空间并可逐项累加，从而证明 BQP ⊆ PSPACE！",
              de: "Feynman-Pfadsumme: Obwohl es exponentiell viele Zwischenpfade gibt, benötigt jedes Pfadprodukt nur polynomiellen Speicher und lässt sich seriell aufsummieren — Beweis für BQP ⊆ PSPACE!"
            }
          }
        ]
      },
      {
        id: "ch8-s2", num: "8.2",
        title: {
          hu: "QMA, k-Local Hamiltonian, Kitaev Történet-Állapota & QIP = PSPACE",
          en: "QMA, k-Local Hamiltonian, Kitaev's History State & QIP = PSPACE",
          zh: "QMA、k-局部哈密顿量、Kitaev 历史态与 QIP = PSPACE",
          de: "QMA, k-Local Hamiltonian, Kitaevs History State & QIP = PSPACE"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Mi a klasszikus <strong>NP</strong> (és a valószínűségi <strong>MA</strong>) természetes kvantum-megfelelője? Ha a bizonyító (Merlin) nem klasszikus bit-tanút, hanem egy <em>kvantumállapot-tanút</em> |ψ⟩ küld, amelyet egy polinomiális kvantum-ellenőrző (Arthur) vizsgál meg, megkapjuk a <span class="q-term">QMA</span> (Quantum Merlin–Arthur) osztályt. (Ha a tanú klasszikus bitstring, de az ellenőrző kvantum, az a köztes <strong>QCMA</strong> osztály.)</p>
                   <p>Ahogy a <strong>3-SAT</strong> a Cook–Levin-tétel alapján NP-teljes, úgy Alexei Kitaev bizonyította be a kvantum Cook–Levin-tételt: a fizikai <span class="q-term">k-Local Hamiltonian</span> probléma — „egy lokális kölcsönhatásokból álló H = ∑ H_j Hamilton-operátor alapállapot-energiája ≤ a vagy ≥ b?” — <strong>QMA-teljes</strong> (már k = 2-re, sőt 1D láncokon is)!</p>`,
              en: `<p>What is the quantum analogue of <strong>NP</strong> (and randomized <strong>MA</strong>)? When an all-powerful prover (Merlin) sends a <em>quantum state witness</em> |ψ⟩ to a polynomial-time quantum verifier (Arthur), we obtain <span class="q-term">QMA</span> (Quantum Merlin–Arthur). Restricting the witness to a classical bitstring gives the intermediate class <strong>QCMA</strong>.</p>
                   <p>Just as <strong>3-SAT</strong> is NP-complete by Cook–Levin, Alexei Kitaev proved the quantum Cook–Levin theorem: the physical <span class="q-term">k-Local Hamiltonian</span> problem—deciding whether the ground-state energy of H = ∑ H_j is ≤ a or ≥ b (with promise gap b − a ≥ 1/poly(n))—is <strong>QMA-complete</strong> (even for k = 2)!</p>`,
              zh: `<p>经典 <strong>NP</strong>（以及随机化 <strong>MA</strong>）的量子对应是什么？当全能证明者（Merlin）发送一个<em>量子态见证</em> |ψ⟩ 给多项式时间量子验证者（Arthur）时，就得到 <span class="q-term">QMA</span> 类（若见证限定为经典比特串，则为中间类 <strong>QCMA</strong>）。</p>
                   <p>正如 Cook–Levin 定理证明 <strong>3-SAT</strong> 是 NP 完全问题，Alexei Kitaev 证明了量子版 Cook–Levin 定理：物理中的 <span class="q-term">k-局部哈密顿量</span>基态能量判定问题（判断 H = ∑ H_j 的最小本征值 ≤ a 还是 ≥ b）是 <strong>QMA 完全</strong>的（甚至对 k = 2 亦成立）！</p>`,
              de: `<p>Was ist das Quanten-Analogon zu <strong>NP</strong> (und <strong>MA</strong>)? Sendet ein allmächtiger Beweiser (Merlin) einen <em>Quantenzustands-Zeugen</em> |ψ⟩ an einen polynomiellen Quanten-Prüfer (Arthur), entsteht <span class="q-term">QMA</span> (mit klassischem Zeugen: <strong>QCMA</strong>).</p>
                   <p>Analog zum Satz von Cook–Levin bewies Alexei Kitaev das Quanten-Cook–Levin-Theorem: Das physikalische <span class="q-term">k-Local-Hamiltonian</span>-Problem — liegt die Grundzustandsenergie von H = ∑ H_j unter a oder über b? — ist <strong>QMA-vollständig</strong> (schon für k = 2)!</p>`
            }
          },
          {
            type: "formula",
            formula: "|η⟩ = (1/√(T+1)) ∑_{t=0}^{T} (U_t ⋯ U_1 |x, ψ, 0⟩) ⊗ |t⟩_clock ,    H = H_in + H_out + H_prop + H_clock",
            caption: {
              hu: "Kitaev Feynman–Kitaev történet-állapota |η⟩ és óra-Hamiltonija: az unáris óra |1ᵗ0^{T−t}⟩ kódolással minden egyes feltétel 5-lokális büntetőtaggá írható, így H|η⟩ = 0 pontosan az elfogadó számítási történetre teljesül!",
              en: "Kitaev's Feynman–Kitaev history state |η⟩ and clock Hamiltonian: encoding the clock in unary |1ᵗ0^{T−t}⟩ makes every initialization, gate-propagation, and output check a 5-local penalty term whose zero-energy ground state is the valid accepting history!",
              zh: "Kitaev 历史态 |η⟩ 与时钟哈密顿量：采用一元时钟编码 |1ᵗ0^{T−t}⟩ 后，初态、门演化传播与输出检验均可写成 5-局部惩罚项，仅当存在被接受的量子计算历史时基态能量趋近于 0！",
              de: "Kitaevs History State |η⟩ und Uhr-Hamiltonian: Mit unärer Uhrkodierung |1ᵗ0^{T−t}⟩ wird jede Initialisierungs-, Gatter- und Ausgabebedingung zu einem 5-lokalen Strafterm."
            }
          },
          {
            type: "callout", variant: "concept",
            customTitle: { hu: "Interaktív Bizonyítások (QIP = PSPACE) és a Kvantum PCP Sejtés", en: "Interactive Proofs (QIP = PSPACE) & the Quantum PCP Conjecture", zh: "交互式证明（QIP = PSPACE）与量子 PCP 猜想", de: "Interaktive Beweise (QIP = PSPACE) & die Quanten-PCP-Vermutung" },
            content: {
              hu: `<p>Mi történik, ha Arthur és Merlin <em>több körben</em> cserélhetnek kvantumüzeneteket? Ezt írja le a <strong>QIP</strong> osztály. Meglepő módon Kitaev–Watrous megmutatta, hogy minden polinomiális körös kvantum-interaktív protokoll <strong>3 körre</strong> tömöríthető (QIP = QIP(3)), majd Jain–Ji–Upadhyay–Watrous (2010) SDP-algoritmussal igazolta: <strong>QIP = IP = PSPACE</strong>! A kvantumüzenetek tehát nem adnak több erőt a PSPACE-nél (ellentétben a két összefonódott bizonyítóval működő MIP* = RE megdöbbentő eredményével!).</p>
                   <p>Az egyik legnagyobb nyitott kérdés a <strong>Kvantum PCP Sejtés</strong>: vajon a k-Local Hamiltonian probléma QMA-nehéz marad-e akkor is, ha az energiarés nem 1/poly(n), hanem állandó (Ω(m), a tagok számával arányos)? Ez közvetlenül kapcsolódik ahhoz, hogy létezhet-e makroszkopikus összefonódás „szobahőmérsékleten” (NLTS tétel, amelyet 2022-ben Anshu–Breuckmann–Nirkhe már bizonyított!).</p>`,
              en: `<p>What if Arthur and Merlin exchange <em>multiple rounds</em> of quantum messages (<strong>QIP</strong>)? Kitaev & Watrous proved every polynomial-round quantum interactive proof collapses to <strong>3 messages</strong> (QIP = QIP(3)), and Jain–Ji–Upadhyay–Watrous (2010) proved via semidefinite programming that <strong>QIP = IP = PSPACE</strong>! (By contrast, allowing <em>two entangled provers</em> leaps all the way to undecidable problems: <strong>MIP* = RE</strong>!)</p>
                   <p>A premier open problem is the <strong>Quantum PCP Conjecture</strong>: does k-Local Hamiltonian stay QMA-hard when the promise gap scales linearly with the number of local terms (constant relative error)? A major milestone—the <em>No Low-Energy Trivial States (NLTS)</em> theorem—was proven in 2022 using quantum LDPC codes.</p>`,
              zh: `<p>若 Arthur 与 Merlin 可进行<em>多轮</em>量子消息交互（<strong>QIP</strong>），结果如何？Kitaev–Watrous 证明任何多项式轮交互都可压缩为 <strong>3 轮</strong>（QIP = QIP(3)），而 Jain–Ji–Upadhyay–Watrous（2010）借助半定规划证明了 <strong>QIP = IP = PSPACE</strong>！（相反，若允许两个共享纠缠的证明者，<strong>MIP* = RE</strong> 甚至涵盖停机问题！）</p>
                   <p>当代最核心的开放问题之一是<strong>量子 PCP 猜想</strong>：当能隙与局域项数成线性比例（常数相对误差）时，k-局部哈密顿量是否仍为 QMA 难？其重要必要条件 NLTS 定理已于 2022 年借助量子 LDPC 码获证。</p>`,
              de: `<p>Tauschen Arthur und Merlin <em>mehrere Runden</em> Quantennachrichten aus (<strong>QIP</strong>), kollabiert jedes Protokoll auf <strong>3 Runden</strong> (QIP = QIP(3)), und Jain–Ji–Upadhyay–Watrous (2010) bewiesen mittels SDP: <strong>QIP = IP = PSPACE</strong>! (Mit zwei verschränkten Beweisern springt <strong>MIP* = RE</strong> hingegen bis zu unentscheidbaren Problemen.)</p>
                   <p>Eine der größten offenen Fragen ist die <strong>Quanten-PCP-Vermutung</strong>: Bleibt k-Local Hamiltonian QMA-schwer bei konstantem relativen Energiegap? Der zentrale Meilenstein NLTS wurde 2022 über Quanten-LDPC-Codes bewiesen.</p>`
            }
          },
          { type: "simulator", simId: "complexityKitaevLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: QUANTUM ENCODINGS, COMMUNICATION COMPLEXITY & NON-LOCALITY
  // =========================================================================
  {
    id: "ch9", num: "09", part: "p4", tagColor: "sky",
    sourceBadge: { hu: "Holevo, QRAC, Kommunikáció & Bell/CHSH", en: "Holevo, QRAC, Communication & Bell/CHSH", zh: "Holevo 界、通信复杂度与 Bell/CHSH 非局域性", de: "Holevo, QRAC, Kommunikation & Bell/CHSH" },
    shortTitle: { hu: "9. Kvantuminformáció & Non-Lokalitás", en: "9. Quantum Info & Non-Locality", zh: "9. 量子编码、通信与非局域性", de: "9. Quanteninfo & Nichtlokalität" },
    title: {
      hu: "9. fejezet — Kvantumkódolások, Kommunikációs Komplexitás és Non-Lokalitás (CHSH & Mágikus Négyzet)",
      en: "Chapter 9 — Quantum Encodings, Communication Complexity & Non-Locality (CHSH & Magic Square)",
      zh: "第 9 章 — 量子编码、通信复杂度与非局域性（CHSH 与魔方博弈）",
      de: "Kapitel 9 — Quantenkodierungen, Kommunikationskomplexität & Nichtlokalität (CHSH)"
    },
    lead: {
      hu: "Hány klasszikus bitet lehet elrejteni m qubitben? Miért szab szigorú határt Holevo tétele, hogyan gyorsítja fel a kvantum-ujjlenyomat (SWAP-teszt) a kommunikációt exponenciálisan, és hogyan dönti meg a CHSH-játék és a Mermin–Peres Mágikus Négyzet a lokális rejtett változókat?",
      en: "How many classical bits can live inside m qubits? Why does Holevo's bound forbid exponential compression, how do Quantum Fingerprinting and the SWAP-test yield exponential communication savings, and how do CHSH and the Mermin–Peres Magic Square refute local realism?",
      zh: "m 个量子比特究竟能携带多少经典信息？为何 Holevo 界禁止指数压缩？量子指纹（SWAP 测试）如何带来指数级通信省流？CHSH 与 Mermin–Peres 魔方博弈又如何证伪局域隐变量理论？",
      de: "Wie viele klassische Bits passen in m Qubits? Warum verbietet Holevos Schranke exponentielle Kompression, wie spart Quantum Fingerprinting exponentiell Kommunikation, und wie widerlegen CHSH & das Magische Quadrat den lokalen Realismus?"
    },
    sections: [
      {
        id: "ch9-s1", num: "9.1",
        title: {
          hu: "Kevert Állapotok (ρ), Holevo-tétel, QRAC és Klasszikus 2-LDC Alsó Korlát",
          en: "Mixed States (ρ), Holevo's Bound, QRAC & Quantum Proofs of Classical Bounds",
          zh: "混合态密度矩阵 ρ、Holevo 界、QRAC 与经典下界的量子证明",
          de: "Gemischte Zustände (ρ), Holevo-Schranke, QRAC & Quantenbeweise"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Egy m-qubites tiszta állapot 2ᵐ komplex amplitúdóból áll — mégis hamis az a mítosz, hogy „m qubitben exponenciálisan sok bitet lehet tárolni és kiolvasni”. A valószínűségi keverékeket leíró <span class="q-term">sűrűségmátrix</span> (ρ = ∑ p_i |ψ_i⟩⟨ψ_i|, ahol ρ ≽ 0 és Tr(ρ) = 1) és a Neumann-entrópia S(ρ) = −Tr(ρ log ρ) segítségével bizonyítható <strong>Holevo tétele</strong>: m qubit átvitelével (előzetes összefonódás nélkül) legfeljebb m bitnyi kölcsönös információ továbbítható megbízhatóan!</p>
                   <p>Mi van, ha nem az <em>egész</em> n-bites x szót, hanem csak <em>egyetlen tetszőleges</em> x_i bitet akarunk p > 1/2 eséllyel visszanyerni (<span class="q-term">Quantum Random Access Code, QRAC</span>)? Például 2 bitet bele lehet kódolni 1 qubitbe 85,36%-os (cos²(π/8)) visszanyeréssel! Mégis, Nayak tétele szerint m ≥ (1 − H(p))n. Meglepő alkalmazás (Kerenidis–de Wolf): ebből a kvantum-információelméleti korlátból elegáns <em>tisztán klasszikus</em> tétel következik: minden klasszikus 2-lekérdezéses lokálisan dekódolható kód (2-LDC) hossza szükségszerűen exponenciális, N ≥ 2<sup>Ω(n)</sup>!</p>`,
              en: `<p>An m-qubit pure state has 2ᵐ complex amplitudes—yet it is a myth that m qubits can store and transmit exponentially many bits. Formalizing statistical mixtures via the <span class="q-term">density matrix</span> ρ = ∑ p_i |ψ_i⟩⟨ψ_i| (ρ ≽ 0, Tr(ρ) = 1) and von Neumann entropy S(ρ) = −Tr(ρ log ρ), <strong>Holevo's theorem</strong> proves that transmitting m unentangled qubits conveys at most m bits of classical mutual information.</p>
                   <p>What if we only need to recover <em>any single chosen bit</em> x_i with probability p > 1/2 (<span class="q-term">Quantum Random Access Code, QRAC</span>)? Remarkably, 2 bits fit in 1 qubit with cos²(π/8) ≈ 85.36% recovery—yet Nayak's bound forces m ≥ (1 − H(p))n. In a celebrated twist (Kerenidis–de Wolf), this quantum bound yields an exponential lower bound for a <em>purely classical</em> object: any classical 2-query Locally Decodable Code (2-LDC) must have length N ≥ 2<sup>Ω(n)</sup>!</p>`,
              zh: `<p>m 个量子比特虽然拥有 2ᵐ 个复振幅，但“m 量子比特可存取指数比特信息”纯属误解。借助描述统计混合的<span class="q-term">密度矩阵</span> ρ = ∑ p_i |ψ_i⟩⟨ψ_i|（半正定且 Tr(ρ)=1）与冯·诺依曼熵 S(ρ)=−Tr(ρ log ρ)，<strong>Holevo 定理</strong>严格证明：无预共享纠缠时，发送 m 个量子比特最多可靠传输 m 比特经典互信息。</p>
                   <p>若仅需以概率 p > 1/2 随机读取<em>任意单个</em>比特 x_i（<span class="q-term">量子随机存取码 QRAC</span>），1 个量子比特确实可以 85.36%（cos²(π/8)）成功率编码 2 比特，但 Nayak 定理依然限定 m ≥ (1 − H(p))n。令人惊叹的是，该量子信息下界直接推导出一个<em>纯经典</em>难题的指数下界：任何经典 2-查询局部可解码码（2-LDC）码长必满足 N ≥ 2<sup>Ω(n)</sup>！</p>`,
              de: `<p>Ein m-Qubit-Zustand hat 2ᵐ Amplituden — dennoch beweist <strong>Holevos Theorem</strong> mithilfe der <span class="q-term">Dichtematrix</span> ρ = ∑ p_i |ψ_i⟩⟨ψ_i| (ρ ≽ 0, Tr(ρ)=1): Ohne Vorab-Verschränkung übertragen m Qubits höchstens m klassische Bits an Information.</p>
                   <p>Will man nur ein <em>beliebiges einzelnes</em> Bit x_i mit Wahrscheinlichkeit p > 1/2 auslesen (<span class="q-term">QRAC</span>), passen 2 Bits mit 85,36% (cos²(π/8)) in 1 Qubit, doch Nayaks Schranke erzwingt m ≥ (1 − H(p))n. Überraschend folgt daraus eine exponentielle Schranke für rein <em>klassische</em> 2-Query-LDCs: N ≥ 2<sup>Ω(n)</sup>!</p>`
            }
          },
          {
            type: "formula",
            formula: "Holevo: I(X:M) ≤ S(ρ) − ∑_x p_x S(ρ_x) ≤ m     |     SWAP-Test:  Pr[output = 0] = ½ + ½ |⟨ψ|φ⟩|²",
            caption: {
              hu: "Balra: Holevo információkorlátja (m qubit ≤ m klasszikus bit). Jobbra: a SWAP-teszt egyetlen ancilla-qubittel megméri két ismeretlen kvantumállapot belső szorzatának négyzetét — ez a Kvantum-ujjlenyomat motorja!",
              en: "Left: Holevo's bound limits accessible classical information to m bits. Right: the SWAP-test estimates |⟨ψ|φ⟩|² using one ancilla qubit—powering exponential savings in Quantum Fingerprinting!",
              zh: "左：Holevo 信息上界；右：SWAP 测试仅用 1 个辅助比特即可估计两个未知量子态的内积平方 |⟨ψ|φ⟩|²，是量子指纹的核心引擎。",
              de: "Links: Holevos Informationsschranke. Rechts: Der SWAP-Test schätzt |⟨ψ|φ⟩|² mit einem Ancilla-Qubit — Grundlage für Quantum Fingerprinting."
            }
          }
        ]
      },
      {
        id: "ch9-s2", num: "9.2",
        title: {
          hu: "Kvantum Kommunikációs Komplexitás (Disjointness, Fingerprinting) & Non-Lokalitás (CHSH, Mágikus Négyzet)",
          en: "Quantum Communication Complexity (Disjointness, Fingerprinting) & Non-Locality (CHSH, Magic Square)",
          zh: "量子通信复杂度（不相交、量子指纹）与非局域性（CHSH、魔方博弈）",
          de: "Quanten-Kommunikationskomplexität & Nichtlokalität (CHSH, Magisches Quadrat)"
        },
        blocks: [
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="bold">QUANTUM FINGERPRINTING (SWAP TEST)  &amp;  CHSH NON-LOCALITY GAME</text>
              <rect x="16" y="36" width="352" height="148" rx="12" fill="#0d172a" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="192" y="57" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11.5" font-weight="bold">SWAP Test (O(log n) vs Ω(√n) SMP)</text>
              <line x1="36" y1="84" x2="310" y2="84" stroke="#94a3b8" stroke-width="1.7"/>
              <line x1="36" y1="120" x2="310" y2="120" stroke="#94a3b8" stroke-width="1.7"/>
              <line x1="36" y1="154" x2="310" y2="154" stroke="#94a3b8" stroke-width="1.7"/>
              <text x="26" y="88" fill="#cbd5e7" font-family="monospace" font-size="10">|0⟩</text>
              <text x="22" y="124" fill="#cbd5e7" font-family="monospace" font-size="10">|hₓ⟩</text>
              <text x="22" y="158" fill="#cbd5e7" font-family="monospace" font-size="10">|hᵧ⟩</text>
              <rect x="78" y="70" width="28" height="28" rx="5" fill="#13233b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="92" y="89" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">H</text>
              <circle cx="164" cy="84" r="5" fill="#a78bfa"/>
              <line x1="164" y1="84" x2="164" y2="154" stroke="#a78bfa" stroke-width="2"/>
              <text x="164" y="124" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="13" font-weight="bold">×</text>
              <text x="164" y="158" text-anchor="middle" fill="#a78bfa" font-family="monospace" font-size="13" font-weight="bold">×</text>
              <rect x="220" y="70" width="28" height="28" rx="5" fill="#13233b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="234" y="89" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="bold">H</text>
              <rect x="282" y="70" width="68" height="28" rx="5" fill="#121c33" stroke="#34d399" stroke-width="1.8"/>
              <text x="316" y="88" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="10.5">P(0)=½+½δ²</text>

              <rect x="390" y="36" width="354" height="148" rx="12" fill="#0d172a" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="567" y="57" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="11.5" font-weight="bold">CHSH Game: win iff a ⊕ b = x · y</text>
              <rect x="412" y="86" width="84" height="44" rx="8" fill="#13233b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="454" y="105" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="bold">Alice (x)</text>
              <text x="454" y="121" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">out: a</text>
              <rect x="638" y="86" width="84" height="44" rx="8" fill="#13233b" stroke="#34d399" stroke-width="1.8"/>
              <text x="680" y="105" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="bold">Bob (y)</text>
              <text x="680" y="121" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">out: b</text>
              <line x1="496" y1="108" x2="638" y2="108" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,4"/>
              <text x="567" y="99" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="bold">(|00⟩+|11⟩)/√2</text>
              <text x="567" y="152" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10.8">Classical ≤ 75.0%  |  Quantum = 85.36% (Tsirelson)</text>
              <text x="567" y="170" text-anchor="middle" fill="#fda4af" font-family="monospace" font-size="10">No communication allowed during the game!</text>
            </svg>`,
            caption: {
              hu: "9.1. ábra — Balra: a SWAP-teszt O(log n) qubites kvantum-ujjlenyomattal eldönti, egyenlő-e Alice és Bob n-bites sztringje (klasszikus SMP-ben Ω(√n) bit kell!). Jobbra: a CHSH-játék kommunikáció nélkül, pusztán EPR-párral 85,36%-ban nyer (klasszikusan max. 75%)!",
              en: "Fig. 9.1 — Left: the SWAP-test decides Equality in O(log n) qubits in the Simultaneous Message Passing (SMP) model (vs. classical Ω(√n)). Right: the CHSH non-local game wins 85.36% with one Bell pair vs. at most 75% classically!",
              zh: "图 9.1 — 左：在同步消息传递（SMP）模型中，SWAP 测试仅需 O(log n) 量子比特即可判定相等（经典需 Ω(√n)）。右：无通信条件下，CHSH 博弈借由 EPR 对胜率达 85.36%（经典上限 75%）。",
              de: "Abb. 9.1 — Links: Der SWAP-Test entscheidet Gleichheit im SMP-Modell mit O(log n) Qubits (klassisch Ω(√n)). Rechts: Das CHSH-Spiel gewinnt mit einem EPR-Paar zu 85,36% statt maximal 75%."
            }
          },
          {
            type: "table",
            headers: {
              hu: ["Kommunikációs / Non-Lokális Feladat", "Klasszikus Korlát", "Kvantum Teljesítmény", "Mechanizmus"],
              en: ["Communication / Non-Local Task", "Classical Bound", "Quantum Bound", "Key Mechanism"],
              zh: ["通信 / 非局域任务", "经典界", "量子界", "核心机制"],
              de: ["Kommunikations- / Nichtlokales Problem", "Klassische Schranke", "Quanten-Schranke", "Mechanismus"]
            },
            rows: {
              hu: [
                ["Disjointness (Halmaz-diszjunktság)", "Θ(n) bit (véletlenített)", "Θ(√n) qubit (optimális)", "Elosztott Grover / Amplitude Amplification"],
                ["Equality (SMP, közös véletlen nélkül)", "Θ(√n) bit", "O(log n) qubit (exponenciális!)", "Hibajavító kód + Kvantum-ujjlenyomat + SWAP-teszt"],
                ["CHSH Non-Lokális Játék (a⊕b = x·y)", "Max. 3/4 = 75,00%", "cos²(π/8) ≈ 85,36% (Tsirelson)", "1 EPR-pár + elforgatott mérési bázisok"],
                ["Mermin–Peres Mágikus Négyzet (3×3)", "Max. 8/9 ≈ 88,89%", "100% (pszeudotelepátia!)", "2 szingulett pár + kommutáló 2-qubites Pauli-mérések"]
              ],
              en: [
                ["Set Disjointness", "Θ(n) bits (randomized)", "Θ(√n) qubits (optimal)", "Distributed Grover / Amplitude Amplification"],
                ["Equality (SMP, no shared randomness)", "Θ(√n) bits", "O(log n) qubits (exponential!)", "Error-correcting code + Quantum Fingerprint + SWAP-test"],
                ["CHSH Non-Local Game (a⊕b = x·y)", "At most 3/4 = 75.00%", "cos²(π/8) ≈ 85.36% (Tsirelson)", "1 Bell pair + rotated measurement bases"],
                ["Mermin–Peres Magic Square (3×3)", "At most 8/9 ≈ 88.89%", "100% (pseudo-telepathy!)", "2 singlet pairs + commuting 2-qubit Pauli observables"]
              ],
              zh: [
                ["集合不相交（Disjointness）", "Θ(n) 比特（随机化）", "Θ(√n) 量子比特（最优）", "分布式 Grover / 振幅放大"],
                ["相等性（SMP，无共享随机）", "Θ(√n) 比特", "O(log n) 量子比特（指数优势）", "纠错码 + 量子指纹 + SWAP 测试"],
                ["CHSH 非局域博弈（a⊕b = x·y）", "最高 3/4 = 75.00%", "cos²(π/8) ≈ 85.36%（Tsirelson 界）", "1 对贝尔态 + 旋转测量基"],
                ["Mermin–Peres 魔方博弈（3×3）", "最高 8/9 ≈ 88.89%", "100%（量子伪心灵感应）", "2 对单态 + 对易双比特 Pauli 观测量"]
              ],
              de: [
                ["Disjointness (Mengendisjunktheit)", "Θ(n) Bits (randomisiert)", "Θ(√n) Qubits (optimal)", "Verteiltes Grover / Amplitudenverstärkung"],
                ["Equality (SMP ohne gemeinsame Zufallsbits)", "Θ(√n) Bits", "O(log n) Qubits (exponentiell!)", "Fehlerkorrekturcode + Quanten-Fingerabdruck + SWAP-Test"],
                ["CHSH-Spiel (a⊕b = x·y)", "Maximal 3/4 = 75,00%", "cos²(π/8) ≈ 85,36% (Tsirelson)", "1 EPR-Paar + gedrehte Messbasen"],
                ["Mermin–Peres Magisches Quadrat (3×3)", "Maximal 8/9 ≈ 88,89%", "100% (Pseudotelepathie!)", "2 Singulett-Paare + kommutierende Pauli-Observablen"]
              ]
            }
          },
          { type: "simulator", simId: "chshMagicLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: QUANTUM CRYPTOGRAPHY & QUANTUM MACHINE LEARNING
  // =========================================================================
  {
    id: "ch10", num: "10", part: "p4", tagColor: "amber",
    sourceBadge: { hu: "BB84 QKD, Schmidt-felbontás & Kvantum Gépi Tanulás", en: "BB84 QKD, Schmidt Decomposition & Quantum Machine Learning", zh: "BB84 量子密钥分发、Schmidt 分解与量子机器学习", de: "BB84 QKD, Schmidt-Zerlegung & Quanten-ML" },
    shortTitle: { hu: "10. Kvantumkriptográfia & QML", en: "10. Quantum Crypto & QML", zh: "10. 量子密码与量子机器学习", de: "10. Quantenkrypto & QML" },
    title: {
      hu: "10. fejezet — Kvantumkriptográfia (BB84, QKD) és Kvantum Gépi Tanulás (PAC, VQE, Dekvantálás)",
      en: "Chapter 10 — Quantum Cryptography (BB84, QKD) & Quantum Machine Learning (PAC, VQE, Dequantization)",
      zh: "第 10 章 — 量子密码学（BB84、QKD）与量子机器学习（PAC、VQE 与去量子化）",
      de: "Kapitel 10 — Quantenkryptographie (BB84, QKD) & Quanten-Maschinelles Lernen (PAC, VQE)"
    },
    lead: {
      hu: "Hogyan cserél két fél fizikailag lehallgathatatlan titkos kulcsot a BB84 protokollal, és miért lehetetlen mégis a tökéletes kvantum bit-elköteleződés? A fejezet második felében tisztán látjuk, hol ad valódi előnyt a kvantum gépi tanulás (QML), és hol rontotta el a hype-ot a dekvantálás!",
      en: "How does BB84 turn quantum measurement disturbance into provably secure key distribution, yet why is perfect quantum bit commitment impossible? In the second half we separate rigorous Quantum Machine Learning (QML) speedups from hype and Tang's dequantization.",
      zh: "BB84 如何把量子测量扰动转化为信息论安全的密钥分发？为何完美量子比特承诺仍不可能？下半章我们严谨区分量子机器学习（QML）的真实优势、PAC 样本复杂度与 Tang 的经典去量子化。",
      de: "Wie macht BB84 die Messstörung zu beweisbar sicherem Schlüsselaustausch, während perfektes Quanten-Bit-Commitment unmöglich bleibt? Im zweiten Teil trennen wir echte QML-Vorteile von Hype und Dequantisierung."
    },
    sections: [
      {
        id: "ch10-s1", num: "10.1",
        title: {
          hu: "Posztkvantum Kriptográfia vs. BB84 QKD & a Bit-Elköteleződés Lehetetlensége",
          en: "Post-Quantum Crypto vs. BB84 QKD & Impossibility of Quantum Bit Commitment",
          zh: "后量子密码 vs. BB84 量子密钥分发与量子比特承诺不可能性",
          de: "Post-Quanten-Krypto vs. BB84 QKD & Unmöglichkeit von Bit Commitment"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Két teljesen különböző területet szoktak összekeverni: a <strong>Posztkvantum Kriptográfia (PQC)</strong> tisztán <em>klasszikus</em> algoritmusokat tervez (pl. rácsalapú LWE / ML-KEM), amelyek várhatóan ellenállnak Shor algoritmusának; ezzel szemben a <span class="q-term">Kvantumkriptográfia (QKD)</span> kvantumcsatornán küld fotonokat, és a kvantummechanika törvényeire (klónozási tilalom, mérési zavarás) alapozza a biztonságot.</p>
                   <p>A <strong>BB84 protokollban</strong> (Bennett–Brassard, 1984) Alice minden bitet véletlenszerűen a standard { |0⟩, |1⟩ } vagy a Hadamard { |+⟩, |−⟩ } bázisban kódol. Ha Éva lehallgatja a csatornát és nem ismeri Alice bázisát, minden olyan foton, amelyet rossz bázisban mér, <strong>50%-os hibát</strong> hagy maga után (azaz 25%-os átlagos QBER-t a bázis-egyező biteken)! Így Alice és Bob nyilvános mintavétellel lebuktatja a lehallgatót.</p>`,
              en: `<p>Two distinct fields are often conflated: <strong>Post-Quantum Cryptography (PQC)</strong> builds purely <em>classical</em> protocols (such as lattice-based LWE / ML-KEM) conjectured to resist Shor's algorithm, whereas <span class="q-term">Quantum Key Distribution (QKD)</span> sends quantum states and bases security on physics (no-cloning and information-vs-disturbance).</p>
                   <p>In <strong>BB84</strong> (Bennett–Brassard, 1984), Alice encodes each random bit in either the computational { |0⟩, |1⟩ } or Hadamard { |+⟩, |−⟩ } basis. An eavesdropper (Eve) who intercepts and resends without knowing the basis guesses wrong half the time—inducing a <strong>25% Quantum Bit Error Rate (QBER)</strong> on the sifted key! By sacrificing a random test subset, Alice and Bob immediately detect tampering.</p>`,
              zh: `<p>人们常混淆两个截然不同的领域：<strong>后量子密码（PQC）</strong>设计<em>纯经典</em>算法（如基于格的 LWE / ML-KEM）以抵御 Shor 算法；而<span class="q-term">量子密钥分发（QKD）</span>通过量子信道发送光子，将安全性建立在不可克隆与测量扰动等物理定律之上。</p>
                   <p>在 <strong>BB84 协议</strong>（1984）中，Alice 随机在计算基 {|0⟩,|1⟩} 或 Hadamard 基 {|+⟩,|−⟩} 中编码每个比特。若窃听者 Eve 在不知情的情况下截获重发，选错基时会破坏叠加态，在双方基一致的筛选密钥上留下高达 <strong>25% 的误码率（QBER）</strong>，抽样比对即可当场识破！</p>`,
              de: `<p>Oft werden zwei Bereiche verwechselt: <strong>Post-Quanten-Kryptographie (PQC)</strong> entwickelt rein <em>klassische</em> Verfahren (z. B. gitterbasiertes LWE), die Shor widerstehen sollen; <span class="q-term">Quantenkryptographie (QKD)</span> nutzt Quantenzustände und die Messstörung der Physik.</p>
                   <p>Im <strong>BB84-Protokoll</strong> (1984) kodiert Alice jedes Bit zufällig in {|0⟩,|1⟩} oder {|+⟩,|−⟩}. Fängt Eve Photonen ohne Basiskenntnis ab, hinterlässt sie im Mittel <strong>25% Quanten-Bitfehlerrate (QBER)</strong> — durch öffentliche Stichproben fliegt jeder Lauschangriff auf!</p>`
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="bold">BB84 POLARIZATION BASES  &amp;  HYBRID VQA / QML TRAINING LOOP</text>
              <rect x="16" y="36" width="352" height="140" rx="12" fill="#0d172a" stroke="#f59e0b" stroke-width="1.8"/>
              <text x="192" y="56" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="11.5" font-weight="bold">BB84 Four Non-Orthogonal States</text>
              <line x1="106" y1="74" x2="106" y2="146" stroke="#38bdf8" stroke-width="2.2"/>
              <line x1="70" y1="110" x2="142" y2="110" stroke="#38bdf8" stroke-width="2.2"/>
              <text x="106" y="69" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="10.5">|0⟩ (0)</text>
              <text x="148" y="114" fill="#7dd3fc" font-family="monospace" font-size="10.5">|1⟩ (1)</text>
              <text x="106" y="164" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">Z-basis (+)</text>

              <line x1="234" y1="142" x2="306" y2="70" stroke="#a78bfa" stroke-width="2.2"/>
              <line x1="234" y1="70" x2="306" y2="142" stroke="#a78bfa" stroke-width="2.2"/>
              <text x="316" y="74" fill="#c4b5fd" font-family="monospace" font-size="10.5">|+⟩ (0)</text>
              <text x="316" y="146" fill="#c4b5fd" font-family="monospace" font-size="10.5">|−⟩ (1)</text>
              <text x="270" y="164" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">X-basis (×)</text>

              <rect x="390" y="36" width="354" height="140" rx="12" fill="#0d172a" stroke="#34d399" stroke-width="1.8"/>
              <text x="567" y="56" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11.5" font-weight="bold">Variational Quantum Loop (VQE / QAOA)</text>
              <rect x="412" y="76" width="124" height="50" rx="8" fill="#13233b" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="474" y="98" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="bold">Quantum Circuit</text>
              <text x="474" y="115" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">|ψ(θ)⟩ → ⟨H⟩</text>
              <rect x="600" y="76" width="124" height="50" rx="8" fill="#13233b" stroke="#34d399" stroke-width="1.8"/>
              <text x="662" y="98" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="bold">Classical Opt</text>
              <text x="662" y="115" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">θ ← θ − η∇E</text>
              <line x1="536" y1="92" x2="594" y2="92" stroke="#38bdf8" stroke-width="1.8"/><polygon points="594,88 601,92 594,96" fill="#38bdf8"/>
              <line x1="600" y1="112" x2="542" y2="112" stroke="#34d399" stroke-width="1.8"/><polygon points="542,108 535,112 542,116" fill="#34d399"/>
              <text x="567" y="156" text-anchor="middle" fill="#fda4af" font-family="monospace" font-size="10">Watch out for Barren Plateaus &amp; QRAM assumptions!</text>
            </svg>`,
            caption: {
              hu: "10.1. ábra — Balra: a BB84 négy nem-ortogonális állapota (Z és X bázis). Jobbra: a hibrid kvantum–klasszikus variációs tanulóhurok (VQE/QAOA), amely rövid NISQ-áramkörökön fut, de a sík költségtájak (barren plateaus) komoly kihívást jelentenek.",
              en: "Fig. 10.1 — Left: BB84's four non-orthogonal states across the Z and X bases. Right: the hybrid variational QML loop (VQE/QAOA), viable on noisy hardware yet challenged by barren plateaus.",
              zh: "图 10.1 — 左：BB84 在 Z 基与 X 基下的四个非正交量子态。右：混合变分量子循环（VQE/QAOA），适合含噪硬件但面临贫瘠高原（Barren Plateaus）挑战。",
              de: "Abb. 10.1 — Links: Die vier nicht-orthogonalen BB84-Zustände. Rechts: Die hybride Variationsschleife (VQE/QAOA), anfällig für Barren Plateaus."
            }
          },
          {
            type: "callout", variant: "warning",
            customTitle: { hu: "Miért lehetetlen a tökéletes kvantum bit-elköteleződés? (Mayers–Lo–Chau)", en: "Why Perfect Quantum Bit Commitment Is Impossible (Mayers–Lo–Chau)", zh: "为何完美量子比特承诺不可能？（Mayers–Lo–Chau 定理）", de: "Warum perfektes Quanten-Bit-Commitment unmöglich ist" },
            content: {
              hu: `<p>Bár a QKD működik, a két egymásban nem bízó fél közötti <strong>tökéletes, feltétel nélkül biztonságos kvantum bit-elköteleződés lehetetlen</strong>! A bizonyítás kulcsa a <strong>Schmidt-felbontás</strong>: ha Alice megtartja a tisztítást (purification) a saját regiszterében, és a rejtés (hiding) miatt Bob redukált sűrűségmátrixa megegyezik b = 0 és b = 1 esetén (Tr_A(|ψ₀⟩⟨ψ₀|) = Tr_A(|ψ₁⟩⟨ψ₁|)), akkor <em>mindig</em> létezik egy csak Alice oldalán végrehajtott unitér U_A ⊗ I művelet, amellyel Alice utólag átválthatja |ψ₀⟩-t |ψ₁⟩-re anélkül, hogy Bob észrevenné!</p>`,
              en: `<p>While QKD succeeds, <strong>unconditionally secure quantum bit commitment is impossible</strong>! By the <strong>Schmidt decomposition</strong>, if Alice purifies her messages and perfect hiding forces Bob's reduced density matrices to match for b = 0 and b = 1 (Tr_A(|ψ₀⟩⟨ψ₀|) = Tr_A(|ψ₁⟩⟨ψ₁|)), then there <em>always</em> exists a local unitary U_A ⊗ I on Alice's side that rotates |ψ₀⟩ directly into |ψ₁⟩—letting her cheat at reveal time!</p>`,
              zh: `<p>尽管 QKD 可以实现无条件安全，但<strong>无条件安全的量子比特承诺是不可能的</strong>！依据<strong>Schmidt 分解</strong>，只要 Alice 保持纯化态且完美隐藏要求 Bob 侧的约化密度矩阵相等（Tr_A(|ψ₀⟩⟨ψ₀|) = Tr_A(|ψ₁⟩⟨ψ₁|)），就<em>必然</em>存在仅作用于 Alice 侧的局域酉算子 U_A ⊗ I，使她能在揭晓阶段把 0 偷偷变成 1！</p>`,
              de: `<p>Trotz QKD ist <strong>bedingungslos sicheres Quanten-Bit-Commitment unmöglich</strong>! Nach der <strong>Schmidt-Zerlegung</strong> existiert bei identischen reduzierten Dichtematrizen für Bob (Tr_A(|ψ₀⟩⟨ψ₀|) = Tr_A(|ψ₁⟩⟨ψ₁|)) stets eine lokale Unitärtransformation U_A ⊗ I auf Alices Seite, mit der sie nachträglich von 0 auf 1 umschalten kann!</p>`
            }
          },
          { type: "simulator", simId: "bb84Lab" }
        ]
      },
      {
        id: "ch10-s2", num: "10.2",
        title: {
          hu: "Kvantum Gépi Tanulás (QML): Kvantum PAC-Tanulás, QPCA & Tang Dekvantálása",
          en: "Quantum Machine Learning (QML): Quantum PAC Learning, QPCA & Tang's Dequantization",
          zh: "量子机器学习（QML）：量子 PAC 学习、QPCA 与 Tang 去量子化",
          de: "Quanten-ML (QML): Quanten-PAC-Lernen, QPCA & Tangs Dequantisierung"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>A <span class="q-term">Kvantum Gépi Tanulás (QML)</span> négy nagy pillérre bontható — és kritikus fontosságú megkülönböztetni a szigorúan bizonyított eredményeket a marketing-hype-tól:</p>
                   <ul>
                     <li><strong>Kvantum PAC-tanulás (Valiant-modell kvantumpéldákkal):</strong> Egy kvantumpélda ∑_x √D(x) |x, c(x)⟩ szuperpozíció. <em>Egyenletes eloszlás (D = uniform) alatt</em> a Fourier-mintavételezés óriási előnyt ad (pl. lineáris függvények 1 példából, DNF-formulák polinomiális időben). Azonban <em>tetszőleges ismeretlen D eloszlás esetén</em> (Arunachalam–de Wolf) a kvantum és klasszikus mintakomplexitás egyaránt <strong>Θ(d/ε)</strong> a VC-dimenzióban — itt nincs exponenciális minta-megtakarítás!</li>
                     <li><strong>Aaronson-féle PAC állapottanulás:</strong> Egy ismeretlen n-qubites ρ állapot 2²ⁿ paraméterrel bír, mégis elég <strong>O(n)</strong> másolat ahhoz, hogy egy mérés-eloszlás fölött pontosan megjósoljuk a várható értékeit!</li>
                     <li><strong>Kvantum PCA & ajánlórendszerek — Tang dekvantálása (2018):</strong> Számos korai „exponenciális QML gyorsítás” (pl. Kerenidis–Prakash ajánlórendszer) feltételezett egy <em>QRAM</em> adatszerkezetet. Ewin Tang megmutatta, hogy ha egy klasszikus algoritmus ugyanolyan minta- és lekérdezés-hozzáférést (<em>ℓ₂-norm sampling</em>) kap az adatmátrixhoz, akkor alacsony rangú mátrixokon <strong>polinomiális időben utoléri</strong> a kvantumalgoritmust! Így a valódi exponenciális QML-gyorsításokhoz különleges, nagy-rangú vagy eleve kvantumos adatokra (kvantum-érzékelők, kvantumkémia) van szükség.</li>
                   </ul>`,
              en: `<p><span class="q-term">Quantum Machine Learning (QML)</span> spans four distinct regimes—where separating rigorous theorems from hype is essential:</p>
                   <ul>
                     <li><strong>Quantum PAC Learning:</strong> Given quantum examples ∑_x √D(x)|x, c(x)⟩, <em>uniform-distribution</em> learning enjoys dramatic Fourier-sampling speedups (learning parities or DNF formulas efficiently). Yet under <em>arbitrary unknown distributions D</em> (Arunachalam–de Wolf), quantum and classical sample complexity both scale as <strong>Θ(d/ε)</strong> in VC-dimension d—no asymptotic sample-count advantage!</li>
                     <li><strong>Aaronson's PAC State Learning:</strong> Although an n-qubit density matrix ρ has 4ⁿ − 1 parameters, only <strong>O(n)</strong> copies suffice to predict expectation values of most measurements drawn from any distribution!</li>
                     <li><strong>Quantum PCA, Recommender Systems & Tang's Dequantization (2018):</strong> Early "exponential QML speedups" assumed fast <em>QRAM</em> state preparation. Ewin Tang proved that granting a classical computer analogous <em>ℓ₂-norm sampling</em> access lets classical algorithms match quantum recommender systems and low-rank QPCA within polynomial factors! True exponential QML advantage therefore favors genuinely <em>quantum data</em> (quantum chemistry, sensors) or high-rank structured tasks.</li>
                   </ul>`,
              zh: `<p><span class="q-term">量子机器学习（QML）</span>涵盖四个核心方向，区分严格定理与商业炒作至关重要：</p>
                   <ul>
                     <li><strong>量子 PAC 学习：</strong>量子样本为叠加态 ∑_x √D(x)|x, c(x)⟩。在<em>均匀分布</em>下，傅里叶采样可高效学习线性函数与 DNF 公式；但在<em>任意未知分布 D</em> 下（Arunachalam–de Wolf），量子与经典样本复杂度均为 <strong>Θ(d/ε)</strong>（d 为 VC 维），并无指数级样本省流！</li>
                     <li><strong>Aaronson 量子态 PAC 学习：</strong>尽管 n 比特密度矩阵有 4ⁿ − 1 个参数，仅需 <strong>O(n)</strong> 份拷贝即可对分布上的多数测量准确预测期望值。</li>
                     <li><strong>QPCA 与 Tang 去量子化（2018）：</strong>许多早期“指数加速 QML”依赖 <em>QRAM</em> 假设；Ewin Tang 证明，若赋予经典算法等价的 <em>ℓ₂ 范数采样</em>访问权限，低秩推荐系统与 QPCA 均可被经典多项式时间算法“去量子化”！真正的指数优势更可能来自<em>原生态量子数据</em>或高秩结构化问题。</li>
                   </ul>`,
              de: `<p><span class="q-term">Quanten-Maschinelles Lernen (QML)</span> umfasst vier Bereiche, in denen strenge Theorie von Hype getrennt werden muss:</p>
                   <ul>
                     <li><strong>Quanten-PAC-Lernen:</strong> Unter <em>Gleichverteilung</em> liefert Fourier-Sampling enorme Vorteile (Paritäten, DNF). Unter <em>beliebigen Verteilungen D</em> gilt jedoch (Arunachalam–de Wolf) klassisch wie quantenmechanisch <strong>Θ(d/ε)</strong> in der VC-Dimension d!</li>
                     <li><strong>Aaronsons Zustands-Lernen:</strong> Trotz 4ⁿ−1 Parametern genügen <strong>O(n)</strong> Kopien von ρ, um Erwartungswerte fast aller Messungen einer Verteilung korrekt vorherzusagen.</li>
                     <li><strong>QPCA & Tangs Dequantisierung (2018):</strong> Viele frühe „exponentielle QML-Beschleunigungen“ nutzten QRAM-Annahmen. Ewin Tang zeigte, dass klassische Algorithmen mit analogem <em>ℓ₂-Norm-Sampling</em> Niedrigrang-Probleme polynomiell nachbilden — echte exponentielle Vorteile erfordern eher genuin <em>quantenmechanische Daten</em>.</li>
                   </ul>`
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 11: STABILIZER STATES, CLIFFORD, MBQC & FAULT-TOLERANT QEC
  // =========================================================================
  {
    id: "ch11", num: "11", part: "p4", tagColor: "emerald",
    sourceBadge: { hu: "Gottesman–Knill, MBQC, Shor/Steane-kód & Küszöbtétel", en: "Gottesman–Knill, MBQC, Shor/Steane Codes & Threshold Theorem", zh: "Gottesman–Knill、MBQC、Shor/Steane 码与容错阈值定理", de: "Gottesman–Knill, MBQC, Shor/Steane-Codes & Schwellenwertsatz" },
    shortTitle: { hu: "11. Stabilizátorok, MBQC & Hibajavítás", en: "11. Stabilizers, MBQC & QEC", zh: "11. 稳定子、MBQC 与容错纠错", de: "11. Stabilisatoren, MBQC & QEC" },
    title: {
      hu: "11. fejezet — Stabilizátorok, Gottesman–Knill, Egyirányú Kvantumszámítás (MBQC) és Hibatűrő QEC",
      en: "Chapter 11 — Stabilizers, Gottesman–Knill, Measurement-Based QC (MBQC) & Fault-Tolerant QEC",
      zh: "第 11 章 — 稳定子形式、Gottesman–Knill、基于测量的量子计算（MBQC）与容错纠错",
      de: "Kapitel 11 — Stabilisatoren, Gottesman–Knill, Messbasierte QC (MBQC) & Fehlertolerante QEC"
    },
    lead: {
      hu: "A zárófejezet összeköti a kvantum-szimulálhatóság határát a valódi, zajos hardver megmentésével: miért szimulálható klasszikusan minden Clifford-áramkör, hogyan ad a T-kapu (mágikus állapot) teljes kvantumerőt, hogyan számolunk puszta mérésekkel (MBQC), és hogyan teszi lehetővé a Küszöbtétel a korlátlan hosszú, megbízható kvantumszámítást!",
      en: "Our final chapter bridges classical simulability and real noisy hardware: why Clifford circuits are classically efficient (Gottesman–Knill), how T-gates and magic states unlock universality, how Measurement-Based QC (MBQC) computes purely by adaptive measurements, and how the Fault-Tolerance Threshold Theorem enables arbitrarily long quantum computations.",
      zh: "终章串联经典可模拟性边界与真实含噪硬件的救赎：为何 Clifford 电路可经典高效模拟（Gottesman–Knill），T 门与魔术态如何解锁通用量子能力，单向测量量子计算（MBQC）如何仅靠自适应测量完成计算，以及容错阈值定理如何让任意长量子计算成为可能！",
      de: "Das Abschlusskapitel verbindet klassische Simulierbarkeit mit realer Quantenhardware: Gottesman–Knill für Clifford-Schaltkreise, T-Gatter & Magic States für Universalität, messbasiertes Rechnen (MBQC) und der Schwellenwertsatz der fehlertoleranten Quantenfehlerkorrektur."
    },
    sections: [
      {
        id: "ch11-s1", num: "11.1",
        title: {
          hu: "Pauli-csoport, Stabilizátorok, Gottesman–Knill Tétel & Egyirányú Kvantumszámítás (MBQC)",
          en: "Pauli Group, Stabilizers, Gottesman–Knill Theorem & Measurement-Based QC (MBQC)",
          zh: "Pauli 群、稳定子、Gottesman–Knill 定理与基于测量的量子计算（MBQC）",
          de: "Pauli-Gruppe, Stabilisatoren, Gottesman–Knill & Messbasiertes Rechnen (MBQC)"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Nem minden összefonódott kvantumállapotot nehéz klasszikusan szimulálni! Egy n-qubites <span class="q-term">stabilizátor-állapot</span> |ψ⟩ egyértelműen meghatározható n darab kommutáló Pauli-generátorral (G_i |ψ⟩ = +|ψ⟩), ami 2ⁿ amplitúdó helyett mindössze <strong>O(n²) bit</strong> (egy bináris szimplektikus tábla)! A <span class="q-term">Clifford-kapuk</span> { H, S, CNOT } a Pauli-operátorokat konjugálással ismét Pauli-operátorokba viszik (U P U† ∈ P_n), ezért a <strong>Gottesman–Knill-tétel</strong> szerint bármely Clifford-áramkör + Pauli-mérés <em>polinomiális időben szimulálható klasszikus számítógépen</em>!</p>
                   <p>Honnan jön tehát a kvantumelőny? A <strong>nem-Clifford T-kapuból</strong> (diag(1, e^{iπ/4})) vagy a hozzá tartozó <em>mágikus állapotokból</em> |T⟩ = T|+⟩! Egy t darab T-kaput tartalmazó áramkör klasszikus szimulációja stabilizátor-rang felbontással exponenciálisan nő t-ben (jelenleg ~2<sup>0.396t</sup> vagy ~2<sup>0.228t</sup>).</p>
                   <p>Egy meglepő alternatív modell az <strong>Egyirányú / Mérésalapú Kvantumszámítás (MBQC)</strong> (Raussendorf–Briegel): előre elkészítünk egy 2D összefonódott <em>klaszterállapotot</em> (|+⟩ qubitek CZ-kapukkal összekötve), majd a teljes számítást pusztán <strong>egyqubites adaptív mérésekkel</strong> (J(α) elforgatott bázisokon) végezzük el, ahol a korábbi mérési eredmények határozzák meg a későbbi mérési szögek előjelét!</p>`,
              en: `<p>Entanglement alone does not guarantee quantum hardness! An n-qubit <span class="q-term">stabilizer state</span> |ψ⟩ is uniquely specified by n commuting Pauli generators (G_i|ψ⟩ = +|ψ⟩), storing only <strong>O(n²) bits</strong> instead of 2ⁿ complex amplitudes. Because <span class="q-term">Clifford gates</span> {H, S, CNOT} map Paulis to Paulis under conjugation (U P U† ∈ P_n), the <strong>Gottesman–Knill theorem</strong> proves that any Clifford circuit with computational-basis measurements is <em>efficiently simulable on a classical computer</em>!</p>
                   <p>Quantum universality arises the moment we add a non-Clifford <strong>T-gate</strong> (diag(1, e^{iπ/4})) or inject <em>magic states</em> |T⟩ = T|+⟩. Classical stabilizer-rank simulators scale exponentially in the T-count t (~2<sup>0.396t</sup> or ~2<sup>0.228t</sup>).</p>
                   <p>In <strong>Measurement-Based Quantum Computation (MBQC)</strong> (Raussendorf–Briegel), we first prepare a universal 2D <em>cluster state</em> (|+⟩ qubits linked by CZ gates), and then run any quantum algorithm purely through <strong>adaptive single-qubit measurements</strong>—earlier random measurement bits classically steer later measurement angles!</p>`,
              zh: `<p>仅靠纠缠并不足以带来量子加速！n 比特<span class="q-term">稳定子态</span> |ψ⟩ 可由 n 个相互对易的 Pauli 生成元（G_i|ψ⟩ = +|ψ⟩）唯一确定，仅需 <strong>O(n²) 比特</strong>而非 2ⁿ 个振幅。由于 <span class="q-term">Clifford 门</span> {H, S, CNOT} 在共轭作用下把 Pauli 算子映射回 Pauli 算子，<strong>Gottesman–Knill 定理</strong>证明：任意 Clifford 电路与 Pauli 测量均可<em>在经典计算机上多项式时间高效模拟</em>！</p>
                   <p>真正的通用量子能力来自非 Clifford 的 <strong>T 门</strong>（或注入<em>魔术态</em> |T⟩ = T|+⟩），经典稳定子秩模拟代价随 T 门数 t 呈指数增长（约 2<sup>0.396t</sup>）。</p>
                   <p>另一种等价模型是<strong>基于测量的单向量子计算（MBQC）</strong>：先制备通用的二维<em>簇态（Cluster State）</em>，随后仅通过<strong>自适应单比特测量</strong>即可完成任意量子算法！</p>`,
              de: `<p>Verschränkung allein genügt nicht für Quantenüberlegenheit! Ein n-Qubit-<span class="q-term">Stabilisatorzustand</span> |ψ⟩ wird durch n kommutierende Pauli-Generatoren in nur <strong>O(n²) Bits</strong> statt 2ⁿ Amplituden beschrieben. Da <span class="q-term">Clifford-Gatter</span> {H, S, CNOT} Paulis wieder auf Paulis abbilden, beweist das <strong>Gottesman–Knill-Theorem</strong>, dass jeder Clifford-Schaltkreis <em>klassisch polynomiell simulierbar</em> ist!</p>
                   <p>Quanten-Universalität entsteht erst durch nicht-Clifford-<strong>T-Gatter</strong> (oder <em>Magic States</em> |T⟩). Im <strong>Messbasierten Quantenrechnen (MBQC)</strong> präpariert man einen 2D-<em>Cluster-Zustand</em> und führt beliebige Algorithmen rein durch <strong>adaptive Ein-Qubit-Messungen</strong> aus.</p>`
            }
          }
        ]
      },
      {
        id: "ch11-s2", num: "11.2",
        title: {
          hu: "Kvantum Hibajavítás (QEC): Hibadiszkretizáció, Shor 9-Qubites & Steane 7-Qubites Kód, Küszöbtétel",
          en: "Quantum Error Correction (QEC): Error Discretization, Shor 9-Qubit, Steane 7-Qubit & Threshold Theorem",
          zh: "量子纠错（QEC）：错误离散化、Shor 9 比特码、Steane 7 比特码与容错阈值定理",
          de: "Quantenfehlerkorrektur (QEC): Fehlerdiskretisierung, Shor/Steane-Codes & Schwellenwertsatz"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: `<p>Hogyan javíthatunk meg egy <em>folytonos</em> kvantumhibát úgy, hogy a mérés közben nem omlasztjuk össze és nem is klónozhatjuk az ismeretlen α|0⟩ + β|1⟩ állapotot? Három zseniális ötlet oldja meg a látszólag lehetetlen feladatot:</p>
                   <ol>
                     <li><strong>Hibadiszkretizáció:</strong> Minden egyqubites 2×2-es hibamátrix kifejthető a négy Pauli-operátor lineáris kombinációjaként: E = α₀I + α₁X + α₂Y + α₃Z. Amikor <em>szindróma-mérést</em> végzünk ancilla-qubiteken (anélkül, hogy megmérnénk α-t vagy β-t!), a folytonos hiba <strong>összeomlik egyetlen diszkrét hibára</strong> (nincs hiba, bit-flip X, fázis-flip Z, vagy mindkettő Y), amelyet egy egyszerű Pauli-kapuval pontosan kijavítunk!</li>
                     <li><strong>Shor 9-qubites kódja & Steane 7-qubites CSS-kódja:</strong> Shor kódja kombinálja a 3-qubites bit-flip és fázis-flip ismétlést: |0̄⟩ = (|000⟩+|111⟩)⊗³ / 2√2, |1̄⟩ = (|000⟩−|111⟩)⊗³ / 2√2, így bármely 1-qubites hiba javítható! Steane 7-qubites kódja (a klasszikus Hamming-kódból építve) még jobb: minden Clifford-kapu <strong>transzverzálisan</strong> (bitenként, hiba-terjedés nélkül) végrehajtható rajta!</li>
                     <li><strong>Hibatűrés és Küszöbtétel (Threshold Theorem):</strong> Mi van, ha maguk a javító kapuk is zajosak? Ha egy logikai kódot <strong>k szinten egymásba ágyazunk (konkatenálunk)</strong>, és a fizikai kapuhiba p egy kritikus küszöbérték alatt van (p &lt; p_th, pl. felületi kódoknál ~1%), akkor a logikai hiba <em>duplán exponenciálisan</em> zsugorodik: p_k ≤ (C·p)<sup>2ᵏ</sup> / C — így egy T kapus algoritmus polilogaritmikus többletköltséggel tetszőlegesen pontosan lefuttatható!</li>
                   </ol>`,
              en: `<p>How can we repair a <em>continuous</em> quantum error without cloning or measuring (and destroying) an unknown α|0⟩ + β|1⟩ state? Three breakthroughs make it possible:</p>
                   <ol>
                     <li><strong>Error Discretization:</strong> Any single-qubit error operator expands in the Pauli basis: E = α₀I + α₁X + α₂Y + α₃Z. Measuring multi-qubit <em>syndrome stabilizers</em> via ancillas learns <em>what error happened</em> without revealing α or β—collapsing any continuous drift onto a discrete I, X, Z, or Y error that a single Pauli gate reverses!</li>
                     <li><strong>Shor's 9-Qubit & Steane's 7-Qubit Codes:</strong> Shor's code nests 3-qubit bit-flip and phase-flip repetition—|0̄⟩ = (|000⟩+|111⟩)⊗³/2√2, |1̄⟩ = (|000⟩−|111⟩)⊗³/2√2—correcting any arbitrary single-qubit error. Steane's 7-qubit CSS code (from the classical [7,4,3] Hamming code) goes further: every Clifford gate acts <strong>transversally</strong> (bitwise without spreading errors!).</li>
                     <li><strong>Fault-Tolerance Threshold Theorem:</strong> Even when syndrome-extraction gates themselves are noisy, recursively <strong>concatenating</strong> a code k levels drives the logical error down <em>doubly exponentially</em>—p_k ≤ (C·p)<sup>2ᵏ</sup> / C—whenever physical noise sits below a constant threshold p &lt; p_th (around ~1% for modern surface codes). Arbitrarily long quantum computation becomes physically scalable!</li>
                   </ol>`,
              zh: `<p>既不能克隆量子态，又不能直接测量破坏 α|0⟩ + β|1⟩，如何修复<em>连续</em>量子错误？三大思想破解了这一难题：</p>
                   <ol>
                     <li><strong>错误离散化：</strong>任意单比特错误算子均可展开为 Pauli 基线性组合 E = α₀I + α₁X + α₂Y + α₃Z。通过辅助比特测量多比特<em>稳定子校验子（Syndrome）</em>，只获取错误类型而不泄露 α、β，连续误差瞬间坍缩为离散的 I、X、Z 或 Y，再施加对应 Pauli 门即可完美复原！</li>
                     <li><strong>Shor 9 比特码与 Steane 7 比特 CSS 码：</strong>Shor 码嵌套比特翻转与相位翻转重复码，可纠正任意单比特错误；Steane 7 比特码源自经典汉明码，其所有 Clifford 门均支持<strong>横向（Transversal）</strong>操作，避免错误在块内扩散！</li>
                     <li><strong>容错阈值定理（Threshold Theorem）：</strong>即便纠错电路自身也含噪声，只要物理错误率 p 低于常数阈值 p_th（表面码约 ~1%），通过 k 层级联编码，逻辑错误率呈<em>双指数</em>衰减 p_k ≤ (C·p)<sup>2ᵏ</sup> / C，仅需多项式对数开销即可实现任意长的可靠量子计算！</li>
                   </ol>`,
              de: `<p>Wie korrigiert man <em>kontinuierliche</em> Quantenfehler ohne Klonen und ohne den Zustand α|0⟩ + β|1⟩ zu zerstören? Drei Schlüsselideen lösen das Paradoxon:</p>
                   <ol>
                     <li><strong>Fehlerdiskretisierung:</strong> Jeder Ein-Qubit-Fehler lässt sich als E = α₀I + α₁X + α₂Y + α₃Z schreiben. Eine <em>Syndrom-Messung</em> über Ancillas projiziert jede kontinuierliche Drift auf einen diskreten Pauli-Fehler (I, X, Z oder Y), ohne α oder β preiszugeben!</li>
                     <li><strong>Shors 9-Qubit- & Steanes 7-Qubit-Code:</strong> Shors Code kombiniert Bit-Flip- und Phase-Flip-Wiederholung; Steanes 7-Qubit-CSS-Code erlaubt zudem <strong>transversale</strong> Clifford-Gatter ohne Fehlerausbreitung innerhalb eines Blocks.</li>
                     <li><strong>Schwellenwertsatz (Threshold Theorem):</strong> Liegt die physikalische Gatterfehlerrate p unter einer Konstanten p_th (bei Surface Codes ~1%), senkt k-fache <strong>Konkatenation</strong> die logische Fehlerrate <em>doppelt exponentiell</em> auf p_k ≤ (C·p)<sup>2ᵏ</sup> / C — beliebig lange Quantenrechnungen werden fehlertolerant möglich!</li>
                   </ol>`
            }
          },
          {
            type: "svg",
            svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
              <text x="18" y="22" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">SHOR 9-QUBIT CODE (BIT + PHASE SYNDROMES)  &amp;  MBQC 2D CLUSTER STATE</text>
              <rect x="16" y="36" width="410" height="148" rx="12" fill="#0d172a" stroke="#34d399" stroke-width="1.8"/>
              <text x="221" y="56" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="11.5" font-weight="bold">Shor [[9,1,3]] Block Structure: |0̄⟩ = (|000⟩+|111⟩)⊗³/2√2</text>
              <rect x="34" y="70" width="112" height="58" rx="8" fill="#13233b" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="90" y="92" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="bold">Block A (q1..3)</text>
              <text x="90" y="112" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">Z₁Z₂, Z₂Z₃</text>
              <rect x="165" y="70" width="112" height="58" rx="8" fill="#13233b" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="221" y="92" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="bold">Block B (q4..6)</text>
              <text x="221" y="112" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">Z₄Z₅, Z₅Z₆</text>
              <rect x="296" y="70" width="112" height="58" rx="8" fill="#13233b" stroke="#38bdf8" stroke-width="1.6"/>
              <text x="352" y="92" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="bold">Block C (q7..9)</text>
              <text x="352" y="112" text-anchor="middle" fill="#cbd5e7" font-family="monospace" font-size="10">Z₇Z₈, Z₈Z₉</text>
              <rect x="34" y="140" width="374" height="30" rx="7" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" stroke-width="1.4"/>
              <text x="221" y="159" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="10.5">Phase Syndromes: X₁X₂X₃X₄X₅X₆  &amp;  X₄X₅X₆X₇X₈X₉</text>

              <rect x="444" y="36" width="300" height="148" rx="12" fill="#0d172a" stroke="#a78bfa" stroke-width="1.8"/>
              <text x="594" y="56" text-anchor="middle" fill="#c4b5fd" font-family="monospace" font-size="11.5" font-weight="bold">2D Cluster State (MBQC)</text>
              <line x1="484" y1="86" x2="704" y2="86" stroke="#38bdf8" stroke-width="2"/>
              <line x1="484" y1="122" x2="704" y2="122" stroke="#38bdf8" stroke-width="2"/>
              <line x1="484" y1="158" x2="704" y2="158" stroke="#38bdf8" stroke-width="2"/>
              <line x1="484" y1="86" x2="484" y2="158" stroke="#a78bfa" stroke-width="2"/>
              <line x1="557" y1="86" x2="557" y2="158" stroke="#a78bfa" stroke-width="2"/>
              <line x1="630" y1="86" x2="630" y2="158" stroke="#a78bfa" stroke-width="2"/>
              <line x1="704" y1="86" x2="704" y2="158" stroke="#a78bfa" stroke-width="2"/>
              <circle cx="484" cy="86" r="7" fill="#34d399"/><circle cx="557" cy="86" r="7" fill="#38bdf8"/><circle cx="630" cy="86" r="7" fill="#38bdf8"/><circle cx="704" cy="86" r="7" fill="#f59e0b"/>
              <circle cx="484" cy="122" r="7" fill="#34d399"/><circle cx="557" cy="122" r="7" fill="#38bdf8"/><circle cx="630" cy="122" r="7" fill="#38bdf8"/><circle cx="704" cy="122" r="7" fill="#f59e0b"/>
              <circle cx="484" cy="158" r="7" fill="#34d399"/><circle cx="557" cy="158" r="7" fill="#38bdf8"/><circle cx="630" cy="158" r="7" fill="#38bdf8"/><circle cx="704" cy="158" r="7" fill="#f59e0b"/>
              <text x="594" y="178" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9.5">Green: In | Blue: Adaptive J(α) | Amber: Out</text>
            </svg>`,
            caption: {
              hu: "11.1. ábra — Balra: Shor 9-qubites kódjának 6 bit-flip (Z_i Z_j) és 2 fázis-flip (X⊗⁶) szindrómája. Jobbra: 2D klaszterállapot az MBQC-hez (élek = CZ-kapuk, számítás = balról jobbra haladó adaptív mérések).",
              en: "Fig. 11.1 — Left: Shor's 9-qubit code stabilizers (6 bit-flip Z_iZ_j checks + 2 phase-flip X⊗⁶ checks). Right: a 2D cluster state for MBQC (edges = CZ gates; computation flows left-to-right via adaptive measurements).",
              zh: "图 11.1 — 左：Shor 9 比特码的 6 个比特翻转校验子与 2 个相位翻转校验子。右：MBQC 二维簇态（边代表 CZ 门，计算由左向右经自适应单比特测量推进）。",
              de: "Abb. 11.1 — Links: Stabilisatoren des Shor-9-Qubit-Codes (6 Bit-Flip- + 2 Phase-Flip-Syndrome). Rechts: 2D-Cluster-Zustand für MBQC."
            }
          },
          {
            type: "formula",
            formula: "E = α₀I + α₁X + α₂Y + α₃Z     |     Threshold Theorem:  p < p_th  ⇒  p_k ≤ (C·p)^{2ᵏ} / C",
            caption: {
              hu: "A kvantum-hibajavítás két alapköve: a folytonos hibák Pauli-diszkretizációja és a küszöbérték alatti duplán exponenciális hibacsökkentés.",
              en: "Two pillars of fault-tolerant quantum computing: Pauli error discretization and doubly exponential error suppression below p_th.",
              zh: "容错量子计算的两大基石：Pauli 错误离散化与低于阈值 p_th 时的双指数级错误抑制。",
              de: "Zwei Säulen der Fehlertoleranz: Pauli-Fehlerdiskretisierung und doppelt exponentielle Fehlerunterdrückung unterhalb von p_th."
            }
          },
          { type: "simulator", simId: "qecThresholdLab" }
        ]
      }
    ]
  }
);
