window.QC = window.QC || { chapters: [], simulators: {}, glossary: [], theorems: [], myths: [], pioneers: [], quizzes: [], parts: [], sources: [] };

window.QC.glossary = [
  // --- FOUNDATIONS & GATES (1-8) ---
  {
    term: "Qubit & Superposition", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "|ψ⟩ = α|0⟩ + β|1⟩, |α|² + |β|² = 1",
    def: {
      hu: "A kvantuminformáció alapegysége: kétdimenziós komplex Hilbert-térbeli egységvektor, amely egyszerre hordozza a |0⟩ és |1⟩ alapállapotok komplex amplitúdóit.",
      en: "The basic unit of quantum information: a unit vector in ℂ² carrying complex amplitudes α, β on basis states |0⟩ and |1⟩.",
      zh: "量子信息的基本单元：二维复希尔伯特空间 ℂ² 中的单位向量，同时携带基态 |0⟩ 与 |1⟩ 的复振幅。",
      de: "Grundelement der Quanteninformation: ein Einheitsvektor in ℂ² mit komplexen Amplituden auf |0⟩ und |1⟩."
    },
    trap: {
      hu: "Nem egyszerű „50-50% valószínűségi bit”: az amplitúdók negatívak és komplexek is lehetnek, ezért kiolthatják egymást (interferencia)!",
      en: "Not a mere probabilistic coin flip: complex amplitudes can be negative or rotated in phase, enabling destructive interference.",
      zh: "绝非普通随机硬币：复振幅带有正负号和相位，因而可以发生相消干涉！",
      de: "Kein bloßes Wahrscheinlichkeitsbit: Komplexe Amplituden können sich durch destruktive Interferenz auslöschen."
    }
  },
  {
    term: "Born's Rule & Collapse", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "Pr[j] = |α_j|² = |⟨j|ψ⟩|²",
    def: {
      hu: "A számítási bázisban végzett mérés |j⟩ kimenetet ad |α_j|² valószínűséggel, és az állapot azonnal |j⟩-re omlik össze (irreverzibilis művelet).",
      en: "Measuring in the computational basis yields classical outcome j with probability |α_j|², collapsing the state irreversibly to |j⟩.",
      zh: "计算基测量以概率 |α_j|² 得到经典结果 j，同时量子态不可逆地坍缩到 |j⟩。",
      de: "Eine Messung in der Rechenbasis liefert Ergebnis j mit Wahrscheinlichkeit |α_j|² und lässt den Zustand irreversibel auf |j⟩ kollabieren."
    },
    trap: {
      hu: "Méréssel nem olvasható ki közvetlenül az összes 2ⁿ amplitúdó: egyetlen futtatásból csak egyetlen n-bites mintát kapsz.",
      en: "Measurement never reveals all 2ⁿ amplitudes at once; one run returns only a single n-bit sample.",
      zh: "单次测量无法读出全部 2ⁿ 个振幅，只能抽样出一个 n 比特经典串。",
      de: "Eine Messung liest niemals alle 2ⁿ Amplituden aus, sondern liefert pro Durchlauf genau ein klassisches Ergebnis."
    }
  },
  {
    term: "Unitary Transformation", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "U*U = UU* = I  (‖U|ψ⟩‖ = ‖|ψ⟩‖)",
    def: {
      hu: "Norma- és belsőszorzat-tartó lineáris operátor. Zárt kvantumrendszerben minden nem-mérő lépés unitér, így szükségszerűen megfordítható (reverzibilis).",
      en: "A norm- and inner-product-preserving linear operator. Every closed-system quantum evolution without measurement is unitary and reversible.",
      zh: "保持向量范数与内积不变的线性算符。封闭量子系统中一切非测量演化皆为幺正且可逆的。",
      de: "Norm- und skalarprodukterhaltender linearer Operator. Jede geschlossene Quantenentwicklung ohne Messung ist unitär und invertierbar."
    },
    trap: {
      hu: "Mivel minden unitér invertálható, nem létezik olyan kapu, amely bármely |ψ⟩-t feltétel nélkül |0⟩-ra töröl (nincs információmegsemmisítés).",
      en: "Because unitaries are bijective, no unitary gate can unconditionally erase an arbitrary unknown |ψ⟩ to |0⟩.",
      zh: "由于幺正算符必然可逆，不存在把任意未知态 |ψ⟩ 无条件清零为 |0⟩ 的幺正门。",
      de: "Wegen der Invertierbarkeit kann kein unitäres Gatter einen beliebigen Zustand |ψ⟩ einfach löschen."
    }
  },
  {
    term: "Tensor Product & Entanglement", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "|Φ⁺⟩ = (|00⟩ + |11⟩)/√2 ≠ |a⟩ ⊗ |b⟩",
    def: {
      hu: "Több qubit egyesített állapota a tenzorszorzat-térben él (2ⁿ dimenzió). Egy állapot összefonódott (entangled), ha nem írható fel különálló részállapotok tenzorszorzataként.",
      en: "Multi-qubit systems live in a 2ⁿ-dimensional tensor product space. A pure state is entangled iff it cannot be factored as |a⟩ ⊗ |b⟩.",
      zh: "多比特系统栖居于 2ⁿ 维张量积空间。若纯态无法写成 |a⟩⊗|b⟩ 的乘积形式，即为纠缠态。",
      de: "Mehr-Qubit-Systeme leben im 2ⁿ-dimensionalen Tensorproduktraum. Ein reiner Zustand ist verschränkt, wenn er nicht als |a⟩⊗|b⟩ faktorisierbar ist."
    },
    trap: {
      hu: "Az EPR-párban Alice nem birtokolja a |00⟩/√2 részt: mindketten 1–1 qubitet tartanak, a korreláció a közös 2-qubites állapotban rejlik.",
      en: "In an EPR pair Alice does NOT hold |00⟩/√2; each party holds one qubit of an inseparable joint state.",
      zh: "在 EPR 对中，Alice 并非拿着 |00⟩/√2，双方各持 1 个量子比特，关联存在于联合态之中。",
      de: "Bei einem EPR-Paar hält Alice nicht |00⟩/√2; jede Partei besitzt ein einzelnes Qubit des untrennbaren Gesamtzustands."
    }
  },
  {
    term: "Hadamard Gate (H)", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "H = (1/√2)[[1,1],[1,-1]],  H² = I",
    def: {
      hu: "Az alapvető szuperpozíció- és interferenciakapu: |0⟩ → |+⟩, |1⟩ → |−⟩. Önmagának inverze (H = H* = H⁻¹), n qubiten a Z₂ⁿ Fourier-transzformációja.",
      en: "The quintessential superposition and interference gate: maps |0⟩ → |+⟩, |1⟩ → |−⟩. Self-inverse, and H⊗ⁿ is the Fourier transform over ℤ₂ⁿ.",
      zh: "最核心的叠加与干涉门：|0⟩→|+⟩，|1⟩→|−⟩。它是自逆门，n 重张量积 H⊗ⁿ 即 ℤ₂ⁿ 上的傅里叶变换。",
      de: "Das zentrale Superpositions- und Interferenzgatter: |0⟩→|+⟩, |1⟩→|−⟩. Selbstinvers; H⊗ⁿ ist die Fourier-Transformation über ℤ₂ⁿ."
    },
    trap: {
      hu: "Két egymást követő H kapu NEM ad véletlen eredményt: a |1⟩ amplitúdói kioltják egymást, így H(H|0⟩) = |0⟩ 100%-os biztossággal!",
      en: "Applying H twice does NOT stay random: the |1⟩ amplitudes cancel destructively, returning |0⟩ with probability 1.",
      zh: "连续施加两次 H 门不会保持随机：|1⟩ 振幅完全相消，百分百回到 |0⟩！",
      de: "Zweimaliges Anwenden von H bleibt nicht zufällig: destruktive Interferenz liefert deterministisch |0⟩ zurück."
    }
  },
  {
    term: "CNOT & Toffoli (CCNOT)", cat: "foundations", ch: "ch1", ref: "Ch. 1",
    math: "CNOT|c,t⟩ = |c, t⊕c⟩;  CCNOT|a,b,t⟩ = |a,b, t⊕(a∧b)⟩",
    def: {
      hu: "A CNOT kétqubites összefonódást létrehozó kapu; a 3-qubites Toffoli (CCNOT) pedig univerzális minden klasszikus reverzibilis logikai számításra (AND + NOT).",
      en: "CNOT entangles two qubits by flipping target iff control is 1. The 3-qubit Toffoli (CCNOT) is universal for all classical reversible computation.",
      zh: "CNOT 是制造两比特纠缠的核心门；三比特 Toffoli (CCNOT) 门对所有经典可逆计算都是通用的。",
      de: "CNOT erzeugt Verschränkung; das 3-Qubit-Toffoli-Gatter (CCNOT) ist universell für alle klassischen reversiblen Berechnungen."
    },
    trap: {
      hu: "A CNOT a Hadamard-bázisban „visszafelé” hat (fázis-visszarúgás): (H⊗H)CNOT(H⊗H) felcseréli a vezérlő és a cél qubit szerepét!",
      en: "In the Hadamard basis, CNOT flips direction via phase kick-back: (H⊗H)CNOT(H⊗H) swaps control and target.",
      zh: "在阿达马基下 CNOT 会反向作用：(H⊗H)CNOT(H⊗H) 互换控制比特与目标比特！",
      de: "In der Hadamard-Basis kehrt sich CNOT um: (H⊗H)CNOT(H⊗H) vertauscht Kontroll- und Ziel-Qubit."
    }
  },
  {
    term: "No-Cloning Theorem", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "∄ U : U(|ψ⟩|0⟩) = |ψ⟩|ψ⟩  ∀|ψ⟩",
    def: {
      hu: "A kvantummechanika linearitása miatt nincs olyan unitér művelet, amely tetszőleges ismeretlen |ψ⟩ kvantumállapotról tökéletes másolatot készítene.",
      en: "By linearity of quantum mechanics, no unitary can copy an arbitrary unknown quantum state |ψ⟩ into two identical copies.",
      zh: "由量子力学线性性直接推出：不存在能将任意未知量子态 |ψ⟩ 完美复制为两份的幺正演化。",
      de: "Wegen der Linearität der Quantenmechanik kann kein unitärer Operator einen unbekannten Zustand |ψ⟩ perfekt klonen."
    },
    trap: {
      hu: "Ismert bázisállapotokat (|0⟩, |1⟩) simán lehet másolni CNOT-tal! A tilalom ismeretlen szuperpozíciókra vonatkozik.",
      en: "Known computational basis states (|0⟩, |1⟩) CAN be copied with CNOT; no-cloning forbids copying arbitrary unknown superpositions.",
      zh: "已知计算基态（|0⟩、|1⟩）完全可以用 CNOT 复制；不可克隆定理禁止的是复制任意未知叠加态。",
      de: "Bekannte Basiszustände (|0⟩, |1⟩) lassen sich per CNOT kopieren; verboten ist das Klonen beliebiger unbekannter Superpositionen."
    }
  },
  {
    term: "POVM & Projective Measurement", cat: "foundations", ch: "ch0", ref: "Ch. 0",
    math: "E_i ⪰ 0,  ∑ E_i = I,  Pr[i] = Tr(E_i ρ)",
    def: {
      hu: "A projektív mérés ortogonális projektorokkal (P_i P_j = δ_ij P_i) működik; a POVM ennek általánosítása pozitív szemidefinit operátorokkal, amellyel nem-ortogonális állapotok is hibamentesen (bizonytalan kimenettel) megkülönböztethetők.",
      en: "Projective measurements use orthogonal projectors; POVMs generalize them to positive semidefinite operators summing to I, enabling unambiguous discrimination of non-orthogonal states.",
      zh: "投影测量由正交投影算符组成；POVM 将其推广为求和等于单位阵的半正定算符集合，可无错区分非正交态（允许输出“不确定”）。",
      de: "Projektive Messungen nutzen orthogonale Projektoren; POVMs verallgemeinern sie auf positiv semidefinite Operatoren mit ∑E_i = I."
    },
    trap: {
      hu: "Nem-ortogonális állapotokat még POVM-mel sem lehet 100%-osan megkülönböztetni, csak a tévesztés valószínűsége nullázható egy „nem tudom” kimenet árán.",
      en: "Even a POVM cannot distinguish non-orthogonal states with 100% certainty—it trades errors for an inconclusive outcome.",
      zh: "即便用 POVM 也无法 100% 区分非正交态，只能以“不确定”结果换取零误判。",
      de: "Auch ein POVM unterscheidet nicht-orthogonale Zustände nie mit 100% Sicherheit, sondern erlaubt ein „Unentschieden“-Ergebnis."
    }
  },

  // --- ALGORITHMS & QFT (9-18) ---
  {
    term: "Phase Kick-Back Oracle", cat: "algorithms", ch: "ch1", ref: "Ch. 1",
    math: "O_{x,±}|i⟩ = (-1)^{x_i}|i⟩  via  O_x(|i⟩|−⟩)",
    def: {
      hu: "Ha a standard bit-orákulum célqubitjét |−⟩ = (|0⟩−|1⟩)/√2 állapotba állítjuk, az f(i) érték fázisként „visszarúg” a címregiszterre: (-1)^{x_i}|i⟩.",
      en: "Initializing the target qubit of a standard oracle to |−⟩ kicks the Boolean value x_i back as a (−1)^{x_i} phase on the index register.",
      zh: "将标准查询谕示的目标比特置为 |−⟩ 态，可把布尔值 x_i 反冲为地址寄存器上的相位 (−1)^{x_i}。",
      de: "Wird das Ziel-Qubit auf |−⟩ gesetzt, schlägt der Orakelwert als Phase (−1)^{x_i} auf das Adressregister zurück."
    },
    trap: {
      hu: "Ha az orákulum belső segédqubiteket (workspace) piszkosan hagy maga után, azok összefonódnak a címmel és tönkreteszik az interferenciát — mindig „uncompute”-olni kell!",
      en: "Leaving dirty workspace qubits entangles the address register and destroys interference—always uncompute ancillas!",
      zh: "如果子程序留下未清零的工作空间比特，它会与地址寄存器纠缠并彻底破坏干涉——务必反计算清理！",
      de: "Ungelöschte Hilfsqubits verschränken sich mit dem Adressregister und zerstören Interferenz — daher stets entberechnen (uncompute)!"
    }
  },
  {
    term: "Deutsch–Jozsa & Bernstein–Vazirani", cat: "algorithms", ch: "ch1", ref: "Ch. 1",
    math: "H⊗ⁿ O_{x,±} H⊗ⁿ |0ⁿ⟩",
    def: {
      hu: "Mindkét korai algoritmus 1etlen kvantum-lekérdezéssel old meg olyan feladatot (állandó vs. kiegyensúlyozott, illetve rejtett a·i mod 2 maszk), amelyhez determinisztikusan N/2+1, illetve n lekérdezés kellene.",
      en: "Both algorithms solve global promise problems (constant vs. balanced, or hidden linear mask a) in 1 quantum query versus N/2+1 deterministic or n randomized classical queries.",
      zh: "二者均仅用 1 次量子查询即可解决全局承诺问题（常数/平衡判定，或隐藏线性掩码 a），而经典分别需 N/2+1（确定性）或 n 次查询。",
      de: "Beide lösen globale Versprechensprobleme in 1 Quantenabfrage statt N/2+1 deterministischen bzw. n klassischen Abfragen."
    },
    trap: {
      hu: "A Deutsch–Jozsa exponenciális előnye eltűnik, ha klasszikusan megengedünk kis hibavalószínűséget (2 véletlen minta már 1/2 eséllyel lebuktatja a kiegyensúlyozott esetet).",
      en: "Deutsch–Jozsa's exponential gap disappears against classical randomized algorithms (just 2 random queries already distinguish constant from balanced with probability ≥ 1/2).",
      zh: "若允许经典随机算法有小误差，Deutsch–Jozsa 的指数加速会消失（随机抽 2 点即可区分）。",
      de: "Gegen klassische randomisierte Algorithmen verschwindet der exponentielle Vorteil von Deutsch–Jozsa."
    }
  },
  {
    term: "Simon's Problem", cat: "algorithms", ch: "ch2", ref: "Ch. 2",
    math: "f(i) = f(j) ⇔ i = j  or  i = j ⊕ s  (s ≠ 0ⁿ)",
    def: {
      hu: "Az első bizonyított exponenciális kvantum–klasszikus különbség korlátos hibájú véletlenített algoritmusokkal szemben: O(n) kvantum vs. Ω(√2ⁿ) klasszikus lekérdezés.",
      en: "First proven exponential separation between quantum and bounded-error randomized query algorithms: O(n) quantum vs. Ω(√2ⁿ) classical queries.",
      zh: "首个被严格证明的量子对经典有界误差随机算法的指数级查询加速：O(n) 对 Ω(√2ⁿ)。",
      de: "Erste bewiesene exponentielle Trennung gegenüber klassisch randomisierten Algorithmen: O(n) statt Ω(√2ⁿ) Abfragen."
    },
    trap: {
      hu: "Egyetlen kvantumfuttatás nem magát s-t adja ki, hanem egy j·s = 0 (mod 2) lineáris egyenletet; O(n) futtatás + Gauss-elimináció kell s kiszámításához.",
      en: "A single run does not output s directly; it outputs a random j orthogonal to s (j·s = 0 mod 2), requiring O(n) runs plus Gaussian elimination.",
      zh: "单次运行并不直接输出 s，而是输出满足 j·s = 0 (mod 2) 的随机向量，需重复 O(n) 次并做模 2 高斯消元。",
      de: "Ein Durchlauf liefert nicht direkt s, sondern eine Gleichung j·s = 0 (mod 2); erst O(n) Läufe + Gauß-Elimination bestimmen s."
    }
  },
  {
    term: "Quantum Fourier Transform (QFT)", cat: "algorithms", ch: "ch3", ref: "Ch. 3",
    math: "F_N|k⟩ = (1/√N) ∑_{j=0}^{N-1} e^{2πijk/N} |j⟩",
    def: {
      hu: "A diszkrét Fourier-transzformáció unitér kvantumváltozata. N = 2ⁿ esetén mindössze O(n²) — sőt közelítőleg O(n log n) — elemi kapuból megvalósítható, miközben a klasszikus FFT O(n·2ⁿ) lépést igényel.",
      en: "Unitary quantum version of the DFT. For N = 2ⁿ it uses only O(n²) gates (or O(n log n) approximately), exponentially fewer than classical FFT's O(n·2ⁿ).",
      zh: "离散傅里叶变换的幺正量子版本。对于 N = 2ⁿ，仅需 O(n²)（近似仅 O(n log n)）个基本门，远少于经典 FFT 的 O(n·2ⁿ)。",
      de: "Unitäre Quantenversion der DFT: braucht nur O(n²) (näherungsweise O(n log n)) Gatter statt O(n·2ⁿ) bei der klassischen FFT."
    },
    trap: {
      hu: "A QFT nem „gyorsabb klasszikus FFT”: a Fourier-együtthatók csak az állapot amplitúdóiban jelennek meg, nem nyomtathatók ki egyszerre papírra!",
      en: "QFT cannot replace classical FFT for printing a full spectrum: its outputs exist only as hidden quantum amplitudes.",
      zh: "QFT 不能替代经典 FFT 一次性打印全部频谱：变换结果只存在于量子态振幅中，无法全部读出。",
      de: "Die QFT ersetzt keine klassische FFT zur Ausgabe aller Koeffizienten — das Ergebnis liegt nur als Amplitudenvektor vor."
    }
  },
  {
    term: "Quantum Phase Estimation (QPE)", cat: "algorithms", ch: "ch3", ref: "Ch. 3",
    math: "U|ψ⟩ = e^{2πiφ}|ψ⟩  ⇒  |0ⁿ⟩|ψ⟩ → |φ̃⟩|ψ⟩",
    def: {
      hu: "Adott U unitér és |ψ⟩ sajátvektora esetén n bites pontossággal becsüli meg a sajátérték φ fázisát vezérelt U^{2^k} kapuk és inverz QFT segítségével.",
      en: "Estimates the eigenphase φ of U|ψ⟩ = e^{2πiφ}|ψ⟩ to n bits of precision using controlled powers U^{2^k} followed by inverse QFT.",
      zh: "利用受控 U^{2^k} 幂次与逆 QFT，将幺正算符本征值 e^{2πiφ} 的相位 φ 精确估计到 n 比特。",
      de: "Schätzt die Eigenphase φ von U|ψ⟩ = e^{2πiφ}|ψ⟩ auf n Bit genau mittels kontrollierter Potenzen U^{2^k} und inverser QFT."
    },
    trap: {
      hu: "Ha az U^{2^k} hatványok nem „gyorsíthatók” (fast-forwarding nélkül), a 1/ε pontosság O(1/ε) darab U-alkalmazásba kerül!",
      en: "Unless powers U^{2^k} can be fast-forwarded (as in modular exponentiation), precision ε still costs O(1/ε) calls to U.",
      zh: "除非 U^{2^k} 可以快速前向计算（如模幂），否则达到 ε 精度仍需 O(1/ε) 次调用 U。",
      de: "Ohne Fast-Forwarding von U^{2^k} kostet eine Genauigkeit ε weiterhin O(1/ε) Aufrufe von U."
    }
  },
  {
    term: "Shor's Factoring Algorithm", cat: "algorithms", ch: "ch4", ref: "Ch. 4",
    math: "f(a) = x^a mod N,  r even ⇒ gcd(x^{r/2} ± 1, N)",
    def: {
      hu: "Polinomiális, ~O((log N)²) kapus kvantumalgoritmus nagy összetett számok prímtényezős felbontására: a faktorizálást perióduskeresésre vezeti vissza, QFT-vel és lánctörtekkel találja meg r-t.",
      en: "Polynomial-time quantum factoring (~(log N)² gates): reduces factoring to modular period-finding, solved via QFT and continued fractions.",
      zh: "多项式时间量子大数分解算法（约 (log N)² 门）：将分解归约为模幂周期寻找，结合 QFT 与连分数展开高效求得周期 r。",
      de: "Polynomialzeit-Quantenfaktorisierung: reduziert Faktorisierung auf Periodensuche modulo N, gelöst mit QFT und Kettenbrüchen."
    },
    trap: {
      hu: "Shor algoritmusa feltöri az RSA-t és a Diffie–Hellmant, de NEM töri fel automatikusan a szimmetrikus titkosítást (pl. AES-256) vagy a rácsalapú posztkvantum rendszereket!",
      en: "Shor breaks RSA, Diffie–Hellman, and ECC, but does NOT break AES or lattice-based post-quantum cryptography.",
      zh: "Shor 算法攻破 RSA 与椭圆曲线密码，但并不会指数级攻破 AES 或格密码等后量子密码！",
      de: "Shor bricht RSA und Diffie–Hellman, aber NICHT AES oder gitterbasierte Post-Quanten-Kryptographie."
    }
  },
  {
    term: "Hidden Subgroup Problem (HSP)", cat: "algorithms", ch: "ch4", ref: "Ch. 4",
    math: "f(g) = f(g') ⇔ gH = g'H  (H ≤ G)",
    def: {
      hu: "Egységes algebrai keretrendszer: minden véges Abel-csoportra (Simon, perióduskeresés, diszkrét logaritmus) hatékonyan megoldható QFT-vel és a H^⊥ duális csoportból való mintavétellel.",
      en: "Unifying algebraic framework: efficiently solved for all finite Abelian groups (Simon, period-finding, discrete log) via QFT sampling from H^⊥.",
      zh: "统一的代数算法框架：对于所有有限阿贝尔群（涵盖 Simon、周期寻找、离散对数），可通过 QFT 从对偶子群 H^⊥ 采样高效求解。",
      de: "Vereinheitlichender Rahmen: Für alle endlichen abelschen Gruppen (Simon, Periodensuche, diskreter Logarithmus) effizient per QFT lösbar."
    },
    trap: {
      hu: "Nem-Abel csoportokra (pl. szimmetrikus csoport S_{2n} → gráfizomorfizmus) a szabványos koszet-QFT módszer nem ad hatékony időkomplexitást, csak polilogaritmikus lekérdezésszámot.",
      en: "For non-Abelian groups like S_{2n} (Graph Isomorphism), standard coset QFT fails to yield a polynomial-time algorithm despite polylog query complexity.",
      zh: "对于非阿贝尔群（如对称群 S_{2n} 对应的图同构问题），标准陪集 QFT 虽查询少，却无法给出高效时间算法。",
      de: "Für nicht-abelsche Gruppen wie S_{2n} (Graphisomorphie) liefert die Standard-QFT keinen effizienten Zeitalgorithmus."
    }
  },
  {
    term: "Grover's Search & Amplitude Amplification", cat: "algorithms", ch: "ch5", ref: "Ch. 5",
    math: "G = (2|U⟩⟨U| − I) O_{x,±},  O(√(N/t)) queries",
    def: {
      hu: "Két tükrözés szorzatával (2θ-val) forgatja a |U⟩ állapotot a megoldások |G⟩ altere felé, kvadratikus gyorsítást (√N vs. N) adva rendezetlen keresésre és tetszőleges sikeres eljárás felerősítésére (1/√p).",
      en: "Rotates |U⟩ toward the solution subspace |G⟩ by 2θ per step via two reflections, giving quadratic speedup O(√(N/t)) for search and O(1/√p) for amplitude amplification.",
      zh: "通过两次反射在二维平面内每次旋转 2θ，将均匀态推向解空间 |G⟩，为无序搜索和振幅放大提供平方级加速 O(√(N/t))。",
      de: "Dreht |U⟩ durch zwei Spiegelungen pro Schritt um 2θ Richtung Lösungsraum |G⟩ — quadratischer Speedup O(√(N/t))."
    },
    trap: {
      hu: "Ha túl sok Grover-iterációt futtatsz (túllövés / over-rotation), az állapot tovább forog és a sikervalószínűség újra lecsökken!",
      en: "Running too many Grover iterations causes over-rotation: the state passes |G⟩ and success probability drops back down!",
      zh: "Grover 迭代次数过多会导致“过旋转”，成功概率反而会掉下来！",
      de: "Zu viele Grover-Iterationen führen zu Überrotation — die Erfolgswahrscheinlichkeit sinkt wieder!"
    }
  },
  {
    term: "Quantum Walk (Szegedy / MNRS)", cat: "algorithms", ch: "ch5", ref: "Ch. 5",
    math: "Cost: S + (1/√ε)(C + (1/√δ)U)",
    def: {
      hu: "A klasszikus Markov-láncon végzett véletlen bolyongás unitér kvantummegfelelője: mind a jelölt csúcsok ε arányából, mind a δ spektrális résből négyzetgyököt von. Johnson-gráfon O(n^{2/3}) ütközéskeresést ad.",
      en: "Unitary analogue of classical random walks that quadratically improves dependence on both marked fraction ε and spectral gap δ, enabling O(n^{2/3}) collision finding on Johnson graphs.",
      zh: "经典随机行走的幺正推广，对标记比例 ε 与谱隙 δ 同时取平方根加速；在 Johnson 图上实现最优 O(n^{2/3}) 碰撞查找。",
      de: "Unitäres Analogon klassischer Random Walks: zieht Quadratwurzeln aus ε und Spektrallücke δ (z. B. O(n^{2/3}) Kollisionssuche)."
    },
    trap: {
      hu: "A kvantumséta bázisállapotai nem egyes csúcsok, hanem irányított élek |x⟩|y⟩ (jelenlegi + előző csúcs), hogy a lépés megfordítható legyen.",
      en: "Basis states of a discrete quantum walk are edges |x⟩|y⟩ (current and previous vertex), not single vertices, to preserve unitarity.",
      zh: "离散量子行走的基态不是单个顶点，而是有向边 |x⟩|y⟩（当前与前驱顶点），这样才能保持演化幺正可逆。",
      de: "Basiszustände eines diskreten Quantum Walks sind Kanten |x⟩|y⟩ (aktueller & vorheriger Knoten), damit der Schritt unitär bleibt."
    }
  },
  {
    term: "Continued Fractions Expansion", cat: "algorithms", ch: "ch4", ref: "Ch. 4",
    math: "|b/q − c/r| ≤ 1/(2q) < 1/(2N²) ⇒ unique c/r",
    def: {
      hu: "Klasszikus számelméleti eljárás, amely Shor algoritmusának végén a mért b/q racionális közelítésből polinomiális időben kinyeri az egyetlen közeli c/r törtet (r ≤ N).",
      en: "Classical number-theoretic algorithm used in Shor's post-processing to recover the unique fraction c/r (r ≤ N) closest to the measured ratio b/q.",
      zh: "经典数论算法，在 Shor 算法后处理中由测量结果 b/q 在多项式时间内唯一恢复分母 ≤ N 的分数 c/r。",
      de: "Klassisches zahlentheoretisches Verfahren, das im Shor-Postprocessing aus b/q den eindeutigen Bruch c/r (r ≤ N) extrahiert."
    },
    trap: {
      hu: "Ha c és r nem relatív prímek, az egyszerűsített nevező csak r egy osztója lesz — ezért néhány futtatás vagy gcd-ellenőrzés szükséges.",
      en: "If gcd(c, r) > 1, reducing c/r gives only a divisor of r, so O(log log N) repetitions (or LCM) are used.",
      zh: "若 c 与 r 不互质，约分后只能得到 r 的因子，因此需少量重复或取最小公倍数。",
      de: "Ist ggT(c, r) > 1, liefert der gekürzte Nenner nur einen Teiler von r — daher sind wenige Wiederholungen nötig."
    }
  },

  // --- SIMULATION & COMPLEXITY (19-27) ---
  {
    term: "Hamiltonian & Schrödinger Evolution", cat: "sim_complexity", ch: "ch6", ref: "Ch. 6",
    math: "i d|ψ(t)⟩/dt = H|ψ(t)⟩  ⇒  U(t) = e^{-iHt}",
    def: {
      hu: "A Hamilton-operátor (H = H*) egy kvantumrendszer teljes energiájának megfigyelhetője; folyamatos időbeli fejlődése az e^{-iHt} unitér mátrixexponenciális.",
      en: "The Hamiltonian H (Hermitian) is the total energy observable of a quantum system; its continuous time evolution is the unitary U(t) = e^{-iHt}.",
      zh: "哈密顿量 H（厄米矩阵）是量子系统的总能量可观测量，其连续时间演化由幺正矩阵指数 U(t) = e^{-iHt} 给出。",
      de: "Der hermitesche Hamiltonoperator H beschreibt die Gesamtenergie; die Zeitentwicklung ist der unitäre Operator U(t) = e^{-iHt}."
    },
    trap: {
      hu: "Ha H = A + B és A, B nem kommutál (AB ≠ BA), akkor e^{i(A+B)t} ≠ e^{iAt}e^{iBt}! Ezért kellenek Trotter-, LCU- vagy QSVT-módszerek.",
      en: "When A and B do not commute, e^{i(A+B)t} ≠ e^{iAt}e^{iBt}—this non-commutativity is why Trotter, LCU, and QSVT exist.",
      zh: "当 A 与 B 不对易时 e^{i(A+B)t} ≠ e^{iAt}e^{iBt}，这正是 Trotter、LCU 与 QSVT 方法存在的根本原因。",
      de: "Kommutieren A und B nicht, gilt e^{i(A+B)t} ≠ e^{iAt}e^{iBt} — daher braucht man Trotter, LCU oder QSVT."
    }
  },
  {
    term: "Block-Encoding & QSVT", cat: "sim_complexity", ch: "ch6", ref: "Ch. 6",
    math: "U = [[A, ·],[·, ·]],  (⟨0^a|⊗I) U (|0^a⟩⊗I) = A",
    def: {
      hu: "Nem-unitér A mátrix (‖A‖ ≤ 1) beágyazása egy nagyobb unitér mátrix bal felső blokkjába. A Quantum Singular Value Transformation (QSVT) d-edfokú P(A) polinomokat alkalmaz mindössze O(d) blokk-kódolás-hívással.",
      en: "Embedding a non-unitary matrix A (‖A‖ ≤ 1) in the top-left block of a larger unitary. QSVT applies degree-d polynomials P(A) to singular values using only O(d) calls.",
      zh: "将非幺正矩阵 A（‖A‖≤1）嵌入更大幺正矩阵的左上角子块。量子奇异值变换（QSVT）仅需 O(d) 次调用即可对其奇异值施加 d 次多项式 P(A)。",
      de: "Einbettung einer nicht-unitären Matrix A im oberen linken Block einer unitären Matrix; QSVT wendet Grad-d-Polynome P(A) mit O(d) Aufrufen an."
    },
    trap: {
      hu: "A blokk-kódolás csak a |0^a⟩ segédágban adja vissza A|ψ⟩-t; ha ‖A|ψ⟩‖ kicsi, amplitúdó-erősítés (vagy oblivious AA) kell a kinyeréséhez.",
      en: "Block-encoding produces A|ψ⟩ only conditioned on ancilla |0^a⟩; small subnormalization factors require amplitude amplification.",
      zh: "块编码仅在辅助比特测得 |0^a⟩ 时才输出 A|ψ⟩，若归一化因子较小仍需振幅放大。",
      de: "Block-Encoding liefert A|ψ⟩ nur im |0^a⟩-Zweig; kleine Normierungsfaktoren erfordern Amplitudenverstärkung."
    }
  },
  {
    term: "HHL Linear-System Algorithm", cat: "sim_complexity", ch: "ch6", ref: "Ch. 6",
    math: "Ax = b  ⇒  |x⟩ = A⁻¹|b⟩ / ‖A⁻¹|b⟩‖",
    def: {
      hu: "Ritka (s-sparse), jól kondicionált (κ) lineáris egyenletrendszerek kvantummegoldója: polilogaritmikus időben állítja elő a megoldásvektor |x⟩ kvantumállapotát (QSVT + Csebisev-polinommal O(κ²s log(κ/ε))).",
      en: "Solves sparse, well-conditioned linear systems by preparing the normalized solution state |x⟩ ∝ A⁻¹|b⟩ in time poly(log N, s, κ, log(1/ε)).",
      zh: "针对稀疏、良态线性方程组 Ax=b，在关于维度 N 的多对数时间内制备归一化量子解态 |x⟩ ∝ A⁻¹|b⟩。",
      de: "Löst dünnbesetzte, gut konditionierte Gleichungssysteme durch Präparation des Lösungszustands |x⟩ ∝ A⁻¹|b⟩ in polylog(N)-Zeit."
    },
    trap: {
      hu: "Nem írja ki a teljes N-dimenziós x vektort! Be kell tudni tölteni |b⟩-t gyorsan, κ-nak kicsinek kell lennie, és csak egyetlen globális tulajdonságot (pl. ⟨x|M|x⟩) érdemes kiolvasni.",
      en: "Does NOT output all N classical entries of x; requires fast |b⟩ state prep, small κ, and a scalar readout ⟨x|M|x⟩ to retain exponential speedup.",
      zh: "不会输出全部 N 个经典分量！必须满足 |b⟩ 快速制备、条件数 κ 很小，且只需读取少量宏观期望值。",
      de: "Gibt NICHT alle N Komponenten klassisch aus; erfordert effiziente |b⟩-Präparation, kleines κ und skalare Auslesung."
    }
  },
  {
    term: "Polynomial Method (Query Lower Bounds)", cat: "sim_complexity", ch: "ch7", ref: "Ch. 7",
    math: "T-query algorithm ⇒ Pr[output 1] = p(x),  deg(p) ≤ 2T",
    def: {
      hu: "Minden T-lekérdezéses kvantumalgoritmus elfogadási valószínűsége legfeljebb 2T fokszámú többlíneáris polinom az input bitekben. Ez bizonyítja Grover Ω(√N) optimalitását és az egzakt OR Ω(N) korlátját.",
      en: "The acceptance probability of any T-query quantum algorithm is a multilinear polynomial of degree ≤ 2T, proving Grover's Ω(√N) optimality and exact OR's Ω(N) bound.",
      zh: "任何 T 次量子查询算法的接受概率都是关于输入比特的 ≤2T 次多线性多项式，由此可证 Grover 的 Ω(√N) 最优性与精确 OR 的 Ω(N) 下界。",
      de: "Die Akzeptanzwahrscheinlichkeit jedes T-Query-Quantenalgorithmus ist ein Polynom vom Grad ≤ 2T — beweist Grovers Ω(√N)-Optimalität."
    },
    trap: {
      hu: "A polinommódszer minden totális függvényre kizárja az exponenciális kvantumgyorsítást (legfeljebb 6. hatványú, ma már pontosítva kisebb), de ígéretproblémákra (pl. Simon) NEM alkalmazható ugyanígy!",
      en: "Rules out exponential speedups for ALL total Boolean functions, but does NOT rule out exponential speedups for promise problems like Simon or period-finding.",
      zh: "对所有全函数排除了指数加速（至多幂次加速），但并不排除 Simon 等承诺问题的指数加速。",
      de: "Schließt exponentielle Speedups für alle totalen Funktionen aus, nicht jedoch für Versprechensprobleme wie Simon."
    }
  },
  {
    term: "Generalized Adversary Bound (ADV±)", cat: "sim_complexity", ch: "ch7", ref: "Ch. 7",
    math: "Q(f) = Θ(ADV±(f)),  ADV±(f ◦ gⁿ) = ADV±(f)·ADV±(g)",
    def: {
      hu: "Negatív súlyokat is engedő szemidefinit program (SDP), amely egyszerre optimális alsó ÉS felső korlát minden Boole-függvény kvantum-lekérdezési komplexitására, és tökéletesen komponálódik (AND-OR fák).",
      en: "A semidefinite program allowing negative weights that is tight (both lower AND upper bound) for quantum query complexity of all Boolean functions and composes perfectly.",
      zh: "允许负权重的半正定规划（SDP），对所有布尔函数的量子查询复杂度同时给出紧致下界与上界，且满足完美复合定理。",
      de: "Ein semidefinites Programm mit negativen Gewichten, das die Quanten-Query-Komplexität aller Booleschen Funktionen exakt charakterisiert."
    },
    trap: {
      hu: "Az ADV± csak a lekérdezések számát optimalizálja, a kapuk számát (időkomplexitást) nem garantálja automatikusan kicsinek!",
      en: "ADV± characterizes query complexity tightly, NOT gate/time complexity—implementing its reflection 2Λ−I can still require many gates.",
      zh: "ADV± 刻画的是查询复杂度而非门复杂度，实现其反射算符 2Λ−I 仍可能需要大量基本门。",
      de: "ADV± optimiert die Abfragekomplexität, garantiert aber nicht automatisch eine kleine Gatterzahl."
    }
  },
  {
    term: "BQP (Bounded-Error Quantum Polynomial Time)", cat: "sim_complexity", ch: "ch8", ref: "Ch. 8",
    math: "P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE",
    def: {
      hu: "A kvantumszámítógéppel polinomiális méretű (egységes) áramkörcsaláddal, legfeljebb 1/3 hibával eldönthető problémák osztálya. Feynman-féle útösszegzéssel bizonyítható, hogy BQP ⊆ PSPACE.",
      en: "Decision problems solvable by uniform polynomial-size quantum circuits with error ≤ 1/3. Path-sum simulation proves BQP ⊆ PSPACE.",
      zh: "可由一致多项式规模量子线路以 ≤1/3 误差判定的问题类。通过路径积分求和可证 BQP ⊆ PSPACE。",
      de: "Klasse der Probleme, die mit uniformen polynomialen Quantenschaltkreisen und Fehler ≤ 1/3 lösbar sind. Pfadsummen zeigen BQP ⊆ PSPACE."
    },
    trap: {
      hu: "A közvélekedéssel ellentétben általánosan úgy hisszük, hogy NP-teljes problémák (pl. 3-SAT) NINCSENEK a BQP osztályban!",
      en: "Contrary to hype, NP-complete problems (like 3-SAT) are widely believed NOT to be in BQP.",
      zh: "与媒体夸大宣传相反，学界普遍相信 NP 完全问题（如 3-SAT）并不在 BQP 中！",
      de: "Entgegen populärer Mythen wird allgemein angenommen, dass NP-vollständige Probleme NICHT in BQP liegen."
    }
  },
  {
    term: "QMA & Local Hamiltonian Problem", cat: "sim_complexity", ch: "ch8", ref: "Ch. 8",
    math: "NP ⊆ MA ⊆ QCMA ⊆ QMA ⊆ PP ⊆ PSPACE",
    def: {
      hu: "Az NP kvantummegfelelője („Quantum Merlin–Arthur”): a bizonyítás egy polinomiális qubit-számú |ψ⟩ kvantumállapot. A k-lokális Hamilton-operátor alapállapoti energiájának meghatározása QMA-teljes (már k=2-re is).",
      en: "Quantum analogue of NP where the witness is a quantum state |ψ⟩. Approximating the ground-state energy of a k-local Hamiltonian is QMA-complete (even for k=2).",
      zh: "NP 的量子推广（量子梅林–亚瑟类），验证者接收量子见证态 |ψ⟩。k-局部哈密顿基态能量判定是 QMA 完全问题（甚至对 k=2 成立）。",
      de: "Quantenanalogon zu NP mit Quanten-Zeugenzustand |ψ⟩. Das k-lokale Hamilton-Problem ist QMA-vollständig (bereits für k=2)."
    },
    trap: {
      hu: "Még egy nagy kvantumszámítógép sem tud általános molekulák vagy 2-lokális Hamilton-operátorok alapállapoti energiáját hatékonyan megtalálni, hacsak nem kap hozzá jó kezdeti közelítést!",
      en: "Even a full quantum computer cannot efficiently find ground states of general 2-local Hamiltonians without a good guiding state.",
      zh: "即便是大型容错量子计算机，若没有良好的初态重叠，也无法高效求解一般 2-局部哈密顿基态！",
      de: "Selbst ein großer Quantencomputer kann Grundzustände allgemeiner 2-lokaler Hamiltonoperatoren nicht ohne guten Startzustand effizient finden."
    }
  },
  {
    term: "Kitaev Clock & History State", cat: "sim_complexity", ch: "ch8", ref: "Ch. 8",
    math: "|ψ_hist⟩ = (1/√(T+1)) ∑_{t=0}^T |ψ_t⟩|t⟩_C",
    def: {
      hu: "A Cook–Levin tétel kvantummegfelelőjének szíve: a teljes T-lépéses kvantumszámítást egyetlen szuperpozíciós „történet-állapotba” kódolja, amelyre H = H_init + ∑H_t + H_final akkor ad kis energiát, ha a számítás elfogad.",
      en: "Heart of the quantum Cook–Levin theorem: encodes a T-gate computation into a superposition history state whose energy under H_init + ∑H_t + H_final is small iff the verifier accepts.",
      zh: "量子 Cook–Levin 定理的核心：将 T 步量子计算编码进叠加“历史态”，使其在时钟哈密顿量下能量极低当且仅当验证线路接受。",
      de: "Kern des Quanten-Cook–Levin-Satzes: kodiert eine T-Schritt-Rechnung als History State, der genau bei Akzeptanz niedrige Energie hat."
    },
    trap: {
      hu: "Unáris óraregiszterrel (|1…10…0⟩) a lokalitás O(log T)-ről 5-re (majd további trükkökkel 2-re) csökkenthető, de az energiarés 1/poly(T) marad.",
      en: "Using a unary clock reduces locality from O(log T) to 5 (and gadgets reduce it to 2), while keeping an inverse-polynomial promise gap.",
      zh: "采用一元时钟编码可将局部性从 O(log T) 降至 5（经器件归约可降至 2），但能量间隙仍为 1/poly(T)。",
      de: "Eine unäre Uhr senkt die Lokalität auf 5 (weiter auf 2), wobei die Energielücke 1/poly(T) bleibt."
    }
  },
  {
    term: "QIP = IP = PSPACE", cat: "sim_complexity", ch: "ch8", ref: "Ch. 8",
    math: "QIP(3) = QIP = IP = PSPACE",
    def: {
      hu: "Kvantum-interaktív bizonyításoknál minden protokoll összenyomható mindössze 3 üzenetre, de a felismerhető nyelvek osztálya nem nő a klasszikus PSPACE fölé.",
      en: "Quantum interactive proofs can always be parallelized to just 3 messages, yet their computational power still equals classical IP = PSPACE.",
      zh: "量子交互式证明总可压缩为仅 3 轮消息，但其能判定的语言类与经典 IP = PSPACE 完全相同。",
      de: "Quanten-interaktive Beweise lassen sich auf 3 Nachrichten komprimieren, bleiben aber insgesamt gleich stark wie IP = PSPACE."
    },
    trap: {
      hu: "Klasszikusan a 3-üzenetes IP-ről azt gondoljuk, hogy sokkal gyengébb a PSPACE-nél — a kvantum tehát az üzenetszámot csökkenti drámaian, nem a végső osztályt.",
      en: "Quantum messages dramatically collapse round complexity (poly → 3) without enlarging the overall class beyond PSPACE.",
      zh: "量子交互并未突破 PSPACE 上限，而是将消息轮数从多项式轮戏剧性压缩到了常数 3 轮。",
      de: "Quantenkommunikation kollabiert hier die Rundenzahl auf 3, vergrößert aber die Gesamtklasse PSPACE nicht."
    }
  },

  // --- QUANTUM INFORMATION, CRYPTO & QML (28-35) ---
  {
    term: "Density Matrix & Partial Trace", cat: "info_crypto", ch: "ch9", ref: "Ch. 9",
    math: "ρ = ∑ p_i |φ_i⟩⟨φ_i|,  Tr(ρ) = 1,  ρ_A = Tr_B(ρ_AB)",
    def: {
      hu: "Kevert kvantumállapotok és összefonódott rendszerek alrendszereinek pontos leírása: nyom=1-es pozitív szemidefinit mátrix. Egy EPR-pár lokális sűrűségmátrixa I/2 (teljesen kevert).",
      en: "Describes mixed states and subsystems of entangled states as trace-1 positive semidefinite matrices. Tracing out Bob's half of an EPR pair leaves Alice with I/2.",
      zh: "用迹为 1 的半正定矩阵刻画混合态与纠缠子系统。对 EPR 对求偏迹 Tr_B 后，Alice 的局部态是最大混合态 I/2。",
      de: "Beschreibt gemischte Zustände und Teilsysteme als positiv semidefinite Spur-1-Matrizen. Beim EPR-Paar ergibt Tr_B den Zustand I/2."
    },
    trap: {
      hu: "Két különböző keverék (pl. 50% |0⟩ + 50% |1⟩ vs. 50% |+⟩ + 50% |−⟩) pontosan ugyanazt az I/2 sűrűségmátrixot adja, így fizikailag megkülönböztethetetlenek!",
      en: "Different ensembles (50/50 |0⟩,|1⟩ vs. 50/50 |+⟩,|−⟩) yield the exact same density matrix I/2 and are physically indistinguishable.",
      zh: "不同的纯态系综（如 |0⟩/|1⟩ 各半 vs. |+⟩/|−⟩ 各半）对应完全相同的密度矩阵 I/2，任何物理测量都无法区分！",
      de: "Verschiedene Ensembles mit derselben Dichtematrix (z. B. I/2) sind physikalisch völlig ununterscheidbar."
    }
  },
  {
    term: "Holevo's Theorem", cat: "info_crypto", ch: "ch9", ref: "Ch. 9",
    math: "m qubits ⇒ ≤ m classical bits (≤ 2m with entanglement)",
    def: {
      hu: "Bár egy m-qubites állapot 2^m komplex amplitúdóval bír, mérésével legfeljebb m bit klasszikus információ nyerhető ki belőle (előzetes összefonódással / szupersűrű kódolással legfeljebb 2m bit).",
      en: "Despite having 2^m complex amplitudes, transmitting m qubits conveys at most m bits of accessible classical information (at most 2m with pre-shared entanglement).",
      zh: "尽管 m 个量子比特拥有 2^m 个复振幅，无预先纠缠时最多只能可靠传递 m 比特经典信息（有共享纠缠时借超密编码最多 2m 比特）。",
      de: "Trotz 2^m komplexer Amplituden transportieren m Qubits höchstens m klassische Informationsbits (mit Verschränkung höchstens 2m)."
    },
    trap: {
      hu: "Holevo tétele NEM zárja ki az exponenciális kvantum-kommunikációs előnyöket (pl. Quantum Fingerprinting), mert ott nem az egész x-et, csak 1 bitet (x = y?) akarjuk kiszámolni!",
      en: "Holevo's bound does NOT rule out exponential quantum communication savings (like fingerprinting), because the parties only compute a 1-bit function f(x,y).",
      zh: "Holevo 定理并不排除量子通信复杂度的指数优势（如量子指纹），因为双方只求 1 比特函数值而非恢复完整输入！",
      de: "Holevo schließt exponentielle Quanten-Kommunikationsvorteile nicht aus, da oft nur ein 1-Bit-Funktionswert gesucht ist."
    }
  },
  {
    term: "Quantum Fingerprinting & SWAP-Test", cat: "info_crypto", ch: "ch9", ref: "Ch. 9",
    math: "Pr[outcome = 1] = (1 − |⟨φ_x|φ_y⟩|²) / 2",
    def: {
      hu: "Hibajavító kóddal egy n-bites sztringet O(log n) qubites, páronként majdnem ortogonális „kvantum-ujjlenyomattá” tömörítünk; a bíró a SWAP-teszttel eldönti, hogy x = y, klasszikus Ω(√n) bit helyett.",
      en: "Maps n-bit strings to O(log n)-qubit nearly orthogonal fingerprints; a Referee uses the SWAP-test to test equality x = y exponentially cheaper than classical Ω(√n) SMP bits.",
      zh: "借助纠错码把 n 比特串压缩为 O(log n) 比特的近正交量子指纹，裁判通过 SWAP 测试检验相等性，相比经典 Ω(√n) 比特实现指数压缩。",
      de: "Komprimiert n-Bit-Strings zu O(log n)-Qubit-Fingerabdrücken; per SWAP-Test prüft ein Schiedsrichter Gleichheit exponentiell effizienter als klassisch (Ω(√n))."
    },
    trap: {
      hu: "A SWAP-teszt nem deríti ki magát x-et vagy y-t, csak a |⟨φ_x|φ_y⟩|² átfedést méri!",
      en: "The SWAP-test never recovers x or y; it only estimates their squared overlap |⟨φ_x|φ_y⟩|².",
      zh: "SWAP 测试无法还原 x 或 y 的内容，它只探测两态的内积平方 |⟨φ_x|φ_y⟩|²。",
      de: "Der SWAP-Test rekonstruiert weder x noch y, sondern schätzt nur den Überlapp |⟨φ_x|φ_y⟩|²."
    }
  },
  {
    term: "Bell / CHSH Inequality & Tsirelson Bound", cat: "info_crypto", ch: "ch9", ref: "Ch. 9",
    math: "Classical ≤ 75% (3/4)  <  Quantum ≤ cos²(π/8) ≈ 85.36%",
    def: {
      hu: "A CHSH nem-lokális játékban (a ⊕ b = x ∧ y) minden lokális rejtett változós stratégia legfeljebb 75%-kal nyer, míg 1 EPR-párral 85,36% érhető el — amely egyben a kvantummechanika Tsirelson-féle maximuma is.",
      en: "In the CHSH game (a⊕b = x∧y), local hidden-variable strategies win at most 75%, while a single EPR pair achieves cos²(π/8) ≈ 85.36% (Tsirelson's quantum ceiling).",
      zh: "在 CHSH 博弈（a⊕b = x∧y）中，任何定域隐变量策略胜率至多 75%，而共享 1 对 EPR 态可达 cos²(π/8) ≈ 85.36%（Tsirelson 量子上限）。",
      de: "Im CHSH-Spiel gewinnen klassische lokal-realistische Strategien höchstens mit 75%, Quantenverschränkung erreicht cos²(π/8) ≈ 85,36% (Tsirelson-Schranke)."
    },
    trap: {
      hu: "A Bell-egyenlőtlenség megsértése NEM tesz lehetővé fénynél gyorsabb kommunikációt: Alice lokális eredményei Bob számára önmagukban mindig 50-50% véletlenek.",
      en: "Violating Bell inequalities does NOT allow faster-than-light signaling; each player's local marginal stays 50/50 random.",
      zh: "违背贝尔不等式绝不意味着超光速通信：任意一方的局部边缘分布永远是 50/50 均匀随机。",
      de: "Die Verletzung der Bell-Ungleichung ermöglicht KEINE überlichtschnelle Signalübertragung."
    }
  },
  {
    term: "BB84 Quantum Key Distribution (QKD)", cat: "info_crypto", ch: "ch10", ref: "Ch. 10",
    math: "Bases {|0⟩,|1⟩} & {|+⟩,|−⟩} ⇒ Info vs. Disturbance",
    def: {
      hu: "Bennett és Brassard (1984) kulcselosztó protokollja: két nem-ortogonális bázis véletlen váltogatásával a lehallgató (Eve) minden mérése kimutatható hibaarányt (QBER) kelt a tesztbiteken.",
      en: "Bennett–Brassard (1984) protocol: encoding random bits in Z and X bases forces any eavesdropper (Eve) to disturb the states and reveal her presence via QBER.",
      zh: "Bennett 与 Brassard (1984) 协议：在 Z 基和 X 基间随机编码比特，使窃听者 Eve 每次测量必然引入扰动并在误码率测试中暴露。",
      de: "Schlüsselverteilung (1984): Zufälliges Kodieren in Z- und X-Basis zwingt eine Lauscherin (Eve) zu messbarer Störung (QBER)."
    },
    trap: {
      hu: "A BB84 megkövetel egy hitelesített (authenticated) klasszikus csatornát, különben Eve közbeékelődéses (Man-in-the-Middle) támadást hajthat végre!",
      en: "BB84 requires an authenticated classical channel; without authentication, Eve can run a classic Man-in-the-Middle attack.",
      zh: "BB84 需要经过身份认证的经典信道，否则 Eve 可发动中间人攻击！",
      de: "BB84 benötigt einen authentifizierten klassischen Kanal, sonst droht ein Man-in-the-Middle-Angriff."
    }
  },
  {
    term: "Schmidt Decomposition", cat: "info_crypto", ch: "ch10", ref: "Ch. 10",
    math: "|φ⟩_{AB} = ∑_{i=1}^d λ_i |a_i⟩|b_i⟩,  ∑ λ_i² = 1",
    def: {
      hu: "Minden kétoldalú tiszta állapot ortonormált lokális bázisokban d pozitív együtthatóval írható fel (Schmidt-rang d > 1 ⇔ összefonódott). Ez bizonyítja a tökéletes kvantum bit-commitment lehetetlenségét is.",
      en: "Every bipartite pure state decomposes as ∑ λ_i |a_i⟩|b_i⟩ with orthonormal local bases (Schmidt rank > 1 iff entangled); directly proves impossibility of perfect quantum bit commitment.",
      zh: "任意二分纯态皆可写成正交局部基上的 ∑ λ_i |a_i⟩|b_i⟩（施密特秩 > 1 当且仅当纠缠），并直接证明完美量子比特承诺不可能实现。",
      de: "Jeder bipartite reine Zustand zerfällt in ∑ λ_i |a_i⟩|b_i⟩ (Schmidt-Rang > 1 ⇔ verschränkt) und beweist die Unmöglichkeit perfekter Bit-Commitments."
    },
    trap: {
      hu: "A Schmidt-felbontás csak kétoldalú (bipartite) tiszta állapotokra garantált; három vagy több fél (tripartite) esetén általában nem létezik!",
      en: "Schmidt decomposition holds for bipartite pure states, NOT generally for 3+ parties (tripartite states).",
      zh: "施密特分解仅适用于二分纯态，对三体及多体纯态一般不成立。",
      de: "Die Schmidt-Zerlegung existiert garantiert nur für bipartite reine Zustände, nicht allgemein für drei oder mehr Systeme."
    }
  },
  {
    term: "Quantum PAC Learning & Fourier Sampling", cat: "info_crypto", ch: "ch10", ref: "Ch. 10",
    math: "m = Θ((VCdim(C) + log(1/δ)) / ε)",
    def: {
      hu: "Egyenletes eloszlású kvantumpéldákból ∑|x,f(x)⟩/√2ⁿ a Fourier-mintavétel O(1) példával tanul lineáris függvényeket (és polinomiálisan DNF-et), ám eloszlásfüggetlen PAC-tanulásban a mintaszám nem csökken konstansnál jobban!",
      en: "Under uniform quantum examples, Fourier sampling learns linear functions in O(1) samples (and DNF in poly time), yet for distribution-independent PAC learning quantum sample complexity matches classical VC-dimension bounds.",
      zh: "在均匀分布量子样本下，傅里叶采样可高效学习线性函数与 DNF；但在分布无关 PAC 框架下，量子样本复杂度与经典 VC 维界仅差常数因子！",
      de: "Bei uniformen Quantenbeispielen beschleunigt Fourier-Sampling lineare Funktionen & DNF; verteilungsunabhängig bleibt die Sample-Komplexität klassisch (VC-Dimension)."
    },
    trap: {
      hu: "A kvantum gépi tanulás (QML) sok ígért exponenciális gyorsítását (pl. ajánlórendszerek) klasszikus mintavételi algoritmusokkal sikerült „dekvantizálni” (Ewin Tang).",
      en: "Several claimed exponential QML speedups on classical data (e.g., recommendation systems) were later 'dequantized' under analogous classical sampling access.",
      zh: "不少宣称针对经典数据的 QML 指数加速（如推荐系统）已在同类采样假设下被经典算法“去量子化”。",
      de: "Mehrere vermeintliche QML-Speedups auf klassischen Daten wurden durch klassische Sampling-Algorithmen „dequantisiert“."
    }
  },
  {
    term: "Variational Quantum Algorithms (VQE / QAOA)", cat: "info_crypto", ch: "ch10", ref: "Ch. 10",
    math: "min_θ  ⟨0| U*(θ) H U(θ) |0⟩",
    def: {
      hu: "Hibrid klasszikus–kvantum heurisztika közeli zajos gépekre: egy θ szögekkel paraméterezett U(θ) Ansatz-áramkör energia-várhatóértékét a kvantumgép méri, a θ frissítését klasszikus optimalizáló végzi.",
      en: "Hybrid classical-quantum heuristic for near-term hardware: a parameterized circuit U(θ) prepares an Ansatz state whose energy ⟨H⟩ is measured quantumly while a classical optimizer tunes θ.",
      zh: "面向近期含噪硬件的混合启发式框架：量子线路制备参数化拟设态 U(θ)|0⟩ 并测能量期望，经典优化器迭代更新参数 θ。",
      de: "Hybride Heuristik für NISQ-Geräte: Quantenhardware misst ⟨H⟩ eines Ansatz-Schaltkreises U(θ)|0⟩, ein klassischer Optimierer variiert θ."
    },
    trap: {
      hu: "A VQA-k heurisztikusak: rossz Ansatz esetén lapos fennsíkok (barren plateaus) jelennek meg, és nem garantált a bizonyított gyorsítás.",
      en: "VQAs are heuristic—poor Ansätze suffer from barren plateaus and lack general provable speedup guarantees.",
      zh: "变分算法属于启发式方法，拟设选择不当会陷入“贫瘠高原”，缺乏普遍可证明的加速保证。",
      de: "VQAs sind heuristisch: ungeeignete Ansätze leiden unter Barren Plateaus ohne garantierte Beschleunigung."
    }
  },

  // --- STABILIZERS, MBQC & QEC (36-40) ---
  {
    term: "Stabilizer States & Gottesman–Knill", cat: "qec", ch: "ch11", ref: "Ch. 11",
    math: "P^(k)|ψ⟩ = +|ψ⟩ (k = 1..n),  Clifford = ⟨H, S, CNOT⟩",
    def: {
      hu: "Egy n-qubites stabilizátorállapotot n db független, páronként kommutáló Pauli-operátor egyértelműen meghatároz mindössze O(n²) biten. A Gottesman–Knill-tétel szerint minden Clifford-áramkör (mérésekkel is) polinomiális időben szimulálható klasszikusan!",
      en: "An n-qubit stabilizer state is uniquely fixed by n commuting Paulis in O(n²) bits. By Gottesman–Knill, Clifford circuits (even with Pauli measurements & classical control) are classically simulable in poly time.",
      zh: "n 比特稳定子态可由 n 个独立对易泡利算符以 O(n²) 比特唯一刻画。Gottesman–Knill 定理表明，所有 Clifford 线路（含泡利测量与经典反馈）皆可在经典多项式时间内模拟！",
      de: "Ein n-Qubit-Stabilisatorzustand wird durch n kommutierende Paulis in O(n²) Bit beschrieben. Nach Gottesman–Knill sind Clifford-Schaltkreise klassisch effizient simulierbar."
    },
    trap: {
      hu: "A nagy összefonódás önmagában NEM elég kvantumelőnyhöz: a Clifford-áramkörök hatalmas összefonódást (pl. GHZ, klaszterállapot) hoznak létre, mégis könnyen szimulálhatók!",
      en: "Massive entanglement alone does NOT yield quantum advantage: Clifford circuits create huge entanglement yet remain classically easy to simulate!",
      zh: "高度纠缠本身并不足以产生量子加速：Clifford 线路能生成高度纠缠的 GHZ 态与簇态，却依然容易经典模拟！",
      de: "Starke Verschränkung allein reicht nicht für Quantenvorteil: Clifford-Schaltkreise erzeugen maximale Verschränkung und sind dennoch klassisch simulierbar!"
    }
  },
  {
    term: "T-Gate, Magic States & Stabilizer Rank", cat: "qec", ch: "ch11", ref: "Ch. 11",
    math: "|T⟩ = T|+⟩ = (|0⟩ + e^{iπ/4}|1⟩)/√2,  T = diag(1, e^{iπ/4})",
    def: {
      hu: "A nem-Clifford T-kapu hozzáadása teszi univerzálissá a Clifford-készletet. Hibatűrő gépekben a nehéz T-kaput előre legyártott |T⟩ „mágikus állapotokkal” és Clifford-mérésekkel injektáljuk; kevés (O(log n)) T-kapu esetén a szimuláció még polinomiális.",
      en: "Adding the non-Clifford T-gate unlocks universality. Fault-tolerant architectures inject T-gates using magic states |T⟩ + Clifford measurements; circuits with O(log n) T-gates remain poly-time simulable via stabilizer rank.",
      zh: "加入非 Clifford 的 T 门即可实现通用量子计算。容错架构中利用魔态 |T⟩ 配合 Clifford 测量间接注入 T 门；仅含 O(log n) 个 T 门的线路仍可通过稳定子秩高效模拟。",
      de: "Das nicht-Clifford T-Gatter macht {H,S,CNOT} universell. Fehlertolerant wird T via Magic States |T⟩ injiziert; wenige T-Gatter bleiben über Stabilisatorrang simulierbar."
    },
    trap: {
      hu: "A |T⟩ mágikus állapot előállítása drága („magic-state factory”), ezért a hibatűrő kvantumfordítók a T-kapuk számát (T-count / T-depth) minimalizálják!",
      en: "Producing clean |T⟩ magic states dominates fault-tolerant overhead, so quantum compilers aggressively minimize T-count.",
      zh: "制备高保真魔态 |T⟩ 往往占据容错量子计算的绝大部分开销，因此编译器极力压缩 T 门数。",
      de: "Die Erzeugung von Magic States dominiert den fehlertoleranten Overhead, weshalb Compiler den T-Count minimieren."
    }
  },
  {
    term: "One-Way Quantum Computing (MBQC)", cat: "qec", ch: "ch11", ref: "Ch. 11",
    math: "Cluster State (CZ on |+⟩^⊗N) + Adaptive 1-Qubit B(α) Measurements",
    def: {
      hu: "Mérésalapú kvantumszámítás (Raussendorf–Briegel): előre létrehozunk egy nagy, összefonódott 2D klaszterállapotot, majd magát a számítást kizárólag adaptív 1-qubites mérésekkel futtatjuk le rajta — futás közbeni 2-qubites kapuk nélkül!",
      en: "Measurement-based quantum computing: prepare a universal entangled 2D cluster state beforehand, then execute any circuit purely via adaptive single-qubit measurements.",
      zh: "基于测量的单向量子计算：预先制备高度纠缠的二维簇态，随后仅靠自适应单比特测量即可完成任意通用量子计算，运行期间无需两比特门！",
      de: "Messbasiertes Quantenrechnen: Erst einen 2D-Cluster-Zustand erzeugen, danach läuft die gesamte Rechnung allein durch adaptive Ein-Qubit-Messungen."
    },
    trap: {
      hu: "A mérés kimenetei véletlenek (0 vagy 1), ezért minden lépésnél követni kell az összegyűlt X/Z Pauli-korrekciókat és ezek alapján módosítani a következő mérési szöget (±β).",
      en: "Because measurement outcomes are random, classical feed-forward must track Pauli byproducts and flip subsequent measurement angles (±β).",
      zh: "每次测量结果随机，因此必须依靠经典前馈追踪泡利副产物并动态翻转后续测量角（±β）。",
      de: "Zufällige Messergebnisse erfordern klassisches Feed-Forward für Pauli-Korrekturen und angepasste Messwinkel (±β)."
    }
  },
  {
    term: "Error Discretization & Shor/Steane Codes", cat: "qec", ch: "ch11", ref: "Ch. 11",
    math: "E = α₀I + α₁X + α₂Y + α₃Z  ⇒  Syndrome collapses E to discrete Pauli",
    def: {
      hu: "Bármely folytonos 1-qubites hiba a 4 Pauli-mátrix lineáris kombinációja. A hibaszindróma mérése a folytonos hibát egyetlen diszkrét {I, X, Y, Z} hibára omlasztja össze, amelyet a Shor (9-qubit) vagy Steane (7-qubit) kód pontosan kijavít.",
      en: "Every continuous 1-qubit error is a linear combination of I, X, Y, Z. Measuring the error syndrome projects continuous noise into a discrete Pauli error correctable by Shor's 9-qubit or Steane's 7-qubit code.",
      zh: "任意连续单比特错误皆为 I,X,Y,Z 的线性组合。测量错误综合征会将连续噪声坍缩为离散泡利错误，随后由 Shor 9 比特码或 Steane 7 比特码精确纠正。",
      de: "Jeder kontinuierliche Ein-Qubit-Fehler ist eine Linearkombination aus I,X,Y,Z. Die Syndrommessung diskretisiert das Rauschen zu einem korrigierbaren Pauli-Fehler."
    },
    trap: {
      hu: "A kvantum-hibajavítás SOHA nem méri meg magát az α|0̄⟩ + β|1̄⟩ logikai állapotot (az tönkretenné a szuperpozíciót!), csak a hibaszindrómát a segédqubiteken.",
      en: "QEC NEVER measures the logical qubit α|0̄⟩ + β|1̄⟩ itself (which would destroy it); it only measures multi-qubit parity syndromes on ancillas.",
      zh: "量子纠错绝不直接测量逻辑态 α|0̄⟩+β|1̄⟩（否则叠加态立刻坍缩），只测量辅助比特上的校验综合征！",
      de: "QEC misst NIEMALS den logischen Zustand α|0̄⟩+β|1̄⟩ direkt, sondern ausschließlich Paritäts-Syndrome auf Hilfsqubits."
    }
  },
  {
    term: "Fault-Tolerance Threshold Theorem", cat: "qec", ch: "ch11", ref: "Ch. 11",
    math: "p < p_th ≈ 1/(CD)²  ⇒  p_k = O((CDp)^{2^k})  (polylog overhead)",
    def: {
      hu: "Ha a fizikai kapuk hibaaránya p egy állandó küszöbérték p_th alatt marad (független zaj mellett), akkor konkatenált kódokkal és hibatűrő (pl. transzverzális) kapukkal tetszőlegesen hosszú kvantumszámítás futtatható csupán polilogaritmikus többletköltséggel!",
      en: "If physical error rate p lies below a constant threshold p_th (under independent noise), concatenated QEC and fault-tolerant gates enable arbitrarily long quantum computation with only polylogarithmic overhead.",
      zh: "只要物理门错误率 p 低于常数阈值 p_th（独立噪声假设下），通过级联纠错码与容错门即可仅以多对数开销实现任意长时间的可靠量子计算！",
      de: "Liegt die physikalische Fehlerrate p unter einer konstanten Schwelle p_th, ermöglichen verkettete Codes beliebig lange Quantenrechnungen mit nur polylogarithmischem Overhead."
    },
    trap: {
      hu: "Ha p > p_th, a hibajavító áramkör maga több új hibát termel, mint amennyit kijavít — a hardvernek tehát előbb át kell törnie a küszöböt!",
      en: "Above p_th, adding error correction makes things WORSE because the syndrome circuits inject more noise than they remove.",
      zh: "若 p > p_th，纠错线路本身引入的新噪声会超过它纠正的错误——硬件必须先跨越阈值线！",
      de: "Oberhalb von p_th verschlechtert Fehlerkorrektur das Ergebnis, weil die Korrekturschaltkreise mehr Fehler erzeugen als beheben."
    }
  }
];

