(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  "id": "le3-b",
  "unit": "LE 3",
  "set": "B",
  "title": "LE 3 Set B",
  "lectures": [
    15,
    16,
    17,
    18,
    19,
    20,
    21
  ],
  "blurb": "Partial vs ordinary DEs, separable, FOLDE, exact, integrating factors, models, MUC and systems.",
  "questions": [
    {
      "id": "le3b-01",
      "lecture": 15,
      "topic": "Classifying DEs",
      "kind": "concept",
      "q": "Which equation is a partial differential equation?",
      "choices": [
        "<i>y</i> <i>dx</i> + <i>x</i> <i>dy</i> = 0, which has two variables",
        "(<i>y</i>′)<sup>3</sup> + <i>y</i> = <i>x</i>",
        "{{f:∂<i>u</i>|∂<i>t</i>}} = 4 {{f:∂<sup>2</sup><i>u</i>|∂<i>x</i><sup>2</sup>}}",
        "{{f:d<sup>2</sup><i>y</i>|d<i>x</i><sup>2</sup>}} + {{f:d<i>y</i>|d<i>x</i>}} = 0"
      ],
      "answer": 2,
      "explain": "A DE is partial when the unknown function depends on two or more independent variables; here <i>u</i> depends on both <i>x</i> and <i>t</i>. In <i>y</i> <i>dx</i> + <i>x</i> <i>dy</i> = 0 there are two variables but only one is independent, since <i>y</i> is a function of <i>x</i>, so it is ordinary."
    },
    {
      "id": "le3b-02",
      "lecture": 15,
      "topic": "Solutions and conditions",
      "kind": "concept",
      "q": "<i>y</i> = <i>Ce</i><sup>2<i>x</i></sup> is a solution of <i>y</i>″ − <i>y</i>′ − 2<i>y</i> = 0. How is this solution described?",
      "choices": [
        "Complete",
        "General but not complete",
        "Particular",
        "It is not a solution"
      ],
      "answer": 1,
      "explain": "It satisfies the DE and still contains an arbitrary constant, so it is a general solution. A complete solution of a second-order DE needs two constants, e.g. <i>C</i><sub>1</sub>e<sup>2<i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup>; a particular solution would have none."
    },
    {
      "id": "le3b-03",
      "lecture": 15,
      "topic": "Solutions and conditions",
      "kind": "concept",
      "q": "Which of these is an initial value problem?",
      "choices": [
        "<i>y</i>″ + 4<i>y</i> = 0, <i>y</i>(0) = 1, <i>y</i>(π/4) = 0",
        "<i>y</i>″ + 4<i>y</i> = 0, <i>y</i>(0) = 1, <i>y</i>(1) = 2",
        "<i>y</i>″ + 4<i>y</i> = 0, <i>y</i>(1) = 0, <i>y</i>(2) = 3",
        "<i>y</i>″ + 4<i>y</i> = 0, <i>y</i>(0) = 1, <i>y</i>′(0) = 0"
      ],
      "answer": 3,
      "explain": "In an initial value problem all conditions are given at one value of the independent variable. Here both are at <i>x</i> = 0 (the value and the slope). In the others the conditions sit at two different values of <i>x</i>, which makes them boundary value problems."
    },
    {
      "id": "le3b-04",
      "lecture": 15,
      "topic": "Variable separable",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = {{f:<i>x</i><sup>2</sup>|<i>y</i>}} with <i>y</i>(0) = 2.",
      "choices": [
        "<i>y</i><sup>2</sup> = 2<i>x</i><sup>3</sup>/3 + 2",
        "<i>y</i><sup>2</sup> = <i>x</i><sup>3</sup>/3 + 4",
        "<i>y</i> = <i>x</i><sup>3</sup>/3 + 2",
        "<i>y</i><sup>2</sup> = 2<i>x</i><sup>3</sup>/3 + 4"
      ],
      "answer": 3,
      "explain": "Separate: <i>y</i> <i>dy</i> = <i>x</i><sup>2</sup> <i>dx</i>, so <i>y</i><sup>2</sup>/2 = <i>x</i><sup>3</sup>/3 + <i>C</i>. Then <i>y</i>(0) = 2 gives <i>C</i> = 2, and multiplying by 2 gives <i>y</i><sup>2</sup> = 2<i>x</i><sup>3</sup>/3 + 4; the constant must be doubled too."
    },
    {
      "id": "le3b-05",
      "lecture": 15,
      "topic": "Variable separable",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = <i>x</i>e<sup><i>x</i></sup>(1 + <i>y</i><sup>2</sup>) with <i>y</i>(0) = 0.",
      "choices": [
        "<i>y</i> = tan((<i>x</i> − 1)e<sup><i>x</i></sup>)",
        "<i>y</i> = (<i>x</i> − 1)e<sup><i>x</i></sup> + 1",
        "<i>y</i> = tan((<i>x</i> + 1)e<sup><i>x</i></sup> − 1)",
        "<i>y</i> = tan((<i>x</i> − 1)e<sup><i>x</i></sup> + 1)"
      ],
      "answer": 3,
      "explain": "Separate: <i>dy</i>/(1 + <i>y</i><sup>2</sup>) = <i>x</i>e<sup><i>x</i></sup> <i>dx</i>. By parts, ∫<i>x</i>e<sup><i>x</i></sup> <i>dx</i> = <i>x</i>e<sup><i>x</i></sup> − e<sup><i>x</i></sup>, so arctan <i>y</i> = (<i>x</i> − 1)e<sup><i>x</i></sup> + <i>C</i>. The condition <i>y</i>(0) = 0 gives <i>C</i> = 1; the arctan must be undone with tan."
    },
    {
      "id": "le3b-06",
      "lecture": 16,
      "topic": "FOLDE",
      "kind": "compute",
      "q": "What is the integrating factor Φ for <i>xy</i>′ − 3<i>y</i> = <i>x</i><sup>4</sup>, <i>x</i> > 0?",
      "choices": [
        "Φ = −3<i>x</i>",
        "Φ = e<sup>−3<i>x</i></sup>",
        "Φ = <i>x</i><sup>3</sup>",
        "Φ = <i>x</i><sup>−3</sup>"
      ],
      "answer": 3,
      "explain": "First divide by <i>x</i> to get <i>y</i>′ − (3/<i>x</i>)<i>y</i> = <i>x</i><sup>3</sup>, so <i>P</i> = −3/<i>x</i> (keep the sign). Then Φ = e<sup>−3 ln <i>x</i></sup> = <i>x</i><sup>−3</sup>; simplify the power before using e<sup>ln</sup>, so it is not −3<i>x</i>."
    },
    {
      "id": "le3b-07",
      "lecture": 16,
      "topic": "FOLDE",
      "kind": "compute",
      "q": "Solve (<i>x</i><sup>2</sup> + 1)<i>y</i>′ + 2<i>xy</i> = <i>x</i>.",
      "choices": [
        "<i>y</i> = <i>x</i><sup>2</sup>/2 + <i>C</i>",
        "<i>y</i> = (<i>x</i><sup>2</sup>/2 + <i>C</i>)(<i>x</i><sup>2</sup> + 1)",
        "<i>y</i> = (<i>x</i><sup>2</sup> + <i>C</i>)/(<i>x</i><sup>2</sup> + 1)",
        "<i>y</i> = (<i>x</i><sup>2</sup>/2 + <i>C</i>)/(<i>x</i><sup>2</sup> + 1)"
      ],
      "answer": 3,
      "explain": "Standard form: <i>y</i>′ + (2<i>x</i>/(<i>x</i><sup>2</sup> + 1))<i>y</i> = <i>x</i>/(<i>x</i><sup>2</sup> + 1), so Φ = <i>x</i><sup>2</sup> + 1 and (<i>x</i><sup>2</sup> + 1)<i>y</i> = ∫<i>x</i> <i>dx</i> = <i>x</i><sup>2</sup>/2 + <i>C</i>. Divide the whole right side by Φ, not multiply, to finish."
    },
    {
      "id": "le3b-08",
      "lecture": 16,
      "topic": "Exact DEs",
      "kind": "compute",
      "q": "Solve the initial value problem (3<i>x</i><sup>2</sup> + 2<i>xy</i>) <i>dx</i> + (<i>x</i><sup>2</sup> + 4<i>y</i><sup>3</sup>) <i>dy</i> = 0, <i>y</i>(0) = 1, which is exact. Here <i>N</i> is the easier term to integrate.",
      "choices": [
        "<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup><i>y</i> + <i>y</i><sup>4</sup> = 1",
        "<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup><i>y</i> + <i>y</i><sup>4</sup> = 0",
        "<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup><i>y</i> + 4<i>y</i><sup>4</sup> = 4",
        "<i>x</i><sup>3</sup> + 2<i>x</i><sup>2</sup><i>y</i> + <i>y</i><sup>4</sup> = 1"
      ],
      "answer": 0,
      "explain": "Integrate <i>N</i> with respect to <i>y</i>: <i>F</i> = <i>x</i><sup>2</sup><i>y</i> + <i>y</i><sup>4</sup> + <i>h</i>(<i>x</i>). Then <i>F</i><sub><i>x</i></sub> = 2<i>xy</i> + <i>h</i>′ must equal <i>M</i> = 3<i>x</i><sup>2</sup> + 2<i>xy</i>, so <i>h</i>′ = 3<i>x</i><sup>2</sup> and <i>h</i> = <i>x</i><sup>3</sup>. The condition <i>y</i>(0) = 1 gives <i>C</i> = 0 + 0 + 1 = 1."
    },
    {
      "id": "le3b-09",
      "lecture": 16,
      "topic": "Exact DEs",
      "kind": "compute",
      "q": "For which value of <i>k</i> is (2<i>xy</i><sup>2</sup> + 3) <i>dx</i> + (<i>kx</i><sup>2</sup><i>y</i> − 4) <i>dy</i> = 0 exact?",
      "choices": [
        "<i>k</i> = 2",
        "<i>k</i> = 4",
        "<i>k</i> = 1",
        "<i>k</i> = −2"
      ],
      "answer": 0,
      "explain": "The test is <i>M</i><sub><i>y</i></sub> = <i>N</i><sub><i>x</i></sub>. Here <i>M</i><sub><i>y</i></sub> = 4<i>xy</i> and <i>N</i><sub><i>x</i></sub> = 2<i>kxy</i>, so 2<i>k</i> = 4 and <i>k</i> = 2. Taking <i>k</i> = 4 forgets that differentiating <i>kx</i><sup>2</sup><i>y</i> with respect to <i>x</i> brings down a factor 2."
    },
    {
      "id": "le3b-10",
      "lecture": 16,
      "topic": "Exact DEs",
      "kind": "concept",
      "q": "For an exact DE, ∫<i>M</i> <i>dx</i> = e<sup><i>x</i></sup><i>y</i> + <i>x</i><sup>2</sup> + <i>g</i>(<i>y</i>) and ∫<i>N</i> <i>dy</i> = e<sup><i>x</i></sup><i>y</i> + <i>y</i><sup>3</sup> + <i>h</i>(<i>x</i>). Combining them (Method 1), the solution is",
      "choices": [
        "<i>x</i><sup>2</sup> + <i>y</i><sup>3</sup> = <i>C</i>",
        "e<sup><i>x</i></sup><i>y</i> + <i>x</i><sup>2</sup><i>y</i><sup>3</sup> = <i>C</i>",
        "2e<sup><i>x</i></sup><i>y</i> + <i>x</i><sup>2</sup> + <i>y</i><sup>3</sup> = <i>C</i>",
        "e<sup><i>x</i></sup><i>y</i> + <i>x</i><sup>2</sup> + <i>y</i><sup>3</sup> = <i>C</i>"
      ],
      "answer": 3,
      "explain": "Both integrals are views of the same <i>F</i>, so a term that appears in both (e<sup><i>x</i></sup><i>y</i>) is written once, and the terms that appear in only one (<i>x</i><sup>2</sup> and <i>y</i><sup>3</sup>) are added. The solution is the equation <i>F</i>(<i>x</i>, <i>y</i>) = <i>C</i>."
    },
    {
      "id": "le3b-11",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "compute",
      "q": "Which is an integrating factor of <i>y</i> <i>dx</i> + (2<i>x</i> − e<sup><i>y</i></sup>) <i>dy</i> = 0?",
      "choices": [
        "Φ = 1/<i>y</i>",
        "Φ = e<sup><i>y</i></sup>",
        "Φ = <i>y</i>",
        "Φ = <i>x</i>"
      ],
      "answer": 2,
      "explain": "<i>M</i><sub><i>y</i></sub> = 1 and <i>N</i><sub><i>x</i></sub> = 2. The quotient (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −1/(2<i>x</i> − e<sup><i>y</i></sup>) still has <i>y</i>, but −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = 1/<i>y</i>, so Φ = e<sup>ln <i>y</i></sup> = <i>y</i>. Re-checking: <i>y</i><sup>2</sup> <i>dx</i> + (2<i>xy</i> − <i>y</i>e<sup><i>y</i></sup>) <i>dy</i> has both partials equal to 2<i>y</i>."
    },
    {
      "id": "le3b-12",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "compute",
      "q": "Solve (<i>x</i><sup>2</sup> + <i>y</i>) <i>dx</i> − <i>x</i> <i>dy</i> = 0 with <i>y</i>(1) = 3.",
      "choices": [
        "<i>y</i> = <i>x</i><sup>2</sup> + 2<i>x</i>",
        "<i>y</i> = <i>x</i><sup>2</sup> + 2",
        "<i>y</i> = 3<i>x</i><sup>2</sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i>"
      ],
      "answer": 0,
      "explain": "<i>M</i><sub><i>y</i></sub> = 1 and <i>N</i><sub><i>x</i></sub> = −1, so (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −2/<i>x</i> and Φ = <i>x</i><sup>−2</sup>. The exact DE (1 + <i>y</i>/<i>x</i><sup>2</sup>) <i>dx</i> − (1/<i>x</i>) <i>dy</i> = 0 gives <i>x</i> − <i>y</i>/<i>x</i> = <i>C</i>; the condition gives <i>C</i> = −2, so <i>y</i> = <i>x</i><sup>2</sup> + 2<i>x</i>."
    },
    {
      "id": "le3b-13",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "concept",
      "q": "The FOLDE <i>y</i>′ + <i>Py</i> = <i>Q</i> can be written (<i>Py</i> − <i>Q</i>) <i>dx</i> + <i>dy</i> = 0. What does the formula (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> give here?",
      "choices": [
        "−<i>P</i>, so Φ = e<sup>−∫<i>P</i> <i>dx</i></sup>",
        "<i>Q</i>, so Φ = e<sup>∫<i>Q</i> <i>dx</i></sup>",
        "<i>P</i>, so Φ = e<sup>∫<i>P</i> <i>dx</i></sup>, the usual FOLDE integrating factor",
        "0, so the DE is already exact"
      ],
      "answer": 2,
      "explain": "Here <i>M</i> = <i>Py</i> − <i>Q</i> and <i>N</i> = 1, so <i>M</i><sub><i>y</i></sub> = <i>P</i> and <i>N</i><sub><i>x</i></sub> = 0. The quotient is <i>P</i>, a function of <i>x</i> alone, so Φ(<i>x</i>) = e<sup>∫<i>P</i> <i>dx</i></sup>: the FOLDE method is a special case of integrating factors."
    },
    {
      "id": "le3b-14",
      "lecture": 17,
      "topic": "Integrating factors",
      "kind": "concept",
      "q": "After multiplying a non-exact DE by your Φ you re-check and find <i>M</i><sub><i>y</i></sub> ≠ <i>N</i><sub><i>x</i></sub>. What should you do?",
      "choices": [
        "Recheck Φ and the algebra, because a correct integrating factor always gives an exact DE",
        "Continue solving; exactness is not needed after multiplying by Φ",
        "Conclude that the DE has no solution",
        "Multiply by the same Φ again"
      ],
      "answer": 0,
      "explain": "The point of Φ is to make Φ<i>M</i> <i>dx</i> + Φ<i>N</i> <i>dy</i> exact, so the re-check is a built-in error test. If it fails, the quotient, the integral for Φ, or the multiplication of a term was done wrongly."
    },
    {
      "id": "le3b-15",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "compute",
      "q": "A warehouse holds 200 units, receives 60 units per day and loses 20% of its current stock per day to deterioration. With <i>I</i> in units and <i>t</i> in days, which gives <i>I</i>(<i>t</i>)?",
      "choices": [
        "<i>I</i> = 300 + 100e<sup>−0.2<i>t</i></sup>",
        "<i>I</i> = 300 − 100e<sup>0.2<i>t</i></sup>",
        "<i>I</i> = 300 − 100e<sup>−0.2<i>t</i></sup>",
        "<i>I</i> = 300 − 300e<sup>−0.2<i>t</i></sup>"
      ],
      "answer": 2,
      "explain": "The model is <i>dI</i>/<i>dt</i> = 60 − 0.2<i>I</i>, so Φ = e<sup>0.2<i>t</i></sup> and <i>I</i>e<sup>0.2<i>t</i></sup> = 300e<sup>0.2<i>t</i></sup> + <i>C</i>. Then <i>I</i>(0) = 200 gives <i>C</i> = −100, and the stock tends to 300 units."
    },
    {
      "id": "le3b-16",
      "lecture": 18,
      "topic": "SHODE",
      "kind": "compute",
      "q": "Solve <i>y</i>″ + <i>y</i>′ = 2<i>x</i>.",
      "choices": [
        "<i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup><i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> + 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup>"
      ],
      "answer": 0,
      "explain": "The left side is <i>d</i>/<i>dx</i>(<i>y</i>′ + <i>y</i>), so integrate once: <i>y</i>′ + <i>y</i> = <i>x</i><sup>2</sup> + <i>C</i><sub>1</sub>, a FOLDE with Φ = e<sup><i>x</i></sup>. Then <i>y</i>e<sup><i>x</i></sup> = e<sup><i>x</i></sup>(<i>x</i><sup>2</sup> − 2<i>x</i> + 2) + <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>, and the constant 2 merges into <i>C</i><sub>1</sub>."
    },
    {
      "id": "le3b-17",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "concept",
      "q": "A stock rises by 100 units per day from deliveries, and 5% of the current stock spoils each day. Which equation models the stock <i>I</i> (units) at time <i>t</i> (days)?",
      "choices": [
        "{{f:d<i>I</i>|d<i>t</i>}} = 100 − 0.05<i>I</i>",
        "{{f:d<i>I</i>|d<i>t</i>}} = 100 + 0.05<i>I</i>",
        "{{f:d<i>I</i>|d<i>t</i>}} = 100 − 0.05",
        "{{f:d<i>I</i>|d<i>t</i>}} = 0.05(100 − <i>I</i>)"
      ],
      "answer": 0,
      "explain": "Rate of change = rate in − rate out. Deliveries do not depend on the stock (+100), but spoilage is proportional to what is there now (−0.05<i>I</i>). A constant loss of 0.05 ignores the stock; the other forms scale the inflow or change the sign."
    },
    {
      "id": "le3b-18",
      "lecture": 18,
      "topic": "Rate-of-change models",
      "kind": "compute",
      "q": "The unit time <i>T</i> (minutes) of the <i>n</i>th unit falls at a rate proportional to <i>T</i><sup>2</sup>: {{f:d<i>T</i>|d<i>n</i>}} = −<i>kT</i><sup>2</sup>, with <i>T</i>(0) = 12 and <i>T</i>(6) = 6. Find <i>T</i>(<i>n</i>).",
      "choices": [
        "<i>T</i> = 144/(<i>n</i> + 12)",
        "<i>T</i> = 12 − <i>n</i>",
        "<i>T</i> = 12·2<sup>−<i>n</i>/6</sup>",
        "<i>T</i> = 72/(<i>n</i> + 6)"
      ],
      "answer": 3,
      "explain": "Separate: <i>dT</i>/<i>T</i><sup>2</sup> = −<i>k</i> <i>dn</i>, so 1/<i>T</i> = <i>kn</i> + 1/12. From <i>T</i>(6) = 6: 1/6 = 6<i>k</i> + 1/12, so <i>k</i> = 1/72 and 1/<i>T</i> = (<i>n</i> + 6)/72. The exponential choice treats the rate as proportional to <i>T</i>, not to <i>T</i><sup>2</sup>."
    },
    {
      "id": "le3b-19",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "compute",
      "q": "Find the complementary function of (<i>D</i><sup>5</sup> + 8<i>D</i><sup>3</sup> + 16<i>D</i>)<i>y</i> = 0.",
      "choices": [
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>) cos 2<i>x</i> + (<i>C</i><sub>4</sub> + <i>C</i><sub>5</sub><i>x</i>) sin 2<i>x</i>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> cos 2<i>x</i> + <i>C</i><sub>3</sub> sin 2<i>x</i>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>)e<sup>2<i>x</i></sup> + (<i>C</i><sub>4</sub> + <i>C</i><sub>5</sub><i>x</i>)e<sup>−2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>) cos 4<i>x</i> + (<i>C</i><sub>4</sub> + <i>C</i><sub>5</sub><i>x</i>) sin 4<i>x</i>"
      ],
      "answer": 0,
      "explain": "Factor: <i>D</i>(<i>D</i><sup>4</sup> + 8<i>D</i><sup>2</sup> + 16) = <i>D</i>(<i>D</i><sup>2</sup> + 4)<sup>2</sup>, so the roots are 0 and ±2<i>i</i> twice. The simple root 0 gives <i>C</i><sub>1</sub>, and the repeated complex pair gives (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>) cos 2<i>x</i> + (<i>C</i><sub>4</sub> + <i>C</i><sub>5</sub><i>x</i>) sin 2<i>x</i>. A fifth-order DE needs five constants."
    },
    {
      "id": "le3b-20",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "concept",
      "q": "Which roots of the auxiliary equation give <i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>−<i>x</i></sup> + e<sup>2<i>x</i></sup>(<i>C</i><sub>2</sub> cos 3<i>x</i> + <i>C</i><sub>3</sub> sin 3<i>x</i>)?",
      "choices": [
        "<i>m</i> = −1, <i>m</i> = 2 and <i>m</i> = 3",
        "<i>m</i> = 1 and <i>m</i> = −2 ± 3<i>i</i>",
        "<i>m</i> = −1 and <i>m</i> = 2 ± 3<i>i</i>",
        "<i>m</i> = −1 and <i>m</i> = 3 ± 2<i>i</i>"
      ],
      "answer": 2,
      "explain": "A real root <i>m</i> gives e<sup><i>mx</i></sup>, so e<sup>−<i>x</i></sup> comes from <i>m</i> = −1. A complex pair <i>a</i> ± <i>bi</i> gives e<sup><i>ax</i></sup>(cos <i>bx</i>, sin <i>bx</i>); here <i>a</i> = 2 (the exponent) and <i>b</i> = 3 (inside the cosine and sine), so <i>m</i> = 2 ± 3<i>i</i>."
    },
    {
      "id": "le3b-21",
      "lecture": 19,
      "topic": "Roots of the auxiliary equation",
      "kind": "compute",
      "q": "Find the complementary function of <i>y</i>⁗ − 5<i>y</i>″ + 4<i>y</i> = 0.",
      "choices": [
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup> + <i>C</i><sub>3</sub>e<sup>4<i>x</i></sup> + <i>C</i><sub>4</sub>e<sup>−4<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup> + <i>C</i><sub>3</sub>e<sup>2<i>x</i></sup> + <i>C</i><sub>4</sub>e<sup>−2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup> + <i>C</i><sub>3</sub> cos 2<i>x</i> + <i>C</i><sub>4</sub> sin 2<i>x</i>",
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup><i>x</i></sup> + (<i>C</i><sub>3</sub> + <i>C</i><sub>4</sub><i>x</i>)e<sup>2<i>x</i></sup>"
      ],
      "answer": 1,
      "explain": "The auxiliary equation <i>m</i><sup>4</sup> − 5<i>m</i><sup>2</sup> + 4 = (<i>m</i><sup>2</sup> − 1)(<i>m</i><sup>2</sup> − 4) = 0 has four distinct real roots ±1 and ±2, so each gives its own exponential. Taking <i>m</i><sup>2</sup> = 4 as <i>m</i> = ±4 or as ±2<i>i</i> is a common slip."
    },
    {
      "id": "le3b-22",
      "lecture": 19,
      "topic": "Complete solution y = y_c + y_p",
      "kind": "concept",
      "q": "You have <i>y</i> = <i>y</i><sub>c</sub> + <i>y</i><sub>p</sub> for a second-order DE, and you are given <i>y</i>(0) and <i>y</i>′(0). To find <i>C</i><sub>1</sub> and <i>C</i><sub>2</sub>, you apply these conditions to",
      "choices": [
        "<i>y</i><sub>p</sub> only, to fix its coefficients",
        "<i>y</i><sub>c</sub> only, then add <i>y</i><sub>p</sub> afterwards",
        "the full solution <i>y</i> = <i>y</i><sub>c</sub> + <i>y</i><sub>p</sub>",
        "neither, since the conditions are only a check"
      ],
      "answer": 2,
      "explain": "The conditions describe the actual solution, which is the sum <i>y</i><sub>c</sub> + <i>y</i><sub>p</sub>, so <i>y</i><sub>p</sub> and <i>y</i><sub>p</sub>′ contribute to the equations for <i>C</i><sub>1</sub> and <i>C</i><sub>2</sub>. The coefficients in <i>y</i><sub>p</sub> come from the DE itself, never from the conditions."
    },
    {
      "id": "le3b-23",
      "lecture": 20,
      "topic": "MUC",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ − 4<i>y</i>′ + 4<i>y</i> = 6e<sup>2<i>x</i></sup> + <i>x</i>.",
      "choices": [
        "<i>y</i><sub>p</sub> = 3<i>x</i>e<sup>2<i>x</i></sup> + <i>x</i>/4 + 1/4",
        "<i>y</i><sub>p</sub> = 3<i>x</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>x</i>/4 + 1/4",
        "<i>y</i><sub>p</sub> = 3<i>x</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>x</i>/4 − 1/4",
        "<i>y</i><sub>p</sub> = 6<i>x</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>x</i>/4 + 1/4"
      ],
      "answer": 1,
      "explain": "(<i>m</i> − 2)<sup>2</sup> = 0 gives <i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup>, so e<sup>2<i>x</i></sup> must be multiplied by <i>x</i><sup>2</sup>: (<i>D</i> − 2)<sup>2</sup>(<i>Ax</i><sup>2</sup>e<sup>2<i>x</i></sup>) = 2<i>A</i>e<sup>2<i>x</i></sup>, so <i>A</i> = 3. For <i>Bx</i> + <i>C</i>: −4<i>B</i> + 4<i>Bx</i> + 4<i>C</i> = <i>x</i> gives <i>B</i> = 1/4 and <i>C</i> = 1/4."
    },
    {
      "id": "le3b-24",
      "lecture": 20,
      "topic": "MUC",
      "kind": "concept",
      "q": "For <i>y</i>″ − <i>y</i> = e<sup><i>x</i></sup>, why does the guess <i>y</i><sub>p</sub> = <i>A</i>e<sup><i>x</i></sup> fail?",
      "choices": [
        "An exponential guess needs a sine or cosine partner",
        "e<sup><i>x</i></sup> is already in <i>y</i><sub>c</sub>, so <i>A</i>e<sup><i>x</i></sup> gives 0 when substituted; use <i>Ax</i>e<sup><i>x</i></sup>",
        "e<sup><i>x</i></sup> is not one of the forms in the MUC table",
        "One equation cannot determine the single coefficient <i>A</i>"
      ],
      "answer": 1,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup>, and the DE turns any multiple of e<sup><i>x</i></sup> into 0: <i>A</i>e<sup><i>x</i></sup> − <i>A</i>e<sup><i>x</i></sup> = 0, which can never equal e<sup><i>x</i></sup>. Multiplying by <i>x</i> breaks the overlap, which is why <i>y</i><sub>c</sub> is found first."
    },
    {
      "id": "le3b-25",
      "lecture": 20,
      "topic": "MUC",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ − 2<i>y</i>′ − 3<i>y</i> = 9<i>x</i> + 3.",
      "choices": [
        "<i>y</i><sub>p</sub> = −3<i>x</i> + 5",
        "<i>y</i><sub>p</sub> = −3<i>x</i> − 1",
        "<i>y</i><sub>p</sub> = −3<i>x</i> + 1",
        "<i>y</i><sub>p</sub> = 3<i>x</i> − 1"
      ],
      "answer": 2,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>3<i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>−<i>x</i></sup> has no polynomial part, so try <i>y</i><sub>p</sub> = <i>Ax</i> + <i>B</i> (with the lower power too). Then −2<i>A</i> − 3<i>Ax</i> − 3<i>B</i> = 9<i>x</i> + 3 gives <i>A</i> = −3, and 6 − 3<i>B</i> = 3 gives <i>B</i> = 1."
    },
    {
      "id": "le3b-26",
      "lecture": 20,
      "topic": "MUC",
      "kind": "concept",
      "q": "For <i>y</i>″ + 4<i>y</i> = 8 cos 2<i>x</i> + <i>x</i>, which trial form of <i>y</i><sub>p</sub> is correct?",
      "choices": [
        "<i>A</i> cos 2<i>x</i> + <i>B</i> sin 2<i>x</i> + <i>Cx</i> + <i>D</i>",
        "<i>x</i>(<i>A</i> cos 2<i>x</i> + <i>B</i> sin 2<i>x</i>) + <i>Cx</i> + <i>D</i>",
        "<i>x</i>(<i>A</i> cos 2<i>x</i> + <i>B</i> sin 2<i>x</i> + <i>Cx</i> + <i>D</i>)",
        "<i>Ax</i> cos 2<i>x</i> + <i>Cx</i> + <i>D</i>"
      ],
      "answer": 1,
      "explain": "The roots are ±2<i>i</i>, so <i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> cos 2<i>x</i> + <i>C</i><sub>2</sub> sin 2<i>x</i>. The trigonometric part <i>A</i> cos 2<i>x</i> + <i>B</i> sin 2<i>x</i> duplicates <i>y</i><sub>c</sub>, so only that part is multiplied by <i>x</i> (keeping both cos and sin); the polynomial <i>Cx</i> + <i>D</i> does not overlap and stays as it is."
    },
    {
      "id": "le3b-27",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "compute",
      "q": "The system <i>x</i>′ + <i>y</i> = <i>t</i><sup>2</sup> and <i>x</i> − <i>y</i>′ = 0 is solved with Cramer's rule. Which DE does <i>y</i> alone satisfy?",
      "choices": [
        "(<i>D</i><sup>2</sup> + 1)<i>y</i> = 2<i>t</i>",
        "(<i>D</i><sup>2</sup> − 1)<i>y</i> = <i>t</i><sup>2</sup>",
        "(<i>D</i><sup>2</sup> + 1)<i>y</i> = <i>t</i><sup>2</sup>",
        "(<i>D</i><sup>2</sup> + 1)<i>y</i> = −<i>t</i><sup>2</sup>"
      ],
      "answer": 2,
      "explain": "In operator form <i>Dx</i> + <i>y</i> = <i>t</i><sup>2</sup> and <i>x</i> − <i>Dy</i> = 0, so |<i>A</i>| = −<i>D</i><sup>2</sup> − 1 and |<i>A</i><sub><i>y</i></sub>| = −<i>t</i><sup>2</sup>. Hence −(<i>D</i><sup>2</sup> + 1)<i>y</i> = −<i>t</i><sup>2</sup>. The choice with 2<i>t</i> is the equation for <i>x</i>, where <i>D</i> acts on the right side: <i>D</i>(<i>t</i><sup>2</sup>) = 2<i>t</i>."
    },
    {
      "id": "le3b-28",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "compute",
      "q": "The system <i>x</i>′ = <i>x</i> − <i>y</i>, <i>y</i>′ = <i>x</i> + <i>y</i> has <i>x</i> = e<sup><i>t</i></sup>(<i>C</i><sub>1</sub> cos <i>t</i> + <i>C</i><sub>2</sub> sin <i>t</i>). Which is the matching <i>y</i>?",
      "choices": [
        "<i>y</i> = e<sup><i>t</i></sup>(−<i>C</i><sub>1</sub> sin <i>t</i> + <i>C</i><sub>2</sub> cos <i>t</i>)",
        "<i>y</i> = e<sup><i>t</i></sup>(<i>C</i><sub>1</sub> sin <i>t</i> − <i>C</i><sub>2</sub> cos <i>t</i>)",
        "<i>y</i> = e<sup><i>t</i></sup>(<i>C</i><sub>1</sub> cos <i>t</i> + <i>C</i><sub>2</sub> sin <i>t</i>)",
        "<i>y</i> = e<sup><i>t</i></sup>(<i>C</i><sub>1</sub> sin <i>t</i> + <i>C</i><sub>2</sub> cos <i>t</i>)"
      ],
      "answer": 1,
      "explain": "From the first equation, <i>y</i> = <i>x</i> − <i>x</i>′. With <i>x</i>′ = e<sup><i>t</i></sup>[(<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>) cos <i>t</i> + (<i>C</i><sub>2</sub> − <i>C</i><sub>1</sub>) sin <i>t</i>], we get <i>y</i> = e<sup><i>t</i></sup>(−<i>C</i><sub>2</sub> cos <i>t</i> + <i>C</i><sub>1</sub> sin <i>t</i>). The same <i>C</i><sub>1</sub> and <i>C</i><sub>2</sub> must appear in both, with signs that fit the equations."
    },
    {
      "id": "le3b-29",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "concept",
      "q": "After Cramer's rule gives |<i>A</i>|<i>x</i> = … and |<i>A</i>|<i>y</i> = …, why do <i>x</i> and <i>y</i> have the same auxiliary equation?",
      "choices": [
        "Both equations have the same operator |<i>A</i>| on the left, so the same Φ(<i>m</i>) = |<i>A</i>| = 0",
        "Because the right-hand sides of the two equations are equal",
        "Because the original equations have identical coefficients",
        "Because <i>x</i> and <i>y</i> are always the same function"
      ],
      "answer": 0,
      "explain": "Cramer's rule multiplies each unknown by the determinant |<i>A</i>|, so the left side is |<i>A</i>|<i>x</i> for one and |<i>A</i>|<i>y</i> for the other. The auxiliary equation depends only on the left operator, so the roots are shared, even though the right-hand sides and the constants may differ."
    },
    {
      "id": "le3b-30",
      "lecture": 21,
      "topic": "Systems of DEs",
      "kind": "concept",
      "q": "A system of three first-order linear DEs in <i>x</i>, <i>y</i> and <i>z</i> is solved by Cramer's rule, which first gives nine constants. How many arbitrary constants does the final solution have?",
      "choices": [
        "1",
        "3",
        "6",
        "9"
      ],
      "answer": 1,
      "explain": "A system of <i>n</i> first-order linear DEs ends with <i>n</i> arbitrary constants, here 3. Substituting the solutions back into the original equations ties the extra constants to the first three, which is why nine reduce to three."
    }
  ]
});
