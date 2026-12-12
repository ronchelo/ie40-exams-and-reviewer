(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  "id": "le3-a",
  "unit": "LE 3",
  "set": "A",
  "title": "LE 3 Set A",
  "lectures": [
    15,
    16,
    17,
    18,
    19,
    20,
    21
  ],
  "blurb": "Classifying DEs, separable, FOLDE, exact, integrating factors, models, roots, MUC and systems.",
  "questions": [
    {
      "id": "le3a-01",
      "lecture": 15,
      "topic": "Linearity",
      "kind": "concept",
      "q": "Which differential equation is linear?",
      "choices": [
        "(<i>y</i>′)<sup>2</sup> + <i>y</i> = <i>x</i>",
        "<i>y</i>·<i>y</i>′ + <i>x</i> = 0",
        "<i>y</i>″ + sin <i>y</i> = <i>x</i>",
        "<i>x</i><sup>2</sup><i>y</i>″ + (sin <i>x</i>)<i>y</i>′ + <i>y</i> = 0"
      ],
      "answer": 3,
      "explain": "Linear means <i>y</i> and its derivatives appear only to the first power, with coefficients that are constants or functions of <i>x</i> alone. The coefficients <i>x</i><sup>2</sup> and sin <i>x</i> are fine; the product <i>y</i>·<i>y</i>′, the term sin <i>y</i> and the square (<i>y</i>′)<sup>2</sup> all break linearity."
    },
    {
      "id": "le3a-02",
      "lecture": 15,
      "topic": "Order and degree",
      "kind": "concept",
      "q": "What are the order and degree of <i>y</i>‴ = √(<i>y</i>″ + 1)?",
      "choices": [
        "order 2, degree 1/2",
        "order 3, degree 2",
        "order 2, degree 2",
        "order 3, degree 1"
      ],
      "answer": 1,
      "explain": "Clear the root first by squaring: (<i>y</i>‴)<sup>2</sup> = <i>y</i>″ + 1. The highest derivative is <i>y</i>‴ (order 3) and it is squared (degree 2). Reading the degree off the unsquared form gives the tempting 1."
    },
    {
      "id": "le3a-03",
      "lecture": 15,
      "topic": "Classifying DEs",
      "kind": "concept",
      "q": "The temperature <i>u</i> of a cooling cup obeys {{f:d<i>u</i>|d<i>t</i>}} = −<i>k</i>(<i>u</i> − 20), where <i>t</i> is time. Which classification is correct?",
      "choices": [
        "ordinary, first order, nonlinear, unsteady",
        "ordinary, first order, linear, unsteady",
        "partial, first order, linear, unsteady",
        "ordinary, first order, linear, steady"
      ],
      "answer": 1,
      "explain": "There is one independent variable (<i>t</i>), so the DE is ordinary; the highest derivative is the first; <i>u</i> and <i>du/dt</i> appear to the first power, so it is linear. Because the independent variable is time, it is unsteady."
    },
    {
      "id": "le3a-04",
      "lecture": 15,
      "topic": "Variable separable",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = 2<i>x</i><i>y</i><sup>2</sup> with <i>y</i>(0) = 1.",
      "choices": [
        "<i>y</i> = 1/(1 − <i>x</i><sup>2</sup>)",
        "<i>y</i> = 1/(<i>x</i><sup>2</sup> − 1)",
        "<i>y</i> = 1/(1 + <i>x</i><sup>2</sup>)",
        "<i>y</i> = e<sup><i>x</i><sup>2</sup></sup>"
      ],
      "answer": 0,
      "explain": "Separate: <i>dy</i>/<i>y</i><sup>2</sup> = 2<i>x</i> <i>dx</i>, so −1/<i>y</i> = <i>x</i><sup>2</sup> + <i>C</i>. The condition <i>y</i>(0) = 1 gives <i>C</i> = −1, hence <i>y</i> = 1/(1 − <i>x</i><sup>2</sup>). The choice e<sup><i>x</i>²</sup> solves <i>y</i>′ = 2<i>xy</i>, a different DE."
    },
    {
      "id": "le3a-05",
      "lecture": 15,
      "topic": "Solutions and conditions",
      "kind": "compute",
      "q": "Solve the boundary value problem <i>y</i>″ = 6<i>x</i>, <i>y</i>(0) = 1, <i>y</i>(1) = 4.",
      "choices": [
        "<i>y</i> = <i>x</i><sup>3</sup> + 2<i>x</i> + 4",
        "<i>y</i> = <i>x</i><sup>3</sup> + 2<i>x</i> + 1",
        "<i>y</i> = <i>x</i><sup>3</sup> + 4<i>x</i> + 1",
        "<i>y</i> = <i>x</i><sup>3</sup> + 3<i>x</i> + 1"
      ],
      "answer": 1,
      "explain": "Integrate twice: <i>y</i> = <i>x</i><sup>3</sup> + <i>C</i><sub>1</sub><i>x</i> + <i>C</i><sub>2</sub>. The condition at 0 gives <i>C</i><sub>2</sub> = 1, and the condition at 1 gives 1 + <i>C</i><sub>1</sub> + 1 = 4, so <i>C</i><sub>1</sub> = 2. The conditions sit at two values of <i>x</i>, so this is a boundary value problem."
    },
    {
      "id": "le3a-06",
      "lecture": 16,
      "topic": "FOLDE",
      "kind": "compute",
      "q": "Solve <i>x</i><i>y</i>′ + 2<i>y</i> = 3<i>x</i><sup>2</sup> for <i>x</i> > 0.",
      "choices": [
        "<i>y</i> = 3<i>x</i><sup>2</sup>/4 + <i>Cx</i><sup>2</sup>",
        "<i>y</i> = 3<i>x</i><sup>2</sup>/4 + <i>C</i>",
        "<i>y</i> = 3<i>x</i><sup>2</sup>/4 + <i>C</i>/<i>x</i><sup>2</sup>",
        "<i>y</i> = 3<i>x</i><sup>4</sup>/4 + <i>C</i>/<i>x</i><sup>2</sup>"
      ],
      "answer": 2,
      "explain": "Standard form: <i>y</i>′ + (2/<i>x</i>)<i>y</i> = 3<i>x</i>, so Φ = <i>x</i><sup>2</sup> and <i>x</i><sup>2</sup><i>y</i> = ∫3<i>x</i><sup>3</sup> <i>dx</i> = 3<i>x</i><sup>4</sup>/4 + <i>C</i>. Add <i>C</i> before dividing: dividing everything by Φ gives <i>C</i>/<i>x</i><sup>2</sup>, not a plain constant."
    },
    {
      "id": "le3a-07",
      "lecture": 16,
      "topic": "FOLDE",
      "kind": "compute",
      "q": "Solve the initial value problem <i>y</i>′ − 2<i>y</i> = 4<i>x</i>, <i>y</i>(0) = 1.",
      "choices": [
        "<i>y</i> = e<sup>2<i>x</i></sup> − 2<i>x</i> − 1",
        "<i>y</i> = 2e<sup>2<i>x</i></sup> − 2<i>x</i> + 1",
        "<i>y</i> = 2e<sup>−2<i>x</i></sup> + 2<i>x</i> − 1",
        "<i>y</i> = 2e<sup>2<i>x</i></sup> − 2<i>x</i> − 1"
      ],
      "answer": 3,
      "explain": "Here <i>P</i> = −2, so Φ = e<sup>−2<i>x</i></sup> and <i>y</i>e<sup>−2<i>x</i></sup> = ∫4<i>x</i>e<sup>−2<i>x</i></sup> <i>dx</i> = −2<i>x</i>e<sup>−2<i>x</i></sup> − e<sup>−2<i>x</i></sup> + <i>C</i>, so <i>y</i> = −2<i>x</i> − 1 + <i>C</i>e<sup>2<i>x</i></sup>. Then <i>y</i>(0) = 1 gives <i>C</i> = 2. Using Φ = e<sup>2<i>x</i></sup> (the sign of <i>P</i> lost) gives the choice with e<sup>−2<i>x</i></sup>."
    },
    {
      "id": "le3a-08",
      "lecture": 16,
      "topic": "Exact DEs",
      "kind": "compute",
      "q": "Solve the exact DE (2<i>xy</i> + 3) <i>dx</i> + (<i>x</i><sup>2</sup> − 4<i>y</i>) <i>dy</i> = 0.",
      "choices": [
        "<i>x</i><sup>2</sup><i>y</i> + 3<i>x</i> − 2<i>y</i><sup>2</sup> = <i>C</i>",
        "2<i>x</i><sup>2</sup><i>y</i> + 3<i>x</i> − 2<i>y</i><sup>2</sup> = <i>C</i>",
        "<i>x</i><sup>2</sup><i>y</i> + 3<i>x</i> + 2<i>y</i><sup>2</sup> = <i>C</i>",
        "<i>x</i><sup>2</sup><i>y</i> + 3<i>x</i> − 4<i>y</i><sup>2</sup> = <i>C</i>"
      ],
      "answer": 0,
      "explain": "<i>M</i><sub><i>y</i></sub> = 2<i>x</i> = <i>N</i><sub><i>x</i></sub>, so it is exact. <i>F</i> = ∫<i>M</i> <i>dx</i> = <i>x</i><sup>2</sup><i>y</i> + 3<i>x</i> + <i>g</i>(<i>y</i>), and <i>F</i><sub><i>y</i></sub> = <i>x</i><sup>2</sup> + <i>g</i>′ = <i>x</i><sup>2</sup> − 4<i>y</i> gives <i>g</i>′ = −4<i>y</i>, so <i>g</i> = −2<i>y</i><sup>2</sup>. Keep the minus sign of the <i>y</i>-term and integrate <i>g</i>′ once more."
    },
    {
      "id": "le3a-09",
      "lecture": 16,
      "topic": "Exact DEs",
      "kind": "concept",
      "q": "While solving an exact DE you write <i>F</i> = ∫<i>M</i> <i>dx</i> + <i>g</i>(<i>y</i>) and find <i>g</i>′(<i>y</i>) = 2<i>x</i> − 3. What does this tell you?",
      "choices": [
        "Nothing is wrong: integrate with respect to <i>x</i> to get <i>g</i> = <i>x</i><sup>2</sup> − 3<i>x</i>",
        "A mistake was made (or the DE is not exact): g′(<i>y</i>) can contain only <i>y</i>",
        "The DE is separable, so <i>g</i>(<i>y</i>) can be dropped",
        "Nothing is wrong: integrate with respect to <i>y</i> to get <i>g</i>(<i>y</i>) = 2<i>xy</i> − 3<i>y</i>"
      ],
      "answer": 1,
      "explain": "<i>g</i> is a function of <i>y</i> alone, because the <i>x</i>-terms were already captured by ∫<i>M</i> <i>dx</i>. If <i>g</i>′ still contains <i>x</i>, either the algebra is wrong or <i>M</i><sub><i>y</i></sub> ≠ <i>N</i><sub><i>x</i></sub>, so recheck the exactness test first."
    },
    {
      "id": "le3a-10",
      "lecture": 16,
      "topic": "FOLDE",
      "kind": "concept",
      "q": "When finding Φ = e<sup>∫<i>P</i> <i>dx</i></sup> for a first-order linear DE, we skip the constant of integration. Why is this allowed?",
      "choices": [
        "Because the constant is restored after dividing by Φ",
        "Because e<sup><i>C</i></sup> = 1 for every constant <i>C</i>",
        "Any constant multiple of Φ multiplies both sides of the DE, so it cancels",
        "Because ∫<i>P</i> <i>dx</i> never has a constant when <i>P</i> depends on <i>x</i> only"
      ],
      "answer": 2,
      "explain": "A constant factor in Φ multiplies the left side and the right side alike, so it drops out and only one integrating factor is needed. It is not true that e<sup><i>C</i></sup> = 1; the arbitrary constant that matters is the one added in <i>y</i>Φ = ∫Φ<i>Q</i> <i>dx</i> + <i>C</i>."
    },
    {
      "id": "le3a-11",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "compute",
      "q": "Which is an integrating factor of (3<i>xy</i> + <i>y</i><sup>2</sup>) <i>dx</i> + (<i>x</i><sup>2</sup> + <i>xy</i>) <i>dy</i> = 0?",
      "choices": [
        "Φ = <i>x</i><sup>2</sup>",
        "Φ = <i>x</i>",
        "Φ = <i>y</i>",
        "Φ = 1/<i>x</i>"
      ],
      "answer": 1,
      "explain": "<i>M</i><sub><i>y</i></sub> = 3<i>x</i> + 2<i>y</i> and <i>N</i><sub><i>x</i></sub> = 2<i>x</i> + <i>y</i>, so (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = (<i>x</i> + <i>y</i>)/(<i>x</i>(<i>x</i> + <i>y</i>)) = 1/<i>x</i>. Then Φ = e<sup>ln <i>x</i></sup> = <i>x</i>; the sign in the exponent matters, since 1/<i>x</i> would be the reciprocal."
    },
    {
      "id": "le3a-12",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "compute",
      "q": "Solve (<i>y</i><sup>2</sup> + 2<i>xy</i>) <i>dx</i> + <i>xy</i> <i>dy</i> = 0.",
      "choices": [
        "<i>xy</i> + 2<i>x</i><sup>2</sup> = <i>C</i>",
        "<i>xy</i> + <i>x</i><sup>2</sup>/2 = <i>C</i>",
        "<i>xy</i> + <i>x</i><sup>2</sup> = <i>C</i>",
        "<i>x</i><sup>2</sup><i>y</i> + <i>xy</i><sup>2</sup> = <i>C</i>"
      ],
      "answer": 2,
      "explain": "<i>M</i><sub><i>y</i></sub> = 2<i>y</i> + 2<i>x</i> and <i>N</i><sub><i>x</i></sub> = <i>y</i>. The ratio with <i>N</i> still has <i>y</i>, but −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = −(<i>y</i> + 2<i>x</i>)/(<i>y</i>(<i>y</i> + 2<i>x</i>)) = −1/<i>y</i>, so Φ = 1/<i>y</i>. The new DE (<i>y</i> + 2<i>x</i>) <i>dx</i> + <i>x</i> <i>dy</i> = 0 is exact with <i>F</i> = <i>xy</i> + <i>x</i><sup>2</sup>."
    },
    {
      "id": "le3a-13",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "concept",
      "q": "For <i>M</i> <i>dx</i> + <i>N</i> <i>dy</i> = 0 with <i>M</i><sub><i>y</i></sub> ≠ <i>N</i><sub><i>x</i></sub>, when can you use an integrating factor Φ that depends on <i>x</i> only?",
      "choices": [
        "When (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> contains no <i>y</i>",
        "Only when <i>M</i> and <i>N</i> are both functions of <i>x</i> alone",
        "When <i>M</i><sub><i>y</i></sub> = −<i>N</i><sub><i>x</i></sub>",
        "When −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> contains no <i>x</i>"
      ],
      "answer": 0,
      "explain": "If Φ depends on <i>x</i> only, exactness of Φ<i>M</i> <i>dx</i> + Φ<i>N</i> <i>dy</i> forces Φ′/Φ = (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i>, and the left side has no <i>y</i>. So that quotient must be a function of <i>x</i> alone; the other quotient, with <i>M</i> and a minus sign, is the test for Φ(<i>y</i>)."
    },
    {
      "id": "le3a-14",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "compute",
      "q": "Solve (4<i>xy</i> + 3<i>y</i><sup>2</sup>) <i>dx</i> + (<i>x</i><sup>2</sup> + 2<i>xy</i>) <i>dy</i> = 0.",
      "choices": [
        "<i>x</i><sup>2</sup><i>y</i> + <i>xy</i><sup>2</sup> = <i>C</i>",
        "<i>x</i><sup>4</sup><i>y</i> + 2<i>x</i><sup>3</sup><i>y</i><sup>2</sup> = <i>C</i>",
        "<i>x</i><sup>4</sup><i>y</i><sup>2</sup> + <i>x</i><sup>3</sup><i>y</i> = <i>C</i>",
        "<i>x</i><sup>4</sup><i>y</i> + <i>x</i><sup>3</sup><i>y</i><sup>2</sup> = <i>C</i>"
      ],
      "answer": 3,
      "explain": "<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub> = 2<i>x</i> + 4<i>y</i> = 2(<i>x</i> + 2<i>y</i>) and <i>N</i> = <i>x</i>(<i>x</i> + 2<i>y</i>), so the quotient is 2/<i>x</i> and Φ = <i>x</i><sup>2</sup>. The DE (4<i>x</i><sup>3</sup><i>y</i> + 3<i>x</i><sup>2</sup><i>y</i><sup>2</sup>) <i>dx</i> + (<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup><i>y</i>) <i>dy</i> = 0 is now exact, giving <i>F</i> = <i>x</i><sup>4</sup><i>y</i> + <i>x</i><sup>3</sup><i>y</i><sup>2</sup>."
    },
    {
      "id": "le3a-15",
      "lecture": 18,
      "topic": "SHODE",
      "kind": "compute",
      "q": "Solve <i>xy</i>″ + <i>y</i>′ = 6<i>x</i> for <i>x</i> > 0.",
      "choices": [
        "<i>y</i> = 3<i>x</i><sup>2</sup>/2 + <i>C</i><sub>1</sub> ln <i>x</i> + <i>C</i><sub>2</sub><i>x</i>",
        "<i>y</i> = 3<i>x</i><sup>2</sup>/2 + <i>C</i><sub>1</sub> ln <i>x</i> + <i>C</i><sub>2</sub>",
        "<i>y</i> = 3<i>x</i><sup>2</sup> + <i>C</i><sub>1</sub> ln <i>x</i> + <i>C</i><sub>2</sub>",
        "<i>y</i> = 3<i>x</i><sup>2</sup>/2 + <i>C</i><sub>1</sub>/<i>x</i> + <i>C</i><sub>2</sub>"
      ],
      "answer": 1,
      "explain": "The left side is <i>d</i>/<i>dx</i>(<i>xy</i>′), so integrate once: <i>xy</i>′ = 3<i>x</i><sup>2</sup> + <i>C</i><sub>1</sub>, i.e. <i>y</i>′ = 3<i>x</i> + <i>C</i><sub>1</sub>/<i>x</i>. Integrating again adds a new constant: <i>y</i> = 3<i>x</i><sup>2</sup>/2 + <i>C</i><sub>1</sub> ln <i>x</i> + <i>C</i><sub>2</sub>."
    },
    {
      "id": "le3a-16",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "concept",
      "q": "A stock obeys {{f:d<i>I</i>|d<i>t</i>}} = 100 − 0.1<i>I</i> (units, <i>t</i> in days) and starts at <i>I</i>(0) = 1400. Without solving, what happens to <i>I</i> in the long run?",
      "choices": [
        "It stays at 1400 units",
        "It rises toward 1000 units",
        "It falls and settles at 1000 units",
        "It falls to 0"
      ],
      "answer": 2,
      "explain": "The level stops changing when rate in equals rate out: 100 = 0.1<i>I</i>, so <i>I</i> = 1000. At 1400 the loss (140 per day) exceeds the inflow (100 per day), so <i>I</i> decreases toward 1000 and never goes below it."
    },
    {
      "id": "le3a-17",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "compute",
      "q": "Orders arrive at 30 per day and are processed at a rate proportional to the backlog <i>B</i>: {{f:d<i>B</i>|d<i>t</i>}} = 30 − <i>kB</i>. The backlog starts at 50 orders and levels off at 150 orders. Find <i>B</i>(<i>t</i>), with <i>t</i> in days.",
      "choices": [
        "<i>B</i> = 150 − 100e<sup>−5<i>t</i></sup>",
        "<i>B</i> = 150 − 100e<sup>0.2<i>t</i></sup>",
        "<i>B</i> = 150 − 100e<sup>−0.2<i>t</i></sup>",
        "<i>B</i> = 150 + 100e<sup>−0.2<i>t</i></sup>"
      ],
      "answer": 2,
      "explain": "At the long-run level, in = out: 30 = <i>k</i>(150), so <i>k</i> = 0.2 per day (not 5). Then <i>B</i> = 150 + (50 − 150)e<sup>−0.2<i>t</i></sup> = 150 − 100e<sup>−0.2<i>t</i></sup>."
    },
    {
      "id": "le3a-18",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "concept",
      "q": "In {{f:d<i>B</i>|d<i>t</i>}} = 40 − <i>kB</i>, <i>B</i> is the backlog in orders and <i>t</i> is in days. What is the unit of <i>k</i>?",
      "choices": [
        "orders per day",
        "days",
        "orders",
        "per day (1/day)"
      ],
      "answer": 3,
      "explain": "Every term must have the units of <i>dB</i>/<i>dt</i>, orders per day. Since <i>kB</i> is orders per day and <i>B</i> is in orders, <i>k</i> must be in 1/day. The long-run backlog 40/<i>k</i> then comes out in orders, as it should."
    },
    {
      "id": "le3a-19",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "compute",
      "q": "Find the complementary function of (<i>D</i> − 2)<sup>2</sup>(<i>D</i><sup>2</sup> + 2<i>D</i> + 10)<i>y</i> = 0.",
      "choices": [
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup> + e<sup>−<i>x</i></sup>(<i>C</i><sub>3</sub> cos 3<i>x</i> + <i>C</i><sub>4</sub> sin 3<i>x</i>)",
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup> + e<sup><i>x</i></sup>(<i>C</i><sub>3</sub> cos 3<i>x</i> + <i>C</i><sub>4</sub> sin 3<i>x</i>)",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>2<i>x</i></sup> + e<sup>−<i>x</i></sup>(<i>C</i><sub>2</sub> cos 3<i>x</i> + <i>C</i><sub>3</sub> sin 3<i>x</i>)",
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup> + e<sup>−3<i>x</i></sup>(<i>C</i><sub>3</sub> cos <i>x</i> + <i>C</i><sub>4</sub> sin <i>x</i>)"
      ],
      "answer": 0,
      "explain": "The root <i>m</i> = 2 is repeated, giving (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup>. From <i>m</i><sup>2</sup> + 2<i>m</i> + 10 = 0 we get <i>m</i> = −1 ± 3<i>i</i>, so <i>a</i> = −1 and <i>b</i> = 3 give e<sup>−<i>x</i></sup>(<i>C</i><sub>3</sub> cos 3<i>x</i> + <i>C</i><sub>4</sub> sin 3<i>x</i>). The DE is fourth order, so four constants are needed."
    },
    {
      "id": "le3a-20",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "compute",
      "q": "Solve <i>y</i>″ + 4<i>y</i>′ + 4<i>y</i> = 0 with <i>y</i>(0) = 1 and <i>y</i>′(0) = 0.",
      "choices": [
        "<i>y</i> = (1 − 2<i>x</i>)e<sup>−2<i>x</i></sup>",
        "<i>y</i> = (1 + <i>x</i>)e<sup>−2<i>x</i></sup>",
        "<i>y</i> = (1 + 2<i>x</i>)e<sup>−2<i>x</i></sup>",
        "<i>y</i> = (1 + 2<i>x</i>)e<sup>2<i>x</i></sup>"
      ],
      "answer": 2,
      "explain": "(<i>m</i> + 2)<sup>2</sup> = 0 gives the repeated root −2, so <i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>−2<i>x</i></sup>. Then <i>y</i>(0) = 1 gives <i>C</i><sub>1</sub> = 1, and <i>y</i>′(0) = <i>C</i><sub>2</sub> − 2<i>C</i><sub>1</sub> = 0 gives <i>C</i><sub>2</sub> = 2; do not forget the product rule when differentiating."
    },
    {
      "id": "le3a-21",
      "lecture": 19,
      "topic": "Complete solution y = y_c + y_p",
      "kind": "concept",
      "q": "Which statement about the complete solution <i>y</i> = <i>y</i><sub>c</sub> + <i>y</i><sub>p</sub> of Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>) is correct?",
      "choices": [
        "<i>y</i><sub>c</sub> solves Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>) and <i>y</i><sub>p</sub> solves Φ(<i>D</i>)<i>y</i> = 0",
        "Both <i>y</i><sub>c</sub> and <i>y</i><sub>p</sub> carry <i>n</i> arbitrary constants",
        "<i>y</i><sub>p</sub> carries the arbitrary constants and <i>y</i><sub>c</sub> has none",
        "<i>y</i><sub>c</sub> solves Φ(<i>D</i>)<i>y</i> = 0 and carries all the arbitrary constants; <i>y</i><sub>p</sub> solves Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>) and has none"
      ],
      "answer": 3,
      "explain": "Φ(<i>D</i>)(<i>y</i><sub>c</sub> + <i>y</i><sub>p</sub>) = 0 + <i>f</i>(<i>x</i>), so <i>y</i><sub>c</sub> must make the left side 0 and <i>y</i><sub>p</sub> must produce <i>f</i>(<i>x</i>). Only <i>y</i><sub>c</sub> holds the <i>n</i> arbitrary constants; <i>y</i><sub>p</sub> is one fixed function with specific coefficients."
    },
    {
      "id": "le3a-22",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "concept",
      "q": "What do the solutions of <i>y</i>″ + 2<i>y</i>′ + 5<i>y</i> = 0 do as <i>x</i> → ∞?",
      "choices": [
        "They oscillate with growing amplitude",
        "They decay to 0 without oscillating",
        "They oscillate forever with constant amplitude",
        "They oscillate with an amplitude that shrinks to 0"
      ],
      "answer": 3,
      "explain": "<i>m</i><sup>2</sup> + 2<i>m</i> + 5 = 0 gives <i>m</i> = −1 ± 2<i>i</i>, so <i>y</i><sub>c</sub> = e<sup>−<i>x</i></sup>(<i>C</i><sub>1</sub> cos 2<i>x</i> + <i>C</i><sub>2</sub> sin 2<i>x</i>). The imaginary part 2 makes it oscillate, and the negative real part −1 makes e<sup>−<i>x</i></sup> shrink the amplitude."
    },
    {
      "id": "le3a-23",
      "lecture": 20,
      "topic": "MUC",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = 4e<sup><i>x</i></sup>.",
      "choices": [
        "<i>y</i><sub>p</sub> = −4<i>x</i>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = −2<i>x</i>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = 4<i>x</i>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = −4e<sup><i>x</i></sup>"
      ],
      "answer": 0,
      "explain": "<i>m</i><sup>2</sup> − 3<i>m</i> + 2 = 0 gives <i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>2<i>x</i></sup>, so the guess <i>A</i>e<sup><i>x</i></sup> duplicates <i>y</i><sub>c</sub>; use <i>y</i><sub>p</sub> = <i>Ax</i>e<sup><i>x</i></sup>. Substituting gives −<i>A</i>e<sup><i>x</i></sup> = 4e<sup><i>x</i></sup>, so <i>A</i> = −4."
    },
    {
      "id": "le3a-24",
      "lecture": 20,
      "topic": "MUC",
      "kind": "concept",
      "q": "For <i>y</i>″ − 3<i>y</i>′ = 6<i>x</i> + e<sup>3<i>x</i></sup>, which trial form of <i>y</i><sub>p</sub> is correct?",
      "choices": [
        "<i>A</i> + <i>Bx</i> + <i>Cx</i>e<sup>3<i>x</i></sup>",
        "<i>x</i>(<i>A</i> + <i>Bx</i>) + <i>C</i>e<sup>3<i>x</i></sup>",
        "<i>x</i>(<i>A</i> + <i>Bx</i>) + <i>Cx</i>e<sup>3<i>x</i></sup>",
        "<i>Ax</i> + <i>Cx</i>e<sup>3<i>x</i></sup>"
      ],
      "answer": 2,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup>3<i>x</i></sup>. The polynomial guess <i>A</i> + <i>Bx</i> overlaps the constant <i>C</i><sub>1</sub>, so multiply the whole polynomial by <i>x</i>; the guess <i>C</i>e<sup>3<i>x</i></sup> overlaps <i>C</i><sub>2</sub>e<sup>3<i>x</i></sup>, so it becomes <i>Cx</i>e<sup>3<i>x</i></sup>."
    },
    {
      "id": "le3a-25",
      "lecture": 20,
      "topic": "MUC",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ + <i>y</i>′ − 2<i>y</i> = 10 cos <i>x</i>.",
      "choices": [
        "<i>y</i><sub>p</sub> = −3 cos <i>x</i> + sin <i>x</i>",
        "<i>y</i><sub>p</sub> = −3 cos <i>x</i> − sin <i>x</i>",
        "<i>y</i><sub>p</sub> = cos <i>x</i> − 3 sin <i>x</i>",
        "<i>y</i><sub>p</sub> = 3 cos <i>x</i> − sin <i>x</i>"
      ],
      "answer": 0,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−2<i>x</i></sup> has no overlap, so use <i>A</i> cos <i>x</i> + <i>B</i> sin <i>x</i> (always both). Matching gives <i>B</i> − 3<i>A</i> = 10 for cos <i>x</i> and −<i>A</i> − 3<i>B</i> = 0 for sin <i>x</i>, so <i>A</i> = −3 and <i>B</i> = 1."
    },
    {
      "id": "le3a-26",
      "lecture": 20,
      "topic": "MUC",
      "kind": "concept",
      "q": "The method of undetermined coefficients cannot be used on <i>y</i>″ + <i>y</i> = <i>f</i>(<i>x</i>) when <i>f</i>(<i>x</i>) equals",
      "choices": [
        "5 cos 3<i>x</i> − 2e<sup>2<i>x</i></sup>",
        "ln <i>x</i>",
        "3<i>x</i>e<sup><i>x</i></sup>",
        "<i>x</i><sup>3</sup> − 4"
      ],
      "answer": 1,
      "explain": "MUC needs <i>f</i>(<i>x</i>) built from constants, polynomials, exponentials, sines and cosines and their products, because only those keep the same family under differentiation. Derivatives of ln <i>x</i> keep producing new kinds of terms (1/<i>x</i>, 1/<i>x</i><sup>2</sup>, ...), so no finite guess works."
    },
    {
      "id": "le3a-27",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "compute",
      "q": "For the system {{f:d<i>x</i>|d<i>t</i>}} = <i>x</i> + 4<i>y</i> + <i>t</i> and {{f:d<i>y</i>|d<i>t</i>}} = <i>x</i> + <i>y</i>, what auxiliary equation do both <i>x</i> and <i>y</i> satisfy?",
      "choices": [
        "<i>m</i><sup>2</sup> − 2<i>m</i> + 5 = 0",
        "<i>m</i><sup>2</sup> + 2<i>m</i> − 3 = 0",
        "<i>m</i><sup>2</sup> − 2<i>m</i> − 5 = 0",
        "<i>m</i><sup>2</sup> − 2<i>m</i> − 3 = 0"
      ],
      "answer": 3,
      "explain": "In operator form (<i>D</i> − 1)<i>x</i> − 4<i>y</i> = <i>t</i> and −<i>x</i> + (<i>D</i> − 1)<i>y</i> = 0, so |<i>A</i>| = (<i>D</i> − 1)<sup>2</sup> − (−4)(−1) = <i>D</i><sup>2</sup> − 2<i>D</i> − 3. The forcing term <i>t</i> affects only the particular integral, not the auxiliary equation."
    },
    {
      "id": "le3a-28",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "compute",
      "q": "A system has <i>x</i>′ = 3<i>x</i> − 2<i>y</i> and <i>y</i>′ = 2<i>x</i> − 2<i>y</i>, with <i>x</i> = <i>C</i><sub>1</sub>e<sup>2<i>t</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>t</i></sup> and <i>y</i> = <i>k</i><sub>1</sub>e<sup>2<i>t</i></sup> + <i>k</i><sub>2</sub>e<sup>−<i>t</i></sup>. Which expresses <i>y</i> in terms of <i>C</i><sub>1</sub> and <i>C</i><sub>2</sub>?",
      "choices": [
        "<i>y</i> = (<i>C</i><sub>1</sub>/2)e<sup>2<i>t</i></sup> + 2<i>C</i><sub>2</sub>e<sup>−<i>t</i></sup>",
        "<i>y</i> = (<i>C</i><sub>1</sub>/2)e<sup>2<i>t</i></sup> − 2<i>C</i><sub>2</sub>e<sup>−<i>t</i></sup>",
        "<i>y</i> = 2<i>C</i><sub>1</sub>e<sup>2<i>t</i></sup> + (<i>C</i><sub>2</sub>/2)e<sup>−<i>t</i></sup>",
        "<i>y</i> = <i>C</i><sub>1</sub>e<sup>2<i>t</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>t</i></sup>"
      ],
      "answer": 0,
      "explain": "Substitute into <i>x</i>′ = 3<i>x</i> − 2<i>y</i>. For e<sup>2<i>t</i></sup>: 2<i>C</i><sub>1</sub> = 3<i>C</i><sub>1</sub> − 2<i>k</i><sub>1</sub>, so <i>k</i><sub>1</sub> = <i>C</i><sub>1</sub>/2. For e<sup>−<i>t</i></sup>: −<i>C</i><sub>2</sub> = 3<i>C</i><sub>2</sub> − 2<i>k</i><sub>2</sub>, so <i>k</i><sub>2</sub> = 2<i>C</i><sub>2</sub>."
    },
    {
      "id": "le3a-29",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "compute",
      "q": "For the system <i>x</i>′ − <i>y</i> = 0 and <i>x</i> + <i>y</i>′ = <i>t</i>, which pair is a particular solution (<i>x</i><sub>p</sub>, <i>y</i><sub>p</sub>)?",
      "choices": [
        "<i>x</i><sub>p</sub> = <i>t</i>, <i>y</i><sub>p</sub> = <i>t</i>",
        "<i>x</i><sub>p</sub> = 1, <i>y</i><sub>p</sub> = <i>t</i>",
        "<i>x</i><sub>p</sub> = <i>t</i>, <i>y</i><sub>p</sub> = 1",
        "<i>x</i><sub>p</sub> = −<i>t</i>, <i>y</i><sub>p</sub> = 1"
      ],
      "answer": 2,
      "explain": "In operator form <i>Dx</i> − <i>y</i> = 0 and <i>x</i> + <i>Dy</i> = <i>t</i>, so |<i>A</i>| = <i>D</i><sup>2</sup> + 1. Cramer's rule gives (<i>D</i><sup>2</sup> + 1)<i>x</i> = <i>t</i> and (<i>D</i><sup>2</sup> + 1)<i>y</i> = <i>Dt</i> = 1, since <i>D</i> acts on the right-hand side. So <i>x</i><sub>p</sub> = <i>t</i> and <i>y</i><sub>p</sub> = 1."
    },
    {
      "id": "le3a-30",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "concept",
      "q": "In the solution of a system, <i>x</i> = <i>C</i><sub>1</sub>e<sup>2<i>t</i></sup> + … and <i>y</i> = 2<i>C</i><sub>1</sub>e<sup>2<i>t</i></sup> + …. Why can't 2<i>C</i><sub>1</sub> be renamed as a new constant <i>C</i><sub>3</sub> in <i>y</i>?",
      "choices": [
        "<i>x</i> and <i>y</i> share the same <i>C</i><sub>1</sub> and <i>C</i><sub>2</sub>; renaming in <i>y</i> alone would break the link between them",
        "It can be renamed, and the system then has four independent constants",
        "2<i>C</i><sub>1</sub> is a particular solution, so it has no constant in it",
        "A constant may appear in only one of the two unknowns"
      ],
      "answer": 0,
      "explain": "Cramer's rule separates <i>x</i> and <i>y</i> and gives four constants, but the original equations tie the <i>k</i>'s to the <i>C</i>'s. Two first-order equations allow only two independent constants, so the multiplier 2 in 2<i>C</i><sub>1</sub> must stay as it records that link."
    }
  ]
});