window.QC.theorems = [
  {
    id: "th1", code: "T1", pillar: "Foundations", ch: "ch0", chRef: "Ch. 0",
    statement: {
      hu: "No-Cloning Tétel: Nem létezik olyan unitér művelet, amely tetszőleges ismeretlen |ψ⟩ kvantumállapotot |ψ⟩|0⟩ → |ψ⟩|ψ⟩ módon lemásol.",
      en: "No-Cloning Theorem: No unitary operation can copy an arbitrary unknown quantum state |ψ⟩|0⟩ → |ψ⟩|ψ⟩.",
      zh: "不可克隆定理：不存在可将任意未知量子态复制为 |ψ⟩|0⟩ → |ψ⟩|ψ⟩ 的幺正变换。",
      de: "No-Cloning-Theorem: Kein unitärer Operator kann beliebige unbekannte Zustände |ψ⟩|0⟩ → |ψ⟩|ψ⟩ kopieren."
    },
    intuition: {
      hu: "Ha |0⟩ és |1⟩ is másolódik, a linearitás miatt U((α|0⟩+β|1⟩)|0⟩) = α|00⟩ + β|11⟩ lesz (összefonódott!), ami nem egyenlő a (α|0⟩+β|1⟩)⊗(α|0⟩+β|1⟩) szorzattal, hacsak αβ = 0.",
      en: "If |0⟩ and |1⟩ clone, linearity forces U((α|0⟩+β|1⟩)|0⟩) = α|00⟩+β|11⟩, missing the cross-terms αβ(|01⟩+|10⟩) needed for |ψ⟩⊗|ψ⟩.",
      zh: "若 |0⟩ 与 |1⟩ 都能复制，线性性必然导出 α|00⟩+β|11⟩，缺少 |ψ⟩⊗|ψ⟩ 所需的交叉项 αβ(|01⟩+|10⟩)。",
      de: "Wegen der Linearität entsteht α|00⟩+β|11⟩ statt (α|0⟩+β|1⟩)⊗(α|0⟩+β|1⟩) — die Kreuzterme fehlen!"
    }
  },
  {
    id: "th2", code: "T2", pillar: "Universality", ch: "ch1", chRef: "Ch. 1",
    statement: {
      hu: "Solovay–Kitaev Tétel: A véges {H, T, CNOT} kapukészlet univerzális, és bármely 1- vagy 2-qubites kaput ε pontossággal mindössze polylog(1/ε) kapuból közelít.",
      en: "Solovay–Kitaev Theorem: The finite gate set {H, T, CNOT} is universal and approximates any 1- or 2-qubit unitary within error ε using only polylog(1/ε) gates.",
      zh: "Solovay–Kitaev 定理：有限门集 {H, T, CNOT} 是通用的，且仅用 polylog(1/ε) 个门即可在 ε 误差内逼近任意单/双比特幺正门。",
      de: "Solovay–Kitaev-Satz: Das endliche Gatterset {H, T, CNOT} approximiert jedes 1- oder 2-Qubit-Gatter bis auf Fehler ε mit nur polylog(1/ε) Gattern."
    },
    intuition: {
      hu: "Nem kell végtelenül finom analóg forgatásokat építenünk hardverben: a csoportkommutátorok rekurzív finomításával néhány diszkrét kapuból exponenciális pontosság érhető el.",
      en: "Hardware doesn't need continuous arbitrary-precision rotations: recursive group-commutator refinement shrinks approximation error super-exponentially with modest gate depth.",
      zh: "硬件无需实现连续无限精度旋转：通过群交换子的递归逼近，少量离散门即可实现指数级高精度。",
      de: "Hardware braucht keine stufenlosen Rotationen: rekursive Gruppenkommutatoren verkleinern den Fehler rasant."
    }
  },
  {
    id: "th3", code: "T3", pillar: "Query Separation", ch: "ch2", chRef: "Ch. 2",
    statement: {
      hu: "Simon exponenciális elválasztása: A rejtett XOR-maszk megtalálása kvantumosan O(n), míg minden klasszikus véletlenített algoritmusnak Ω(√2ⁿ) lekérdezésbe kerül.",
      en: "Simon's Exponential Separation: Finding a hidden XOR period takes O(n) quantum queries versus Ω(√2ⁿ) queries for any classical bounded-error algorithm.",
      zh: "Simon 指数分离定理：寻找隐藏异或周期量子仅需 O(n) 次查询，而任何经典有界误差随机算法至少需要 Ω(√2ⁿ) 次。",
      de: "Simons exponentielle Trennung: Das Finden einer versteckten XOR-Periode kostet O(n) Quanten- vs. Ω(√2ⁿ) klassische Abfragen."
    },
    intuition: {
      hu: "Klasszikusan a születésnap-paradoxon miatt √2ⁿ lekérdezés alatt szinte biztosan nem látunk ütközést (f(i)=f(j)), így az s≠0ⁿ eset megkülönböztethetetlen egy véletlen permutációtól.",
      en: "Classically, below c√2ⁿ queries, collision probability is ≤ T²/2ⁿ ≪ 1, so outputs look identical to a random permutation (s = 0ⁿ).",
      zh: "经典算法在查询少于 c√2ⁿ 次时几乎不可能碰到碰撞，因此输出分布与随机置换（s=0ⁿ）完全无法区分。",
      de: "Klassisch ist die Kollisionswahrscheinlichkeit unter √2ⁿ winzig (≤ T²/2ⁿ), sodass s≠0ⁿ wie eine Zufallspermutation wirkt."
    }
  },
  {
    id: "th4", code: "T4", pillar: "Algorithms", ch: "ch4", chRef: "Ch. 4",
    statement: {
      hu: "Shor Faktorizálási Tétele: Bármely N összetett egész nemtriviális osztója megtalálható polinomiális, ~O((log N)²) kvantumkapuval (tehát Factoring ∈ BQP).",
      en: "Shor's Factoring Theorem: Any composite integer N can be factored in polynomial quantum time (~(log N)² gates), placing Factoring in BQP.",
      zh: "Shor 分解定理：任意合数 N 的非平凡因子可在量子多项式时间（约 (log N)² 门）内求出，故 Factoring ∈ BQP。",
      de: "Shors Faktorisierungssatz: Jede zusammengesetzte Zahl N lässt sich mit ~(log N)² Quantengattern faktorisieren (Factoring ∈ BQP)."
    },
    intuition: {
      hu: "A x^a mod N függvény r periódusa QFT-vel éles csúcsokat ad a c·q/r frekvenciáknál; lánctörtekkel visszanyerjük r-t, majd gcd(x^{r/2}±1, N) kiadja az osztót.",
      en: "The periodic state ∑|jr+s⟩ interferes under QFT into sharp spikes near multiples of q/r; continued fractions extract r and gcd(x^{r/2}±1, N) yields factors.",
      zh: "周期叠加态 ∑|jr+s⟩ 经 QFT 后在 q/r 整数倍处相长干涉出尖峰，连分数恢复周期 r，再用 gcd(x^{r/2}±1, N) 求出因子。",
      de: "Der periodische Zustand interferiert unter QFT zu scharfen Peaks bei Vielfachen von q/r; Kettenbrüche liefern r und ggT den Faktor."
    }
  },
  {
    id: "th5", code: "T5", pillar: "Search & Optimality", ch: "ch5", chRef: "Ch. 5",
    statement: {
      hu: "Grover-keresés & BBBV-optimalitás: Rendezettlen N-elemű keresés O(√N) kvantumlekérdezéssel megoldható, és ennél gyorsabb (o(√N)) kvantumalgoritmus nem létezik (Θ(√N)).",
      en: "Grover Search & BBBV Optimality: Unstructured search on N items takes Θ(√N) quantum queries—Grover's O(√N) upper bound matches the Ω(√N) lower bound.",
      zh: "Grover 搜索与 BBBV 最优性：N 项无序搜索的量子查询复杂度紧致为 Θ(√N)，平方级加速已是理论极限。",
      de: "Grover-Suche & Optimalität: Unstrukturierte Suche unter N Elementen benötigt exakt Θ(√N) Quantenabfragen."
    },
    intuition: {
      hu: "Felső korlát: két tükrözés 2θ ≈ 2/√N szöggel forgat. Alsó korlát: a polinommódszer (Ehlich–Zeller), az ellenfél-módszer és a hibrid módszer egyaránt Ω(√N)-t kényszerít ki.",
      en: "Upper bound: two reflections rotate by 2θ ≈ 2/√N. Lower bound: polynomial degree, adversary matrix, and hybrid method all force Ω(√N) queries.",
      zh: "上界：每次双反射旋转 2θ ≈ 2/√N；下界：多项式方法、对手方法与混合法皆独立证明必须 Ω(√N) 次查询。",
      de: "Obergrenze: 2θ-Drehung pro Schritt. Untergrenze: Polynom-, Adversary- und Hybridmethode erzwingen Ω(√N)."
    }
  },
  {
    id: "th6", code: "T6", pillar: "Simulation & Linear Algebra", ch: "ch6", chRef: "Ch. 6",
    statement: {
      hu: "QSVT Polinom-transzformációs Tétel (Gilyén–Su–Low–Wiebe): Egy A mátrix blokk-kódolásából d hívással előállítható bármely d-edfokú P(A) (|P|≤1/4) blokk-kódolása — egyesítve a Hamilton-szimulációt, HHL-t és Grover-t.",
      en: "QSVT Theorem (Gilyén–Su–Low–Wiebe): Given a block-encoding of A, any degree-d bounded polynomial P(A) can be block-encoded in O(d) calls, unifying Hamiltonian simulation, HHL, and amplitude amplification.",
      zh: "量子奇异值变换定理（QSVT）：给定矩阵 A 的块编码，仅用 O(d) 次调用即可实现任意有界 d 次多项式 P(A) 的块编码，统一了哈密顿模拟、HHL 与振幅放大。",
      de: "QSVT-Satz: Aus einem Block-Encoding von A entsteht mit O(d) Aufrufen ein Block-Encoding von P(A) — vereint Hamilton-Simulation, HHL und Suche."
    },
    intuition: {
      hu: "Váltakozó fázisszögekkel az egyes szinguláris értékek 2×2 altereiben Csebisev-szerű polinomokat szintetizálunk, így e^{iHt} O(st+log(1/ε)), A⁻¹ pedig O(κ log(κ/ε)) fokkal közelíthető.",
      en: "Alternating phase rotations synthesize polynomial transformations simultaneously inside every 2×2 singular-value subspace.",
      zh: "通过在每个 2×2 奇异值不变子空间中交替施加相位旋转，同时对所有奇异值施加低次多项式逼近。",
      de: "Wechselnde Phasenrotationen synthetisieren Polynome gleichzeitig in jedem 2×2-Singulärwert-Unterraum."
    }
  },
  {
    id: "th7", code: "T7", pillar: "Query Complexity", ch: "ch7", chRef: "Ch. 7",
    statement: {
      hu: "Az Általánosított Ellenfél-korlát (ADV±) Optimális: Minden f : D → {0,1} Boole-függvényre Q(f) = Θ(ADV±(f)), és tökéletesen szorzódik kompozíciónál: ADV±(f ◦ gⁿ) = ADV±(f)·ADV±(g).",
      en: "Optimality of Generalized Adversary Bound: For every Boolean function f, Q(f) = Θ(ADV±(f)), with exact multiplicative composition ADV±(f ◦ gⁿ) = ADV±(f)ADV±(g).",
      zh: "广义对手界最优定理：对一切布尔函数都有 Q(f) = Θ(ADV±(f))，且满足无常数损失的精确复合律 ADV±(f◦gⁿ) = ADV±(f)ADV±(g)。",
      de: "Optimalität von ADV±: Für jede Boolesche Funktion gilt Q(f) = Θ(ADV±(f)) mit perfekter Komposition ADV±(f◦gⁿ) = ADV±(f)ADV±(g)."
    },
    intuition: {
      hu: "Erős SDP-dualitás: a primál megoldás alsó korlátot ad, a duál vektorokból pedig közvetlenül konstruálható egy fázisbecsléses O(ADV±)-lekérdezéses kvantumalgoritmus!",
      en: "Strong SDP duality turns any dual solution into two reflections whose phase-estimation circuit computes f in O(ADV±) queries!",
      zh: "强 SDP 对偶性直接把对偶可行解转化为两个反射算符，借助相位估计即可构造出 O(ADV±) 查询的量子算法！",
      de: "Starke SDP-Dualität macht jede duale Lösung über zwei Spiegelungen und Phasenschätzung direkt zu einem Quantenalgorithmus."
    }
  },
  {
    id: "th8", code: "T8", pillar: "Complexity Theory", ch: "ch8", chRef: "Ch. 8",
    statement: {
      hu: "BQP ⊆ PSPACE (Bernstein–Vazirani) és a k-Lokális Hamilton-probléma QMA-teljessége (Kitaev / Kempe–Kitaev–Regev): A kvantumgép polinomiális tárban szimulálható, de alapállapoti energiák megtalálása QMA-teljes már 2-lokálisan is.",
      en: "BQP ⊆ PSPACE & QMA-Completeness of Local Hamiltonian: Quantum circuits can be simulated classically in polynomial space, while 2-local ground-state energy is QMA-complete.",
      zh: "BQP ⊆ PSPACE 与局部哈密顿 QMA 完全性：量子线路可在经典多项式空间模拟，而 2-局部哈密顿基态能量是 QMA 完全问题。",
      de: "BQP ⊆ PSPACE & QMA-Vollständigkeit: Quantenschaltkreise sind in PSPACE simulierbar, das 2-lokale Hamilton-Problem ist QMA-vollständig."
    },
    intuition: {
      hu: "BQP ⊆ PSPACE: kapunként identitást beszúrva egyenként összegezzük az exponenciálisan sok út járulékát, közben újrahasznosítva a memóriát. QMA-teljesség: Kitaev óra-Hamilton-operátora bünteti a hibás átmeneteket.",
      en: "Inserting resolutions of identity between gates sums amplitudes path-by-path in poly space; Kitaev's clock Hamiltonian checks gate transitions via local energy penalties.",
      zh: "在门间插入单位分解即可复用多项式空间逐路径求和；Kitaev 时钟哈密顿量则用局部能量惩罚检验每一步门演化。",
      de: "Pfadsummation spart Speicher (PSPACE); Kitaevs Uhr-Hamiltonian prüft jeden Gatterschritt über lokale Energiestrafen."
    }
  },
  {
    id: "th9", code: "T9", pillar: "Quantum Information", ch: "ch9", chRef: "Ch. 9",
    statement: {
      hu: "Holevo- és Nayak-korlát + Kvantumbizonyítás Klasszikus LDC-kre: m qubit ≤ m klasszikus bitet hordoz, QRAC-hoz m ≥ (1−H(p))n qubit kell — ebből következik, hogy minden klasszikus 2-lekérdezéses lokálisan dekódolható kód exponenciálisan hosszú (N ≥ 2^{Ω(n)})!",
      en: "Holevo/Nayak Bounds & Classical LDC Lower Bound: m qubits hold ≤ m bits and QRACs need (1−H(p))n qubits—proving purely classical 2-query Locally Decodable Codes require exponential length N ≥ 2^{Ω(n)}.",
      zh: "Holevo/Nayak 界与经典 LDC 指数下界：量子随机访问码下界 m ≥ (1−H(p))n 反过来严格证明了纯经典的 2-查询局部可解码码长度必为指数级 N ≥ 2^{Ω(n)}！",
      de: "Holevo/Nayak-Schranken & Klassische LDCs: Die QRAC-Schranke beweist rein klassisch, dass 2-Query-LDCs exponentielle Länge N ≥ 2^{Ω(n)} brauchen!"
    },
    intuition: {
      hu: "A 2-lekérdezéses klasszikus kódszót (−1)^{C(x)_j} fázisokba töltve log N qubites kvantum random-access kódot kapunk, amire Nayak tétele azonnal log N = Ω(n) alsó korlátot ad!",
      en: "Encoding a classical 2-LDC codeword into phases of a log N-qubit state turns it into a QRAC; Nayak's bound immediately forces log N = Ω(n)!",
      zh: "将经典 2-LDC 码字编码进 log N 比特量子态相位即可得到 QRAC，套用 Nayak 定理立刻迫使 log N = Ω(n)！",
      de: "Kodiert man ein 2-LDC-Codewort in Phasen eines log-N-Qubit-Zustands, entsteht ein QRAC — Nayaks Schranke erzwingt log N = Ω(n)!"
    }
  },
  {
    id: "th10", code: "T10", pillar: "Non-Locality & Crypto", ch: "ch10", chRef: "Ch. 10",
    statement: {
      hu: "Bell-tétel & A Tökéletes Kvantum Bit-Commitment Lehetetlensége: Az összefonódás cáfolja a lokális realizmust (CHSH: 85,36% > 75%), viszont a Schmidt-felbontás miatt nem létezik egyszerre tökéletesen rejtő és tökéletesen kötő kvantum bit-commitment.",
      en: "Bell's Theorem & Impossibility of Perfect Quantum Bit Commitment: Entanglement refutes local realism (85.36% > 75%), yet Schmidt decomposition rules out perfectly concealing AND perfectly binding bit commitment.",
      zh: "贝尔定理与完美量子比特承诺不可能性：纠缠推翻定域实在论（85.36% > 75%），但施密特分解证明不存在同时完美隐藏且完美绑定的量子比特承诺。",
      de: "Bell-Satz & Unmöglichkeit perfekter Bit-Commitments: Verschränkung widerlegt den lokalen Realismus, aber Schmidt-Zerlegung verhindert perfekte Quanten-Bit-Commitments."
    },
    intuition: {
      hu: "Ha Bob redukált sűrűségmátrixa azonos b=0 és b=1 esetén (tökéletes elrejtés), akkor Alice lokális unitér báziscserével bármikor átválthat |φ₀⟩-ról |φ₁⟩-re, így nem kötött a választásához!",
      en: "If Bob's reduced state is identical for b=0 and b=1 (perfect concealing), Alice can locally rotate her Schmidt basis to switch |φ₀⟩ ↔ |φ₁⟩ at will!",
      zh: "若 b=0 与 b=1 时 Bob 的约化密度矩阵完全相同（完美隐藏），Alice 只需在本地施加幺正基变换就能随时把 |φ₀⟩ 切换成 |φ₁⟩！",
      de: "Sind Bobs reduzierte Dichtematrizen für b=0 und b=1 gleich, kann Alice ihre Schmidt-Basis lokal unitär von |φ₀⟩ nach |φ₁⟩ drehen!"
    }
  },
  {
    id: "th11", code: "T11", pillar: "Stabilizers", ch: "ch11", chRef: "Ch. 11",
    statement: {
      hu: "Gottesman–Knill Tétel: Minden mérés-vezérelt Clifford-áramkör ({H, S, CNOT} + Pauli-mérések) pontosan szimulálható klasszikus polinomiális időben O(n²) bites stabilizátor-táblával.",
      en: "Gottesman–Knill Theorem: Every measurement-controlled Clifford circuit ({H, S, CNOT} + Pauli measurements) can be simulated classically in polynomial time using an O(n²)-bit stabilizer tableau.",
      zh: "Gottesman–Knill 定理：任意带测量控制的 Clifford 线路皆可用 O(n²) 比特的稳定子表在经典多项式时间内精确模拟。",
      de: "Gottesman–Knill-Theorem: Jeder messungsgesteuerte Clifford-Schaltkreis ist klassisch in Polynomialzeit über ein O(n²)-Bit-Tableau simulierbar."
    },
    intuition: {
      hu: "2ⁿ amplitúdó helyett csak n db Pauli-generátort tárolunk; Clifford-kapuk konjugációval Pauli-t Pauli-ba visznek, antikommutáló mérés pedig 50-50% érmefeldobással frissíti az egyik generátort.",
      en: "Instead of tracking 2ⁿ amplitudes, store n Pauli generators; Clifford conjugation maps Paulis to Paulis, and anti-commuting measurements flip a fair coin and swap one generator.",
      zh: "不跟踪 2ⁿ 个振幅，而只维护 n 个泡利生成元；Clifford 共轭保持泡利群封闭，反对易测量只需抛硬币替换一个生成元。",
      de: "Statt 2ⁿ Amplituden genügen n Pauli-Generatoren; Clifford-Konjugation erhält die Pauligruppe, antikommutierende Messungen ersetzen einen Generator."
    }
  },
  {
    id: "th12", code: "T12", pillar: "Fault Tolerance", ch: "ch11", chRef: "Ch. 11",
    statement: {
      hu: "Hibatűrési Küszöbtétel (Threshold Theorem): Ha a fizikai hibaarány p < p_th, akkor k = O(log log T) szintű kód-konkatenációval T = poly(n) lépéses kvantumszámítás megbízhatóan lefuttatható polilogaritmikus többlet-erőforrással.",
      en: "Fault-Tolerance Threshold Theorem: Below a constant hardware error threshold p_th, k = O(log log T) levels of concatenated fault-tolerant QEC suppress logical error doubly-exponentially with polylog overhead.",
      zh: "容错阈值定理：当硬件物理错误率低于常数阈值 p_th 时，k = O(log log T) 层级联容错编码可双指数压低逻辑错误率，仅需多对数资源开销。",
      de: "Schwellenwertsatz der Fehlertoleranz: Unterhalb von p_th drücken k = O(log log T) Verkettungsebenen die logische Fehlerrate doppelt-exponentiell bei polylogarithmischem Overhead."
    },
    intuition: {
      hu: "Minden szinten p → c·p², így k szint után (c·p)^{2^k} dupla-exponenciálisan zsugorodik, miközben a qubitek száma csak C^k = (log T)^{O(1)} tényezővel nő!",
      en: "Each level squares the error (p → c·p²), shrinking logical error doubly-exponentially as (cp)^{2^k} while qubit overhead grows only as C^k = polylog(T).",
      zh: "每级联一层错误率就平方（p → c·p²），k 层后双指数衰减为 (cp)^{2^k}，而比特开销仅增至 C^k = polylog(T)。",
      de: "Jede Ebene quadriert den Fehler (p → cp²): doppelt-exponentielle Unterdrückung (cp)^{2^k} bei nur C^k = polylog(T) Overhead."
    }
  }
];

