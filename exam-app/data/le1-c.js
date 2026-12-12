(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  "id": "le1-c",
  "unit": "LE 1",
  "set": "C",
  "title": "LE 1 Set C",
  "level": "hard",
  "lectures": [
    1,
    2,
    3,
    4,
    5,
    6,
    7
  ],
  "blurb": "Harder set: chained matrix, LU, determinant and rank questions with traps and parameters.",
  "questions": [
  {
    "id": "le1c-01",
    "lecture": 1,
    "topic": "Expanding (A + B)²",
    "kind": "concept",
    "q": "<i>A</i> and <i>B</i> are square matrices of the same size. Which identity holds for all such <i>A</i> and <i>B</i>?",
    "choices": [
      "(<i>A</i> + <i>B</i>)<sup>2</sup> = <i>A</i><sup>2</sup> + 2<i>AB</i> + <i>B</i><sup>2</sup>",
      "(<i>A</i> + <i>B</i>)(<i>A</i> − <i>B</i>) = <i>A</i><sup>2</sup> − <i>B</i><sup>2</sup>",
      "(<i>AB</i>)<sup>2</sup> = <i>A</i><sup>2</sup><i>B</i><sup>2</sup>",
      "(<i>A</i> + <i>B</i>)<sup>2</sup> = <i>A</i><sup>2</sup> + <i>AB</i> + <i>BA</i> + <i>B</i><sup>2</sup>"
    ],
    "answer": 3,
    "explain": "Distribute carefully and keep the order: (<i>A</i> + <i>B</i>)(<i>A</i> + <i>B</i>) = <i>A</i><sup>2</sup> + <i>AB</i> + <i>BA</i> + <i>B</i><sup>2</sup>. The other three need <i>AB</i> = <i>BA</i>, which is false in general (for example (<i>A</i> + <i>B</i>)(<i>A</i> − <i>B</i>) = <i>A</i><sup>2</sup> − <i>AB</i> + <i>BA</i> − <i>B</i><sup>2</sup>)."
  },
  {
    "id": "le1c-02",
    "lecture": 1,
    "topic": "Symmetric plus skew-symmetric parts",
    "kind": "compute",
    "q": "The matrix <i>A</i> = {{m:2,5;1,3}} is written as <i>A</i> = <i>B</i> + <i>K</i>, where <i>B</i> is symmetric and <i>K</i> is skew-symmetric. What is <i>K</i>?",
    "choices": [
      "{{m:0,−2;2,0}}",
      "{{m:0,2;−2,0}}",
      "{{m:0,4;−4,0}}",
      "{{m:0,3;−3,0}}"
    ],
    "answer": 1,
    "explain": "Taking the transpose gives <i>A</i><sup>T</sup> = <i>B</i> − <i>K</i>, so <i>K</i> = (<i>A</i> − <i>A</i><sup>T</sup>)/2 = {{m:0,2;−2,0}} and <i>B</i> = (<i>A</i> + <i>A</i><sup>T</sup>)/2 = {{m:2,3;3,3}}. Forgetting the factor 1/2 gives the off-diagonal 4, and swapping the signs gives the transpose of <i>K</i>."
  },
  {
    "id": "le1c-03",
    "lecture": 1,
    "topic": "What EROs change",
    "kind": "concept",
    "q": "Matrix <i>B</i> is obtained from a square matrix <i>A</i> by a sequence of elementary row operations. Which of these can be different for <i>A</i> and <i>B</i>?",
    "choices": [
      "The rank",
      "The value of the determinant",
      "The set of solutions of <i>A</i><b>x</b> = <b>0</b>",
      "Whether the matrix is invertible"
    ],
    "answer": 1,
    "explain": "Swapping two rows or scaling a row changes the determinant (by a factor of −1 or by the scale), so |<i>B</i>| can differ from |<i>A</i>|. But the factor is never 0, so singular stays singular and invertible stays invertible, the rank is unchanged, and the solutions of <i>A</i><b>x</b> = <b>0</b> are unchanged."
  },
  {
    "id": "le1c-04",
    "lecture": 1,
    "topic": "Powers with A² = O",
    "kind": "compute",
    "q": "Let <i>A</i> = {{m:1,−1;1,−1}} and let <i>I</i> be the 2×2 identity. Find (<i>I</i> + <i>A</i>)<sup>3</sup>.",
    "choices": [
      "{{m:4,−3;3,−2}}",
      "{{m:−2,3;−3,4}}",
      "{{m:4,3;−3,−2}}",
      "{{m:8,−1;1,0}}"
    ],
    "answer": 0,
    "explain": "Here <i>A</i><sup>2</sup> = <i>O</i>. Since <i>I</i> commutes with <i>A</i>, (<i>I</i> + <i>A</i>)<sup>3</sup> = <i>I</i> + 3<i>A</i> + 3<i>A</i><sup>2</sup> + <i>A</i><sup>3</sup> = <i>I</i> + 3<i>A</i> = {{m:4,−3;3,−2}}. Cubing each entry of <i>I</i> + <i>A</i> is not how matrix powers work."
  },
  {
    "id": "le1c-05",
    "lecture": 2,
    "topic": "Gaussian elimination, zero pivot",
    "kind": "compute",
    "q": "Use GEM to solve<br><i>y</i> + 2<i>z</i> = 7<br>2<i>x</i> + <i>y</i> + <i>z</i> = 8<br><i>x</i> − <i>y</i> + <i>z</i> = 4<br>What is (<i>x</i>, <i>y</i>, <i>z</i>)?",
    "choices": [
      "(2, 3, 1)",
      "(3, 1, 2)",
      "(2, 1, 3)",
      "(1, 2, 3)"
    ],
    "answer": 2,
    "explain": "The first equation has no <i>x</i>, so first swap it with a lower row to get a pivot in column 1. After the swap, <i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> gives 3<i>y</i> − <i>z</i> = 0, so <i>z</i> = 3<i>y</i>; putting this into <i>y</i> + 2<i>z</i> = 7 gives 7<i>y</i> = 7, hence <i>y</i> = 1, <i>z</i> = 3 and <i>x</i> = 2. Check in the third equation: 2 − 1 + 3 = 4."
  },
  {
    "id": "le1c-06",
    "lecture": 2,
    "topic": "Uniqueness of REF and RREF",
    "kind": "concept",
    "q": "Which statement about reducing a matrix <i>A</i> with elementary row operations is correct?",
    "choices": [
      "Every sequence of EROs that ends in REF ends in the same matrix",
      "Different sequences of EROs can put the pivots in different columns",
      "A square matrix and its RREF always have the same determinant",
      "Every sequence of EROs that ends in RREF ends in the same matrix"
    ],
    "answer": 3,
    "explain": "The RREF is unique: the pivot columns are fixed by <i>A</i> and the entries above the pivots are forced to 0. A REF is not unique, since {{m:1,2;0,1}} and {{m:1,0;0,1}} are both REF and row equivalent. The determinant changes under swaps and scalings, so it need not match that of the RREF."
  },
  {
    "id": "le1c-07",
    "lecture": 2,
    "topic": "Reading a solution from the RREF",
    "kind": "concept",
    "q": "Row reduction of a system in <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub> ends with {{a:1,2,0,−1|3;0,0,1,4|2}}. Which is the general solution (<i>s</i> and <i>t</i> are arbitrary)?",
    "choices": [
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (3 − 2<i>s</i> + <i>t</i>, <i>s</i>, 2 − 4<i>t</i>, <i>t</i>)",
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (3 + 2<i>s</i> − <i>t</i>, <i>s</i>, 2 + 4<i>t</i>, <i>t</i>)",
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (3 − 2<i>s</i> − <i>t</i>, <i>s</i>, 2 − 4<i>t</i>, <i>t</i>)",
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (3 − 2<i>s</i> + <i>t</i>, <i>s</i>, 2 + 4<i>t</i>, <i>t</i>)"
    ],
    "answer": 0,
    "explain": "The pivots are in columns 1 and 3, so <i>x</i><sub>2</sub> = <i>s</i> and <i>x</i><sub>4</sub> = <i>t</i> are free. Row 2 gives <i>x</i><sub>3</sub> = 2 − 4<i>t</i>, and row 1 gives <i>x</i><sub>1</sub> = 3 − 2<i>s</i> + <i>x</i><sub>4</sub> = 3 − 2<i>s</i> + <i>t</i>. Moving the free columns to the right changes their signs, which is where the other forms go wrong."
  },
  {
    "id": "le1c-08",
    "lecture": 3,
    "topic": "Solving a matrix equation",
    "kind": "compute",
    "q": "Let <i>A</i> = {{m:1,2;3,7}} and <i>B</i> = {{m:1,0;2,1}}. Find the matrix <i>X</i> that satisfies <i>XA</i> = <i>B</i>.",
    "choices": [
      "{{m:3,−2;−1,1}}",
      "{{m:1,2;5,11}}",
      "{{m:−3,2;−11,7}}",
      "{{m:7,−2;11,−3}}"
    ],
    "answer": 3,
    "explain": "Multiply on the right by <i>A</i><sup>−1</sup>: <i>X</i> = <i>BA</i><sup>−1</sup>, with <i>A</i><sup>−1</sup> = {{m:7,−2;−3,1}} since |<i>A</i>| = 1. This gives {{m:7,−2;11,−3}}. Writing <i>A</i><sup>−1</sup><i>B</i> multiplies on the wrong side and gives a different matrix."
  },
  {
    "id": "le1c-09",
    "lecture": 3,
    "topic": "Idempotent matrices",
    "kind": "concept",
    "q": "<i>A</i> is a square matrix with <i>A</i><sup>2</sup> = <i>A</i>. Which statement must be true?",
    "choices": [
      "Either <i>A</i> = <i>O</i> or <i>A</i> = <i>I</i>",
      "If <i>A</i> is invertible, then <i>A</i> = <i>I</i>",
      "<i>A</i> is invertible",
      "|<i>A</i>| = 1"
    ],
    "answer": 1,
    "explain": "If <i>A</i><sup>−1</sup> exists, multiply <i>A</i><sup>2</sup> = <i>A</i> by it to get <i>A</i> = <i>I</i>. Without invertibility nothing forces that: {{m:1,0;0,0}} squares to itself, is neither <i>O</i> nor <i>I</i>, is singular, and has determinant 0."
  },
  {
    "id": "le1c-10",
    "lecture": 3,
    "topic": "LU decomposition",
    "kind": "compute",
    "q": "Decompose <i>A</i> = {{m:1,2,−1;3,8,1;2,3,0}} as <i>LU</i> with every diagonal entry of <i>U</i> equal to 1. What is <i>l</i><sub>33</sub>?",
    "choices": [
      "4",
      "2",
      "8",
      "−4"
    ],
    "answer": 0,
    "explain": "First column of <i>L</i>: 1, 3, 2. Then <i>u</i><sub>12</sub> = 2, <i>u</i><sub>13</sub> = −1, <i>l</i><sub>22</sub> = 8 − 3·2 = 2, <i>l</i><sub>32</sub> = 3 − 2·2 = −1 and <i>u</i><sub>23</sub> = (1 − 3·(−1))/2 = 2. So <i>l</i><sub>33</sub> = 0 − 2·(−1) − (−1)·2 = 4. Dropping the <i>l</i><sub>32</sub><i>u</i><sub>23</sub> term gives 2, and 8 is |<i>A</i>| = 1·2·4."
  },
  {
    "id": "le1c-11",
    "lecture": 3,
    "topic": "Inverse from elementary matrices",
    "kind": "concept",
    "q": "Elementary matrices <i>E</i><sub>1</sub>, <i>E</i><sub>2</sub>, <i>E</i><sub>3</sub> are applied in this order (<i>E</i><sub>1</sub> first) and reduce an invertible matrix <i>A</i> to <i>I</i>, so <i>E</i><sub>3</sub><i>E</i><sub>2</sub><i>E</i><sub>1</sub><i>A</i> = <i>I</i>. What is <i>A</i><sup>−1</sup>?",
    "choices": [
      "<i>E</i><sub>1</sub><i>E</i><sub>2</sub><i>E</i><sub>3</sub>",
      "<i>E</i><sub>1</sub><sup>−1</sup><i>E</i><sub>2</sub><sup>−1</sup><i>E</i><sub>3</sub><sup>−1</sup>",
      "<i>E</i><sub>3</sub><i>E</i><sub>2</sub><i>E</i><sub>1</sub>",
      "<i>E</i><sub>3</sub><sup>−1</sup><i>E</i><sub>2</sub><sup>−1</sup><i>E</i><sub>1</sub><sup>−1</sup>"
    ],
    "answer": 2,
    "explain": "The equation (<i>E</i><sub>3</sub><i>E</i><sub>2</sub><i>E</i><sub>1</sub>)<i>A</i> = <i>I</i> says that <i>E</i><sub>3</sub><i>E</i><sub>2</sub><i>E</i><sub>1</sub> is itself the inverse of <i>A</i>; this is what [<i>A</i>:<i>I</i>] → [<i>I</i>:<i>A</i><sup>−1</sup>] records, with later operations on the left. The product of the inverses in the order <i>E</i><sub>1</sub><sup>−1</sup><i>E</i><sub>2</sub><sup>−1</sup><i>E</i><sub>3</sub><sup>−1</sup> is <i>A</i> itself, not <i>A</i><sup>−1</sup>."
  },
  {
    "id": "le1c-12",
    "lecture": 3,
    "topic": "Unique solution for one b",
    "kind": "concept",
    "q": "<i>A</i> is a 3×3 matrix and <i>A</i><b>x</b> = {{m:1;0;0}} has exactly one solution. Which statement must be true?",
    "choices": [
      "<i>A</i><b>x</b> = <b>c</b> has exactly one solution for every <b>c</b>",
      "<i>A</i><b>x</b> = <b>0</b> has a nonzero solution",
      "<i>A</i><b>x</b> = <b>c</b> has no solution for some <b>c</b>",
      "|<i>A</i>| = 1"
    ],
    "answer": 0,
    "explain": "If <b>x</b><sub>0</sub> is the unique solution and <i>A</i><b>z</b> = <b>0</b> with <b>z</b> ≠ <b>0</b>, then <b>x</b><sub>0</sub> + <b>z</b> would be a second solution. So <i>A</i><b>x</b> = <b>0</b> has only <b>x</b> = <b>0</b>, which makes <i>A</i> invertible and every system <i>A</i><b>x</b> = <b>c</b> uniquely solvable. Uniqueness says nothing about |<i>A</i>| equalling 1."
  },
  {
    "id": "le1c-13",
    "lecture": 4,
    "topic": "Solving with LU",
    "kind": "compute",
    "q": "<i>A</i> = {{m:1,1,2;2,3,5;1,4,7}} has <i>A</i> = <i>LU</i> with <i>L</i> = {{m:1,0,0;2,1,0;1,3,2}} and <i>U</i> = {{m:1,1,2;0,1,1;0,0,1}}. Solve <i>A</i><b>x</b> = {{m:4;9;11}}.",
    "choices": [
      "{{m:4;1;2}}",
      "{{m:1;−1;2}}",
      "{{m:−16;−2;11}}",
      "{{m:−16;30;−31}}"
    ],
    "answer": 1,
    "explain": "Forward substitution on <i>L</i><b>y</b> = <b>b</b>: <i>y</i><sub>1</sub> = 4, <i>y</i><sub>2</sub> = 9 − 8 = 1, <i>y</i><sub>3</sub> = (11 − 4 − 3)/2 = 2. Back substitution on <i>U</i><b>x</b> = <b>y</b>: <i>x</i><sub>3</sub> = 2, <i>x</i><sub>2</sub> = 1 − 2 = −1, <i>x</i><sub>1</sub> = 4 + 1 − 4 = 1. The vector <b>y</b> is only the intermediate result, not <b>x</b>."
  },
  {
    "id": "le1c-14",
    "lecture": 4,
    "topic": "Cramer's rule, 3×3",
    "kind": "compute",
    "q": "Use Cramer's rule to find <i>z</i> in<br>2<i>x</i> + <i>y</i> = −9<br><i>x</i> − <i>y</i> + 3<i>z</i> = 6<br>2<i>y</i> + <i>z</i> = −4",
    "choices": [
      "−2",
      "−30",
      "2",
      "1/2"
    ],
    "answer": 2,
    "explain": "Expanding along row 1, |<i>A</i>| = 2(−1 − 6) − 1(1 − 0) = −15. Replacing column 3 by the right-hand side gives |<i>A<sub>z</sub></i>| = {{d:2,1,−9;1,−1,6;0,2,−4}} = −30. So <i>z</i> = −30/−15 = 2; a sign slip in |<i>A</i>| gives −2, forgetting to divide gives −30 and dividing the other way gives 1/2."
  },
  {
    "id": "le1c-15",
    "lecture": 4,
    "topic": "Cramer's rule with b a column of A",
    "kind": "concept",
    "q": "<i>A</i> is an invertible 3×3 matrix, and <b>b</b> is the second column of <i>A</i>. Using Cramer's rule, what is the solution of <i>A</i><b>x</b> = <b>b</b>?",
    "choices": [
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>) = (0, 1, 0)",
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>) = (1, 0, 0)",
      "(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>) = (1, 1, 1)",
      "It cannot be found without the entries of <i>A</i>"
    ],
    "answer": 0,
    "explain": "Cramer's rule gives <i>x<sub>j</sub></i> = |<i>A<sub>j</sub></i>|/|<i>A</i>|, where <i>A<sub>j</sub></i> has column <i>j</i> replaced by <b>b</b>. For <i>j</i> = 1 and <i>j</i> = 3 the new matrix has the second column of <i>A</i> twice, so its determinant is 0. For <i>j</i> = 2 nothing changes, so |<i>A<sub>2</sub></i>| = |<i>A</i>| and <i>x</i><sub>2</sub> = 1. The answer (0, 1, 0) is just the statement that <b>b</b> = 0·(column 1) + 1·(column 2) + 0·(column 3)."
  },
  {
    "id": "le1c-16",
    "lecture": 5,
    "topic": "Cofactor expansion, 4×4 with zeros",
    "kind": "compute",
    "q": "Evaluate {{d:0,2,0,1;3,0,1,0;0,1,0,2;1,0,2,0}} by cofactor expansion.",
    "choices": [
      "−15",
      "3",
      "15",
      "5"
    ],
    "answer": 2,
    "explain": "Expand along row 1, which has two nonzero entries. The entry 2 sits at (1,2) with sign −, minor {{d:3,1,0;0,0,2;1,2,0}} = −10, so it contributes 2·(−1)(−10) = 20. The entry 1 at (1,4) has sign −, minor {{d:3,0,1;0,1,0;1,0,2}} = 5, contributing −5. The total is 15; ignoring the sign grid would give a different value."
  },
  {
    "id": "le1c-17",
    "lecture": 5,
    "topic": "Counting nonzero permutation terms",
    "kind": "concept",
    "q": "A 4×4 matrix has <i>a</i><sub>11</sub> = 0 and <i>a</i><sub>22</sub> = 0, and every other entry is nonzero. At most how many of the 24 products in the permutation definition of its determinant can be nonzero?",
    "choices": [
      "12",
      "16",
      "18",
      "14"
    ],
    "answer": 3,
    "explain": "A product contains <i>a</i><sub>11</sub> in 3! = 6 of the permutations, and <i>a</i><sub>22</sub> in another 6. The 2 permutations that contain both are counted twice, so 6 + 6 − 2 = 10 terms vanish, leaving 24 − 10 = 14. Subtracting 6 + 6 without the overlap gives 12, and removing only one entry gives 18."
  },
  {
    "id": "le1c-18",
    "lecture": 5,
    "topic": "Cofactors from a different row",
    "kind": "concept",
    "q": "For <i>A</i> = {{m:2,1,3;1,0,4;5,2,1}}, let <i>C</i><sub><i>ij</i></sub> be the cofactors. What is <i>a</i><sub>11</sub><i>C</i><sub>31</sub> + <i>a</i><sub>12</sub><i>C</i><sub>32</sub> + <i>a</i><sub>13</sub><i>C</i><sub>33</sub>?",
    "choices": [
      "0",
      "9",
      "−9",
      "18"
    ],
    "answer": 0,
    "explain": "Row 1 entries are multiplied by the cofactors of row 3, so this is not an expansion of |<i>A</i>|. It equals the determinant of the matrix whose row 3 is replaced by a copy of row 1, which has two identical rows, so it is 0. The tempting value 9 is |<i>A</i>| = 2(−8) − 1(−19) + 3(2), obtained from matching row and cofactor row."
  },
  {
    "id": "le1c-19",
    "lecture": 5,
    "topic": "Permutation sign, anti-diagonal",
    "kind": "compute",
    "q": "Evaluate {{d:0,0,0,2;0,0,−3,0;0,1,0,0;5,0,0,0}} using the permutation definition.",
    "choices": [
      "30",
      "0",
      "5",
      "−30"
    ],
    "answer": 3,
    "explain": "Only the permutation taking rows 1 to 4 to columns 4, 3, 2, 1 gives a nonzero product: 2·(−3)·1·5 = −30. The sequence 4, 3, 2, 1 has 3 + 2 + 1 = 6 inversions, which is even, so the sign is + and the value is −30. Using the sign of the 3×3 anti-diagonal (−) would give 30, and the zero diagonal does not make the determinant 0."
  },
  {
    "id": "le1c-20",
    "lecture": 6,
    "topic": "Combining determinant rules",
    "kind": "compute",
    "q": "<i>A</i> and <i>B</i> are 3×3 matrices with |<i>A</i>| = 3 and |<i>B</i>| = −2. Find |−2<i>A</i><sup>−1</sup><i>B</i><sup>T</sup><i>A</i><sup>2</sup>|.",
    "choices": [
      "−48",
      "12",
      "432",
      "48"
    ],
    "answer": 3,
    "explain": "Pulling out −2 from all three rows gives (−2)<sup>3</sup> = −8. Then |<i>A</i><sup>−1</sup>| = 1/3, |<i>B</i><sup>T</sup>| = −2 and |<i>A</i><sup>2</sup>| = 9, so the result is (−8)(1/3)(−2)(9) = 48. Using 2<sup>3</sup> loses the sign, using −2 instead of (−2)<sup>3</sup> gives 12, and using |<i>A</i>| instead of 1/|<i>A</i>| gives 432."
  },
  {
    "id": "le1c-21",
    "lecture": 6,
    "topic": "Chain of row operations",
    "kind": "compute",
    "q": "|<i>A</i>| = 2 for a 3×3 matrix <i>A</i>. <i>B</i> is obtained by <i>R</i><sub>2</sub> ← 3<i>R</i><sub>2</sub> − <i>R</i><sub>1</sub>, then <i>C</i> by swapping rows 1 and 3 of <i>B</i>, and <i>D</i> = 2<i>C</i>. What is |<i>D</i>|?",
    "choices": [
      "−16",
      "−48",
      "−12",
      "48"
    ],
    "answer": 1,
    "explain": "The step <i>R</i><sub>2</sub> ← 3<i>R</i><sub>2</sub> − <i>R</i><sub>1</sub> also scales row 2 by 3, so it multiplies the determinant by 3 (not 1). The swap gives −1, and 2<i>C</i> multiplies a 3×3 determinant by 2<sup>3</sup> = 8. So |<i>D</i>| = 2·3·(−1)·8 = −48. Treating the first step as harmless gives −16, and scaling by 2 only gives −12."
  },
  {
    "id": "le1c-22",
    "lecture": 6,
    "topic": "Singular matrices and k",
    "kind": "compute",
    "q": "For which values of <i>k</i> is {{m:2,<i>k</i>,2;2,−2,−1;<i>k</i>,−2,−1}} singular?",
    "choices": [
      "<i>k</i> = −2 or <i>k</i> = −4",
      "<i>k</i> = 2 or <i>k</i> = −4",
      "<i>k</i> = 2 or <i>k</i> = 4",
      "<i>k</i> = −2 or <i>k</i> = 4"
    ],
    "answer": 2,
    "explain": "Expanding gives |<i>A</i>| = 2(2 − 2) − <i>k</i>(−2 + <i>k</i>) + 2(−4 + 2<i>k</i>) = −<i>k</i><sup>2</sup> + 6<i>k</i> − 8 = −(<i>k</i> − 2)(<i>k</i> − 4). The matrix is singular exactly when this is 0. The sign pairs with −2 or −4 come from solving (<i>k</i> + 2)(<i>k</i> + 4) = 0 after dropping the minus sign."
  },
  {
    "id": "le1c-23",
    "lecture": 6,
    "topic": "Determinant identities that hold",
    "kind": "concept",
    "q": "<i>A</i> and <i>B</i> are <i>n</i>×<i>n</i> matrices. Which statement is true for all such <i>A</i> and <i>B</i>?",
    "choices": [
      "|<i>A</i> + <i>B</i>| = |<i>A</i>| + |<i>B</i>|",
      "|<i>A</i> − <i>B</i>| = |<i>A</i>| − |<i>B</i>|",
      "|<i>AB</i>| = |<i>BA</i>|, even when <i>AB</i> ≠ <i>BA</i>",
      "|2<i>A</i>| = 2|<i>A</i>|"
    ],
    "answer": 2,
    "explain": "|<i>AB</i>| = |<i>A</i>||<i>B</i>| = |<i>B</i>||<i>A</i>| = |<i>BA</i>| because the determinants are just numbers. The determinant is not additive: for <i>A</i> = {{m:1,1;0,1}} and <i>B</i> = {{m:1,0;1,1}}, |<i>A</i> + <i>B</i>| = 3 while |<i>A</i>| + |<i>B</i>| = 2, and |<i>A</i> − <i>B</i>| = 1 while |<i>A</i>| − |<i>B</i>| = 0. Also |2<i>A</i>| = 2<sup><i>n</i></sup>|<i>A</i>|."
  },
  {
    "id": "le1c-24",
    "lecture": 6,
    "topic": "Skew-symmetric determinants",
    "kind": "concept",
    "q": "<i>A</i> is a skew-symmetric matrix. Which statement is true?",
    "choices": [
      "If <i>A</i> is 3×3, then |<i>A</i>| = 0",
      "If <i>A</i> is 4×4, then |<i>A</i>| = 0",
      "<i>A</i><sup>2</sup> is skew-symmetric",
      "|<i>A</i>| = −|<i>A</i><sup>T</sup>| for every size"
    ],
    "answer": 0,
    "explain": "<i>A</i><sup>T</sup> = −<i>A</i> gives |<i>A</i>| = |<i>A</i><sup>T</sup>| = |−<i>A</i>| = (−1)<sup><i>n</i></sup>|<i>A</i>|, so for odd <i>n</i> we get |<i>A</i>| = −|<i>A</i>| = 0. For even <i>n</i> this gives no restriction: {{m:0,1,0,0;−1,0,0,0;0,0,0,1;0,0,−1,0}} has determinant 1 and its square is symmetric."
  },
  {
    "id": "le1c-25",
    "lecture": 6,
    "topic": "Rows that are sums of rows",
    "kind": "concept",
    "q": "<i>P</i> is a 3×3 matrix with rows <i>R</i><sub>1</sub>, <i>R</i><sub>2</sub>, <i>R</i><sub>3</sub> and |<i>P</i>| = 5. The matrix <i>Q</i> has rows <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>, <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub>, <i>R</i><sub>3</sub> + <i>R</i><sub>1</sub>. What is |<i>Q</i>|?",
    "choices": [
      "0",
      "10",
      "5",
      "15"
    ],
    "answer": 1,
    "explain": "Split each row and drop every determinant that has a repeated row. Only |<i>R</i><sub>1</sub>, <i>R</i><sub>2</sub>, <i>R</i><sub>3</sub>| and |<i>R</i><sub>2</sub>, <i>R</i><sub>3</sub>, <i>R</i><sub>1</sub>| survive, and the second is a cyclic reordering (two swaps), so it also equals |<i>P</i>|. Hence |<i>Q</i>| = 2|<i>P</i>| = 10. The result 0 would belong to the differences <i>R</i><sub>1</sub> − <i>R</i><sub>2</sub>, <i>R</i><sub>2</sub> − <i>R</i><sub>3</sub>, <i>R</i><sub>3</sub> − <i>R</i><sub>1</sub>, whose rows add up to zero."
  },
  {
    "id": "le1c-26",
    "lecture": 7,
    "topic": "Parameter in every case",
    "kind": "compute",
    "q": "Consider <i>x</i> + <i>y</i> + <i>z</i> = 2, <i>x</i> + 2<i>y</i> + <i>kz</i> = 3, <i>x</i> + 2<i>y</i> + (<i>k</i><sup>2</sup> − 2)<i>z</i> = <i>k</i> + 1. Which statement is correct?",
    "choices": [
      "Unique for <i>k</i> ≠ 2, −1; no solution for <i>k</i> = 2; infinitely many for <i>k</i> = −1",
      "Unique for <i>k</i> ≠ 2, −1; no solution for <i>k</i> = −1; infinitely many for <i>k</i> = 2",
      "No solution for both <i>k</i> = 2 and <i>k</i> = −1; unique otherwise",
      "Infinitely many solutions for both <i>k</i> = 2 and <i>k</i> = −1; unique otherwise"
    ],
    "answer": 1,
    "explain": "After <i>R</i><sub>2</sub> − <i>R</i><sub>1</sub> and <i>R</i><sub>3</sub> − <i>R</i><sub>2</sub> the last row is (0, 0, <i>k</i><sup>2</sup> − <i>k</i> − 2 : <i>k</i> − 2) = (0, 0, (<i>k</i> − 2)(<i>k</i> + 1) : <i>k</i> − 2). At <i>k</i> = 2 it is all zeros, so <i>r</i>(<i>A</i>) = <i>r</i>(<i>A</i>:<i>B</i>) = 2 < 3 (infinitely many). At <i>k</i> = −1 it reads 0 = −3, so there is no solution. A zero pivot alone does not decide the case."
  },
  {
    "id": "le1c-27",
    "lecture": 7,
    "topic": "Rank with a parameter",
    "kind": "compute",
    "q": "Let <i>A</i> = {{m:1,<i>k</i>,−1;−1,−1,<i>k</i>;<i>k</i>,1,−1}}. Which statement about <i>r</i>(<i>A</i>) is correct?",
    "choices": [
      "<i>r</i>(<i>A</i>) = 3 unless <i>k</i> = 1 or <i>k</i> = −2; <i>r</i>(<i>A</i>) = 1 for <i>k</i> = 1 and 2 for <i>k</i> = −2",
      "<i>r</i>(<i>A</i>) = 3 unless <i>k</i> = 1 or <i>k</i> = −2; <i>r</i>(<i>A</i>) = 2 for <i>k</i> = 1 and 1 for <i>k</i> = −2",
      "<i>r</i>(<i>A</i>) = 3 unless <i>k</i> = 1 or <i>k</i> = −2; <i>r</i>(<i>A</i>) = 2 for both",
      "<i>r</i>(<i>A</i>) = 3 unless <i>k</i> = 1; <i>r</i>(<i>A</i>) = 1 for <i>k</i> = 1"
    ],
    "answer": 0,
    "explain": "Expanding, |<i>A</i>| = (<i>k</i> − 1)<sup>2</sup>(<i>k</i> + 2), so <i>r</i>(<i>A</i>) = 3 unless <i>k</i> = 1 or <i>k</i> = −2. For <i>k</i> = 1 every row is ±(1, 1, −1), so the rank is 1. For <i>k</i> = −2 the first two rows are not proportional but the determinant is 0, so the rank is 2. A zero determinant alone does not give the rank."
  },
  {
    "id": "le1c-28",
    "lecture": 7,
    "topic": "Full column rank, more equations than unknowns",
    "kind": "concept",
    "q": "<i>A</i> is a 4×3 matrix with <i>r</i>(<i>A</i>) = 3. What can be said about <i>A</i><b>x</b> = <b>b</b>?",
    "choices": [
      "It has exactly one solution for every <b>b</b>",
      "It has at most one solution: none for some <b>b</b>, exactly one for others",
      "It has at least one solution for every <b>b</b>, and infinitely many when consistent",
      "It has infinitely many solutions whenever it is consistent"
    ],
    "answer": 1,
    "explain": "With <i>r</i>(<i>A</i>) = 3 = <i>n</i> there are no free variables, so a consistent system has a unique solution. But <i>r</i>(<i>A</i>:<i>B</i>) can be 4, since <i>A</i> has 4 rows and only rank 3; for such <b>b</b> there is no solution (for example, the last row can demand 0 = 1 after reduction)."
  },
  {
    "id": "le1c-29",
    "lecture": 7,
    "topic": "Two solutions",
    "kind": "concept",
    "q": "<b>p</b> and <b>q</b> are two different solutions of <i>A</i><b>x</b> = <b>b</b>, with <b>b</b> ≠ <b>0</b>. Which statement must be true?",
    "choices": [
      "<i>A</i><b>x</b> = <b>b</b> has exactly two solutions, <b>p</b> and <b>q</b>",
      "<b>p</b> + <b>q</b> is also a solution of <i>A</i><b>x</b> = <b>b</b>",
      "<i>A</i> is invertible",
      "<i>A</i><b>x</b> = <b>b</b> has infinitely many solutions, including <b>p</b> + <i>t</i>(<b>q</b> − <b>p</b>) for every <i>t</i>"
    ],
    "answer": 3,
    "explain": "Since <i>A</i>(<b>q</b> − <b>p</b>) = <b>b</b> − <b>b</b> = <b>0</b>, every multiple of <b>q</b> − <b>p</b> can be added to <b>p</b> without changing <i>A</i><b>x</b>, so there are infinitely many solutions (the system is never unique, so <i>A</i> is not invertible). <i>A</i>(<b>p</b> + <b>q</b>) = 2<b>b</b> ≠ <b>b</b>, so the sum is not a solution."
  },
  {
    "id": "le1c-30",
    "lecture": 7,
    "topic": "Consistency and free variables",
    "kind": "compute",
    "q": "The system <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> + <i>x</i><sub>3</sub> + <i>x</i><sub>4</sub> = 1, <i>x</i><sub>1</sub> + 2<i>x</i><sub>2</sub> + 3<i>x</i><sub>3</sub> + 4<i>x</i><sub>4</sub> = 2, 2<i>x</i><sub>1</sub> + 3<i>x</i><sub>2</sub> + 4<i>x</i><sub>3</sub> + 5<i>x</i><sub>4</sub> = <i>k</i> has solutions only for one <i>k</i>. For that <i>k</i>, how many free variables are there?",
    "choices": [
      "<i>k</i> = 3, with 1 free variable",
      "<i>k</i> = 2, with 2 free variables",
      "<i>k</i> = 3, with 2 free variables",
      "<i>k</i> = 3, with 3 free variables"
    ],
    "answer": 2,
    "explain": "Row 1 plus row 2 of the coefficients is (2, 3, 4, 5), the third row, so after reduction the last row is (0, 0, 0, 0 : <i>k</i> − 3). It is consistent only for <i>k</i> = 3. Then <i>r</i>(<i>A</i>) = <i>r</i>(<i>A</i>:<i>B</i>) = 2, so there are 4 − 2 = 2 free variables, not 4 − 3 = 1."
  }
]
});
