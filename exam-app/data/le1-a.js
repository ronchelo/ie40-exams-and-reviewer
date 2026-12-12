(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "le1-a",
  unit: "LE 1",
  set: "A",
  title: "LE 1 Set A",
  lectures: [1, 2, 3, 4, 5, 6, 7],
  blurb: "Matrices, row reduction, inverses, LU, determinants, Cramer's rule and rank.",
  questions: [
    {
      "id": "le1a-01",
      "lecture": 1,
      "topic": "Size of a product",
      "kind": "concept",
      "q": "<i>A</i> is 3×2 and <i>B</i> is 2×3. Which statement is correct?",
      "choices": [
        "<i>AB</i> is 2×2 and <i>BA</i> is 3×3",
        "<i>AB</i> is 3×3 and <i>BA</i> is 2×2",
        "<i>AB</i> is 3×3, but <i>BA</i> is not defined",
        "<i>AB</i> and <i>BA</i> are both 3×2"
      ],
      "answer": 1,
      "explain": "The inner sizes match in both orders (2 and 2, then 3 and 3). <i>AB</i> takes the outer sizes 3×3 and <i>BA</i> takes 2×2, so <i>AB</i> ≠ <i>BA</i> here simply because the sizes differ."
    },
    {
      "id": "le1a-02",
      "lecture": 1,
      "topic": "Scalar multiple and sum",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:1,2;3,4}} and <i>B</i> = {{m:0,1;−1,2}}. Find 2<i>A</i> − <i>B</i>.",
      "choices": [
        "{{m:2,5;5,10}}",
        "{{m:2,3;7,6}}",
        "{{m:1,0;5,0}}",
        "{{m:2,5;5,6}}"
      ],
      "answer": 1,
      "explain": "Double every entry of <i>A</i> to get {{m:2,4;6,8}}, then subtract <i>B</i> entry by entry. Adding <i>B</i>, subtracting 2<i>B</i> from <i>A</i>, or subtracting <i>B</i><sup>T</sup> gives the other matrices."
    },
    {
      "id": "le1a-03",
      "lecture": 1,
      "topic": "Matrix multiplication",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:1,2,0;3,−1,4}} and <i>B</i> = {{m:2,1;0,3;−1,2}}. What is the (2,1) entry of <i>AB</i>?",
      "choices": [
        "10",
        "8",
        "7",
        "2"
      ],
      "answer": 3,
      "explain": "The (2,1) entry is row 2 of <i>A</i> times column 1 of <i>B</i>: 3·2 + (−1)·0 + 4·(−1) = 2. The entries 8 and 7 are the (2,2) and (1,2) entries of <i>AB</i>."
    },
    {
      "id": "le1a-04",
      "lecture": 1,
      "topic": "Transpose and product rules",
      "kind": "concept",
      "q": "<i>A</i>, <i>B</i> and <i>C</i> are square matrices of the same size. Which statement is true in general?",
      "choices": [
        "(<i>AB</i>)<sup>T</sup> = <i>A</i><sup>T</sup><i>B</i><sup>T</sup>",
        "(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup>",
        "<i>AB</i> = <i>BA</i>",
        "If <i>AB</i> = <i>AC</i> and <i>A</i> ≠ <i>O</i>, then <i>B</i> = <i>C</i>"
      ],
      "answer": 1,
      "explain": "A transpose reverses the order of a product. Matrix multiplication is not commutative, and there is no cancellation law, because <i>A</i>(<i>B</i> − <i>C</i>) = <i>O</i> can happen with <i>A</i> ≠ <i>O</i> and <i>B</i> ≠ <i>C</i>."
    },
    {
      "id": "le1a-05",
      "lecture": 1,
      "topic": "Skew-symmetric matrices",
      "kind": "concept",
      "q": "The matrix {{m:0,2,<i>x</i>;<i>y</i>,0,−3;4,<i>z</i>,0}} is skew-symmetric. What is <i>x</i> + <i>y</i> + <i>z</i>?",
      "choices": [
        "3",
        "−9",
        "5",
        "−3"
      ],
      "answer": 3,
      "explain": "Skew-symmetric means <i>A</i><sup>T</sup> = −<i>A</i>, so <i>a<sub>ji</sub></i> = −<i>a<sub>ij</sub></i>. Then <i>y</i> = −2, <i>x</i> = −4 (because −<i>x</i> = 4) and <i>z</i> = 3, which add up to −3."
    },
    {
      "id": "le1a-06",
      "lecture": 1,
      "topic": "Elementary row operations",
      "kind": "concept",
      "q": "Which of these is NOT an elementary row operation?",
      "choices": [
        "Multiply row 2 by 0",
        "Swap rows 1 and 3",
        "Replace <i>R</i><sub>2</sub> by <i>R</i><sub>2</sub> − 3<i>R</i><sub>1</sub>",
        "Multiply row 1 by −1/2"
      ],
      "answer": 0,
      "explain": "A row may only be multiplied by a nonzero scalar. Multiplying by 0 destroys the row and cannot be undone, so it would change the solution set of the system."
    },
    {
      "id": "le1a-07",
      "lecture": 2,
      "topic": "Identifying RREF",
      "kind": "concept",
      "q": "Which matrix is in reduced row-echelon form (RREF)?",
      "choices": [
        "{{m:1,2,0;0,1,3}}",
        "{{m:1,0,2;0,1,3}}",
        "{{m:1,0,2;0,0,1}}",
        "{{m:0,1,2;1,0,3}}"
      ],
      "answer": 1,
      "explain": "Every pivot is 1, pivots step to the right, and each pivot column has zeros above and below it. The matrix with a 2 above the second pivot is only in REF, the one with a 2 above a pivot in column 3 is also not reduced, and the last one is not even in REF."
    },
    {
      "id": "le1a-08",
      "lecture": 2,
      "topic": "Gaussian elimination",
      "kind": "compute",
      "q": "Use GEM (reduce to REF, then back substitute) to solve<br><i>x</i> + 2<i>y</i> − <i>z</i> = 2<br>2<i>x</i> + 3<i>y</i> + <i>z</i> = 11<br><i>x</i> − <i>y</i> + 2<i>z</i> = 5",
      "choices": [
        "(1, 2, 3)",
        "(2, 1, 3)",
        "(1, 3, 2)",
        "(3, 2, 1)"
      ],
      "answer": 0,
      "explain": "Eliminating <i>x</i> gives −<i>y</i> + 3<i>z</i> = 7 and −3<i>y</i> + 3<i>z</i> = 3. Eliminating <i>y</i> from the last row gives −6<i>z</i> = −18, so <i>z</i> = 3. Back substitution then gives <i>y</i> = 2 and <i>x</i> = 1. Check in the first equation: 1 + 4 − 3 = 2."
    },
    {
      "id": "le1a-09",
      "lecture": 2,
      "topic": "Why EROs are allowed",
      "kind": "concept",
      "q": "Why can we solve the reduced system instead of the original one when we use elementary row operations?",
      "choices": [
        "EROs never change the determinant of the coefficient matrix",
        "Each ERO can be undone, so the new system has exactly the same solutions as the original",
        "EROs leave the coefficient matrix unchanged and only alter the right-hand side",
        "EROs make every system have a unique solution"
      ],
      "answer": 1,
      "explain": "Each ERO is reversible, so a vector satisfies the old system exactly when it satisfies the new one. EROs do change the matrix (and may change its determinant), but not the solution set."
    },
    {
      "id": "le1a-10",
      "lecture": 2,
      "topic": "Gauss-Jordan reduction",
      "kind": "compute",
      "q": "Use GJRM to reduce {{m:1,2,3;2,4,7}}. What is its RREF?",
      "choices": [
        "{{m:1,2,0;0,0,1}}",
        "{{m:1,2,3;0,0,1}}",
        "{{m:1,0,0;0,0,1}}",
        "{{m:1,2,0;0,0,0}}"
      ],
      "answer": 0,
      "explain": "<i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> gives {{m:1,2,3;0,0,1}}, which is only REF. Then <i>R</i><sub>1</sub> − 3<i>R</i><sub>2</sub> clears the 3 above the pivot in column 3 and gives {{m:1,2,0;0,0,1}}."
    },
    {
      "id": "le1a-11",
      "lecture": 3,
      "topic": "Inverse of a matrix",
      "kind": "compute",
      "q": "Find the inverse of <i>A</i> = {{m:2,1;5,3}}.",
      "choices": [
        "{{m:3,1;5,2}}",
        "{{m:2,−1;−5,3}}",
        "{{m:−3,1;5,−2}}",
        "{{m:3,−1;−5,2}}"
      ],
      "answer": 3,
      "explain": "Here |<i>A</i>| = 6 − 5 = 1, so <i>A</i><sup>−1</sup> is {{m:3,−1;−5,2}}: swap the diagonal entries and negate the others. Row reducing [<i>A</i>:<i>I</i>] to [<i>I</i>:<i>A</i><sup>−1</sup>] gives the same matrix."
    },
    {
      "id": "le1a-12",
      "lecture": 3,
      "topic": "When an inverse exists",
      "kind": "concept",
      "q": "Which condition shows that a square matrix <i>A</i> is NOT invertible?",
      "choices": [
        "<i>A</i> has a zero entry",
        "<i>A</i> is not symmetric",
        "There is a nonzero vector <b>x</b> with <i>A</i><b>x</b> = <b>0</b>",
        "<i>A</i> is lower triangular"
      ],
      "answer": 2,
      "explain": "If <i>A</i><sup>−1</sup> existed, multiplying <i>A</i><b>x</b> = <b>0</b> by it would force <b>x</b> = <b>0</b>. Zero entries, lack of symmetry or being triangular do not by themselves decide invertibility."
    },
    {
      "id": "le1a-13",
      "lecture": 3,
      "topic": "Inverse of products and transposes",
      "kind": "concept",
      "q": "<i>A</i> and <i>B</i> are invertible matrices of the same size. Which expression equals (<i>A</i><sup>T</sup><i>B</i>)<sup>−1</sup>?",
      "choices": [
        "(<i>A</i><sup>−1</sup>)<sup>T</sup><i>B</i><sup>−1</sup>",
        "<i>A</i><sup>−1</sup><i>B</i><sup>−1</sup>",
        "<i>B</i><sup>−1</sup>(<i>A</i><sup>−1</sup>)<sup>T</sup>",
        "<i>A</i><sup>T</sup><i>B</i><sup>−1</sup>"
      ],
      "answer": 2,
      "explain": "The inverse of a product reverses the order: (<i>A</i><sup>T</sup><i>B</i>)<sup>−1</sup> = <i>B</i><sup>−1</sup>(<i>A</i><sup>T</sup>)<sup>−1</sup>, and (<i>A</i><sup>T</sup>)<sup>−1</sup> = (<i>A</i><sup>−1</sup>)<sup>T</sup>."
    },
    {
      "id": "le1a-14",
      "lecture": 3,
      "topic": "LU decomposition",
      "kind": "compute",
      "q": "Decompose <i>A</i> = {{m:2,2,4;4,5,9;−2,−1,3}} as <i>LU</i> with every diagonal entry of <i>U</i> equal to 1. What is <i>l</i><sub>33</sub>?",
      "choices": [
        "7",
        "2",
        "6",
        "−2"
      ],
      "answer": 2,
      "explain": "First column of <i>L</i>: 2, 4, −2. Then <i>u</i><sub>12</sub> = 1, <i>u</i><sub>13</sub> = 2, <i>l</i><sub>22</sub> = 5 − 4·1 = 1, <i>l</i><sub>32</sub> = −1 − (−2)(1) = 1, <i>u</i><sub>23</sub> = (9 − 4·2)/1 = 1. Finally <i>l</i><sub>33</sub> = 3 − (−2)(2) − (1)(1) = 6."
    },
    {
      "id": "le1a-15",
      "lecture": 4,
      "topic": "Solving with LU",
      "kind": "compute",
      "q": "<i>A</i> = <i>LU</i> with <i>L</i> = {{m:2,0;1,3}} and <i>U</i> = {{m:1,2;0,1}}. Solve <i>A</i><b>x</b> = <b>b</b> for <b>b</b> = {{m:4;11}}.",
      "choices": [
        "{{m:2;3}}",
        "{{m:−18;11}}",
        "{{m:8;3}}",
        "{{m:−4;3}}"
      ],
      "answer": 3,
      "explain": "Forward substitution on <i>L</i><b>y</b> = <b>b</b>: <i>y</i><sub>1</sub> = 2, <i>y</i><sub>2</sub> = (11 − 2)/3 = 3. Back substitution on <i>U</i><b>x</b> = <b>y</b>: <i>x</i><sub>2</sub> = 3, <i>x</i><sub>1</sub> = 2 − 2·3 = −4."
    },
    {
      "id": "le1a-16",
      "lecture": 4,
      "topic": "Sarrus determinant",
      "kind": "compute",
      "q": "Evaluate the determinant {{d:2,1,3;0,−1,4;1,2,0}} with Sarrus' rule.",
      "choices": [
        "−9",
        "9",
        "17",
        "4"
      ],
      "answer": 0,
      "explain": "Down-right diagonals: 2(−1)(0) + 1·4·1 + 3·0·2 = 4. Up-right diagonals: 3(−1)(1) + 2·4·2 + 1·0·0 = 13. The determinant is 4 − 13 = −9. Adding the two sums gives the tempting 17."
    },
    {
      "id": "le1a-17",
      "lecture": 4,
      "topic": "Cramer's rule",
      "kind": "compute",
      "q": "Use Cramer's rule to find <i>y</i> in<br>2<i>x</i> + <i>y</i> + <i>z</i> = 7<br><i>x</i> + 3<i>y</i> − <i>z</i> = 4<br><i>x</i> − <i>y</i> + 2<i>z</i> = 5",
      "choices": [
        "1/2",
        "6",
        "3",
        "2"
      ],
      "answer": 3,
      "explain": "|<i>A</i>| = 3. Replacing column 2 by the right-hand side gives |<i>A<sub>y</sub></i>| = 6, so <i>y</i> = |<i>A<sub>y</sub></i>|/|<i>A</i>| = 6/3 = 2. Dividing the other way round gives 1/2; forgetting to divide gives 6."
    },
    {
      "id": "le1a-18",
      "lecture": 5,
      "topic": "Permutation definition",
      "kind": "concept",
      "q": "How many terms (products of entries) are added in the permutation definition of the determinant of a 4×4 matrix?",
      "choices": [
        "16",
        "12",
        "24",
        "8"
      ],
      "answer": 2,
      "explain": "Each term picks one entry from every row and every column, which corresponds to a permutation of the columns. There are 4! = 24 permutations, so 24 terms, not 4² = 16."
    },
    {
      "id": "le1a-19",
      "lecture": 5,
      "topic": "Inversions and sign",
      "kind": "concept",
      "q": "Which permutation of (1, 2, 3, 4) is even?",
      "choices": [
        "(4, 1, 3, 2)",
        "(2, 4, 1, 3)",
        "(1, 4, 3, 2)",
        "(2, 1, 3, 4)"
      ],
      "answer": 0,
      "explain": "Count inversions (pairs out of order). (4, 1, 3, 2) has 4 of them: (4,1), (4,3), (4,2), (3,2). An even number of inversions means sign +1. The other three have 3, 3 and 1 inversions, so they are odd."
    },
    {
      "id": "le1a-20",
      "lecture": 5,
      "topic": "Minors and cofactors",
      "kind": "compute",
      "q": "For <i>A</i> = {{m:1,2,3;4,5,6;7,8,10}}, find the cofactor <i>C</i><sub>23</sub>.",
      "choices": [
        "−6",
        "6",
        "−3",
        "3"
      ],
      "answer": 1,
      "explain": "The minor <i>M</i><sub>23</sub> comes from deleting row 2 and column 3: {{d:1,2;7,8}} = 8 − 14 = −6. The cofactor is (−1)<sup>2+3</sup>(−6) = 6. Leaving out the sign gives −6."
    },
    {
      "id": "le1a-21",
      "lecture": 5,
      "topic": "Cofactor expansion",
      "kind": "compute",
      "q": "Evaluate {{d:1,0,2,0;0,3,0,0;4,0,1,5;0,2,0,1}} by cofactor expansion along a convenient row or column.",
      "choices": [
        "21",
        "−7",
        "−21",
        "7"
      ],
      "answer": 2,
      "explain": "Row 2 has a single nonzero entry, 3 in position (2,2) with sign +. So the determinant is 3·{{d:1,2,0;4,1,5;0,0,1}}. Expanding that along its last row gives 1·(1 − 8) = −7, so the answer is 3·(−7) = −21."
    },
    {
      "id": "le1a-22",
      "lecture": 6,
      "topic": "Effect of EROs on the determinant",
      "kind": "compute",
      "q": "|<i>A</i>| = 5. Matrix <i>B</i> is formed by multiplying row 2 of <i>A</i> by 3, <i>C</i> by swapping rows 1 and 3 of <i>B</i>, and <i>D</i> by replacing <i>R</i><sub>1</sub> of <i>C</i> with <i>R</i><sub>1</sub> − 2<i>R</i><sub>2</sub>. What is |<i>D</i>|?",
      "choices": [
        "15",
        "−5",
        "30",
        "−15"
      ],
      "answer": 3,
      "explain": "Scaling a row by 3 multiplies the determinant by 3, a swap multiplies it by −1, and adding a multiple of one row to another changes nothing. So |<i>D</i>| = 5·3·(−1) = −15."
    },
    {
      "id": "le1a-23",
      "lecture": 6,
      "topic": "Determinant rules",
      "kind": "compute",
      "q": "<i>A</i> and <i>B</i> are 3×3 matrices with |<i>A</i>| = 2 and |<i>B</i>| = −3. Find |−2<i>AB</i><sup>T</sup>|.",
      "choices": [
        "12",
        "−48",
        "6",
        "48"
      ],
      "answer": 3,
      "explain": "For a 3×3 matrix |<i>kM</i>| = <i>k</i><sup>3</sup>|<i>M</i>|, so |−2<i>AB</i><sup>T</sup>| = (−2)<sup>3</sup>|<i>A</i>||<i>B</i><sup>T</sup>| = (−8)(2)(−3) = 48, using |<i>B</i><sup>T</sup>| = |<i>B</i>|. Using −2 instead of (−2)<sup>3</sup> gives 12."
    },
    {
      "id": "le1a-24",
      "lecture": 6,
      "topic": "Proportional rows",
      "kind": "concept",
      "q": "Which determinant is equal to 0 without computing it?",
      "choices": [
        "{{d:1,2,3;2,4,7;0,1,5}}",
        "{{d:1,2,3;2,4,6;0,1,5}}",
        "{{d:2,0,1;0,3,0;1,0,2}}",
        "{{d:1,2,3;0,1,4;5,6,0}}"
      ],
      "answer": 1,
      "explain": "In the correct one, row 2 is 2 times row 1, so the determinant is 0. In the others no row is a multiple of another, and the determinants are nonzero (−1, 9 and 1)."
    },
    {
      "id": "le1a-25",
      "lecture": 6,
      "topic": "Singular matrices and k",
      "kind": "compute",
      "q": "For which values of <i>k</i> is {{m:<i>k</i>,2;3,<i>k</i> + 1}} singular?",
      "choices": [
        "<i>k</i> = −2 or <i>k</i> = 3",
        "<i>k</i> = 1 or <i>k</i> = −6",
        "<i>k</i> = 2 or <i>k</i> = −3",
        "<i>k</i> = 6 or <i>k</i> = −1"
      ],
      "answer": 2,
      "explain": "Singular means the determinant is 0: <i>k</i>(<i>k</i> + 1) − 6 = <i>k</i><sup>2</sup> + <i>k</i> − 6 = (<i>k</i> − 2)(<i>k</i> + 3) = 0, so <i>k</i> = 2 or <i>k</i> = −3."
    },
    {
      "id": "le1a-26",
      "lecture": 7,
      "topic": "Rank of a matrix",
      "kind": "compute",
      "q": "Find the rank of <i>A</i> = {{m:1,2,0,1;2,4,1,3;3,6,1,4}}.",
      "choices": [
        "3",
        "2",
        "1",
        "4"
      ],
      "answer": 1,
      "explain": "<i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> = (0, 0, 1, 1) and <i>R</i><sub>3</sub> − 3<i>R</i><sub>1</sub> = (0, 0, 1, 1). The two new rows are equal, so after one more step the REF has 2 nonzero rows: <i>r</i>(<i>A</i>) = 2."
    },
    {
      "id": "le1a-27",
      "lecture": 7,
      "topic": "No solution and k",
      "kind": "compute",
      "q": "For which value of <i>k</i> does the system with <i>A</i>:<i>B</i> = {{a:1,1,1|1;1,2,3|2;2,3,<i>k</i>|5}} have no solution?",
      "choices": [
        "<i>k</i> = 4",
        "<i>k</i> ≠ 4",
        "<i>k</i> = 2",
        "<i>k</i> = 3"
      ],
      "answer": 0,
      "explain": "Row reduction leaves the last row as (0, 0, <i>k</i> − 4 : 2). For <i>k</i> = 4 this reads 0 = 2, so <i>r</i>(<i>A</i>) = 2 < <i>r</i>(<i>A</i>:<i>B</i>) = 3 and there is no solution. For every other <i>k</i> the solution is unique."
    },
    {
      "id": "le1a-28",
      "lecture": 7,
      "topic": "Types of solutions",
      "kind": "concept",
      "q": "A system <i>A</i><b>x</b> = <b>b</b> has 4 unknowns, and <i>r</i>(<i>A</i>) = <i>r</i>(<i>A</i>:<i>B</i>) = 2. What can we say?",
      "choices": [
        "Infinitely many solutions, with 2 free variables",
        "A unique solution",
        "No solution",
        "Infinitely many solutions, with 4 free variables"
      ],
      "answer": 0,
      "explain": "Equal ranks mean the system is consistent. Since the rank 2 is less than the number of unknowns 4, there are 4 − 2 = 2 free variables and infinitely many solutions."
    },
    {
      "id": "le1a-29",
      "lecture": 7,
      "topic": "Infinitely many solutions and k",
      "kind": "compute",
      "q": "For which value of <i>k</i> does {{a:1,2|3;2,4|<i>k</i>}} have infinitely many solutions?",
      "choices": [
        "<i>k</i> = 6",
        "<i>k</i> = 3",
        "<i>k</i> = 4",
        "<i>k</i> = 12"
      ],
      "answer": 0,
      "explain": "Row 2 − 2·Row 1 = (0, 0 : <i>k</i> − 6). If <i>k</i> = 6 this row vanishes, so <i>r</i>(<i>A</i>) = <i>r</i>(<i>A</i>:<i>B</i>) = 1 < 2 unknowns and there are infinitely many solutions. Otherwise there is no solution."
    },
    {
      "id": "le1a-30",
      "lecture": 7,
      "topic": "Rank by row reduction",
      "kind": "concept",
      "q": "A 3×3 matrix is reduced by EROs to {{m:1,2,1;0,1,2;0,0,0}}. Which statement is correct?",
      "choices": [
        "The original matrix has rank 3 and is invertible",
        "The original matrix has rank 2 and is invertible",
        "The original matrix has rank 2 and is not invertible",
        "The rank of the original matrix cannot be found from the REF"
      ],
      "answer": 2,
      "explain": "EROs do not change the rank, and the rank of a REF is its number of nonzero rows, here 2. A 3×3 matrix of rank less than 3 is singular."
    }
  ]
});