window.QC.myths = [
  {
    tag: "MYTH #1 • PARALLELISM",
    q: {
      hu: "„A kvantumszámítógép egyszerűen kipróbálja egyszerre az összes 2ⁿ megoldást, és kiolvassa a jót!”",
      en: "“A quantum computer simply tries all 2ⁿ solutions in parallel and reads out the right answer!”",
      zh: "“量子计算机只需同时尝试全部 2ⁿ 个解，然后直接读出正确答案！”",
      de: "„Ein Quantencomputer probiert einfach alle 2ⁿ Lösungen parallel aus und liest die richtige ab!“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> A kvantumpárhuzamosság valóban előállítja a ∑|z⟩|f(z)⟩ szuperpozíciót egyetlen lépésben, de ha ezt megmérjük, csak egyetlen <em>egyenletesen véletlen</em> (z, f(z)) párt kapunk — pontosan annyit, mint egy klasszikus véletlen próbálkozással! A valódi kvantumelőny titka az <strong>interferencia</strong>: úgy kell megtervezni az áramkört (pl. QFT-vel vagy Grover-tükrözésekkel), hogy a rossz utak amplitúdói kioltsák egymást, a jók pedig erősítsék egymást.",
      en: "<strong>FALSE!</strong> Quantum parallelism creates ∑|z⟩|f(z)⟩ in one step, but measuring it yields only a single uniformly random (z, f(z))—no better than classical coin-flipping! Real quantum speedup requires carefully engineered <strong>interference</strong> so wrong paths cancel destructively and right answers reinforce.",
      zh: "<strong>错误！</strong>量子并行性确实能一步造出 ∑|z⟩|f(z)⟩，但直接测量只会随机吐出单个 (z, f(z))，并不比经典随机猜更好！真正的加速秘诀在于精心设计的<strong>量子干涉</strong>：让错误路径相消、正确路径相长。",
      de: "<strong>FALSCH!</strong> Quantenparallelismus erzeugt zwar ∑|z⟩|f(z)⟩, aber eine Messung liefert nur ein zufälliges Paar — nicht besser als klassisches Raten. Echter Speedup entsteht erst durch gezielte <strong>Interferenz</strong>."
    }
  },
  {
    tag: "MYTH #2 • NP-COMPLETE",
    q: {
      hu: "„A kvantumszámítógép minden NP-teljes problémát (pl. SAT, utazó ügynök) pillanatok alatt megold!”",
      en: "“Quantum computers will effortlessly solve all NP-complete problems (SAT, TSP) in polynomial time!”",
      zh: "“量子计算机能在多项式时间内轻松攻克所有 NP 完全问题（如 SAT、旅行商问题）！”",
      de: "„Quantencomputer lösen alle NP-vollständigen Probleme (SAT, TSP) mühelos in Polynomialzeit!“"
    },
    a: {
      hu: "<strong>VALÓSZÍNŰLEG HAMIS!</strong> A strukturálatlan keresésre Grover algoritmusa „csak” kvadratikus (2^{n/2}) gyorsítást ad, és a polinommódszer bizonyítja, hogy fekete-dobozos keresésnél ennél jobb nem létezik. Ráadásul az utazó ügynök (TSP) esetében a klasszikus dinamikus programozás (2ⁿ) gyorsabb, mint a naiv Grover (√n!)! Általános vélekedés szerint <strong>NP ⊈ BQP</strong>.",
      en: "<strong>LIKELY FALSE!</strong> Grover gives only a quadratic speedup (2^{n/2}) over brute force, and query lower bounds prove black-box search cannot beat √N. For TSP, classical dynamic programming (2ⁿ) actually beats naive Grover (√n!). Computer scientists strongly believe <strong>NP ⊈ BQP</strong>.",
      zh: "<strong>极可能错误！</strong>Grover 对暴力搜索仅提供平方级加速（2^{n/2}），且查询下界证明黑盒搜索无法突破 √N。对于 TSP，经典动态规划（2ⁿ）甚至远快于朴素 Grover（√n!）。学界普遍认为 <strong>NP ⊈ BQP</strong>。",
      de: "<strong>WAHRSCHEINLICH FALSCH!</strong> Grover liefert nur eine quadratische Beschleunigung (2^{n/2}); bei TSP schlägt klassische dynamische Programmierung (2ⁿ) naives Grover (√n!). Vermutlich gilt <strong>NP ⊈ BQP</strong>."
    }
  },
  {
    tag: "MYTH #3 • ENTANGLEMENT & FTL",
    q: {
      hu: "„Az összefonódás és a kvantumteleportáció fénynél gyorsabb adatátvitelt tesz lehetővé!”",
      en: "“Entanglement and quantum teleportation allow faster-than-light communication!”",
      zh: "“量子纠缠与量子隐形传态可以实现超光速通信！”",
      de: "„Verschränkung und Quantenteleportation ermöglichen überlichtschnelle Kommunikation!“"
    },
    a: {
      hu: "<strong>HAMIS!</strong> A no-signaling tétel szerint Alice bármilyen lokális unitér művelete vagy mérése változatlanul hagyja Bob lokális sűrűségmátrixát (ρ_B = I/2). A kvantumteleportáció során Alice-nek <strong>2 klasszikus bitet</strong> (ab) kell átküldenie Bobnak hagyományos, legfeljebb fénysebességű csatornán, különben Bob qubitje teljesen véletlen zaj marad!",
      en: "<strong>FALSE!</strong> By the no-signaling theorem, any local unitary or measurement by Alice leaves Bob's reduced density matrix ρ_B unchanged (I/2). Teleportation strictly requires sending <strong>2 classical bits</strong> at ≤ speed of light before Bob can recover |ψ⟩.",
      zh: "<strong>错误！</strong>无信号定理表明，Alice 无论做何种局域操作或测量，Bob 的约化密度矩阵 ρ_B 均纹丝不动（I/2）。隐形传态必须通过不超过光速的经典信道发送 <strong>2 比特经典信息</strong>，否则 Bob 手里只是完全随机噪声。",
      de: "<strong>FALSCH!</strong> Nach dem No-Signaling-Theorem ändert keine lokale Operation von Alice Bobs Dichtematrix ρ_B = I/2. Teleportation braucht zwingend <strong>2 klassische Bits</strong> (≤ Lichtgeschwindigkeit)."
    }
  },
  {
    tag: "MYTH #4 • CRYPTOGRAPHY",
    q: {
      hu: "„Ha megépül egy nagy kvantumszámítógép, az internet összes titkosítása azonnal megsemmisül!”",
      en: "“Once a large quantum computer is built, all encryption on the internet will be permanently broken!”",
      zh: "“一旦大型量子计算机建成，互联网上的所有加密都将彻底失效！”",
      de: "„Sobald große Quantencomputer existieren, ist sämtliche Verschlüsselung im Internet zerstört!“"
    },
    a: {
      hu: "<strong>TÚLZÁS!</strong> Shor algoritmusa valóban feltöri a jelenlegi nyilvános kulcsú rendszereket (RSA, Diffie–Hellman, ECC), amelyek prímtényezős felbontáson és diszkrét logaritmuson alapulnak. Ugyanakkor a szimmetrikus titkosítás (AES-256) ellen Grover csak kulcsméret-felezést ér el (2^{128} még mindig feltörhetetlen), és már léteznek <strong>posztkvantum (PQC, pl. rácsalapú LWE)</strong> klasszikus algoritmusok, valamint a fizikailag biztonságos <strong>BB84 QKD</strong> is.",
      en: "<strong>OVERSTATED!</strong> Shor's algorithm breaks RSA, Diffie–Hellman, and ECC. However, symmetric ciphers like AES-256 survive Grover with 128-bit security, classical <strong>post-quantum cryptography (PQC, e.g., LWE lattices)</strong> is already standardized, and <strong>BB84 QKD</strong> offers information-theoretic security.",
      zh: "<strong>言过其实！</strong>Shor 确实攻破 RSA、DH 与椭圆曲线，但对称加密 AES-256 在 Grover 攻击下仍有 2^{128} 安全性；且经典<strong>后量子密码（如格密码 LWE）</strong>已实现标准化，另有信息论安全的 <strong>BB84 QKD</strong>。",
      de: "<strong>ÜBERTRIEBEN!</strong> Shor bricht RSA, DH und ECC, aber AES-256 bleibt gegen Grover sicher (2^{128}), klassische <strong>Post-Quanten-Kryptographie (LWE-Gitter)</strong> existiert bereits, ebenso wie <strong>BB84-QKD</strong>."
    }
  },
  {
    tag: "MYTH #5 • QML & BIG DATA",
    q: {
      hu: "„A kvantum gépi tanulás (QML / HHL) minden klasszikus Big Data és AI feladatot exponenciálisan felgyorsít!”",
      en: "“Quantum Machine Learning (QML / HHL) gives exponential speedups on every classical Big Data & AI workload!”",
      zh: "“量子机器学习（QML / HHL）能给所有经典大数据与人工智能任务带来指数级加速！”",
      de: "„Quantum Machine Learning (QML / HHL) beschleunigt jedes klassische Big-Data- und KI-Problem exponentiell!“"
    },
    a: {
      hu: "<strong>KOMOLY BUKTATÓK VANNAK!</strong> A HHL és a kvantum-PCA feltételezi, hogy a klasszikus adatok polilogaritmikus időben betölthetők kvantumállapotba (|b⟩), a mátrix ritka és kis κ kondíciószámú, és elég egyetlen skalár kimenet. Továbbá eloszlásfüggetlen PAC-tanulásban a kvantumminták nem verik meg a klasszikus VC-dimenzió korlátot, több „exponenciális” QML-algoritmust pedig klasszikusan dekvantizáltak!",
      en: "<strong>READ THE FINE PRINT!</strong> HHL and QPCA assume fast polylog loading of |b⟩, sparsity, tiny condition number κ, and scalar readout. In distribution-independent PAC learning, quantum examples give zero asymptotic sample advantage, and several QML algorithms were classically dequantized.",
      zh: "<strong>务必细看前提条件！</strong>HHL 与 QPCA 依赖极快的数据加载 |b⟩、稀疏性、极小条件数 κ 且只输出标量结果；分布无关 PAC 样本复杂度并无渐近优势，且多项 QML 算法已被去量子化。",
      de: "<strong>KLEINGEDRUCKTES BEACHTEN!</strong> HHL & QPCA setzen schnelles Laden von |b⟩, Dünnbesetztheit, kleines κ und skalare Ausgabe voraus; mehrere QML-Verfahren wurden klassisch dequantisiert."
    }
  },
  {
    tag: "MYTH #6 • ANALOG NOISE",
    q: {
      hu: "„A kvantumszámítógépek sosem lesznek skálázhatók, mert a kvantumhibák folytonosak és a No-Cloning miatt nem lehet ismétléses hibajavítást csinálni!”",
      en: "“Quantum computers can never scale because errors are continuous and No-Cloning forbids classical repetition error correction!”",
      zh: "“由于量子误差连续且不可克隆定理禁止重复编码，量子计算机永远无法纠错扩展！”",
      de: "„Quantencomputer sind nicht skalierbar, weil Fehler kontinuierlich sind und No-Cloning Redundanz verbietet!“"
    },
    a: {
      hu: "<strong>MEGOLDOTT ELMÉLETI PROBLÉMA (1995–1997)!</strong> A szindrómamérés diszkretizálja a folytonos hibákat véges Pauli-hibákká (I, X, Y, Z), az összefonódott kódterek (Shor 9-qubit, Steane 7-qubit, surface code) klónozás nélkül védenek, a Küszöbtétel pedig bizonyítja: ha a hardverhiba p < p_th, akkor polilogaritmikus többlettel tetszőlegesen hosszú számítás futtatható!",
      en: "<strong>SOLVED IN THEORY!</strong> Syndrome measurement discretizes continuous errors into finite Pauli errors {I, X, Y, Z}, entangled codes (Shor, Steane, surface code) bypass no-cloning, and the Threshold Theorem proves scalable fault tolerance below p_th!",
      zh: "<strong>理论上已彻底破解！</strong>综合征测量将连续误差离散化为有限泡利错误，纠缠编码（Shor、Steane、表面码）绕开不可克隆限制，阈值定理保证低于 p_th 即可容错扩展！",
      de: "<strong>THEORETISCH GELÖST!</strong> Syndrommessungen diskretisieren kontinuierliche Fehler zu Paulis, verschränkte Codes umgehen No-Cloning, und der Schwellenwertsatz beweist Skalierbarkeit unter p_th!"
    }
  }
];

