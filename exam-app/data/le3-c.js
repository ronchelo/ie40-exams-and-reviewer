(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  "id": "le3-c",
  "unit": "LE 3",
  "set": "C",
  "title": "LE 3 Set C",
  "level": "hard",
  "lectures": [
    15,
    16,
    17,
    18,
    19,
    20,
    21
  ],
  "blurb": "Harder set: separable, FOLDE, exact, integrating factors, models, roots, MUC and systems.",
  "questions": [
    {
      "id": "le3c-01",
      "lecture": 15,
      "topic": "Complete, general and particular solutions",
      "kind": "concept",
      "q": "Solve <i>y</i>‴ = 12 with the conditions <i>y</i>(0) = 0 and <i>y</i>′(0) = 0. Which description of the result is correct?",
      "choices": [
        "<i>y</i> = 2<i>x</i><sup>3</sup> is the particular solution",
        "<i>y</i> = 2<i>x</i><sup>3</sup> + <i>Kx</i><sup>2</sup> is a complete solution, because it contains an arbitrary constant",
        "<i>y</i> = 2<i>x</i><sup>3</sup> + <i>Kx</i><sup>2</sup> is a general solution: one arbitrary constant <i>K</i> remains",
        "<i>y</i> = 2<i>x</i><sup>3</sup> + <i>Kx</i> is a general solution: one arbitrary constant <i>K</i> remains"
      ],
      "answer": 2,
      "explain": "Integrating three times gives <i>y</i> = 2<i>x</i><sup>3</sup> + <i>C</i><sub>1</sub><i>x</i><sup>2</sup>/2 + <i>C</i><sub>2</sub><i>x</i> + <i>C</i><sub>3</sub>. The condition <i>y</i>(0) = 0 gives <i>C</i><sub>3</sub> = 0 and <i>y</i>′(0) = 0 gives <i>C</i><sub>2</sub> = 0, so the <i>x</i><sup>2</sup> term survives with <i>K</i> = <i>C</i><sub>1</sub>/2. A third-order DE needs three conditions for a particular solution and three constants for a complete one, so a solution with one constant is only a general solution."
    },
    {
      "id": "le3c-02",
      "lecture": 15,
      "topic": "Separable DE with e^(x+y)",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = e<sup><i>x</i> + <i>y</i></sup> with <i>y</i>(0) = 0.",
      "choices": [
        "<i>y</i> = −ln(2 − e<sup><i>x</i></sup>)",
        "<i>y</i> = ln(2 − e<sup><i>x</i></sup>)",
        "<i>y</i> = −<i>x</i>",
        "<i>y</i> = ln(2 − e<sup>−<i>x</i></sup>)"
      ],
      "answer": 0,
      "explain": "Write e<sup><i>x</i>+<i>y</i></sup> = e<sup><i>x</i></sup>e<sup><i>y</i></sup> and separate: e<sup>−<i>y</i></sup> d<i>y</i> = e<sup><i>x</i></sup> d<i>x</i>. Integrating gives −e<sup>−<i>y</i></sup> = e<sup><i>x</i></sup> + <i>C</i>, and <i>y</i>(0) = 0 gives <i>C</i> = −2, so e<sup>−<i>y</i></sup> = 2 − e<sup><i>x</i></sup>. Losing the minus sign from ∫e<sup>−<i>y</i></sup> d<i>y</i> leads to <i>y</i> = −<i>x</i>, which fails the DE."
    },
    {
      "id": "le3c-03",
      "lecture": 15,
      "topic": "Boundary value problem with no solution",
      "kind": "concept",
      "q": "Consider the boundary value problem <i>y</i>″ + <i>y</i> = 0, <i>y</i>(0) = 0, <i>y</i>(π) = 1. Which statement is true?",
      "choices": [
        "It has exactly one solution, <i>y</i> = sin <i>x</i>",
        "It has infinitely many solutions, <i>y</i> = <i>C</i> sin <i>x</i>",
        "It has exactly one solution, <i>y</i> = 0",
        "It has no solution"
      ],
      "answer": 3,
      "explain": "The general solution is <i>y</i> = <i>C</i><sub>1</sub> cos <i>x</i> + <i>C</i><sub>2</sub> sin <i>x</i>. The condition <i>y</i>(0) = 0 forces <i>C</i><sub>1</sub> = 0, and then <i>y</i>(π) = <i>C</i><sub>2</sub> sin π = 0 for every <i>C</i><sub>2</sub>, never 1. Unlike an IVP, a BVP can have no solution at all."
    },
    {
      "id": "le3c-04",
      "lecture": 15,
      "topic": "Separable DE: logistic form by partial fractions",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = <i>y</i>(2 − <i>y</i>) with <i>y</i>(0) = 1.",
      "choices": [
        "<i>y</i> = 2/(1 + e<sup>−<i>x</i></sup>)",
        "<i>y</i> = 2/(1 + e<sup>−2<i>x</i></sup>)",
        "<i>y</i> = 2/(1 + e<sup>2<i>x</i></sup>)",
        "<i>y</i> = 1/(1 + e<sup>−2<i>x</i></sup>)"
      ],
      "answer": 1,
      "explain": "Separate: d<i>y</i>/(<i>y</i>(2 − <i>y</i>)) = d<i>x</i>. Partial fractions give ½ ln|<i>y</i>/(2 − <i>y</i>)| = <i>x</i> + <i>C</i>, and <i>y</i>(0) = 1 gives <i>C</i> = 0. So <i>y</i>/(2 − <i>y</i>) = e<sup>2<i>x</i></sup> and <i>y</i> = 2/(1 + e<sup>−2<i>x</i></sup>). Forgetting the ½ gives e<sup>−<i>x</i></sup>, and a sign slip gives a decreasing curve."
    },
    {
      "id": "le3c-05",
      "lecture": 16,
      "topic": "FOLDE with tan x as coefficient",
      "kind": "compute",
      "q": "Solve <i>y</i>′ + (tan <i>x</i>)<i>y</i> = cos<sup>2</sup><i>x</i> with <i>y</i>(0) = 1, for −π/2 < <i>x</i> < π/2.",
      "choices": [
        "<i>y</i> = (sin <i>x</i> − sin<sup>3</sup><i>x</i>/3 + 1)/cos <i>x</i>",
        "<i>y</i> = sin <i>x</i> cos <i>x</i> + 1",
        "<i>y</i> = (sin <i>x</i> + 1) cos <i>x</i>",
        "<i>y</i> = sin <i>x</i> + cos <i>x</i>"
      ],
      "answer": 2,
      "explain": "Φ = e<sup>∫tan <i>x</i> d<i>x</i></sup> = e<sup>−ln cos <i>x</i></sup> = sec <i>x</i>, so <i>y</i> sec <i>x</i> = ∫cos <i>x</i> d<i>x</i> = sin <i>x</i> + <i>C</i>. Then <i>y</i> = (sin <i>x</i> + <i>C</i>) cos <i>x</i> and <i>y</i>(0) = 1 gives <i>C</i> = 1. Adding <i>C</i> after multiplying by cos <i>x</i> gives sin <i>x</i> cos <i>x</i> + 1, and using Φ = cos <i>x</i> gives the quotient; both fail the DE."
    },
    {
      "id": "le3c-06",
      "lecture": 16,
      "topic": "FOLDE with a Gaussian integrating factor",
      "kind": "compute",
      "q": "Solve <i>y</i>′ + 2<i>xy</i> = <i>x</i>e<sup>−<i>x</i>²</sup> with <i>y</i>(0) = 2.",
      "choices": [
        "<i>y</i> = (<i>x</i><sup>2</sup> + 2)e<sup>−<i>x</i>²</sup>",
        "<i>y</i> = (9/4)e<sup><i>x</i>²</sup> − (1/4)e<sup>−<i>x</i>²</sup>",
        "<i>y</i> = (<i>x</i><sup>2</sup>/2 + 2)e<sup>−<i>x</i>²</sup>",
        "<i>y</i> = (<i>x</i><sup>2</sup>/2 + 2)e<sup><i>x</i>²</sup>"
      ],
      "answer": 2,
      "explain": "Φ = e<sup>∫2<i>x</i> d<i>x</i></sup> = e<sup><i>x</i>²</sup>, so <i>y</i>e<sup><i>x</i>²</sup> = ∫<i>x</i>e<sup>−<i>x</i>²</sup>e<sup><i>x</i>²</sup> d<i>x</i> = ∫<i>x</i> d<i>x</i> = <i>x</i><sup>2</sup>/2 + <i>C</i>. Then <i>y</i> = (<i>x</i><sup>2</sup>/2 + <i>C</i>)e<sup>−<i>x</i>²</sup> and <i>y</i>(0) = 2 gives <i>C</i> = 2. Using Φ = e<sup>−<i>x</i>²</sup> (a sign slip) leaves ∫<i>x</i>e<sup>−2<i>x</i>²</sup> d<i>x</i> and the answer with e<sup><i>x</i>²</sup>, which fails the DE."
    },
    {
      "id": "le3c-07",
      "lecture": 16,
      "topic": "Exactness test after rearranging to general form",
      "kind": "concept",
      "q": "A student tests {{f:d<i>y</i>|d<i>x</i>}} = {{f:3<i>x</i><sup>2</sup> + <i>y</i>|<i>x</i> + 2<i>y</i>}} for exactness. Which statement is correct?",
      "choices": [
        "Exact: <i>M</i><sub><i>y</i></sub> = <i>N</i><sub><i>x</i></sub> = 1",
        "Exact, with solution <i>x</i><sup>3</sup> + <i>xy</i> + <i>y</i><sup>2</sup> = <i>C</i>",
        "Not exact, but an integrating factor Φ(<i>x</i>) makes it exact",
        "Not exact: in general form it is (3<i>x</i><sup>2</sup> + <i>y</i>) d<i>x</i> − (<i>x</i> + 2<i>y</i>) d<i>y</i> = 0, so <i>M</i><sub><i>y</i></sub> = 1 but <i>N</i><sub><i>x</i></sub> = −1"
      ],
      "answer": 3,
      "explain": "Moving everything to one side gives (3<i>x</i><sup>2</sup> + <i>y</i>) d<i>x</i> − (<i>x</i> + 2<i>y</i>) d<i>y</i> = 0, so <i>N</i> = −(<i>x</i> + 2<i>y</i>) and <i>N</i><sub><i>x</i></sub> = −1 ≠ <i>M</i><sub><i>y</i></sub> = 1. Dropping the minus sign would wrongly give an exact DE. No Φ(<i>x</i>) exists either, because (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −2/(<i>x</i> + 2<i>y</i>) still contains <i>y</i>."
    },
    {
      "id": "le3c-08",
      "lecture": 16,
      "topic": "Exact DE: find the parameter, then solve the IVP",
      "kind": "compute",
      "q": "The DE (6<i>xy</i> + <i>ay</i><sup>2</sup>) d<i>x</i> + (3<i>x</i><sup>2</sup> + 4<i>xy</i> − 3<i>y</i><sup>2</sup>) d<i>y</i> = 0 is exact for exactly one value of the constant <i>a</i>. For that <i>a</i>, which relation solves it with <i>y</i>(1) = 1?",
      "choices": [
        "3<i>x</i><sup>2</sup><i>y</i> + 2<i>xy</i><sup>2</sup> + <i>y</i><sup>3</sup> = 6",
        "3<i>x</i><sup>2</sup><i>y</i> + 2<i>xy</i><sup>2</sup> − <i>y</i><sup>3</sup> = 4",
        "3<i>x</i><sup>2</sup><i>y</i> + 2<i>xy</i><sup>2</sup> = 5",
        "3<i>x</i><sup>2</sup><i>y</i> + 2<i>xy</i><sup>2</sup> − <i>y</i><sup>3</sup> = 5"
      ],
      "answer": 1,
      "explain": "<i>M</i><sub><i>y</i></sub> = 6<i>x</i> + 2<i>ay</i> and <i>N</i><sub><i>x</i></sub> = 6<i>x</i> + 4<i>y</i>, so exactness needs <i>a</i> = 2. Then <i>F</i> = ∫<i>M</i> d<i>x</i> = 3<i>x</i><sup>2</sup><i>y</i> + 2<i>xy</i><sup>2</sup> + <i>g</i>(<i>y</i>), and <i>F</i><sub><i>y</i></sub> = <i>N</i> gives <i>g</i>′ = −3<i>y</i><sup>2</sup>, so <i>g</i> = −<i>y</i><sup>3</sup>. At (1, 1) the left side is 3 + 2 − 1 = 4. Leaving out <i>g</i> gives 5, and a sign slip in <i>g</i> gives +<i>y</i><sup>3</sup>."
    },
    {
      "id": "le3c-09",
      "lecture": 16,
      "topic": "Exact versus separable",
      "kind": "concept",
      "q": "Which of these DEs is exact but not variable separable?",
      "choices": [
        "(2<i>x</i> + <i>y</i>) d<i>x</i> + (<i>x</i> + 2<i>y</i>) d<i>y</i> = 0",
        "<i>x</i> d<i>x</i> + <i>y</i> d<i>y</i> = 0",
        "<i>y</i> d<i>x</i> − <i>x</i> d<i>y</i> = 0",
        "(<i>x</i> + <i>y</i>) d<i>x</i> − <i>x</i> d<i>y</i> = 0"
      ],
      "answer": 0,
      "explain": "For (2<i>x</i> + <i>y</i>) d<i>x</i> + (<i>x</i> + 2<i>y</i>) d<i>y</i> = 0, <i>M</i><sub><i>y</i></sub> = 1 = <i>N</i><sub><i>x</i></sub>, and 2<i>x</i> + <i>y</i> cannot be factored as <i>P</i>(<i>x</i>)<i>Q</i>(<i>y</i>), so it is exact but not separable. <i>x</i> d<i>x</i> + <i>y</i> d<i>y</i> = 0 is both exact and separable. <i>y</i> d<i>x</i> − <i>x</i> d<i>y</i> = 0 is separable but has <i>M</i><sub><i>y</i></sub> = 1 ≠ <i>N</i><sub><i>x</i></sub> = −1, and (<i>x</i> + <i>y</i>) d<i>x</i> − <i>x</i> d<i>y</i> = 0 is neither."
    },
    {
      "id": "le3c-10",
      "lecture": 17,
      "topic": "Integrating factor Φ(y) = e^y",
      "kind": "compute",
      "q": "Solve d<i>x</i> + (<i>x</i> − e<sup>−<i>y</i></sup>) d<i>y</i> = 0.",
      "choices": [
        "<i>x</i>e<sup><i>y</i></sup> = <i>C</i>",
        "<i>x</i>e<sup><i>y</i></sup> + <i>y</i> = <i>C</i>",
        "<i>x</i>e<sup><i>y</i></sup> − <i>y</i> = <i>C</i>",
        "<i>x</i>e<sup>−<i>y</i></sup> + <i>y</i> = <i>C</i>"
      ],
      "answer": 2,
      "explain": "Here <i>M</i> = 1 and <i>N</i> = <i>x</i> − e<sup>−<i>y</i></sup>, so <i>M</i><sub><i>y</i></sub> = 0 and <i>N</i><sub><i>x</i></sub> = 1. The test (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −1/(<i>x</i> − e<sup>−<i>y</i></sup>) still has <i>y</i>, but −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = 1 gives Φ = e<sup><i>y</i></sup>. The exact DE e<sup><i>y</i></sup> d<i>x</i> + (<i>x</i>e<sup><i>y</i></sup> − 1) d<i>y</i> = 0 has <i>F</i> = <i>x</i>e<sup><i>y</i></sup> − <i>y</i>; dropping <i>g</i>(<i>y</i>) = −<i>y</i> leaves only <i>x</i>e<sup><i>y</i></sup> = <i>C</i>."
    },
    {
      "id": "le3c-11",
      "lecture": 17,
      "topic": "Integrating factors are not unique",
      "kind": "concept",
      "q": "The DE <i>y</i> d<i>x</i> − <i>x</i> d<i>y</i> = 0 becomes exact when multiplied by Φ = 1/<i>x</i><sup>2</sup>. Which of these is also an integrating factor for it?",
      "choices": [
        "Φ = <i>y</i><sup>2</sup>",
        "Φ = <i>x</i><sup>2</sup>",
        "Φ = 1/<i>y</i>",
        "Φ = 1/<i>y</i><sup>2</sup>"
      ],
      "answer": 3,
      "explain": "Here <i>M</i><sub><i>y</i></sub> = 1 and <i>N</i><sub><i>x</i></sub> = −1, and −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = −2/<i>y</i> gives Φ = <i>y</i><sup>−2</sup>. Multiplying gives d<i>x</i>/<i>y</i> − <i>x</i> d<i>y</i>/<i>y</i><sup>2</sup>, which is exact. An integrating factor is not unique; the others fail, for example Φ = 1/<i>y</i> gives <i>M</i><sub><i>y</i></sub> = 0 but <i>N</i><sub><i>x</i></sub> = −1/<i>y</i>."
    },
    {
      "id": "le3c-12",
      "lecture": 17,
      "topic": "Integrating factor Φ(x) with an initial condition",
      "kind": "compute",
      "q": "Solve {{f:d<i>y</i>|d<i>x</i>}} = {{f:<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>|2<i>xy</i>}} with <i>y</i>(1) = 2 and <i>y</i> > 0.",
      "choices": [
        "<i>y</i> = √(<i>x</i><sup>2</sup> + 3)",
        "<i>y</i> = √(<i>x</i><sup>2</sup> + 3<i>x</i>)",
        "<i>y</i> = 2<i>x</i>",
        "<i>y</i> = √(3<i>x</i><sup>2</sup> + <i>x</i>)"
      ],
      "answer": 1,
      "explain": "In general form this is (<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>) d<i>x</i> − 2<i>xy</i> d<i>y</i> = 0, so <i>M</i><sub><i>y</i></sub> = 2<i>y</i> and <i>N</i><sub><i>x</i></sub> = −2<i>y</i>, and (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −2/<i>x</i> gives Φ = <i>x</i><sup>−2</sup>. The exact DE has <i>F</i> = <i>x</i> − <i>y</i><sup>2</sup>/<i>x</i> = <i>C</i>, and <i>y</i>(1) = 2 gives <i>C</i> = −3. So <i>y</i><sup>2</sup> = <i>x</i><sup>2</sup> + 3<i>x</i>."
    },
    {
      "id": "le3c-13",
      "lecture": 18,
      "topic": "SHODE: a constant at each integration",
      "kind": "concept",
      "q": "The SHODE <i>y</i>‴ + 2<i>y</i>″ = 12<i>x</i> can be written {{f:d<sup>2</sup>|d<i>x</i><sup>2</sup>}}[<i>y</i>′ + 2<i>y</i>] = 12<i>x</i>. Which first-order DE results after reducing it?",
      "choices": [
        "<i>y</i>′ + 2<i>y</i> = 2<i>x</i><sup>3</sup> + <i>C</i><sub>1</sub><i>x</i> + <i>C</i><sub>2</sub>",
        "<i>y</i>′ + 2<i>y</i> = 2<i>x</i><sup>3</sup> + <i>C</i>",
        "<i>y</i>′ + 2<i>y</i> = 6<i>x</i><sup>2</sup> + <i>C</i>",
        "<i>y</i>′ + 2<i>y</i> = 2<i>x</i><sup>3</sup>"
      ],
      "answer": 0,
      "explain": "Integrating once gives d/d<i>x</i>[<i>y</i>′ + 2<i>y</i>] = 6<i>x</i><sup>2</sup> + <i>C</i><sub>1</sub>, which is still second order. A second integration gives <i>y</i>′ + 2<i>y</i> = 2<i>x</i><sup>3</sup> + <i>C</i><sub>1</sub><i>x</i> + <i>C</i><sub>2</sub>. Each integration adds its own constant, and the first constant becomes a term in <i>x</i>."
    },
    {
      "id": "le3c-14",
      "lecture": 18,
      "topic": "Inventory model: time to reach a fraction of the long-run level",
      "kind": "compute",
      "q": "A stock follows {{f:d<i>I</i>|d<i>t</i>}} = 80 − 0.4<i>I</i> (units, <i>t</i> in days) and starts empty. How long until it reaches 75% of its long-run level?",
      "choices": [
        "2.5 ln 2 days (about 1.7 days)",
        "10 ln 2 days (about 6.9 days)",
        "2.5 ln(4/3) days (about 0.7 days)",
        "5 ln 2 days (about 3.5 days)"
      ],
      "answer": 3,
      "explain": "The long-run level is 80/0.4 = 200 units, and <i>I</i> = 200(1 − e<sup>−0.4<i>t</i></sup>). Reaching 150 needs e<sup>−0.4<i>t</i></sup> = 1/4, so <i>t</i> = ln 4/0.4 = 5 ln 2. Setting e<sup>−0.4<i>t</i></sup> = 0.75 instead confuses 75% of the level with the remaining gap."
    },
    {
      "id": "le3c-15",
      "lecture": 18,
      "topic": "Inventory model: equation for an unknown deterioration rate",
      "kind": "compute",
      "q": "A warehouse holds 500 units, is replenished at 100 units per day, and loses stock to deterioration at a rate <i>k</i> times the current inventory <i>I</i> (<i>t</i> in days). The inventory observed after 5 days is <i>M</i> units. Which equation relates <i>M</i> to <i>k</i>?",
      "choices": [
        "<i>M</i> = 100/<i>k</i> + 500e<sup>−5<i>k</i></sup>",
        "<i>M</i> = 100/<i>k</i> + (500 + 100/<i>k</i>)e<sup>−5<i>k</i></sup>",
        "<i>M</i> = 100/<i>k</i> + (500 − 100/<i>k</i>)e<sup>−5<i>k</i></sup>",
        "<i>M</i> = 100/<i>k</i> + (500 − 100/<i>k</i>)e<sup>5<i>k</i></sup>"
      ],
      "answer": 2,
      "explain": "The model {{f:d<i>I</i>|d<i>t</i>}} = 100 − <i>kI</i> is a FOLDE with Φ = e<sup><i>kt</i></sup>, giving <i>I</i> = 100/<i>k</i> + <i>C</i>e<sup>−<i>kt</i></sup>. The condition <i>I</i>(0) = 500 gives <i>C</i> = 500 − 100/<i>k</i>, not 500, and the exponent is −<i>kt</i> because the stock is pulled toward 100/<i>k</i>. Setting <i>t</i> = 5 and <i>I</i> = <i>M</i> gives the relation."
    },
    {
      "id": "le3c-16",
      "lecture": 18,
      "topic": "SHODE reduced to a FOLDE with two conditions",
      "kind": "compute",
      "q": "Solve <i>y</i>″ + <i>y</i>′ = e<sup>−<i>x</i></sup> with <i>y</i>(0) = 0 and <i>y</i>′(0) = 1.",
      "choices": [
        "<i>y</i> = (<i>x</i> + 2)e<sup>−<i>x</i></sup> − 2",
        "<i>y</i> = 2 − (<i>x</i> + 2)e<sup>−<i>x</i></sup>",
        "<i>y</i> = 1 − (<i>x</i> + 1)e<sup>−<i>x</i></sup>",
        "<i>y</i> = 2 − (2 − <i>x</i>)e<sup>−<i>x</i></sup>"
      ],
      "answer": 1,
      "explain": "Write d/d<i>x</i>[<i>y</i>′ + <i>y</i>] = e<sup>−<i>x</i></sup>, so <i>y</i>′ + <i>y</i> = −e<sup>−<i>x</i></sup> + <i>C</i><sub>1</sub>, a FOLDE with Φ = e<sup><i>x</i></sup>. Then <i>ye</i><sup><i>x</i></sup> = −<i>x</i> + <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + <i>C</i><sub>2</sub>, so <i>y</i> = <i>C</i><sub>1</sub> + (<i>C</i><sub>2</sub> − <i>x</i>)e<sup>−<i>x</i></sup>. The conditions <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> = 0 and −1 − <i>C</i><sub>2</sub> = 1 give <i>C</i><sub>2</sub> = −2, <i>C</i><sub>1</sub> = 2."
    },
    {
      "id": "le3c-17",
      "lecture": 19,
      "topic": "Cubic auxiliary equation with a repeated root",
      "kind": "compute",
      "q": "Find the complementary function of (<i>D</i><sup>3</sup> − 3<i>D</i><sup>2</sup> + 4)<i>y</i> = 0.",
      "choices": [
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>−<i>x</i></sup> + (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>)e<sup>2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> + (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>)e<sup>−2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>−<i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>2<i>x</i></sup> + <i>C</i><sub>3</sub>e<sup>−2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>−<i>x</i></sup> + <i>C</i><sub>2</sub>e<sup>2<i>x</i></sup> + <i>C</i><sub>3</sub><i>x</i>e<sup>−<i>x</i></sup>"
      ],
      "answer": 0,
      "explain": "<i>m</i> = −1 is a root of <i>m</i><sup>3</sup> − 3<i>m</i><sup>2</sup> + 4, and dividing gives (<i>m</i> + 1)(<i>m</i> − 2)<sup>2</sup>. So −1 is a single root and 2 is repeated, and the repeated root contributes (<i>C</i><sub>2</sub> + <i>C</i><sub>3</sub><i>x</i>)e<sup>2<i>x</i></sup>. Treating the roots as −1, 2, −2 misses the repeat."
    },
    {
      "id": "le3c-18",
      "lecture": 19,
      "topic": "Complex roots come in conjugate pairs",
      "kind": "concept",
      "q": "Φ(<i>D</i>)<i>y</i> = 0 is a third-order DE with real constant coefficients. Which of these cannot be its complementary function?",
      "choices": [
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i> + <i>C</i><sub>3</sub>e<sup><i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup><i>x</i></sup> cos <i>x</i> + <i>C</i><sub>2</sub>e<sup>2<i>x</i></sup> sin <i>x</i> + <i>C</i><sub>3</sub>e<sup>−<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i> + <i>C</i><sub>3</sub><i>x</i><sup>2</sup>)e<sup>−2<i>x</i></sup>",
        "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> cos 2<i>x</i> + <i>C</i><sub>2</sub> sin 2<i>x</i> + <i>C</i><sub>3</sub>e<sup>3<i>x</i></sup>"
      ],
      "answer": 1,
      "explain": "Complex roots of a real auxiliary equation come in conjugate pairs <i>a</i> ± <i>bi</i>, and each pair gives e<sup><i>ax</i></sup>(<i>C</i><sub>1</sub> cos <i>bx</i> + <i>C</i><sub>2</sub> sin <i>bx</i>) with the same exponential. In the keyed function, e<sup><i>x</i></sup> cos <i>x</i> and e<sup>2<i>x</i></sup> sin <i>x</i> belong to different pairs, 1 ± <i>i</i> and 2 ± <i>i</i>, so with the root −1 that would need five roots. The other three come from the roots 0, 0, 1; −2 three times; and ±2<i>i</i>, 3."
    },
    {
      "id": "le3c-19",
      "lecture": 19,
      "topic": "Difference of two particular integrals",
      "kind": "concept",
      "q": "<i>y</i><sub>1</sub> and <i>y</i><sub>2</sub> are two different particular integrals of Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>), where <i>f</i>(<i>x</i>) ≠ 0. Which statement must be true?",
      "choices": [
        "<i>y</i><sub>1</sub> + <i>y</i><sub>2</sub> is a solution of Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>)",
        "<i>y</i><sub>1</sub> − <i>y</i><sub>2</sub> is a solution of Φ(<i>D</i>)<i>y</i> = 0",
        "<i>y</i><sub>1</sub> − <i>y</i><sub>2</sub> is a solution of Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>)",
        "<i>y</i><sub>1</sub> + <i>y</i><sub>2</sub> is a solution of Φ(<i>D</i>)<i>y</i> = 0"
      ],
      "answer": 1,
      "explain": "Φ(<i>D</i>) is linear, so Φ(<i>D</i>)(<i>y</i><sub>1</sub> − <i>y</i><sub>2</sub>) = <i>f</i> − <i>f</i> = 0: the difference solves the homogeneous equation, so it belongs in <i>y</i><sub>c</sub>. The sum gives 2<i>f</i>(<i>x</i>), which is neither <i>f</i>(<i>x</i>) nor 0 when <i>f</i> ≠ 0."
    },
    {
      "id": "le3c-20",
      "lecture": 19,
      "topic": "Repeated complex roots",
      "kind": "compute",
      "q": "Find the complementary function of (<i>D</i><sup>4</sup> + 4<i>D</i><sup>3</sup> + 8<i>D</i><sup>2</sup> + 8<i>D</i> + 4)<i>y</i> = 0.",
      "choices": [
        "<i>y</i><sub>c</sub> = e<sup><i>x</i></sup>[(<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>) cos <i>x</i> + (<i>C</i><sub>3</sub> + <i>C</i><sub>4</sub><i>x</i>) sin <i>x</i>]",
        "<i>y</i><sub>c</sub> = e<sup>−<i>x</i></sup>(<i>C</i><sub>1</sub> cos <i>x</i> + <i>C</i><sub>2</sub> sin <i>x</i>) + e<sup><i>x</i></sup>(<i>C</i><sub>3</sub> cos <i>x</i> + <i>C</i><sub>4</sub> sin <i>x</i>)",
        "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>) cos <i>x</i> + (<i>C</i><sub>3</sub> + <i>C</i><sub>4</sub><i>x</i>) sin <i>x</i>",
        "<i>y</i><sub>c</sub> = e<sup>−<i>x</i></sup>[(<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>) cos <i>x</i> + (<i>C</i><sub>3</sub> + <i>C</i><sub>4</sub><i>x</i>) sin <i>x</i>]"
      ],
      "answer": 3,
      "explain": "The polynomial is (<i>m</i><sup>2</sup> + 2<i>m</i> + 2)<sup>2</sup>, since the cross terms give 4<i>m</i><sup>3</sup> + 8<i>m</i> and 4 + 4 = 8 for <i>m</i><sup>2</sup>. Each factor has roots −1 ± <i>i</i>, so the complex pair is repeated, giving e<sup>−<i>x</i></sup> times (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>) cos <i>x</i> and (<i>C</i><sub>3</sub> + <i>C</i><sub>4</sub><i>x</i>) sin <i>x</i>. Dropping the e<sup>−<i>x</i></sup> would correspond to roots ±<i>i</i>."
    },
    {
      "id": "le3c-21",
      "lecture": 20,
      "topic": "MUC: resonance with a polynomial term",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ + <i>y</i> = 2 cos <i>x</i> + <i>x</i>.",
      "choices": [
        "<i>y</i><sub>p</sub> = 2<i>x</i> sin <i>x</i> + <i>x</i>",
        "<i>y</i><sub>p</sub> = <i>x</i> sin <i>x</i>",
        "<i>y</i><sub>p</sub> = −<i>x</i> sin <i>x</i> + <i>x</i>",
        "<i>y</i><sub>p</sub> = <i>x</i> sin <i>x</i> + <i>x</i>"
      ],
      "answer": 3,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> cos <i>x</i> + <i>C</i><sub>2</sub> sin <i>x</i>, so the guess for cos <i>x</i> duplicates it and becomes <i>x</i>(<i>A</i> cos <i>x</i> + <i>B</i> sin <i>x</i>), while <i>x</i> needs <i>Cx</i> + <i>E</i>. Since (<i>D</i><sup>2</sup> + 1)[<i>x</i>(<i>A</i> cos <i>x</i> + <i>B</i> sin <i>x</i>)] = −2<i>A</i> sin <i>x</i> + 2<i>B</i> cos <i>x</i>, we get <i>A</i> = 0 and 2<i>B</i> = 2, and <i>Cx</i> + <i>E</i> = <i>x</i> gives <i>C</i> = 1, <i>E</i> = 0. Forgetting the factor 2 from the product rule gives 2<i>x</i> sin <i>x</i>, and dropping the polynomial part leaves <i>x</i> sin <i>x</i> alone."
    },
    {
      "id": "le3c-22",
      "lecture": 20,
      "topic": "A particular integral is not unique",
      "kind": "concept",
      "q": "Student 1 finds <i>y</i><sub>p</sub> = −<i>x</i> for <i>y</i>″ − <i>y</i> = <i>x</i>. Student 2 finds <i>y</i><sub>p</sub> = −<i>x</i> + 3e<sup><i>x</i></sup>. Which statement is correct?",
      "choices": [
        "Both are valid particular integrals; they differ by a solution of the homogeneous equation, which <i>y</i><sub>c</sub> already absorbs",
        "Only −<i>x</i> is valid, because 3e<sup><i>x</i></sup> does not come from the MUC table for <i>f</i>(<i>x</i>) = <i>x</i>",
        "Only −<i>x</i> + 3e<sup><i>x</i></sup> is valid, because <i>y</i><sub>p</sub> must contain the terms of <i>y</i><sub>c</sub>",
        "Neither is valid, because a particular integral must be unique"
      ],
      "answer": 0,
      "explain": "Any function that satisfies the full DE is a particular integral, and e<sup><i>x</i></sup> satisfies <i>y</i>″ − <i>y</i> = 0, so adding 3e<sup><i>x</i></sup> keeps the left side equal to <i>x</i>. The extra term is just part of <i>C</i><sub>1</sub>e<sup><i>x</i></sup> in <i>y</i><sub>c</sub>, so both give the same family of complete solutions. MUC simply produces the simplest one."
    },
    {
      "id": "le3c-23",
      "lecture": 20,
      "topic": "MUC: x e^x needs the factor x²",
      "kind": "compute",
      "q": "Find a particular integral of <i>y</i>″ − 2<i>y</i>′ + <i>y</i> = 12<i>x</i>e<sup><i>x</i></sup>.",
      "choices": [
        "<i>y</i><sub>p</sub> = 6<i>x</i><sup>3</sup>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = 2<i>x</i><sup>3</sup>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = 2<i>x</i><sup>2</sup>e<sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = 12<i>x</i><sup>2</sup>e<sup><i>x</i></sup>"
      ],
      "answer": 1,
      "explain": "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup><i>x</i></sup>, so (<i>A</i> + <i>Bx</i>)e<sup><i>x</i></sup> must be multiplied by <i>x</i><sup>2</sup>. Since (<i>D</i> − 1)<sup>2</sup>(e<sup><i>x</i></sup><i>u</i>) = e<sup><i>x</i></sup><i>u</i>″, we need (<i>Ax</i><sup>2</sup> + <i>Bx</i><sup>3</sup>)″ = 2<i>A</i> + 6<i>Bx</i> = 12<i>x</i>, so <i>A</i> = 0 and <i>B</i> = 2. A single factor of <i>x</i> would not be enough."
    },
    {
      "id": "le3c-24",
      "lecture": 20,
      "topic": "MUC: IVP with a duplicated exponential",
      "kind": "compute",
      "q": "Solve <i>y</i>″ − 2<i>y</i>′ = 4e<sup>2<i>x</i></sup> with <i>y</i>(0) = 1 and <i>y</i>′(0) = 0.",
      "choices": [
        "<i>y</i> = 1 + 2<i>x</i>e<sup>2<i>x</i></sup>",
        "<i>y</i> = 3 − 2e<sup>2<i>x</i></sup> + 2<i>x</i>e<sup>2<i>x</i></sup>",
        "<i>y</i> = 2 − e<sup>2<i>x</i></sup> + 4<i>x</i>e<sup>2<i>x</i></sup>",
        "<i>y</i> = 2 − e<sup>2<i>x</i></sup> + 2<i>x</i>e<sup>2<i>x</i></sup>"
      ],
      "answer": 3,
      "explain": "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>e<sup>2<i>x</i></sup>, so e<sup>2<i>x</i></sup> duplicates and <i>y</i><sub>p</sub> = <i>Ax</i>e<sup>2<i>x</i></sup>. Substituting gives 2<i>A</i>e<sup>2<i>x</i></sup> = 4e<sup>2<i>x</i></sup>, so <i>A</i> = 2. Then <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> = 1 and 2<i>C</i><sub>2</sub> + 2 = 0, so <i>C</i><sub>2</sub> = −1 and <i>C</i><sub>1</sub> = 2. Forgetting that <i>y</i><sub>p</sub>′(0) = 2 gives <i>C</i><sub>2</sub> = 0."
    },
    {
      "id": "le3c-25",
      "lecture": 20,
      "topic": "MUC: different multiplicities in one y_p",
      "kind": "concept",
      "q": "For (<i>D</i> − 2)<sup>2</sup>(<i>D</i> + 1)<i>y</i> = 5e<sup>2<i>x</i></sup> + 3e<sup>−<i>x</i></sup>, which trial form of <i>y</i><sub>p</sub> is correct?",
      "choices": [
        "<i>Ax</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>Bx</i>e<sup>−<i>x</i></sup>",
        "<i>Ax</i>e<sup>2<i>x</i></sup> + <i>Bx</i>e<sup>−<i>x</i></sup>",
        "<i>Ax</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>B</i>e<sup>−<i>x</i></sup>",
        "<i>Ax</i><sup>2</sup>e<sup>2<i>x</i></sup> + <i>Bx</i><sup>2</sup>e<sup>−<i>x</i></sup>"
      ],
      "answer": 0,
      "explain": "<i>y</i><sub>c</sub> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)e<sup>2<i>x</i></sup> + <i>C</i><sub>3</sub>e<sup>−<i>x</i></sup>. The e<sup>2<i>x</i></sup> term overlaps with two terms, so it needs <i>x</i><sup>2</sup>, while e<sup>−<i>x</i></sup> overlaps once, so it needs only <i>x</i>. Each term is multiplied by <i>x</i> only until it no longer overlaps <i>y</i><sub>c</sub>."
    },
    {
      "id": "le3c-26",
      "lecture": 21,
      "topic": "Systems: D acting on the right-hand side",
      "kind": "compute",
      "q": "For the system (<i>D</i> − 1)<i>x</i> − 2<i>y</i> = 0 and −2<i>x</i> + (<i>D</i> − 1)<i>y</i> = 3, Cramer's rule gives |<i>A</i>|<i>y</i> equal to what?",
      "choices": [
        "(<i>D</i><sup>2</sup> − 2<i>D</i> − 3)<i>y</i> = 3",
        "(<i>D</i><sup>2</sup> − 2<i>D</i> − 3)<i>y</i> = 0",
        "(<i>D</i><sup>2</sup> − 2<i>D</i> − 3)<i>y</i> = −3",
        "(<i>D</i><sup>2</sup> − 2<i>D</i> − 3)<i>y</i> = 6"
      ],
      "answer": 2,
      "explain": "|<i>A</i>| = (<i>D</i> − 1)<sup>2</sup> − 4 = <i>D</i><sup>2</sup> − 2<i>D</i> − 3. For <i>y</i> replace the second column by (0, 3): |<i>A</i><sub><i>y</i></sub>| = (<i>D</i> − 1)(3) = −3, because <i>D</i> kills the constant 3 but the −1 does not. The value 6 is what the <i>x</i> equation would have as its right-hand side."
    },
    {
      "id": "le3c-27",
      "lecture": 21,
      "topic": "Systems: auxiliary equation with a leading coefficient",
      "kind": "compute",
      "q": "For the system 2<i>x</i>′ − <i>x</i> + <i>y</i> = 0 and −<i>x</i> + <i>y</i>′ − 2<i>y</i> = 0, which is the complementary function <i>x</i><sub>c</sub>?",
      "choices": [
        "<i>x</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>3<i>t</i>/2</sup> + <i>C</i><sub>2</sub>e<sup><i>t</i></sup>",
        "<i>x</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>2<i>t</i>/3</sup> + <i>C</i><sub>2</sub>e<sup><i>t</i></sup>",
        "<i>x</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>3<i>t</i></sup> + <i>C</i><sub>2</sub>e<sup><i>t</i></sup>",
        "<i>x</i><sub>c</sub> = <i>C</i><sub>1</sub>e<sup>−3<i>t</i>/2</sup> + <i>C</i><sub>2</sub>e<sup>−<i>t</i></sup>"
      ],
      "answer": 0,
      "explain": "In operator form <i>A</i> = {{m:2<i>D</i> − 1,1;−1,<i>D</i> − 2}}, so |<i>A</i>| = (2<i>D</i> − 1)(<i>D</i> − 2) − (1)(−1) = 2<i>D</i><sup>2</sup> − 5<i>D</i> + 3 = (2<i>D</i> − 3)(<i>D</i> − 1). The roots are <i>m</i> = 3/2 and 1. The leading 2 matters, since 2<i>m</i> − 3 = 0 gives 3/2 rather than 3 or 2/3, and the off-diagonal product −(1)(−1) adds 1 instead of subtracting it."
    },
    {
      "id": "le3c-28",
      "lecture": 21,
      "topic": "Systems: why the constants are linked through the original equations",
      "kind": "concept",
      "q": "Cramer's rule has reduced a system to one equation for each unknown, giving <i>x</i> = <i>C</i><sub>1</sub>e<sup>…</sup> + … and <i>y</i> = <i>k</i><sub>1</sub>e<sup>…</sup> + …. Why must the constants be linked by substituting into the original system rather than into the reduced equations?",
      "choices": [
        "The reduced equations have a different auxiliary equation from the original system, so their roots would be wrong",
        "The reduced equations drop the right-hand side, so the particular integrals would be missing",
        "The reduced equations are satisfied for any values of the <i>C</i>'s and <i>k</i>'s, so only the original coupled equations tie the <i>k</i>'s to the <i>C</i>'s",
        "The reduced equations are of higher order, so a solution cannot be checked in them by substitution"
      ],
      "answer": 2,
      "explain": "Each reduced equation is only a consequence of the system, so every choice of <i>C</i><sub>1</sub>, <i>C</i><sub>2</sub>, <i>k</i><sub>1</sub>, <i>k</i><sub>2</sub> satisfies it and nothing links <i>x</i> to <i>y</i>. The original equations are coupled, so substituting into one of them and matching like terms writes each <i>k</i> in terms of a <i>C</i>, leaving <i>n</i> constants for <i>n</i> first-order equations. The auxiliary equation and the right-hand side (with <i>D</i> acting on it) are already carried correctly into the reduced equations."
    },
    {
      "id": "le3c-29",
      "lecture": 21,
      "topic": "Systems: duplication in a particular integral",
      "kind": "concept",
      "q": "For the system <i>x</i>′ − <i>y</i> = sin <i>t</i> and <i>y</i>′ + <i>x</i> = 0, Cramer's rule gives a single DE for <i>x</i>. Which trial form of <i>x</i><sub>p</sub> is correct?",
      "choices": [
        "<i>x</i><sub>p</sub> = <i>A</i> cos <i>t</i> + <i>B</i> sin <i>t</i>",
        "<i>x</i><sub>p</sub> = <i>t</i>(<i>A</i> cos <i>t</i> + <i>B</i> sin <i>t</i>)",
        "<i>x</i><sub>p</sub> = <i>t</i><sup>2</sup>(<i>A</i> cos <i>t</i> + <i>B</i> sin <i>t</i>)",
        "<i>x</i><sub>p</sub> = <i>At</i> cos <i>t</i> + <i>B</i> sin <i>t</i>"
      ],
      "answer": 1,
      "explain": "Here |<i>A</i>| = <i>D</i><sup>2</sup> + 1 and |<i>A</i><sub><i>x</i></sub>| = <i>D</i>(sin <i>t</i>) = cos <i>t</i>, so (<i>D</i><sup>2</sup> + 1)<i>x</i> = cos <i>t</i> and <i>x</i><sub>c</sub> = <i>C</i><sub>1</sub> cos <i>t</i> + <i>C</i><sub>2</sub> sin <i>t</i>. The basic guess <i>A</i> cos <i>t</i> + <i>B</i> sin <i>t</i> duplicates <i>x</i><sub>c</sub>, so the whole guess is multiplied once by <i>t</i>. A second factor of <i>t</i> is too many, and leaving the sin <i>t</i> term unmultiplied would still duplicate <i>x</i><sub>c</sub>."
    },
    {
      "id": "le3c-30",
      "lecture": 21,
      "topic": "Systems: linking constants when the root is repeated",
      "kind": "compute",
      "q": "The system <i>x</i>′ = 3<i>x</i> − <i>y</i>, <i>y</i>′ = <i>x</i> + <i>y</i> has |<i>A</i>| = (<i>D</i> − 2)<sup>2</sup>, so Cramer's rule gives <i>x</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>t</i>)e<sup>2<i>t</i></sup> and <i>y</i> = (<i>k</i><sub>1</sub> + <i>k</i><sub>2</sub><i>t</i>)e<sup>2<i>t</i></sup>. Which relations link the constants?",
      "choices": [
        "<i>k</i><sub>1</sub> = <i>C</i><sub>1</sub>, <i>k</i><sub>2</sub> = <i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>, <i>k</i><sub>2</sub> = <i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = <i>C</i><sub>1</sub> − <i>C</i><sub>2</sub>, <i>k</i><sub>2</sub> = 2<i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = <i>C</i><sub>1</sub> − <i>C</i><sub>2</sub>, <i>k</i><sub>2</sub> = <i>C</i><sub>2</sub>"
      ],
      "answer": 3,
      "explain": "The first equation gives <i>y</i> = 3<i>x</i> − <i>x</i>′. With <i>x</i>′ = [<i>C</i><sub>2</sub> + 2(<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>t</i>)]e<sup>2<i>t</i></sup>, this is <i>y</i> = (<i>C</i><sub>1</sub> − <i>C</i><sub>2</sub> + <i>C</i><sub>2</sub><i>t</i>)e<sup>2<i>t</i></sup>. So <i>k</i><sub>1</sub> = <i>C</i><sub>1</sub> − <i>C</i><sub>2</sub> and <i>k</i><sub>2</sub> = <i>C</i><sub>2</sub>. The product rule on <i>t</i>e<sup>2<i>t</i></sup> supplies the extra <i>C</i><sub>2</sub> that the naive guess <i>k</i><sub>1</sub> = <i>C</i><sub>1</sub> misses."
    }
  ]
});
