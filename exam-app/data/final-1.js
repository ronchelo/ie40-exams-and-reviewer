(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "final-1",
  unit: "Final",
  set: "1",
  title: "Final exam 1",
  lectures: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  blurb: "Mixed mock final: 15 questions each from matrices, vector spaces and eigenvalues, and differential equations.",
  questions: [
    {
      "id": "final1-01",
      "lecture": 1,
      "topic": "Matrix products and powers",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:2,1;0,3}}. Compute <i>A</i><sup>2</sup> − 3<i>A</i> + 2<i>I</i>.",
      "choices": [
        "{{m:0,2;0,2}}",
        "{{m:−2,2;0,0}}",
        "{{m:0,−2;0,2}}",
        "{{m:0,4;2,2}}"
      ],
      "answer": 0,
      "explain": "<i>A</i><sup>2</sup> = {{m:4,5;0,9}} (a matrix product, not squaring each entry), so <i>A</i><sup>2</sup> − 3<i>A</i> = {{m:−2,2;0,0}}. Adding 2<i>I</i> puts 2 on the diagonal only."
    },
    {
      "id": "final1-02",
      "lecture": 1,
      "topic": "Rules for products and transposes",
      "kind": "concept",
      "q": "<i>A</i> and <i>B</i> are <i>n</i>×<i>n</i> matrices. Which statement is true in general?",
      "choices": [
        "(<i>AB</i>)<sup>T</sup> = <i>A</i><sup>T</sup><i>B</i><sup>T</sup>",
        "<i>AB</i> = <i>BA</i>",
        "(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup>",
        "If <i>AB</i> = <i>O</i>, then <i>A</i> = <i>O</i> or <i>B</i> = <i>O</i>"
      ],
      "answer": 2,
      "explain": "The transpose of a product reverses the order. Matrix multiplication is not commutative, and <i>AB</i> = <i>O</i> can happen with both factors nonzero, e.g. {{m:1,0;0,0}}{{m:0,0;0,1}} = <i>O</i>."
    },
    {
      "id": "final1-03",
      "lecture": 2,
      "topic": "Gaussian elimination",
      "kind": "compute",
      "q": "Solve by GEM: <i>x</i> + <i>y</i> + <i>z</i> = 4, 2<i>x</i> − <i>y</i> + <i>z</i> = 8, <i>x</i> + 3<i>y</i> − <i>z</i> = −4. What is <i>z</i>?",
      "choices": [
        "−3",
        "3",
        "1",
        "5"
      ],
      "answer": 1,
      "explain": "<i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> gives −3<i>y</i> − <i>z</i> = 0 and <i>R</i><sub>3</sub> − <i>R</i><sub>1</sub> gives 2<i>y</i> − 2<i>z</i> = −8. Then <i>z</i> = −3<i>y</i> and <i>y</i> + 3<i>y</i> = −4, so <i>y</i> = −1 and <i>z</i> = 3 (and <i>x</i> = 2)."
    },
    {
      "id": "final1-04",
      "lecture": 2,
      "topic": "REF and RREF",
      "kind": "concept",
      "q": "Which of these matrices is in reduced row echelon form (RREF)?",
      "choices": [
        "{{m:1,0,2,0;0,1,3,0;0,0,0,1}}",
        "{{m:1,2,0,0;0,1,0,3;0,0,0,1}}",
        "{{m:1,0,3,0;0,2,1,0;0,0,0,0}}",
        "{{m:0,1,0,0;1,0,0,2;0,0,0,1}}"
      ],
      "answer": 0,
      "explain": "In RREF every pivot is 1, pivots step to the right going down, and each pivot column has zeros above and below the pivot. One alternative has a 2 above a pivot, one has a pivot equal to 2, and one has pivots that do not step right."
    },
    {
      "id": "final1-05",
      "lecture": 3,
      "topic": "Finding an inverse",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:1,2,1;0,1,3;0,0,1}}. What is the entry in row 1, column 3 of <i>A</i><sup>−1</sup>?",
      "choices": [
        "−5",
        "1",
        "5",
        "7"
      ],
      "answer": 2,
      "explain": "Row reduce [<i>A</i>|<i>I</i>]: clearing column 3 gives <i>R</i><sub>2</sub> − 3<i>R</i><sub>3</sub> and <i>R</i><sub>1</sub> − <i>R</i><sub>3</sub>, then <i>R</i><sub>1</sub> − 2<i>R</i><sub>2</sub> leaves 5 in the top right of the inverse: {{m:1,−2,5;0,1,−3;0,0,1}}."
    },
    {
      "id": "final1-06",
      "lecture": 3,
      "topic": "When an inverse exists",
      "kind": "concept",
      "q": "<i>A</i> is a 3×3 matrix. Which condition guarantees that <i>A</i><sup>−1</sup> exists?",
      "choices": [
        "<i>A</i><b>x</b> = <b>b</b> has a solution for one particular <b>b</b>",
        "<i>A</i> has no zero entries",
        "<i>A</i> is symmetric",
        "<i>A</i><b>x</b> = <b>0</b> has only the solution <b>x</b> = <b>0</b>"
      ],
      "answer": 3,
      "explain": "A square matrix is invertible exactly when <i>A</i><b>x</b> = <b>0</b> forces <b>x</b> = <b>0</b> (full rank). Every matrix solves <i>A</i><b>x</b> = <b>0</b> for <b>b</b> = <b>0</b>, and a symmetric or all-nonzero matrix can still be singular."
    },
    {
      "id": "final1-07",
      "lecture": 3,
      "topic": "Solving with the inverse",
      "kind": "compute",
      "q": "Use <i>A</i><sup>−1</sup> to solve <i>A</i><b>x</b> = <b>b</b> for <i>A</i> = {{m:2,1;5,3}}, <b>b</b> = {{m:1;4}}.",
      "choices": [
        "{{m:7;13}}",
        "{{m:−16;6}}",
        "{{m:−2;7}}",
        "{{m:−1;3}}"
      ],
      "answer": 3,
      "explain": "|<i>A</i>| = 1, so <i>A</i><sup>−1</sup> = {{m:3,−1;−5,2}} (swap the diagonal, negate the off-diagonal). Then <b>x</b> = <i>A</i><sup>−1</sup><b>b</b> = {{m:−1;3}}."
    },
    {
      "id": "final1-08",
      "lecture": 4,
      "topic": "Solving with LU",
      "kind": "compute",
      "q": "<i>A</i> = <i>LU</i> with <i>L</i> = {{m:2,0,0;1,3,0;4,−1,2}} and <i>U</i> = {{m:1,2,0;0,1,1;0,0,1}}. Solve <i>A</i><b>x</b> = {{m:2;7;8}}.",
      "choices": [
        "{{m:4;−1;8}}",
        "{{m:3;−1;3}}",
        "{{m:1;2;2}}",
        "{{m:−9;5;3}}"
      ],
      "answer": 1,
      "explain": "Forward substitution on <i>L</i><b>y</b> = <b>b</b> gives <b>y</b> = (1, 2, 3). Back substitution on <i>U</i><b>x</b> = <b>y</b> gives <i>x</i><sub>3</sub> = 3, <i>x</i><sub>2</sub> = 2 − 3 = −1, <i>x</i><sub>1</sub> = 1 + 2 = 3."
    },
    {
      "id": "final1-09",
      "lecture": 4,
      "topic": "Sarrus and invertibility",
      "kind": "compute",
      "q": "Use Sarrus' rule on <i>A</i> = {{m:2,1,3;0,1,−1;1,0,2}}. Which conclusion is correct?",
      "choices": [
        "|<i>A</i>| = 0, so <i>A</i> is not invertible",
        "|<i>A</i>| = 3, so <i>A</i> is invertible",
        "|<i>A</i>| = 6, so <i>A</i> is invertible",
        "|<i>A</i>| = 0, so <i>A</i> is invertible"
      ],
      "answer": 0,
      "explain": "The three down-diagonals give 4 − 1 + 0 = 3 and the three up-diagonals give 3 + 0 + 0 = 3, so |<i>A</i>| = 3 − 3 = 0. A zero determinant means <i>A</i> is singular."
    },
    {
      "id": "final1-10",
      "lecture": 5,
      "topic": "Permutations and sign",
      "kind": "concept",
      "q": "In the permutation definition of a 5×5 determinant, what sign goes with the term <i>a</i><sub>13</sub><i>a</i><sub>25</sub><i>a</i><sub>31</sub><i>a</i><sub>42</sub><i>a</i><sub>54</sub>?",
      "choices": [
        "Positive: the column indices 3, 5, 1, 2, 4 have 5 inversions",
        "Negative: the column indices 3, 5, 1, 2, 4 have 5 inversions",
        "Positive: the column indices 3, 5, 1, 2, 4 have 4 inversions",
        "Negative: the column indices 3, 5, 1, 2, 4 have 3 inversions"
      ],
      "answer": 1,
      "explain": "Count the pairs out of order in 3, 5, 1, 2, 4: (3,1), (3,2), (5,1), (5,2), (5,4), which is 5. An odd number of inversions gives sign (−1)<sup>5</sup> = −1."
    },
    {
      "id": "final1-11",
      "lecture": 5,
      "topic": "Cofactor expansion",
      "kind": "compute",
      "q": "Evaluate {{d:3,0,2;1,5,−1;2,0,4}} by expanding along the column that has the most zeros.",
      "choices": [
        "40",
        "−40",
        "8",
        "80"
      ],
      "answer": 0,
      "explain": "Column 2 has a single nonzero entry, 5 in position (2,2), whose cofactor sign is (+). So the determinant is 5·(3·4 − 2·2) = 5·8 = 40."
    },
    {
      "id": "final1-12",
      "lecture": 6,
      "topic": "Determinant rules",
      "kind": "compute",
      "q": "<i>A</i> is 3×3 with |<i>A</i>| = −2. Find |(<i>A</i><sup>T</sup>)<sup>2</sup>(2<i>A</i><sup>−1</sup>)|.",
      "choices": [
        "16",
        "−4",
        "−16",
        "−32"
      ],
      "answer": 2,
      "explain": "Use |<i>XY</i>| = |<i>X</i>||<i>Y</i>|, |<i>A</i><sup>T</sup>| = |<i>A</i>|, |<i>A</i><sup>−1</sup>| = 1/|<i>A</i>| and |2<i>M</i>| = 2<sup>3</sup>|<i>M</i>| for a 3×3. The result is (−2)<sup>2</sup>·8·(−1/2) = −16."
    },
    {
      "id": "final1-13",
      "lecture": 6,
      "topic": "Effect of row operations on |A|",
      "kind": "concept",
      "q": "|<i>A</i>| = 3. Matrix <i>B</i> is obtained from <i>A</i> by <i>R</i><sub>1</sub> ↔ <i>R</i><sub>3</sub>, then 4<i>R</i><sub>2</sub> → <i>R</i><sub>2</sub>, then <i>R</i><sub>3</sub> − 5<i>R</i><sub>1</sub> → <i>R</i><sub>3</sub>. What is |<i>B</i>|?",
      "choices": [
        "−12",
        "12",
        "60",
        "−3/4"
      ],
      "answer": 0,
      "explain": "A swap multiplies the determinant by −1, multiplying a row by 4 multiplies it by 4, and adding a multiple of one row to another changes nothing. So |<i>B</i>| = 3·(−1)·4 = −12."
    },
    {
      "id": "final1-14",
      "lecture": 7,
      "topic": "Types of solutions and rank",
      "kind": "compute",
      "q": "For which values of <i>k</i> does <i>x</i> + <i>y</i> + <i>z</i> = 2, <i>x</i> + 2<i>y</i> + 3<i>z</i> = 5, 2<i>x</i> + 3<i>y</i> + 4<i>z</i> = <i>k</i> have no solution?",
      "choices": [
        "<i>k</i> = 7",
        "<i>k</i> ≠ 7",
        "<i>k</i> ≠ 9",
        "every value of <i>k</i>"
      ],
      "answer": 1,
      "explain": "Row 3 of the coefficients equals row 1 plus row 2, so r(<i>A</i>) = 2. Elimination turns the last row into 0 0 0 | <i>k</i> − 7, so r(<i>A</i>:<i>B</i>) = 3 > r(<i>A</i>) unless <i>k</i> = 7 (then there are infinitely many solutions)."
    },
    {
      "id": "final1-15",
      "lecture": 7,
      "topic": "Rank and the number of solutions",
      "kind": "concept",
      "q": "A system has 4 equations in 5 unknowns with r(<i>A</i>) = r(<i>A</i>:<i>B</i>) = 3. What can be said about its solutions?",
      "choices": [
        "Infinitely many solutions, with 1 free parameter",
        "A unique solution",
        "No solution",
        "Infinitely many solutions, with 2 free parameters"
      ],
      "answer": 3,
      "explain": "The ranks are equal, so the system is consistent. Since r = 3 is less than <i>n</i> = 5, there are <i>n</i> − r = 2 free variables, hence infinitely many solutions with 2 parameters."
    },
    {
      "id": "final1-16",
      "lecture": 8,
      "topic": "Subspaces of R^3",
      "kind": "concept",
      "q": "Which of these is a subspace of ℝ<sup>3</sup>?",
      "choices": [
        "All (<i>x</i>, <i>y</i>, <i>z</i>) with <i>x</i> + <i>y</i> + <i>z</i> = 1",
        "All (<i>x</i>, <i>y</i>, <i>z</i>) with <i>x</i> ≥ 0, <i>y</i> ≥ 0, <i>z</i> ≥ 0",
        "All (<i>x</i>, <i>y</i>, <i>z</i>) with <i>xy</i> = 0",
        "All (<i>x</i>, <i>y</i>, <i>z</i>) with <i>x</i> − 2<i>y</i> + <i>z</i> = 0"
      ],
      "answer": 3,
      "explain": "<i>x</i> − 2<i>y</i> + <i>z</i> = 0 is a plane through the origin, closed under addition and scalar multiples. The plane <i>x</i> + <i>y</i> + <i>z</i> = 1 misses the zero vector, the positive octant fails for negative scalars, and <i>xy</i> = 0 is a union of two planes, not closed under addition."
    },
    {
      "id": "final1-17",
      "lecture": 8,
      "topic": "Column space and solvability",
      "kind": "compute",
      "q": "For <i>A</i> = {{m:1,2;0,1;1,3}}, the system <i>A</i><b>x</b> = {{m:3;1;<i>k</i>}} has a solution only for one value of <i>k</i>. Find it.",
      "choices": [
        "3",
        "4",
        "5",
        "1"
      ],
      "answer": 1,
      "explain": "<i>A</i><b>x</b> = <b>b</b> is solvable exactly when <b>b</b> ∈ C(<i>A</i>). Matching row 2 gives <i>x</i><sub>2</sub> = 1, row 1 gives <i>x</i><sub>1</sub> + 2 = 3 so <i>x</i><sub>1</sub> = 1, and then row 3 forces <i>k</i> = 1 + 3 = 4."
    },
    {
      "id": "final1-18",
      "lecture": 9,
      "topic": "Linear independence",
      "kind": "compute",
      "q": "For which value of <i>k</i> are <b>v</b><sub>1</sub> = (1, 1, 0), <b>v</b><sub>2</sub> = (0, 1, 1), <b>v</b><sub>3</sub> = (1, <i>k</i>, 2) linearly dependent?",
      "choices": [
        "<i>k</i> = 3",
        "<i>k</i> = 1",
        "<i>k</i> = 2",
        "<i>k</i> = −3"
      ],
      "answer": 0,
      "explain": "The vectors are dependent exactly when the matrix with these columns has determinant 0. Expanding gives {{d:1,0,1;1,1,<i>k</i>;0,1,2}} = 3 − <i>k</i>, which is 0 at <i>k</i> = 3 (indeed <b>v</b><sub>3</sub> = <b>v</b><sub>1</sub> + 2<b>v</b><sub>2</sub>)."
    },
    {
      "id": "final1-19",
      "lecture": 9,
      "topic": "Span, independence and size of a set",
      "kind": "concept",
      "q": "<i>A</i> is a 4×6 matrix with r(<i>A</i>) = 4. Which statement about its six columns is correct?",
      "choices": [
        "They span ℝ<sup>4</sup> and are linearly dependent",
        "They are linearly independent and span ℝ<sup>4</sup>",
        "They are linearly independent but do not span ℝ<sup>4</sup>",
        "They span ℝ<sup>6</sup>"
      ],
      "answer": 0,
      "explain": "A pivot in every row (r = <i>m</i> = 4) means the columns span ℝ<sup>4</sup>. Six vectors in ℝ<sup>4</sup> must be dependent (r = 4 < 6 columns), and the columns live in ℝ<sup>4</sup>, not ℝ<sup>6</sup>."
    },
    {
      "id": "final1-20",
      "lecture": 10,
      "topic": "Null space and free variables",
      "kind": "compute",
      "q": "<i>A</i> = {{m:1,2,0,1;0,0,1,3;1,2,1,4}}. Which vector belongs to N(<i>A</i>)?",
      "choices": [
        "{{m:1;0;−3;−1}}",
        "{{m:−1;0;3;1}}",
        "{{m:−1;0;−3;1}}",
        "{{m:−2;1;−3;1}}"
      ],
      "answer": 2,
      "explain": "Row 3 = row 1 + row 2, so r(<i>A</i>) = 2 with pivots in columns 1 and 3; <i>x</i><sub>2</sub> and <i>x</i><sub>4</sub> are free. Setting <i>x</i><sub>2</sub> = 0, <i>x</i><sub>4</sub> = 1 gives <i>x</i><sub>3</sub> = −3 and <i>x</i><sub>1</sub> = −1."
    },
    {
      "id": "final1-21",
      "lecture": 10,
      "topic": "Dimensions of the four subspaces",
      "kind": "concept",
      "q": "<i>A</i> is 5×7 with r(<i>A</i>) = 3. What are dim N(<i>A</i>) and dim N(<i>A</i><sup>T</sup>)?",
      "choices": [
        "dim N(<i>A</i>) = 2 and dim N(<i>A</i><sup>T</sup>) = 4",
        "dim N(<i>A</i>) = 3 and dim N(<i>A</i><sup>T</sup>) = 2",
        "dim N(<i>A</i>) = 4 and dim N(<i>A</i><sup>T</sup>) = 2",
        "dim N(<i>A</i>) = 7 and dim N(<i>A</i><sup>T</sup>) = 5"
      ],
      "answer": 2,
      "explain": "Rank–nullity: dim N(<i>A</i>) = <i>n</i> − r = 7 − 3 = 4 (inside ℝ<sup>7</sup>) and dim N(<i>A</i><sup>T</sup>) = <i>m</i> − r = 5 − 3 = 2 (inside ℝ<sup>5</sup>)."
    },
    {
      "id": "final1-22",
      "lecture": 11,
      "topic": "Least squares line",
      "kind": "compute",
      "q": "Find the least-squares line <i>ŷ</i> = <i>c</i> + <i>mx</i> through the points (−3, 2), (−1, 1), (1, 5), (3, 4).",
      "choices": [
        "<i>ŷ</i> = 3 − <i>x</i>/2",
        "<i>ŷ</i> = 3 + <i>x</i>/2",
        "<i>ŷ</i> = 1/2 + 3<i>x</i>",
        "<i>ŷ</i> = 3 + <i>x</i>/4"
      ],
      "answer": 1,
      "explain": "A<sup>T</sup>A = {{m:4,0;0,20}} and A<sup>T</sup><b>y</b> = {{m:12;10}}, so the normal equations give <i>c</i> = 12/4 = 3 and <i>m</i> = 10/20 = 1/2."
    },
    {
      "id": "final1-23",
      "lecture": 11,
      "topic": "Orthogonal complements",
      "kind": "concept",
      "q": "<i>A</i> is a 3×4 matrix. Inside ℝ<sup>4</sup>, which subspace is the orthogonal complement of N(<i>A</i>)?",
      "choices": [
        "C(<i>A</i>)",
        "N(<i>A</i><sup>T</sup>)",
        "{<b>0</b>} only",
        "C(<i>A</i><sup>T</sup>)"
      ],
      "answer": 3,
      "explain": "Every row of <i>A</i> is orthogonal to every solution of <i>A</i><b>x</b> = <b>0</b>, so N(<i>A</i>) ⊥ C(<i>A</i><sup>T</sup>), and together they fill ℝ<sup>4</sup>. C(<i>A</i>) and N(<i>A</i><sup>T</sup>) live in ℝ<sup>3</sup>, so they cannot be complements of a subspace of ℝ<sup>4</sup>."
    },
    {
      "id": "final1-24",
      "lecture": 11,
      "topic": "Vector orthogonal to a subspace",
      "kind": "compute",
      "q": "Let <i>W</i> = span{(1, 1, 0), (0, 1, 1)}. The vector <b>u</b> = (3, <i>k</i>, <i>m</i>) is orthogonal to every vector in <i>W</i>. What is <i>m</i> − <i>k</i>?",
      "choices": [
        "0",
        "−6",
        "6",
        "3"
      ],
      "answer": 2,
      "explain": "<b>u</b> must be orthogonal to both spanning vectors: 3 + <i>k</i> = 0 and <i>k</i> + <i>m</i> = 0. So <i>k</i> = −3, <i>m</i> = 3, and <i>m</i> − <i>k</i> = 6."
    },
    {
      "id": "final1-25",
      "lecture": 12,
      "topic": "Composition of transformations",
      "kind": "compute",
      "q": "A transformation of ℝ<sup>2</sup> first stretches horizontally by a factor of 2, then rotates 90° counterclockwise, then reflects in the <i>x</i>-axis. What is its matrix?",
      "choices": [
        "{{m:0,−1;−2,0}}",
        "{{m:0,2;1,0}}",
        "{{m:0,1;2,0}}",
        "{{m:0,−2;−1,0}}"
      ],
      "answer": 0,
      "explain": "The first transformation goes on the right: <i>A</i> = <i>FRS</i> with <i>S</i> = {{m:2,0;0,1}}, <i>R</i> = {{m:0,−1;1,0}}, <i>F</i> = {{m:1,0;0,−1}}. Then <i>RS</i> = {{m:0,−1;2,0}} and <i>F</i>(<i>RS</i>) = {{m:0,−1;−2,0}}."
    },
    {
      "id": "final1-26",
      "lecture": 12,
      "topic": "Testing linearity",
      "kind": "concept",
      "q": "Which transformation <i>T</i>: ℝ<sup>2</sup> → ℝ<sup>2</sup> is linear?",
      "choices": [
        "<i>T</i>(<i>x</i>, <i>y</i>) = (<i>x</i> + 1, 2<i>y</i>)",
        "<i>T</i>(<i>x</i>, <i>y</i>) = (2<i>x</i> − <i>y</i>, <i>x</i> + 3<i>y</i>)",
        "<i>T</i>(<i>x</i>, <i>y</i>) = (<i>xy</i>, <i>y</i>)",
        "<i>T</i>(<i>x</i>, <i>y</i>) = (|<i>x</i>|, <i>y</i>)"
      ],
      "answer": 1,
      "explain": "(2<i>x</i> − <i>y</i>, <i>x</i> + 3<i>y</i>) is given by the matrix {{m:2,−1;1,3}}, and every matrix map is linear. The others fail: (<i>x</i> + 1, 2<i>y</i>) sends <b>0</b> to (1, 0), and <i>xy</i> and |<i>x</i>| break homogeneity or additivity."
    },
    {
      "id": "final1-27",
      "lecture": 13,
      "topic": "AM and GM",
      "kind": "compute",
      "q": "For <i>A</i> = {{m:3,1,2;0,3,0;0,0,1}}, what are the algebraic and geometric multiplicities of λ = 3?",
      "choices": [
        "AM = 2, GM = 2",
        "AM = 1, GM = 1",
        "AM = 2, GM = 1",
        "AM = 3, GM = 1"
      ],
      "answer": 2,
      "explain": "|<i>A</i> − λ<i>I</i>| = (3 − λ)<sup>2</sup>(1 − λ), so λ = 3 has AM = 2. <i>A</i> − 3<i>I</i> has rank 2, so E<sub>3</sub> = N(<i>A</i> − 3<i>I</i>) has dimension 3 − 2 = 1, and GM = 1 < AM."
    },
    {
      "id": "final1-28",
      "lecture": 13,
      "topic": "Trace and determinant of eigenvalues",
      "kind": "concept",
      "q": "A 3×3 matrix has trace 6, determinant 0 and one eigenvalue equal to 4. What are the other two eigenvalues?",
      "choices": [
        "1 and 1",
        "0 and 6",
        "0 and 2",
        "2 and 4"
      ],
      "answer": 2,
      "explain": "The eigenvalues sum to the trace, so the other two add up to 6 − 4 = 2. Their product with 4 is |<i>A</i>| = 0, so one of them is 0, and the other is 2."
    },
    {
      "id": "final1-29",
      "lecture": 14,
      "topic": "Powers by diagonalization",
      "kind": "compute",
      "q": "<i>A</i> = {{m:1,2;0,3}} has eigenvalue 1 with eigenvector (1, 0) and eigenvalue 3 with eigenvector (1, 1). If <b>x</b><sub>0</sub> = {{m:3;1}} and <b>x</b><sub><i>k</i></sub> = <i>A</i><sup><i>k</i></sup><b>x</b><sub>0</sub>, find <b>x</b><sub>3</sub>.",
      "choices": [
        "{{m:11;9}}",
        "{{m:29;27}}",
        "{{m:55;27}}",
        "{{m:30;27}}"
      ],
      "answer": 1,
      "explain": "Write <b>x</b><sub>0</sub> = 2(1, 0) + 1(1, 1). Then <i>A</i><sup><i>k</i></sup><b>x</b><sub>0</sub> = 2·1<sup><i>k</i></sup>(1, 0) + 3<sup><i>k</i></sup>(1, 1) = (2 + 3<sup><i>k</i></sup>, 3<sup><i>k</i></sup>), which at <i>k</i> = 3 is (29, 27)."
    },
    {
      "id": "final1-30",
      "lecture": 14,
      "topic": "Not diagonalizable",
      "kind": "concept",
      "q": "Which matrix is NOT diagonalizable?",
      "choices": [
        "{{m:2,1;0,2}}",
        "{{m:2,0;0,2}}",
        "{{m:1,2;2,1}}",
        "{{m:3,0;1,5}}"
      ],
      "answer": 0,
      "explain": "<i>A</i> = {{m:2,1;0,2}} has the single eigenvalue 2 with AM = 2, but <i>A</i> − 2<i>I</i> has rank 1, so GM = 1 and there are only 1 independent eigenvector. The diagonal and symmetric matrices, and the one with distinct eigenvalues 3 and 5, are diagonalizable."
    },
    {
      "id": "final1-31",
      "lecture": 15,
      "topic": "Order, degree and linearity",
      "kind": "concept",
      "q": "Classify the DE <i>y</i>″ = (1 + (<i>y</i>′)<sup>2</sup>)<sup>3/2</sup>.",
      "choices": [
        "Order 2, degree 2, nonlinear",
        "Order 2, degree 3, nonlinear",
        "Order 2, degree 1, linear",
        "Order 3, degree 2, nonlinear"
      ],
      "answer": 0,
      "explain": "The highest derivative is <i>y</i>″, so the order is 2. To clear the fractional power, square both sides: (<i>y</i>″)<sup>2</sup> = (1 + (<i>y</i>′)<sup>2</sup>)<sup>3</sup>, so the degree is 2, and the DE is nonlinear."
    },
    {
      "id": "final1-32",
      "lecture": 15,
      "topic": "Variable separable IVP",
      "kind": "compute",
      "q": "Solve <i>x</i> <i>y</i>′ = <i>y</i><sup>2</sup> with <i>y</i>(1) = 1. What is <i>y</i>(√<i>e</i>)?",
      "choices": [
        "2/3",
        "2",
        "√<i>e</i>",
        "1/2"
      ],
      "answer": 1,
      "explain": "Separate: <i>y</i><sup>−2</sup> <i>dy</i> = <i>dx</i>/<i>x</i>, so −1/<i>y</i> = ln <i>x</i> + <i>C</i>. <i>y</i>(1) = 1 gives <i>C</i> = −1, so <i>y</i> = 1/(1 − ln <i>x</i>), and at <i>x</i> = √<i>e</i> this is 1/(1 − 1/2) = 2."
    },
    {
      "id": "final1-33",
      "lecture": 16,
      "topic": "FOLDE with initial condition",
      "kind": "compute",
      "q": "Solve <i>x</i> <i>y</i>′ − <i>y</i> = <i>x</i><sup>3</sup> for <i>x</i> > 0 with <i>y</i>(1) = 2. What is <i>y</i>(2)?",
      "choices": [
        "4",
        "1",
        "10",
        "7"
      ],
      "answer": 3,
      "explain": "In standard form <i>y</i>′ − <i>y</i>/<i>x</i> = <i>x</i><sup>2</sup>, Φ = <i>e</i><sup>−ln <i>x</i></sup> = 1/<i>x</i>, so <i>y</i>/<i>x</i> = <i>x</i><sup>2</sup>/2 + <i>C</i>. <i>y</i>(1) = 2 gives <i>C</i> = 3/2, so <i>y</i> = <i>x</i><sup>3</sup>/2 + 3<i>x</i>/2 and <i>y</i>(2) = 4 + 3 = 7."
    },
    {
      "id": "final1-34",
      "lecture": 16,
      "topic": "Testing for an exact DE",
      "kind": "concept",
      "q": "Which differential equation is exact?",
      "choices": [
        "(2<i>xy</i> + 3) <i>dx</i> + (<i>x</i><sup>2</sup> − 4<i>y</i>) <i>dy</i> = 0",
        "(2<i>xy</i> + 3) <i>dx</i> + (2<i>x</i><sup>2</sup> − 4<i>y</i>) <i>dy</i> = 0",
        "<i>y</i> <i>dx</i> − <i>x</i> <i>dy</i> = 0",
        "<i>y</i><sup>2</sup> <i>dx</i> + <i>x</i><sup>2</sup> <i>dy</i> = 0"
      ],
      "answer": 0,
      "explain": "Test <i>M</i><sub><i>y</i></sub> = <i>N</i><sub><i>x</i></sub>. Here both equal 2<i>x</i>. In the others they differ: 2<i>x</i> vs 4<i>x</i>, 1 vs −1, and 2<i>y</i> vs 2<i>x</i>."
    },
    {
      "id": "final1-35",
      "lecture": 17,
      "topic": "Integrating factor Φ(y)",
      "kind": "compute",
      "q": "Solve 2<i>xy</i> <i>dx</i> + 3<i>x</i><sup>2</sup> <i>dy</i> = 0 with <i>y</i>(1) = 2 using an integrating factor. What is <i>y</i>(8)?",
      "choices": [
        "1/4",
        "1",
        "1/8",
        "1/2"
      ],
      "answer": 3,
      "explain": "<i>M</i><sub><i>y</i></sub> = 2<i>x</i> and <i>N</i><sub><i>x</i></sub> = 6<i>x</i>, so −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = 2/<i>y</i> and Φ = <i>y</i><sup>2</sup>. The exact equation gives <i>x</i><sup>2</sup><i>y</i><sup>3</sup> = <i>C</i> = 8, so at <i>x</i> = 8: <i>y</i><sup>3</sup> = 8/64 = 1/8, so <i>y</i> = 1/2."
    },
    {
      "id": "final1-36",
      "lecture": 17,
      "topic": "Integrating factor Φ(x)",
      "kind": "concept",
      "q": "For a non-exact <i>M</i> <i>dx</i> + <i>N</i> <i>dy</i> = 0, (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = 3/<i>x</i>. Which integrating factor makes it exact?",
      "choices": [
        "Φ = <i>x</i><sup>−3</sup>",
        "Φ = <i>e</i><sup>3<i>x</i></sup>",
        "Φ = <i>x</i><sup>3</sup>",
        "Φ = 3 ln <i>x</i>"
      ],
      "answer": 2,
      "explain": "When (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = <i>g</i>(<i>x</i>), the integrating factor is Φ = <i>e</i><sup>∫<i>g</i> <i>dx</i></sup> = <i>e</i><sup>3 ln <i>x</i></sup> = <i>x</i><sup>3</sup>. The sign matters: Φ(<i>x</i>) uses +(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i>, while Φ(<i>y</i>) uses the negative of the quotient with <i>M</i>."
    },
    {
      "id": "final1-37",
      "lecture": 18,
      "topic": "Reducible SHODE",
      "kind": "compute",
      "q": "Solve <i>y</i>″ = 6<i>x</i> − 4 with <i>y</i>(0) = 2 and <i>y</i>′(0) = 1. What is <i>y</i>(2)?",
      "choices": [
        "2",
        "6",
        "0",
        "4"
      ],
      "answer": 3,
      "explain": "Integrate once: <i>y</i>′ = 3<i>x</i><sup>2</sup> − 4<i>x</i> + <i>C</i><sub>1</sub>, and <i>y</i>′(0) = 1 gives <i>C</i><sub>1</sub> = 1. Integrate again: <i>y</i> = <i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> + <i>x</i> + <i>C</i><sub>2</sub> with <i>C</i><sub>2</sub> = 2, so <i>y</i>(2) = 8 − 8 + 2 + 2 = 4."
    },
    {
      "id": "final1-38",
      "lecture": 18,
      "topic": "Modelling a stock with decay",
      "kind": "concept",
      "q": "An inventory follows <i>dI</i>/<i>dt</i> = 50 − <i>kI</i>, with <i>I</i> in units, <i>t</i> in weeks, <i>k</i> = 0.25 per week and <i>I</i>(0) = 400. What value does <i>I</i> approach in the long run?",
      "choices": [
        "400 units",
        "200 units",
        "50 units",
        "12.5 units"
      ],
      "answer": 1,
      "explain": "In the long run <i>dI</i>/<i>dt</i> → 0, so <i>I</i> → 50/<i>k</i> = 50/0.25 = 200. The solution <i>I</i> = 200 + 200<i>e</i><sup>−0.25<i>t</i></sup> decays from 400 toward 200."
    },
    {
      "id": "final1-39",
      "lecture": 19,
      "topic": "Repeated and complex roots",
      "kind": "compute",
      "q": "Find the general solution of <i>y</i><sup>(4)</sup> − 2<i>y</i>‴ + 5<i>y</i>″ − 8<i>y</i>′ + 4<i>y</i> = 0.",
      "choices": [
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)<i>e</i><sup><i>x</i></sup> + <i>C</i><sub>3</sub><i>e</i><sup>2<i>x</i></sup> + <i>C</i><sub>4</sub><i>e</i><sup>−2<i>x</i></sup>",
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)<i>e</i><sup><i>x</i></sup> + <i>C</i><sub>3</sub> cos 2<i>x</i> + <i>C</i><sub>4</sub> sin 2<i>x</i>",
        "<i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>x</i></sup> + <i>C</i><sub>2</sub> cos 2<i>x</i> + <i>C</i><sub>3</sub> sin 2<i>x</i>",
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)<i>e</i><sup>−<i>x</i></sup> + <i>C</i><sub>3</sub> cos 2<i>x</i> + <i>C</i><sub>4</sub> sin 2<i>x</i>"
      ],
      "answer": 1,
      "explain": "The auxiliary equation <i>m</i><sup>4</sup> − 2<i>m</i><sup>3</sup> + 5<i>m</i><sup>2</sup> − 8<i>m</i> + 4 = (<i>m</i> − 1)<sup>2</sup>(<i>m</i><sup>2</sup> + 4) = 0 has roots 1, 1, ±2<i>i</i>. The repeated root gives (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)<i>e</i><sup><i>x</i></sup> and ±2<i>i</i> gives cos 2<i>x</i> and sin 2<i>x</i>; four constants for a fourth-order DE."
    },
    {
      "id": "final1-40",
      "lecture": 19,
      "topic": "Auxiliary equation and eigenvalues",
      "kind": "concept",
      "q": "Writing <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = 0 as a first-order system in (<i>y</i>, <i>y</i>′) uses the matrix <i>A</i> = {{m:0,1;−2,3}}. What are the eigenvalues of <i>A</i>?",
      "choices": [
        "−1 and −2",
        "3 and 2",
        "−3 and 2",
        "1 and 2"
      ],
      "answer": 3,
      "explain": "|<i>A</i> − λ<i>I</i>| = λ(λ − 3) + 2 = λ<sup>2</sup> − 3λ + 2, the same polynomial as the auxiliary equation, so λ = 1, 2. This is why <i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>x</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>2<i>x</i></sup>; check: trace 3 and determinant 2."
    },
    {
      "id": "final1-41",
      "lecture": 20,
      "topic": "MUC with duplication",
      "kind": "compute",
      "q": "Find a particular solution of <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = 3<i>e</i><sup><i>x</i></sup>.",
      "choices": [
        "<i>y</i><sub><i>p</i></sub> = 3<i>xe</i><sup><i>x</i></sup>",
        "<i>y</i><sub><i>p</i></sub> = −3<i>e</i><sup><i>x</i></sup>",
        "<i>y</i><sub><i>p</i></sub> = −3<i>xe</i><sup><i>x</i></sup>",
        "<i>y</i><sub><i>p</i></sub> = −<i>xe</i><sup><i>x</i></sup>"
      ],
      "answer": 2,
      "explain": "The roots are 1 and 2, so <i>e</i><sup><i>x</i></sup> is already in <i>y</i><sub><i>c</i></sub> and the guess <i>Ae</i><sup><i>x</i></sup> must be multiplied by <i>x</i>: <i>y</i><sub><i>p</i></sub> = <i>Axe</i><sup><i>x</i></sup>. Substituting gives (2 + <i>x</i> − 3 − 3<i>x</i> + 2<i>x</i>)<i>Ae</i><sup><i>x</i></sup> = −<i>Ae</i><sup><i>x</i></sup> = 3<i>e</i><sup><i>x</i></sup>, so <i>A</i> = −3."
    },
    {
      "id": "final1-42",
      "lecture": 20,
      "topic": "Form of the trial solution",
      "kind": "concept",
      "q": "For (<i>D</i><sup>2</sup> + 4)<i>y</i> = 3<i>x</i> sin 2<i>x</i>, what is the correct form of <i>y</i><sub><i>p</i></sub> under MUC?",
      "choices": [
        "(<i>A</i> + <i>Bx</i>) cos 2<i>x</i> + (<i>C</i> + <i>Dx</i>) sin 2<i>x</i>",
        "(<i>A</i> + <i>Bx</i>) sin 2<i>x</i>",
        "<i>x</i>(<i>A</i> cos 2<i>x</i> + <i>B</i> sin 2<i>x</i>)",
        "<i>x</i>[(<i>A</i> + <i>Bx</i>) cos 2<i>x</i> + (<i>C</i> + <i>Dx</i>) sin 2<i>x</i>]"
      ],
      "answer": 3,
      "explain": "For <i>x</i> sin 2<i>x</i> the table gives (<i>A</i> + <i>Bx</i>) cos 2<i>x</i> + (<i>C</i> + <i>Dx</i>) sin 2<i>x</i>: sine and cosine always come together, each with a full polynomial. Since ±2<i>i</i> are roots of <i>m</i><sup>2</sup> + 4 = 0, cos 2<i>x</i> and sin 2<i>x</i> are in <i>y</i><sub><i>c</i></sub>, so the whole guess is multiplied by <i>x</i>."
    },
    {
      "id": "final1-43",
      "lecture": 20,
      "topic": "MUC with a polynomial and a zero root",
      "kind": "compute",
      "q": "Find the general solution of <i>y</i>″ + 2<i>y</i>′ = 8<i>x</i>.",
      "choices": [
        "<i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−2<i>x</i></sup> + 2<i>x</i><sup>2</sup> + 2<i>x</i>",
        "<i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>2<i>x</i></sup> + 2<i>x</i><sup>2</sup> − 2<i>x</i>",
        "<i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−2<i>x</i></sup> + 2<i>x</i><sup>2</sup> − 2<i>x</i>",
        "<i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−2<i>x</i></sup> − 2<i>x</i><sup>2</sup> + 2<i>x</i>"
      ],
      "answer": 2,
      "explain": "The roots are 0 and −2, so <i>y</i><sub><i>c</i></sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−2<i>x</i></sup>. The constant in the polynomial guess duplicates root 0, so use <i>y</i><sub><i>p</i></sub> = <i>x</i>(<i>A</i> + <i>Bx</i>): 2<i>B</i> + 2(<i>A</i> + 2<i>Bx</i>) = 8<i>x</i> gives <i>B</i> = 2, <i>A</i> = −2."
    },
    {
      "id": "final1-44",
      "lecture": 21,
      "topic": "Systems of linear DEs",
      "kind": "compute",
      "q": "Solve <i>x</i>′ = 2<i>x</i> − <i>y</i>, <i>y</i>′ = −<i>x</i> + 2<i>y</i> (′ is <i>d</i>/<i>dt</i>). Which is the general solution, with just two arbitrary constants?",
      "choices": [
        "<i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>, <i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>",
        "<i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>, <i>y</i> = −<i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>",
        "<i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>, <i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> − <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>",
        "<i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>, <i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> − <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>"
      ],
      "answer": 3,
      "explain": "In operator form (<i>D</i> − 2)<i>x</i> + <i>y</i> = 0 and <i>x</i> + (<i>D</i> − 2)<i>y</i> = 0, so the determinant is (<i>D</i> − 2)<sup>2</sup> − 1 = (<i>D</i> − 1)(<i>D</i> − 3) and <i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>. The first equation gives <i>y</i> = −(<i>D</i> − 2)<i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup><i>t</i></sup> − <i>C</i><sub>2</sub><i>e</i><sup>3<i>t</i></sup>, which ties the constants of <i>y</i> to those of <i>x</i>."
    },
    {
      "id": "final1-45",
      "lecture": 21,
      "topic": "Number of arbitrary constants",
      "kind": "concept",
      "q": "A system of 3 first-order linear DEs with constant coefficients in <i>x</i>, <i>y</i>, <i>z</i> is solved by finding <i>x</i>, <i>y</i> and <i>z</i> separately, each with its own arbitrary constants. After substituting back into the original system, how many independent arbitrary constants does the general solution have?",
      "choices": [
        "9",
        "6",
        "3",
        "1"
      ],
      "answer": 2,
      "explain": "Eliminating gives a third-order equation for each variable, so there are 3 constants per variable, 9 in all. The original system imposes relations among them, and a system of <i>n</i> first-order LDEs has only <i>n</i> independent constants, here 3."
    }
  ]
});