window.QC.pioneers = [
  { name: "Richard Feynman", area: "Foundations", milestone: "Quantum Simulators (1982)", ch: "ch6", impact: { hu: "Felvetette, hogy kvantumrendszerek szimulálására magának a számítógépnek is kvantummechanikainak kell lennie.", en: "Proposed controllable quantum systems to simulate quantum physics.", zh: "提出用可控量子系统模拟量子物理的开创性构想。", de: "Schlug steuerbare Quantensysteme zur Simulation der Quantenphysik vor." } },
  { name: "David Deutsch", area: "Foundations", milestone: "Universal QTM & Deutsch–Jozsa (1985, 1992)", ch: "ch1", impact: { hu: "Megalkotta az univerzális kvantum Turing-gépet és az első kvantumalgoritmust (Jozsával).", en: "Defined the universal quantum Turing machine and (with Jozsa) the first quantum algorithm.", zh: "定义了通用量子图灵机，并与 Jozsa 提出首个量子算法。", de: "Definierte die universelle Quanten-Turingmaschine und den Deutsch–Jozsa-Algorithmus." } },
  { name: "John Bell", area: "Non-Locality", milestone: "Bell's Inequality (1964)", ch: "ch9", impact: { hu: "Megmutatta, hogy a kvantummechanika korrelációi kísérletileg cáfolják minden lokális rejtett változós elméletet.", en: "Proved quantum entanglement produces correlations impossible under local realism.", zh: "证明量子纠缠关联无法被任何定域隐变量理论复现。", de: "Bewies, dass Quantenverschränkung lokal-realistische Theorien experimentell widerlegbar macht." } },
  { name: "Alain Aspect", area: "Non-Locality", milestone: "Bell Test Experiments (1981–82)", ch: "ch9", impact: { hu: "Kísérletileg igazolta a Bell-egyenlőtlenség megsértését fotonpárokkal (2022-es Nobel-díj).", en: "Experimentally verified Bell inequality violations with entangled photons (2022 Nobel Prize).", zh: "实验验证纠缠光子违背贝尔不等式（2022 诺贝尔物理学奖）。", de: "Bestätigte experimentell die Verletzung der Bell-Ungleichung (Nobelpreis 2022)." } },
  { name: "Charles Bennett & Gilles Brassard", area: "Cryptography", milestone: "BB84 QKD (1984) & Teleportation (1993)", ch: "ch10", impact: { hu: "Megalapozták a kvantumkriptográfiát (BB84) és társszerzőként a kvantumteleportációt.", en: "Co-invented BB84 quantum key distribution and co-discovered quantum teleportation.", zh: "共同发明 BB84 量子密钥分发并参与发现量子隐形传态。", de: "Miterfinder von BB84-QKD und Quantenteleportation." } },
  { name: "Ethan Bernstein & Umesh Vazirani", area: "Complexity", milestone: "BQP ⊆ PSPACE & BV Algorithm (1993)", ch: "ch8", impact: { hu: "Megalapozták a kvantum-komplexitáselméletet, bevezették a BQP-t és a BV-problémát.", en: "Founded quantum complexity theory, defined BQP, and proved BQP ⊆ PSPACE.", zh: "奠基量子计算复杂性理论，提出 BQP 与 BV 算法并证明 BQP ⊆ PSPACE。", de: "Begründeten die Quantenkomplexitätstheorie und bewiesen BQP ⊆ PSPACE." } },
  { name: "Daniel Simon", area: "Algorithms", milestone: "Simon's Algorithm (1994)", ch: "ch2", impact: { hu: "Első bizonyított exponenciális kvantumelőny véletlenített algoritmusokkal szemben; Shor közvetlen ihletője.", en: "First exponential quantum speedup over randomized algorithms; directly inspired Shor.", zh: "首个相对经典随机算法的指数加速，直接启发了 Shor 算法。", de: "Erster exponentieller Speedup gegenüber randomisierten Algorithmen; direkte Inspiration für Shor." } },
  { name: "Peter Shor", area: "Algorithms & QEC", milestone: "Factoring (1994) & 9-Qubit Code (1995)", ch: "ch4", impact: { hu: "Felfedezte a polinomiális kvantum-faktorizálást ÉS az első kvantum-hibajavító kódot.", en: "Discovered polynomial-time quantum factoring/dlog AND the first quantum error-correcting code.", zh: "发明多项式时间大数分解与离散对数算法，并提出首个量子纠错码。", de: "Entdeckte Quantenfaktorisierung UND den ersten Quantenfehlerkorrekturcode." } },
  { name: "Lov Grover", area: "Algorithms", milestone: "Quantum Database Search (1996)", ch: "ch5", impact: { hu: "Megalkotta a széles körben alkalmazható O(√N) kvantumkereső algoritmust.", en: "Invented the widely applicable O(√N) quantum search algorithm.", zh: "发明应用极为广泛的 O(√N) 无序数据库量子搜索算法。", de: "Erfand den universell einsetzbaren O(√N)-Quantensuchalgorithmus." } },
  { name: "Alexei Kitaev", area: "Complexity & QEC", milestone: "Phase Estimation, QMA-Complete Local Hamiltonian, Toric Code", ch: "ch8", impact: { hu: "Kvantum fázisbecslés, QMA-teljesség (óra-Hamilton), topologikus hibajavítás és Solovay–Kitaev.", en: "Pioneered QPE, Abelian HSP, QMA-completeness of Local Hamiltonian, and topological QEC.", zh: "提出相位估计、局部哈密顿 QMA 完全性及拓扑量子纠错码。", de: "Pionier von QPE, QMA-Vollständigkeit (Uhr-Hamiltonian) und topologischer QEC." } },
  { name: "Alexander Holevo", area: "Quantum Info", milestone: "Holevo's Bound (1973)", ch: "ch9", impact: { hu: "Bebizonyította a kvantumállapotokból kinyerhető klasszikus információ fundamentális felső korlátját.", en: "Established the fundamental upper bound on accessible classical information in quantum states.", zh: "确立了量子态可提取经典信息的根本容量上限。", de: "Bewies die fundamentale Obergrenze klassischer Information in Quantenzuständen." } },
  { name: "Andrew Steane", area: "QEC", milestone: "7-Qubit Transversal Code (1996)", ch: "ch11", impact: { hu: "Megalkotta a CSS/Steane 7-qubites kódot, amelyen a Clifford-kapuk transzverzálisan működnek.", en: "Constructed the 7-qubit Steane code supporting transversal Clifford gates.", zh: "构造了支持横向 Clifford 门的 7 比特 Steane 纠错码。", de: "Entwarf den 7-Qubit-Steane-Code mit transversalen Clifford-Gattern." } },
  { name: "Daniel Gottesman & Emanuel Knill", area: "Stabilizers & QEC", milestone: "Stabilizer Formalism & Gottesman–Knill (1997–98)", ch: "ch11", impact: { hu: "Kidolgozták a stabilizátor-formalizmust és igazolták a Clifford-áramkörök klasszikus szimulálhatóságát.", en: "Developed the stabilizer formalism and proved efficient classical simulation of Clifford circuits.", zh: "创立稳定子形式体系并证明 Clifford 线路可高效经典模拟。", de: "Entwickelten den Stabilisatorformalismus und das Gottesman–Knill-Theorem." } },
  { name: "Dorit Aharonov & Michael Ben-Or", area: "Fault Tolerance", milestone: "Threshold Theorem (1997)", ch: "ch11", impact: { hu: "Szigorúan igazolták a hibatűrési küszöbtételt (Knill–Laflamme–Zurekkel párhuzamosan).", en: "Rigorously proved the fault-tolerance threshold theorem (alongside Knill–Laflamme–Zurek).", zh: "严格证明了容错量子计算阈值定理（与 Knill–Laflamme–Zurek 同期）。", de: "Bewiesen streng den Schwellenwertsatz der fehlertoleranten Quantenberechnung." } },
  { name: "Andris Ambainis", area: "Query & Walks", milestone: "Quantum Adversary Method (2000) & Element Distinctness (2004)", ch: "ch7", impact: { hu: "Megalkotta az ellenfél-módszert alsó korlátokra és az O(n^{2/3}) kvantumséta ütközéskeresőt.", en: "Invented the quantum adversary lower-bound method and optimal O(n^{2/3}) element distinctness walk.", zh: "创立量子对手下界方法及最优 O(n^{2/3}) 元素相异性量子行走算法。", de: "Erfand die Adversary-Methode und den optimalen O(n^{2/3})-Quantum-Walk." } },
  { name: "Mario Szegedy & Frédéric Magniez", area: "Quantum Walks", milestone: "Szegedy Walks (2004) & MNRS Search (2007)", ch: "ch5", impact: { hu: "Általánosították a Markov-láncokat unitér kvantumsétákká és megadták az S+(C+U/√δ)/√ε keretet.", en: "Quantized general Markov chains and unified quantum-walk search complexity.", zh: "将一般马尔可夫链量子化并统一了量子行走搜索复杂度框架。", de: "Quantisierten allgemeine Markov-Ketten und vereinheitlichten Quantum-Walk-Suche." } },
  { name: "Aram Harrow, Avinatan Hassidim & Seth Lloyd", area: "Linear Algebra", milestone: "HHL Algorithm (2009)", ch: "ch6", impact: { hu: "Megalkották a kvantum lineáris egyenletrendszer-megoldót (HHL), elindítva a kvantum lineáris algebra hullámát.", en: "Invented the HHL quantum linear systems algorithm, sparking quantum linear algebra and QML.", zh: "提出 HHL 量子线性方程组求解算法，掀起了量子线性代数与 QML 研究热潮。", de: "Erfanden den HHL-Algorithmus für lineare Gleichungssysteme." } },
  { name: "András Gilyén, Guang Hao Low & Isaac Chuang", area: "Simulation", milestone: "Qubitization & QSVT (2016–2019)", ch: "ch6", impact: { hu: "Egységesítették a modern kvantumalgoritmusokat a Quantum Singular Value Transformation keretében.", en: "Unified modern quantum algorithms via Quantum Signal Processing and QSVT.", zh: "通过量子信号处理与 QSVT 大一统了现代量子算法设计框架。", de: "Vereinheitlichten moderne Quantenalgorithmen über QSP und QSVT." } },
  { name: "Ben Reichardt & Peter Høyer / Troy Lee / Robert Špalek", area: "Query Complexity", milestone: "ADV± Tightness & Span Programs (2007–2011)", ch: "ch7", impact: { hu: "Megmutatták, hogy a negatív súlyos ellenfél-korlát pontosan karakterizálja a kvantum lekérdezési komplexitást.", en: "Proved the negative-weights adversary bound ADV± is tight for all Boolean functions.", zh: "证明负权广义对手界 ADV± 对所有布尔函数皆为紧致刻画。", de: "Bewiesen die Exaktheit der verallgemeinerten Adversary-Schranke ADV±." } },
  { name: "Harry Buhrman, Richard Cleve & Ronald de Wolf", area: "Communication", milestone: "Quantum Communication & Fingerprinting (1998–2004)", ch: "ch9", impact: { hu: "Elosztott DJ/Grover protokollok, kvantum-ujjlenyomat (SWAP-teszt) és a klasszikus 2-LDC alsó korlát.", en: "Distributed DJ/Grover protocols, quantum fingerprinting, and quantum lower bounds for classical 2-LDCs.", zh: "开创分布式量子通信、量子指纹（SWAP 测试）以及经典 2-LDC 的量子下界证明。", de: "Verteiltes DJ/Grover, Quanten-Fingerprinting und Quantenbeweis klassischer 2-LDC-Schranken." } },
  { name: "Scott Aaronson", area: "Complexity & QML", milestone: "Collision Lower Bound, BosonSampling, PAC State Learning", ch: "ch10", impact: { hu: "Számos alapvető alsó korlát, kvantumállapotok PAC-tanulhatósága és a QML kritikus elemzése.", en: "Tight collision lower bound (with Shi), quantum state PAC learnability, and critical foundations of QML.", zh: "与 Shi 证得碰撞下界，证明量子态 PAC 可学性并深刻剖析 QML 边界。", de: "Kollisions-Untergrenze, PAC-Lernbarkeit von Quantenzuständen und kritische QML-Analyse." } },
  { name: "John Watrous & Rahul Jain", area: "Complexity", milestone: "QIP = PSPACE (2000–2011)", ch: "ch8", impact: { hu: "Bebizonyították a 3-üzenetes QIP párhuzamosítást és a QIP = IP = PSPACE egyenlőséget.", en: "Proved 3-message parallelization of QIP and the landmark equality QIP = PSPACE.", zh: "证明 QIP 三轮压缩及里程碑式的 QIP = PSPACE 等式。", de: "Bewiesen die 3-Nachrichten-Kompression von QIP sowie QIP = PSPACE." } },
  { name: "Robert Raussendorf & Hans Briegel", area: "MBQC", milestone: "One-Way Quantum Computer (2001)", ch: "ch11", impact: { hu: "Megalkották a klaszterállapotokon futó, kizárólag 1-qubites méréseken alapuló mérésalapú kvantumszámítást.", en: "Invented one-way measurement-based quantum computing on entangled cluster states.", zh: "发明基于纠缠簇态的单向测量型量子计算（MBQC）。", de: "Erfanden den Einweg-Quantencomputer auf Cluster-Zuständen (MBQC)." } },
  { name: "Ewin Tang", area: "QML", milestone: "Quantum-Inspired Dequantization (2018)", ch: "ch10", impact: { hu: "Megmutatta, hogy több alacsony rangú QML-algoritmus (pl. ajánlórendszer) klasszikus mintavétellel is hatékonyan reprodukálható.", en: "Dequantized quantum recommendation systems, clarifying true vs. assumed QML speedups.", zh: "对量子推荐系统实现经典去量子化，厘清了 QML 真实加速边界。", de: "Dequantisierte Quanten-Empfehlungssysteme und schärfte die Grenzen von QML." } }
];

window.QC.quizzes = [
  { id: "q1", chapter: "ch0", q: { hu: "Mi történik, ha a |+⟩ = (|0⟩ + |1⟩)/√2 állapotra még egyszer Hadamard (H) kaput alkalmazunk?", en: "What happens if we apply a Hadamard gate H to the state |+⟩ = (|0⟩ + |1⟩)/√2?", zh: "若对叠加态 |+⟩ = (|0⟩ + |1⟩)/√2 再施加一次阿达马门 H，会得到什么？", de: "Was ergibt die Anwendung des Hadamard-Gatters H auf |+⟩ = (|0⟩ + |1⟩)/√2?" }, options: { hu: ["50%-50% marad a |0⟩ és |1⟩ aránya", "Determinisztikusan |0⟩ lesz a destruktív interferencia miatt", "Determinisztikusan |1⟩ lesz", "Összefonódott EPR-pár keletkezik"], en: ["Stays 50/50 between |0⟩ and |1⟩", "Deterministically returns |0⟩ due to destructive interference on |1⟩", "Deterministically becomes |1⟩", "Creates an entangled EPR pair"], zh: ["保持 |0⟩ 和 |1⟩ 各 50%", "因 |1⟩ 振幅相消干涉而确定性回到 |0⟩", "确定性变为 |1⟩", "产生纠缠 EPR 对"], de: ["Bleibt 50/50 zwischen |0⟩ und |1⟩", "Ergibt deterministisch |0⟩ durch destruktive Interferenz auf |1⟩", "Ergibt deterministisch |1⟩", "Erzeugt ein verschränktes EPR-Paar"] }, correct: 1, exp: { hu: "H|+⟩ = (H|0⟩ + H|1⟩)/√2 = ½(|0⟩+|1⟩+|0⟩−|1⟩) = |0⟩. A +1/2 és −1/2 amplitúdók kioltják egymást |1⟩-en!", en: "H|+⟩ = ½(|0⟩+|1⟩) + ½(|0⟩−|1⟩) = |0⟩. The +½ and −½ amplitudes on |1⟩ cancel out!", zh: "H|+⟩ = ½(|0⟩+|1⟩+|0⟩−|1⟩) = |0⟩，|1⟩ 上的正负振幅恰好完全相消！", de: "H|+⟩ = ½(|0⟩+|1⟩+|0⟩−|1⟩) = |0⟩ — die Amplituden von |1⟩ löschen sich aus!" } },
  { id: "q2", chapter: "ch0", q: { hu: "Hány klasszikus bitet kell Alice-nek elküldenie Bobnak egy ismeretlen 1-qubites állapot teleportálásához 1 megosztott EPR-pár mellett?", en: "How many classical bits must Alice send Bob to teleport an arbitrary unknown 1-qubit state using 1 shared EPR pair?", zh: "借助 1 对共享 EPR 态隐形传态一个未知单量子比特，Alice 必须向 Bob 发送几比特经典信息？", de: "Wie viele klassische Bits muss Alice an Bob senden, um mit 1 EPR-Paar ein unbekanntes Qubit zu teleportieren?" }, options: { hu: ["0 bitet (azonnal megjelenik Bobnál)", "1 bitet", "2 bitet (ab, amely meghatározza az X és Z korrekciót)", "Végtelen sok bitet a komplex amplitúdók miatt"], en: ["0 bits (instantaneous transfer)", "1 bit", "2 bits (ab specifying Bob's X and Z corrections)", "Infinitely many bits for exact amplitudes"], zh: ["0 比特（瞬间传输）", "1 比特", "2 比特（指示 Bob 是否施加 X 和 Z 修正）", "无穷多比特"], de: ["0 Bits (sofortige Übertragung)", "1 Bit", "2 Bits (für Bobs X- und Z-Korrektur)", "Unendlich viele Bits"] }, correct: 2, exp: { hu: "Alice a 2 qubitje méréséből kapott 2 klasszikus bitet (ab) küldi el Bobnak; Bob b=1 esetén X-et, a=1 esetén Z-t alkalmaz, és visszakapja az eredeti állapotot.", en: "Alice sends 2 classical measurement bits ab; Bob applies X if b=1 and Z if a=1 to recover Alice's exact state.", zh: "Alice 发送测量得到的 2 比特经典结果 ab，Bob 据此施加 X/Z 修正即可精确还原原态。", de: "Alice sendet 2 Messbits ab; Bob wendet bei b=1 ein X- und bei a=1 ein Z-Gatter an." } },
  { id: "q3", chapter: "ch1", q: { hu: "Miért fontos a „phase kick-back” trükk (célqubit |−⟩-be állítása) a Deutsch–Jozsa és Bernstein–Vazirani algoritmusokban?", en: "Why is the phase kick-back trick (setting target qubit to |−⟩) essential in Deutsch–Jozsa and Bernstein–Vazirani?", zh: "为什么在 Deutsch–Jozsa 与 Bernstein–Vazirani 算法中将目标比特设为 |−⟩ 的“相位反冲”至关重要？", de: "Warum ist der Phase-Kick-Back-Trick (Ziel-Qubit in |−⟩) in Deutsch–Jozsa und Bernstein–Vazirani zentral?" }, options: { hu: ["Mert gyorsítja a mérés sebességét", "Mert az x_i bitet (−1)^{x_i} fázissá alakítja a címregiszteren anélkül, hogy összefonódna a célqubittel", "Mert megkerüli a No-Cloning tételt", "Mert 2-ről 1-re csökkenti a qubitek számát minden áramkörben"], en: ["It speeds up physical readout", "It encodes x_i as a (−1)^{x_i} phase on the address register without entangling it with the target qubit", "It bypasses No-Cloning", "It halves qubit count for every circuit"], zh: ["它能加快硬件读出速度", "它把 x_i 编码为地址寄存器上的相位 (−1)^{x_i}，且不与目标比特纠缠", "它绕开了不可克隆定理", "它让所有线路比特数减半"], de: ["Beschleunigt die Messung", "Kodiert x_i als Phase (−1)^{x_i} im Adressregister ohne Verschränkung mit dem Ziel-Qubit", "Umgeht No-Cloning", "Halbiert die Qubitzahl jedes Schaltkreises"] }, correct: 1, exp: { hu: "O_x(|i⟩|−⟩) = (−1)^{x_i}|i⟩|−⟩: a célqubit szétválasztható marad, a címregiszter fázisai pedig a záró H⊗ⁿ kapunál interferálhatnak!", en: "O_x(|i⟩|−⟩) = (−1)^{x_i}|i⟩|−⟩ keeps the target unentangled so the final H⊗ⁿ produces clean interference!", zh: "O_x(|i⟩|−⟩) = (−1)^{x_i}|i⟩|−⟩ 保持目标比特不纠缠，从而让末尾的 H⊗ⁿ 产生完美干涉！", de: "O_x(|i⟩|−⟩) = (−1)^{x_i}|i⟩|−⟩ hält das Ziel-Qubit unverschränkt, sodass H⊗ⁿ sauber interferiert!" } },
  { id: "q4", chapter: "ch1", q: { hu: "Hány kvantum- és hány klasszikus lekérdezés kell a Bernstein–Vazirani probléma (rejtett n-bites a megkeresése) megoldásához?", en: "How many quantum vs. classical queries are needed to solve the Bernstein–Vazirani problem (finding hidden n-bit string a)?", zh: "求解 Bernstein–Vazirani 问题（寻找隐藏 n 比特串 a）分别需要多少次量子查询和经典查询？", de: "Wie viele Quanten- bzw. klassische Abfragen benötigt das Bernstein–Vazirani-Problem?" }, options: { hu: ["1 kvantum vs. n klasszikus", "n kvantum vs. 2ⁿ klasszikus", "√n kvantum vs. n klasszikus", "log n kvantum vs. n² klasszikus"], en: ["1 quantum vs. n classical", "n quantum vs. 2ⁿ classical", "√n quantum vs. n classical", "log n quantum vs. n² classical"], zh: ["1 次量子 vs. n 次经典", "n 次量子 vs. 2ⁿ 次经典", "√n 次量子 vs. n 次经典", "log n 次量子 vs. n² 次经典"], de: ["1 Quanten- vs. n klassische Abfragen", "n Quanten- vs. 2ⁿ klassische", "√n Quanten- vs. n klassische", "log n Quanten- vs. n² klassische"] }, correct: 0, exp: { hu: "A H⊗ⁿ O_{x,±} H⊗ⁿ |0ⁿ⟩ áramkör pontosan |a⟩-t ad 1 lekérdezéssel, míg klasszikusan minden lekérdezés legfeljebb 1 bitet árul el a-ról, így n lekérdezés kell.", en: "H⊗ⁿ O_{x,±} H⊗ⁿ |0ⁿ⟩ outputs |a⟩ in 1 query; classically each query yields at most 1 bit of information about the n-bit string a.", zh: "量子线路 1 次查询即可精确输出 |a⟩；经典每次查询至多给出 1 比特信息，故至少需要 n 次。", de: "Quantenmechanisch genügt 1 Abfrage; klassisch liefert jede Abfrage höchstens 1 Bit über den n-Bit-String a." } },
  { id: "q5", chapter: "ch2", q: { hu: "Mit kapunk kimenetként Simon algoritmusának EGYETLEN kvantum-alrutin futtatásából?", en: "What does a SINGLE run of Simon's quantum subroutine output?", zh: "运行一次 Simon 量子子程序会测得什么结果？", de: "Was liefert ein EINZELNER Durchlauf von Simons Quanten-Unterroutine?" }, options: { hu: ["Közvetlenül a titkos s sztringet", "Egy egyenletesen véletlen j ∈ {0,1}ⁿ sztringet, amelyre j·s = 0 (mod 2)", "Egy ütköző (i, i⊕s) párt", "A függvény f(0) értékét"], en: ["The secret string s directly", "A uniformly random j ∈ {0,1}ⁿ satisfying j·s = 0 (mod 2)", "A colliding pair (i, i⊕s)", "The value f(0)"], zh: ["直接输出隐藏串 s", "满足 j·s = 0 (mod 2) 的均匀随机串 j ∈ {0,1}ⁿ", "一对碰撞输入 (i, i⊕s)", "函数值 f(0)"], de: ["Direkt den geheimen String s", "Ein gleichverteilt zufälliges j mit j·s = 0 (mod 2)", "Ein kollidierendes Paar (i, i⊕s)", "Den Wert f(0)"] }, correct: 1, exp: { hu: "A |i⟩ + |i⊕s⟩ szuperpozícióra alkalmazott H⊗ⁿ kioltja az összes j·s = 1 (mod 2) állapotot, így egyenletesen mintázunk az s-re ortogonális hipersíkból.", en: "Applying H⊗ⁿ to (|i⟩+|i⊕s⟩)/√2 cancels all j with j·s = 1 (mod 2), sampling uniformly from s^⊥.", zh: "对 (|i⟩+|i⊕s⟩)/√2 施加 H⊗ⁿ 会消去所有 j·s = 1 的分量，从而在 s 的正交子空间内均匀采样。", de: "H⊗ⁿ auf (|i⟩+|i⊕s⟩)/√2 löscht alle j mit j·s = 1 aus und sampelt gleichförmig aus s^⊥." } },
  { id: "q6", chapter: "ch2", q: { hu: "Melyik valószínűségszámítási jelenség magyarázza a Simon-probléma klasszikus Θ(√2ⁿ) lekérdezési korlátját?", en: "Which probability phenomenon explains the classical Θ(√2ⁿ) query complexity of Simon's problem?", zh: "哪个概率论现象解释了 Simon 问题的经典 Θ(√2ⁿ) 查询复杂度？", de: "Welches Wahrscheinlichkeitsphänomen erklärt die klassische Θ(√2ⁿ)-Komplexität von Simons Problem?" }, options: { hu: ["A nagy számok törvénye", "A születésnap-paradoxon (ütközések száma ~ T²/2ⁿ)", "A centrális határeloszlás-tétel", "A Bayes-tétel"], en: ["Law of large numbers", "The birthday paradox (expected collisions ~ T²/2ⁿ)", "Central limit theorem", "Bayes' theorem"], zh: ["大数定律", "生日悖论（期望碰撞数约 T²/2ⁿ）", "中心极限定理", "贝叶斯定理"], de: ["Gesetz der großen Zahlen", "Das Geburtstagsparadoxon (erwartete Kollisionen ~ T²/2ⁿ)", "Zentraler Grenzwertsatz", "Satz von Bayes"] }, correct: 1, exp: { hu: "T lekérdezés között T(T−1)/2 pár van; mindegyik ~1/2ⁿ eséllyel ütközik, így T = Θ(√2ⁿ) kell az első ütközéshez.", en: "Among T queries there are ~T²/2 pairs, each colliding with probability ~1/2ⁿ, so T = Θ(√2ⁿ) is both necessary and sufficient.", zh: "T 次查询构成约 T²/2 对输入，每对碰撞概率约 1/2ⁿ，因此 T = Θ(√2ⁿ) 既是上界也是下界。", de: "Unter T Abfragen gibt es ~T²/2 Paare mit je ~1/2ⁿ Kollisionschance, also ist T = Θ(√2ⁿ) optimal." } },
  { id: "q7", chapter: "ch3", q: { hu: "Hány elemi kapuból valósítható meg pontosan, illetve ε-közelítéssel az n-qubites Kvantum Fourier-transzformáció (QFT)?", en: "How many elementary gates implement the n-qubit QFT exactly, and approximately (omitting tiny phase rotations)?", zh: "精确实现与近似实现 n 比特量子傅里叶变换（QFT）分别需要多少个基本门？", de: "Wie viele elementare Gatter benötigt die n-Qubit-QFT exakt bzw. approximativ?" }, options: { hu: ["O(2ⁿ) pontosan és O(n²) közelítőleg", "O(n²) pontosan és O(n log n) közelítőleg (Coppersmith)", "O(n) pontosan és O(log n) közelítőleg", "O(n³) pontosan és O(n²) közelítőleg"], en: ["O(2ⁿ) exact and O(n²) approx", "O(n²) exact and O(n log n) approx (Coppersmith)", "O(n) exact and O(log n) approx", "O(n³) exact and O(n²) approx"], zh: ["精确 O(2ⁿ)，近似 O(n²)", "精确 O(n²)，近似 O(n log n)（Coppersmith）", "精确 O(n)，近似 O(log n)", "精确 O(n³)，近似 O(n²)"], de: ["O(2ⁿ) exakt und O(n²) approx.", "O(n²) exakt und O(n log n) approx. (Coppersmith)", "O(n) exakt und O(log n) approx.", "O(n³) exakt und O(n²) approx."] }, correct: 1, exp: { hu: "Minden qubit legfeljebb n kaput kap (összesen O(n²)); az s ≫ log n fáziskapuk közel vannak az identitáshoz, elhagyásukkal O(n log n) marad kis hibával.", en: "At most n gates per qubit give O(n²) total; dropping tiny rotations R_s with s ≫ log n leaves O(n log n) gates with negligible operator-norm error.", zh: "每个比特至多施加 n 个门共 O(n²)；丢弃 s ≫ log n 的微小相位门后仅剩 O(n log n) 个门且误差极小。", de: "Höchstens n Gatter pro Qubit ergeben O(n²); Weglassen winziger Phasenrotationen senkt dies auf O(n log n)." } },
  { id: "q8", chapter: "ch3", q: { hu: "Mit számol ki a kvantum fázisbecslés (QPE) egy U unitér és sajátvektora |ψ⟩ esetén (U|ψ⟩ = e^{2πiφ}|ψ⟩)?", en: "What does Quantum Phase Estimation (QPE) compute given unitary U and eigenstate |ψ⟩ with U|ψ⟩ = e^{2πiφ}|ψ⟩?", zh: "给定幺正算符 U 及其本征态 |ψ⟩（U|ψ⟩ = e^{2πiφ}|ψ⟩），量子相位估计（QPE）计算什么？", de: "Was berechnet die Quanten-Phasenschätzung (QPE) für U|ψ⟩ = e^{2πiφ}|ψ⟩?" }, options: { hu: ["Az U mátrix determinánsát", "Az n-bites közelítését a φ ∈ [0,1) sajátfázisnak", "A |ψ⟩ összes 2ⁿ amplitúdóját", "Az U⁻¹ inverz mátrix elemeit"], en: ["The determinant of U", "An n-bit approximation to the eigenphase φ ∈ [0,1)", "All 2ⁿ amplitudes of |ψ⟩", "The matrix entries of U⁻¹"], zh: ["U 的行列式", "本征相位 φ ∈ [0,1) 的 n 比特近似值", "|ψ⟩ 的全部 2ⁿ 个振幅", "U⁻¹ 的矩阵元"], de: ["Die Determinante von U", "Eine n-Bit-Approximation der Eigenphase φ ∈ [0,1)", "Alle 2ⁿ Amplituden von |ψ⟩", "Die Matrixeinträge von U⁻¹"] }, correct: 1, exp: { hu: "Vezérelt U^{2^k} kapukkal a fázisregiszter F_N|2ⁿφ⟩ állapotba kerül, amiből az inverz QFT (F_N⁻¹) közvetlenül kiolvassa |φ̃⟩-t.", en: "Controlled powers U^{2^k} prepare F_N|2ⁿφ⟩ in the phase register, and inverse QFT F_N⁻¹ reads out |φ̃⟩.", zh: "受控 U^{2^k} 在相位寄存器中制备出 F_N|2ⁿφ⟩，再经逆 QFT 即可读出 φ 的 n 比特近似。", de: "Kontrollierte Potenzen U^{2^k} erzeugen F_N|2ⁿφ⟩; die inverse QFT liest |φ̃⟩ aus." } },
  { id: "q9", chapter: "ch4", q: { hu: "Hogyan nyer ki Shor algoritmusa nemtriviális osztót N-ből, miután megtalálta az f(a) = x^a mod N függvény páros r periódusát?", en: "How does Shor's algorithm extract a nontrivial factor of N after finding an even period r of f(a) = x^a mod N?", zh: "Shor 算法在找到 f(a) = x^a mod N 的偶数周期 r 后，如何提取 N 的非平凡因子？", de: "Wie gewinnt Shors Algorithmus einen nichttrivialen Teiler von N aus einer geraden Periode r von x^a mod N?" }, options: { hu: ["Kiszámítja x^r − 1 értékét", "Kiszámítja gcd(x^{r/2} + 1, N) és gcd(x^{r/2} − 1, N) értékét", "Elosztja N-et r-rel", "Újra futtatja a QFT-t r-en"], en: ["Computes x^r − 1", "Computes gcd(x^{r/2} + 1, N) and gcd(x^{r/2} − 1, N)", "Divides N by r", "Runs QFT on r"], zh: ["直接计算 x^r − 1", "计算 gcd(x^{r/2} + 1, N) 和 gcd(x^{r/2} − 1, N)", "用 N 除以 r", "对 r 再做一次 QFT"], de: ["Berechnet x^r − 1", "Berechnet ggT(x^{r/2} + 1, N) und ggT(x^{r/2} − 1, N)", "Teilt N durch r", "Wendet QFT auf r an"] }, correct: 1, exp: { hu: "Mivel (x^{r/2}+1)(x^{r/2}−1) = x^r − 1 ≡ 0 (mod N), ha x^{r/2} ≢ ±1 (mod N), mindkét tényező közös osztón osztozik N-nel!", en: "Since (x^{r/2}+1)(x^{r/2}−1) ≡ 0 (mod N), provided x^{r/2} ≢ ±1 (mod N), both gcds reveal nontrivial factors of N.", zh: "因为 (x^{r/2}+1)(x^{r/2}−1) ≡ 0 (mod N)，只要 x^{r/2} ≢ ±1 (mod N)，两个最大公约数即给出非平凡因子。", de: "Da (x^{r/2}+1)(x^{r/2}−1) ≡ 0 (mod N) gilt, liefern die ggTs bei x^{r/2} ≢ ±1 (mod N) echte Faktoren." } },
  { id: "q10", chapter: "ch4", q: { hu: "Melyik híres nyitott probléma fogalmazható meg a szimmetrikus csoport (S_{2n}) nem-Abel Rejtett Részcsoport Problémájaként (HSP)?", en: "Which famous open problem reduces to the non-Abelian Hidden Subgroup Problem over the symmetric group S_{2n}?", zh: "哪个著名难题可以归约为对称群 S_{2n} 上的非阿贝尔隐藏子群问题（HSP）？", de: "Welches berühmte Problem reduziert sich auf das nicht-abelsche HSP über der symmetrischen Gruppe S_{2n}?" }, options: { hu: ["Prímtesztelés", "Gráfizomorfizmus (Graph Isomorphism)", "Rendezetlen adatbázis-keresés", "Lineáris egyenletrendszerek megoldása"], en: ["Primality testing", "Graph Isomorphism", "Unstructured database search", "Solving linear systems"], zh: ["素性检验", "图同构问题（Graph Isomorphism）", "无序数据库搜索", "求解线性方程组"], de: ["Primzahltest", "Graphisomorphie", "Unstrukturierte Suche", "Lineare Gleichungssysteme"] }, correct: 1, exp: { hu: "A két n-csúcsú gráf diszjunkt uniójának automorfizmus-csoportja Aut(G) ≤ S_{2n} pontosan akkor tartalmazza a két gráfot felcserélő permutációt, ha izomorfak.", en: "Aut(G₁ ⊔ G₂) ≤ S_{2n} contains a permutation swapping G₁ and G₂ if and only if the two graphs are isomorphic.", zh: "两个图不交并的自同构群 Aut(G₁⊔G₂) ≤ S_{2n} 包含互换两图的置换当且仅当两图同构。", de: "Aut(G₁ ⊔ G₂) ≤ S_{2n} enthält genau dann eine Vertauschung beider Graphen, wenn sie isomorph sind." } },
  { id: "q11", chapter: "ch5", q: { hu: "Hány lekérdezés kell Grover algoritmusának pontosan 100%-os sikerhez, ha az N elem pontosan negyede megoldás (t = N/4)?", en: "How many queries does Grover's algorithm need to succeed with probability 1 when t = N/4 items are solutions?", zh: "当 N 个元素中恰好有四分之一是解（t = N/4）时，Grover 算法只需几次查询就能 100% 成功？", de: "Wie viele Abfragen braucht Grover für 100% Erfolg, wenn genau t = N/4 Elemente Lösungen sind?" }, options: { hu: ["1 lekérdezés", "2 lekérdezés", "√N lekérdezés", "4 lekérdezés"], en: ["1 query", "2 queries", "√N queries", "4 queries"], zh: ["1 次查询", "2 次查询", "√N 次查询", "4 次查询"], de: ["1 Abfrage", "2 Abfragen", "√N Abfragen", "4 Abfragen"] }, correct: 0, exp: { hu: "t/N = 1/4 esetén θ = arcsin(1/2) = π/6 = 30°. Egyetlen Grover-iteráció 3θ = π/2 = 90°-ra forgat, így sin²(90°) = 1!", en: "For t/N = 1/4, θ = arcsin(1/2) = π/6. One Grover iterate rotates to 3θ = π/2, giving sin²(π/2) = 1!", zh: "当 t/N = 1/4 时 θ = π/6，单次 Grover 迭代直接旋转到 3θ = π/2，成功概率 sin²(π/2) = 1！", de: "Bei t/N = 1/4 ist θ = π/6; nach 1 Iteration gilt 3θ = π/2, also Erfolgswahrscheinlichkeit 1!" } },
  { id: "q12", chapter: "ch5", q: { hu: "Mekkora az ütközéskeresés (Element Distinctness) optimális kvantum-lekérdezési komplexitása a Johnson-gráfon végzett kvantumsétával?", en: "What is the optimal quantum query complexity of Element Distinctness (collision finding) via a quantum walk on the Johnson graph?", zh: "基于 Johnson 图量子行走求解元素相异性（碰撞查找）的最优量子查询复杂度是多少？", de: "Wie hoch ist die optimale Quanten-Query-Komplexität von Element Distinctness per Quantum Walk auf dem Johnson-Graphen?" }, options: { hu: ["O(√n)", "O(n^{2/3})", "O(n)", "O(log n)"], en: ["O(√n)", "O(n^{2/3})", "O(n)", "O(log n)"], zh: ["O(√n)", "O(n^{2/3})", "O(n)", "O(log n)"], de: ["O(√n)", "O(n^{2/3})", "O(n)", "O(log n)"] }, correct: 1, exp: { hu: "A J(n, r) Johnson-gráfon a költség O(r + n/√r), amely r = n^{2/3} választással optimálisan O(n^{2/3}) lesz (Aaronson–Shi alsó korlátjával egyezően).", en: "On J(n, r), total query cost is O(r + n/√r), minimized at r = n^{2/3} to give Θ(n^{2/3}).", zh: "在 J(n, r) 上总查询开销为 O(r + n/√r)，取 r = n^{2/3} 即达最优 Θ(n^{2/3})。", de: "Auf J(n, r) betragen die Kosten O(r + n/√r), optimal bei r = n^{2/3} mit Θ(n^{2/3})." } },
  { id: "q13", chapter: "ch6", q: { hu: "Miben javít jelentősen az LCU és a QSVT (blokk-kódolás) az elsőrendű Lie–Suzuki–Trotter Hamilton-szimulációhoz képest?", en: "How do LCU and QSVT (block-encoding) dramatically improve over first-order Lie–Suzuki–Trotter Hamiltonian simulation?", zh: "相比一阶 Lie–Suzuki–Trotter 模拟，LCU 与 QSVT（块编码）在复杂度上实现了什么关键飞跃？", de: "Worin verbessern LCU und QSVT die erste Ordnung von Lie–Suzuki–Trotter deutlich?" }, options: { hu: ["Nem igényelnek kvantumkapukat", "A szimulációs időben t lineárisak, az ε hibában pedig logaritmikusak (log(1/ε))", "Csak klasszikus biteken futnak", "Megoldják a QMA-teljes alapállapot-problémát"], en: ["They need zero quantum gates", "Linear dependence on time t and logarithmic dependence on precision log(1/ε)", "They run on classical bits only", "They solve QMA-complete ground states"], zh: ["不需要量子门", "对演化时间 t 线性依赖，对误差精度达到指数级改进的 log(1/ε)", "只需经典比特", "能直接求解 QMA 完全基态"], de: ["Benötigen keine Quantengatter", "Lineare t-Abhängigkeit und logarithmische Fehlerabhängigkeit log(1/ε)", "Laufen rein klassisch", "Lösen QMA-vollständige Grundzustände"] }, correct: 1, exp: { hu: "Az elsőrendű Trotter O(m³t²/ε) kapus, míg a QSVT O(st + log(1/ε)) lekérdezéssel éri el az ε-pontosságot!", en: "First-order Trotter scales as O(m³t²/ε), whereas QSVT achieves O(st + log(1/ε)) queries!", zh: "一阶 Trotter 需 O(m³t²/ε) 门，而 QSVT 仅需 O(st + log(1/ε)) 次查询！", de: "Trotter erster Ordnung skaliert mit O(m³t²/ε), während QSVT O(st + log(1/ε)) Abfragen erreicht!" } },
  { id: "q14", chapter: "ch6", q: { hu: "Melyik paraméter korlátozza döntően a HHL lineáris egyenletrendszer-megoldó hatékonyságát, ha A majdnem szinguláris?", en: "Which matrix parameter crucially limits HHL's efficiency when A is nearly singular?", zh: "当矩阵 A 接近奇异时，哪个参数会严重制约 HHL 算法的效率？", de: "Welcher Matrixparameter begrenzt HHL entscheidend, wenn A fast singulär ist?" }, options: { hu: ["A kondíciószám κ = σ_max / σ_min", "A mátrix nyoma Tr(A)", "A mátrix dimenziójának paritása", "A qubit-regiszter globális fázisa"], en: ["The condition number κ = σ_max / σ_min", "The trace Tr(A)", "The parity of N", "Global phase of the register"], zh: ["条件数 κ = σ_max / σ_min", "矩阵的迹 Tr(A)", "维数 N 的奇偶性", "全局相位"], de: ["Die Konditionszahl κ = σ_max / σ_min", "Die Spur Tr(A)", "Die Parität von N", "Die globale Phase"] }, correct: 0, exp: { hu: "Mivel 1/λ_j-vel kell skálázni és a siker-amplitúdó ≥ 1/κ, az amplitúdó-erősítés és a polinomfok is polinomiálisan függ κ-tól!", en: "Scaling by 1/(κλ_j) makes the success amplitude proportional to 1/κ, so both polynomial degree and amplitude amplification scale with κ.", zh: "需按 1/(κλ_j) 旋转且成功振幅正比于 1/κ，因此多项式次数与振幅放大轮数皆随 κ 增长。", de: "Sowohl der Polynomgrad als auch die Amplitudenverstärkung skalieren direkt mit der Konditionszahl κ." } },
  { id: "q15", chapter: "ch7", q: { hu: "Hány lekérdezés kell egy EGZAKT (0 hibájú) kvantumalgoritmusnak az N-bites OR függvény kiszámításához?", en: "How many queries does an EXACT (zero-error) quantum algorithm need to compute the N-bit OR function?", zh: "计算 N 比特 OR 函数的精确（零误差）量子算法至少需要多少次查询？", de: "Wie viele Abfragen benötigt ein EXAKTER (fehlerfreier) Quantenalgorithmus für N-Bit-OR?" }, options: { hu: ["O(√N) — Grover pontossá tehető", "Ω(N) — a polinommódszer miatt elveszik a négyzetgyökös gyorsítás", "O(log N)", "O(1)"], en: ["O(√N) — Grover can be made exact", "Ω(N) — polynomial method shows exact OR loses the √N speedup", "O(log N)", "O(1)"], zh: ["O(√N) — Grover 可改为精确算法", "Ω(N) — 多项式方法证明精确 OR 会丧失平方级加速", "O(log N)", "O(1)"], de: ["O(√N) — Grover lässt sich exakt machen", "Ω(N) — die Polynommethode schließt den √N-Speedup aus", "O(log N)", "O(1)"] }, correct: 1, exp: { hu: "Az egzakt OR szimmetrizált polinomja r(0)=0, r(1)=…=r(N)=1, így r(z)−1-nek legalább N gyöke van ⇒ deg(r) ≥ N ⇒ T ≥ N/2 (sőt T = N)!", en: "For exact OR, the symmetrized polynomial satisfies r(0)=0 and r(t)=1 for t=1..N, so r(z)−1 has N roots ⇒ deg ≥ N ⇒ T ≥ N/2 (in fact T = N).", zh: "精确 OR 的对称化多项式满足 r(0)=0 且 r(1)=…=r(N)=1，故 r(z)−1 至少有 N 个根，迫使次数 ≥ N！", de: "r(z)−1 hat N Nullstellen bei t=1..N, also Grad ≥ N und damit T = Ω(N)!" } },
  { id: "q16", chapter: "ch7", q: { hu: "Mekkora egy N = k² levelű, 2-szintű AND-OR fa kvantum lekérdezési komplexitása?", en: "What is the quantum query complexity of a 2-level AND-OR tree on N = k² leaves?", zh: "具有 N = k² 个叶节点的两层 AND-OR 树的量子查询复杂度是多少？", de: "Wie hoch ist die Quanten-Query-Komplexität eines 2-stufigen AND-OR-Baums mit N = k² Blättern?" }, options: { hu: ["Θ(N)", "Θ(√N) = Θ(k)", "Θ(log N)", "Θ(N^{3/4})"], en: ["Θ(N)", "Θ(√N) = Θ(k)", "Θ(log N)", "Θ(N^{3/4})"], zh: ["Θ(N)", "Θ(√N) = Θ(k)", "Θ(log N)", "Θ(N^{3/4})"], de: ["Θ(N)", "Θ(√N) = Θ(k)", "Θ(log N)", "Θ(N^{3/4})"] }, correct: 1, exp: { hu: "A tökéletes kompozíció szerint ADV±(AND_k ◦ OR_k) = ADV±(AND_k)·ADV±(OR_k) = Θ(√k)·Θ(√k) = Θ(k) = Θ(√N)!", en: "By perfect composition, ADV±(AND_k ◦ OR_k) = Θ(√k)·Θ(√k) = Θ(k) = Θ(√N)!", zh: "由对手界完美复合定理：ADV±(AND_k ◦ OR_k) = Θ(√k)·Θ(√k) = Θ(√N)！", de: "Nach perfekter Komposition gilt ADV±(AND_k ◦ OR_k) = Θ(√k)·Θ(√k) = Θ(√N)!" } },
  { id: "q17", chapter: "ch8", q: { hu: "Melyik zárvány-lánc (inclusion chain) BIZONYÍTOTT a kvantum-komplexitáselméletben?", en: "Which complexity-class inclusion chain is PROVEN in quantum complexity theory?", zh: "以下哪一条复杂性类包含链在量子计算复杂性理论中已被严格证明？", de: "Welche Inklusionskette ist in der Quantenkomplexitätstheorie BEWIESEN?" }, options: { hu: ["P ⊆ BPP ⊆ BQP ⊆ PSPACE", "NP ⊆ BQP ⊆ P", "BQP = NP", "P ⊊ BQP (szigorú tartalmazás bizonyítva)"], en: ["P ⊆ BPP ⊆ BQP ⊆ PSPACE", "NP ⊆ BQP ⊆ P", "BQP = NP", "P ⊊ BQP (strictness is proven)"], zh: ["P ⊆ BPP ⊆ BQP ⊆ PSPACE", "NP ⊆ BQP ⊆ P", "BQP = NP", "P ⊊ BQP（严格包含已证明）"], de: ["P ⊆ BPP ⊆ BQP ⊆ PSPACE", "NP ⊆ BQP ⊆ P", "BQP = NP", "P ⊊ BQP (strikt bewiesen)"] }, correct: 0, exp: { hu: "P ⊆ BPP ⊆ BQP ⊆ PSPACE bizonyított (sőt BQP ⊆ PP ⊆ PSPACE). Ha bebizonyítanánk, hogy BPP ≠ BQP, azzal rögtön P ≠ PSPACE-t is bizonyítanánk!", en: "P ⊆ BPP ⊆ BQP ⊆ PSPACE is proven. Proving BPP ⊊ BQP would immediately prove the longstanding open problem P ≠ PSPACE!", zh: "P ⊆ BPP ⊆ BQP ⊆ PSPACE 已获严格证明；而证明 BPP ≠ BQP 将直接解决 P ≠ PSPACE 世纪难题！", de: "P ⊆ BPP ⊆ BQP ⊆ PSPACE ist bewiesen; ein Beweis von BPP ≠ BQP würde sofort P ≠ PSPACE lösen!" } },
  { id: "q18", chapter: "ch8", q: { hu: "Milyen szerepet játszik a „history state” |ψ'⟩ = (1/√(T+1))∑|ψ_t⟩|t⟩ a k-lokális Hamilton-probléma QMA-teljességi bizonyításában?", en: "What role does the 'history state' |ψ'⟩ = (1/√(T+1))∑|ψ_t⟩|t⟩ play in proving k-Local Hamiltonian is QMA-complete?", zh: "在证明 k-局部哈密顿问题是 QMA 完全时，“历史态” |ψ'⟩ = (1/√(T+1))∑|ψ_t⟩|t⟩ 起什么作用？", de: "Welche Rolle spielt der History State |ψ'⟩ = (1/√(T+1))∑|ψ_t⟩|t⟩ im QMA-Vollständigkeitsbeweis?" }, options: { hu: ["Ez a klasszikus 3-SAT tagadása", "Ez az igen-példányok kis energiájú (λ_min ≤ a) tanúállapota, amely hűen követi a verifikáló áramkör lépéseit", "Ez méri az áramkör hőmérsékletét", "Ez biztosítja, hogy a Hamilton-operátor diagonális legyen"], en: ["It negates classical 3-SAT", "It serves as the low-energy witness state (λ_min ≤ a) for yes-instances, faithfully tracking every gate step", "It measures circuit temperature", "It makes the Hamiltonian diagonal"], zh: ["它用于否定 3-SAT", "它作为“是”实例的低能量见证态（λ_min ≤ a），忠实记录验证线路的每一步演化", "它测量线路温度", "它使哈密顿量对角化"], de: ["Negiert 3-SAT", "Dient als energiearmer Zeugenzustand (λ_min ≤ a) für Ja-Instanzen entlang aller Gatterschritte", "Misst Temperatur", "Macht H diagonal"] }, correct: 1, exp: { hu: "A history state nulla büntetést kap H_init-től és minden H_t átmeneti tagtól, így az energiája csak a H_final elutasítási valószínűségétől függ!", en: "The history state gets zero energy penalty from H_init and every transition term H_t, so its energy reflects only H_final's tiny rejection probability.", zh: "历史态在初态项 H_init 和每步演化项 H_t 上惩罚均为 0，仅在末态项 H_final 处承受极小拒绝概率！", de: "Der History State erhält Strafe 0 von H_init und allen H_t — nur H_final trägt minimal bei." } },
  { id: "q19", chapter: "ch9", q: { hu: "A Mermin–Peres Bűvös négyzet játékban mekkora a legjobb klasszikus és a legjobb kvantumos nyerési valószínűség?", en: "In the Mermin–Peres Magic Square game, what are the optimal classical vs. quantum winning probabilities?", zh: "在 Mermin–Peres 魔方非定域博弈中，经典最优胜率与量子最优胜率分别是多少？", de: "Wie hoch sind die optimalen klassischen vs. Quanten-Gewinnwahrscheinlichkeiten im Magischen Quadrat?" }, options: { hu: ["75% klasszikus vs. 85,36% kvantum", "8/9 (≈88,9%) klasszikus vs. 100% (1) kvantum", "50% klasszikus vs. 75% kvantum", "Mindkettő 100%"], en: ["75% classical vs. 85.36% quantum", "8/9 (≈88.9%) classical vs. 100% (1) quantum", "50% classical vs. 75% quantum", "Both 100%"], zh: ["经典 75% vs. 量子 85.36%", "经典 8/9（≈88.9%）vs. 量子 100%（必胜）", "经典 50% vs. 量子 75%", "两者皆 100%"], de: ["75% klassisch vs. 85,36% Quanten", "8/9 (≈88,9%) klassisch vs. 100% (1) Quanten", "50% klassisch vs. 75% Quanten", "Beide 100%"] }, correct: 1, exp: { hu: "Klasszikusan a 9 cellából legalább 1-nél ellentmondás adódik (8/9), míg 2 összefonódott párral és kommutáló Pauli-megfigyelhetőkkel 100%-kal nyernek!", en: "Classically rows (even sum) and columns (odd sum) must disagree on ≥1 of 9 cells (≤8/9); two EPR pairs + Pauli observables win with probability 1!", zh: "经典矩阵必在至少 1 格矛盾（≤8/9）；利用 2 对纠缠态和行/列对易泡利算符，量子策略可 100% 必胜！", de: "Klassisch muss mindestens 1 von 9 Feldern widersprechen (≤8/9); mit 2 EPR-Paaren und Pauli-Observablen gewinnt man zu 100%!" } },
  { id: "q20", chapter: "ch9", q: { hu: "Hány qubites üzenet elég az n-bites egyenlőségvizsgálathoz (Equality) az SMP modellben kvantum-ujjlenyomattal?", en: "How many qubits suffice for Equality testing of n-bit strings in the Simultaneous Message Passing (SMP) model using quantum fingerprinting?", zh: "在同时消息传递（SMP）模型中，使用量子指纹检验 n 比特串相等性需要多少量子比特？", de: "Wie viele Qubits genügen für den Gleichheitstest (Equality) im SMP-Modell per Quanten-Fingerprinting?" }, options: { hu: ["Θ(n) qubit", "Θ(√n) qubit", "O(log n) qubit (exponenciális javulás a klasszikus Θ(√n) bithez képest)", "O(1) qubit minden n-re"], en: ["Θ(n) qubits", "Θ(√n) qubits", "O(log n) qubits (exponential speedup over classical Θ(√n) bits)", "O(1) qubits for all n"], zh: ["Θ(n) 比特", "Θ(√n) 比特", "O(log n) 比特（相比经典 Θ(√n) 比特指数压缩）", "对所有 n 仅需 O(1) 比特"], de: ["Θ(n) Qubits", "Θ(√n) Qubits", "O(log n) Qubits (exponentiell besser als klassische Θ(√n) Bits)", "O(1) Qubits für alle n"] }, correct: 2, exp: { hu: "Az N = O(n) hosszúságú kódszót ⌈log N⌉ = O(log n) qubit amplitúdóiba kódolva a bíró SWAP-teszttel konstans hibával dönt!", en: "Encoding an O(n)-bit error-correcting codeword into amplitudes of ⌈log N⌉ = O(log n) qubits lets the Referee decide via SWAP-test.", zh: "把 O(n) 长纠错码字编入 O(log n) 量子比特的振幅中，裁判用 SWAP 测试即可高概率判定相等性。", de: "Ein O(n)-Codewort passt in die Amplituden von O(log n) Qubits; der SWAP-Test entscheidet Gleichheit." } },
  { id: "q21", chapter: "ch10", q: { hu: "Miért bukik le a BB84 protokollban egy olyan lehallgató (Eve), aki megpróbálja kiolvasni a küldött qubiteket?", en: "Why is an eavesdropper (Eve) caught in the BB84 protocol when she tries to measure the transmitted qubits?", zh: "在 BB84 协议中，试图测量信道量子比特的窃听者 Eve 为什么会暴露？", de: "Warum fliegt eine Lauscherin (Eve) im BB84-Protokoll beim Messen der Qubits auf?" }, options: { hu: ["Mert a fotonok lelassulnak a mérésnél", "Mert Eve nem ismeri előre a bázist (Z vs. X), így mérése megzavarja az állapotot és hibákat okoz az egyező bázisú tesztbiteken", "Mert Alice titokban látja Eve képernyőjét", "Mert a qubit csak egyszer haladhat át az optikai szálon"], en: ["Photons slow down when measured", "Eve doesn't know the basis (Z vs. X) in advance, so measuring disturbs the state and introduces detectable errors on matching-basis test bits", "Alice hacks Eve's detector", "Qubits decay immediately upon cloning"], zh: ["光子测量后会减速", "Eve 事先不知编码基（Z 或 X），测量必然扰动量子态并在同基测试比特中产生可检测的误码", "Alice 能监控 Eve", "量子比特经过光纤立刻衰减"], de: ["Photonen werden langsamer", "Eve kennt die Basis (Z vs. X) nicht im Voraus; ihre Messung stört den Zustand und erzeugt nachweisbare Testbit-Fehler", "Alice überwacht Eve", "Qubits zerfallen sofort"] }, correct: 1, exp: { hu: "Információ vs. zavar kompromisszum: a két bázis nem ortogonális, ezért Eve minden információ-nyerése legalább ~15% (vagy intercept-resendnél 25%) hibaarányt okoz a tesztbiteken!", en: "Information-vs-disturbance tradeoff: because Z and X bases are non-orthogonal, gaining information inevitably disturbs Bob's matching-basis outcomes.", zh: "信息与扰动权衡：Z 基与 X 基非正交，Eve 获取信息必然扰动量子态，使 Alice 和 Bob 在同基抽检中发现高误码率！", de: "Information-vs-Störung: Da Z- und X-Basis nicht orthogonal sind, verursacht jedes Abhören messbare Fehler bei Bob." } },
  { id: "q22", chapter: "ch10", q: { hu: "Mi a valódi különbség a kvantumpéldákból való PAC-tanulásban egyenletes vs. tetszőleges (eloszlásfüggetlen) D eloszlás esetén?", en: "In PAC learning from quantum examples, how does the uniform-distribution setting differ from the distribution-independent setting?", zh: "在基于量子样本的 PAC 学习中，均匀分布情形与分布无关情形有何本质差异？", de: "Wie unterscheidet sich Quanten-PAC-Lernen unter der Gleichverteilung vom verteilungsunabhängigen Fall?" }, options: { hu: ["Mindkettőben exponenciális a kvantumelőny", "Egyenletes D-n a Fourier-mintavétel komoly előnyt ad (pl. DNF, lineáris fv.), de eloszlásfüggetlenül a mintaszám Θ((VCdim + log 1/δ)/ε) marad (nincs aszimptotikus előny)", "Egyikben sincs előny", "Eloszlásfüggetlenül 1 példa is elég"], en: ["Exponential speedup in both", "Under uniform D, Fourier sampling helps greatly (linear funcs, DNF), but distribution-independently quantum sample complexity equals classical Θ((VCdim + log 1/δ)/ε)", "No speedup in either", "Distribution-independently 1 sample suffices"], zh: ["两者均有指数加速", "均匀分布下傅里叶采样优势显著（线性函数、DNF），但分布无关时量子样本复杂度与经典同为 Θ((VCdim + log 1/δ)/ε)", "两者均无加速", "分布无关时只需 1 个样本"], de: ["Exponentieller Vorteil in beiden", "Bei Gleichverteilung hilft Fourier-Sampling stark, aber verteilungsunabhängig entspricht die Sample-Komplexität klassisch Θ((VCdim + log 1/δ)/ε)", "Kein Vorteil in beiden", "1 Beispiel genügt immer"] }, correct: 1, exp: { hu: "Arunachalam & de Wolf (2018) igazolták, hogy általános eloszlásfüggetlen PAC-tanulásban a kvantumpéldák legfeljebb konstans tényezővel csökkentik a szükséges mintaszámot.", en: "Arunachalam & de Wolf (2018) proved quantum examples match the classical VC-dimension sample bound up to constants in distribution-independent PAC learning.", zh: "Arunachalam 与 de Wolf (2018) 证明：分布无关 PAC 学习中量子样本最多带来常数级节省。", de: "Arunachalam & de Wolf (2018) zeigten, dass Quantenbeispiele verteilungsunabhängig höchstens einen konstanten Faktor sparen." } },
  { id: "q23", chapter: "ch11", q: { hu: "Miért NEM mond ellent a Deutsch–Jozsa vagy Simon-algoritmus exponenciális előnye a Gottesman–Knill tételnek?", en: "Why do the exponential speedups of Deutsch–Jozsa and Simon's algorithm NOT contradict the Gottesman–Knill theorem?", zh: "为什么 Deutsch–Jozsa 和 Simon 算法的指数加速并不与 Gottesman–Knill 定理矛盾？", de: "Warum widersprechen Deutsch–Jozsa und Simon NICHT dem Gottesman–Knill-Theorem?" }, options: { hu: ["Mert a Hadamard kapu nem Clifford-kapu", "Mert az orákulum (O_x) általában NEM Clifford-áramkör (nem őrzi meg a Pauli-csoportot)", "Mert Simon algoritmusa nem használ méréseket", "Mert a Gottesman–Knill tétel csak 1 qubitre igaz"], en: ["Because Hadamard is not Clifford", "Because the oracle O_x is generally NOT a Clifford operation (and is a black box)", "Because Simon uses no measurements", "Because Gottesman–Knill holds only for 1 qubit"], zh: ["因为 H 门不是 Clifford 门", "因为谕示 O_x 一般不是 Clifford 门（且作为黑盒给定，通常需 Toffoli/非 Clifford 门实现）", "因为 Simon 算法不做测量", "因为定理只适用于单比特"], de: ["Weil Hadamard kein Clifford-Gatter ist", "Weil das Orakel O_x im Allgemeinen KEINE Clifford-Operation ist", "Weil Simon nicht misst", "Weil der Satz nur für 1 Qubit gilt"] }, correct: 1, exp: { hu: "Bár a H⊗ⁿ rétegek Clifford-kapuk, egy általános Boole-orákulum O_x nem Clifford-unitér (pl. Toffoli/T kapukat igényel), így az egész áramkör nem Clifford!", en: "While H⊗ⁿ is Clifford, a general Boolean oracle O_x is non-Clifford (requiring Toffoli/T gates), so the full circuit escapes Gottesman–Knill.", zh: "虽然 H⊗ⁿ 属于 Clifford，但一般布尔谕示 O_x 并非 Clifford 算符（需 Toffoli/T 门），因此整体线路不受定理限制！", de: "Zwar ist H⊗ⁿ Clifford, aber ein allgemeines Orakel O_x ist kein Clifford-Gatter (benötigt z. B. Toffoli/T)." } },
  { id: "q24", chapter: "ch11", q: { hu: "Hogyan tudja Shor 9-qubites kódja kijavítani a végtelenül sok lehetséges folytonos 1-qubites unitér hibát?", en: "How does Shor's 9-qubit code correct infinitely many possible continuous 1-qubit unitary errors?", zh: "Shor 的 9 比特纠错码如何纠正无穷多种连续单比特幺正错误？", de: "Wie korrigiert Shors 9-Qubit-Code unendlich viele kontinuierliche Ein-Qubit-Fehler?" }, options: { hu: ["Minden lehetséges szögre külön áramkört tárol", "Minden 2×2 hiba α₀I+α₁X+α₂Y+α₃Z alakú; a szindrómamérés diszkretizálja egyetlen Pauli-hibára, amelyet X és/vagy Z kijavít", "Megméri és újragyártja a logikai qubitet", "Megszorozza a hibát nullával"], en: ["Stores a circuit for every angle", "Every 2×2 error is α₀I+α₁X+α₂Y+α₃Z; syndrome measurement discretizes it to a single Pauli error undone by X and/or Z", "Measures and re-prepares the logical qubit", "Multiplies noise by zero"], zh: ["为每个连续角度单独设计线路", "任何 2×2 错误皆为 I,X,Y,Z 的线性组合；综合征测量将其坍缩为单个离散泡利错误，再用 X/Z 修正", "直接测量并重新制备逻辑比特", "将噪声直接乘零"], de: ["Speichert Schaltkreise für jeden Winkel", "Jeder 2×2-Fehler ist α₀I+α₁X+α₂Y+α₃Z; Syndrommessung diskretisiert ihn zu einem korrigierbaren Pauli-Fehler", "Misst das logische Qubit neu", "Multipliziert Fehler mit Null"] }, correct: 1, exp: { hu: "A Pauli-mátrixok bázist alkotnak, a szindróma-regiszter mérése pedig a folytonos szuperpozíciót egyetlen konkrét (X_i, Z_j) hibára omlasztja össze — a logikai állapot érintetlenül marad!", en: "The Paulis span all 2×2 matrices, and measuring the ancilla syndrome collapses the continuous error into one discrete Pauli error without touching the encoded logical state!", zh: "泡利矩阵张成全部 2×2 矩阵空间，测量辅助比特综合征即可把连续错误离散化为单个泡利错误，同时丝毫不破坏逻辑态！", de: "Die Paulis bilden eine Basis; die Syndrommessung kollabiert den Fehler auf ein diskretes Pauli-Gatter, ohne den logischen Zustand zu zerstören!" } }
];
