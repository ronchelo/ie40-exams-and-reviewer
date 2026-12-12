(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "final-2",
  unit: "Final",
  set: "2",
  title: "Final exam 2",
  lectures: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  blurb: "A second full mock final over Lectures 1-21: computation by hand and concept checks.",
  questions: [
    {
      id: "final2-01",
      lecture: 1,
      topic: "Special matrices",
      kind: "concept",
      q: "A square matrix <i>A</i> is skew-symmetric when <i>A</i><sup>T</sup> = −<i>A</i>. Which statement about such a matrix must be true?",
      choices: [
        "<i>A</i> is also symmetric",
        "Every diagonal entry of <i>A</i> is 0",
        "Every off-diagonal entry of <i>A</i> is nonzero",
        "<i>A</i> is invertible for every size <i>n</i>",
      ],
      answer: 1,
      explain: "Comparing diagonal entries in <i>A</i><sup>T</sup> = −<i>A</i> gives <i>a<sub>ii</sub></i> = −<i>a<sub>ii</sub></i>, so <i>a<sub>ii</sub></i> = 0. Off-diagonal entries only satisfy <i>a<sub>ji</sub></i> = −<i>a<sub>ij</sub></i>, so <i>A</i> is not symmetric unless it is zero, and for odd <i>n</i> a skew-symmetric matrix has |<i>A</i>| = 0."
    },
    {
      id: "final2-02",
      lecture: 1,
      topic: "Transpose of a product",
      kind: "compute",
      q: "Let <i>A</i> = {{m:1,2;0,3;−1,4}} and <i>B</i> = {{m:2,1,0;1,−1,3}}. What is the entry in row 2, column 3 of (<i>AB</i>)<sup>T</sup>?",
      choices: [
        "−5",
        "9",
        "−3",
        "5",
      ],
      answer: 0,
      explain: "The (2, 3) entry of (<i>AB</i>)<sup>T</sup> is the (3, 2) entry of <i>AB</i>: row 3 of <i>A</i> times column 2 of <i>B</i> = (−1)(1) + 4(−1) = −5. The value 9 is the (2, 3) entry of <i>AB</i> itself, which forgets the transpose."
    },
    {
      id: "final2-03",
      lecture: 2,
      topic: "GEM with a free variable",
      kind: "compute",
      q: "Solve by GEM (reduce to REF, then back substitution):<br><i>x</i> + 2<i>y</i> + <i>z</i> = 4<br>2<i>x</i> + 4<i>y</i> + 3<i>z</i> = 9<br><i>x</i> + 2<i>y</i> + 2<i>z</i> = 5<br>Which describes the solution set?",
      choices: [
        "the unique solution (3, 0, 1)",
        "no solution",
        "(3 + 2<i>t</i>, <i>t</i>, 1), <i>t</i> any real number",
        "(3 − 2<i>t</i>, <i>t</i>, 1), <i>t</i> any real number",
      ],
      answer: 3,
      explain: "R2 − 2R1 gives <i>z</i> = 1 and R3 − R1 gives <i>z</i> = 1, so the last row becomes 0 = 0 and <i>y</i> is a free variable. Back substitution in <i>x</i> + 2<i>y</i> + <i>z</i> = 4 gives <i>x</i> = 3 − 2<i>y</i>, so with <i>y</i> = <i>t</i> the solutions are (3 − 2<i>t</i>, <i>t</i>, 1). Setting <i>t</i> = 0 gives only one member of the family, not the unique solution."
    },
    {
      id: "final2-04",
      lecture: 2,
      topic: "Why EROs keep the solution set",
      kind: "concept",
      q: "Which of these row operations on an augmented matrix can change the solution set of the system?",
      choices: [
        "Swapping two rows",
        "Adding 3 times row 1 to row 2",
        "Multiplying a row by 0",
        "Multiplying a row by −2",
      ],
      answer: 2,
      explain: "Swapping rows, multiplying a row by a nonzero constant and adding a multiple of one row to another are reversible, so the new system has the same solutions. Multiplying a row by 0 wipes out an equation (it becomes 0 = 0) and cannot be undone, so solutions can be gained."
    },
    {
      id: "final2-05",
      lecture: 3,
      topic: "Inverse of a product",
      kind: "concept",
      q: "<i>A</i> and <i>B</i> are invertible <i>n</i>×<i>n</i> matrices. Which expression equals (<i>A</i><sup>T</sup><i>B</i>)<sup>−1</sup>?",
      choices: [
        "(<i>A</i><sup>−1</sup>)<sup>T</sup><i>B</i><sup>−1</sup>",
        "<i>A</i><sup>−1</sup>(<i>B</i><sup>−1</sup>)<sup>T</sup>",
        "<i>B</i><sup>−1</sup>(<i>A</i><sup>−1</sup>)<sup>T</sup>",
        "(<i>A</i><sup>−1</sup>)<sup>T</sup>(<i>B</i><sup>−1</sup>)<sup>T</sup>",
      ],
      answer: 2,
      explain: "The inverse of a product reverses the order: (<i>A</i><sup>T</sup><i>B</i>)<sup>−1</sup> = <i>B</i><sup>−1</sup>(<i>A</i><sup>T</sup>)<sup>−1</sup>, and (<i>A</i><sup>T</sup>)<sup>−1</sup> = (<i>A</i><sup>−1</sup>)<sup>T</sup>. Keeping the original order is the usual slip."
    },
    {
      id: "final2-06",
      lecture: 3,
      topic: "LU decomposition",
      kind: "compute",
      q: "<i>A</i> = {{m:2,4,2;4,9,7;2,7,13}} is factored as <i>A</i> = <i>LU</i>, with <i>L</i> lower triangular and <i>U</i> upper triangular with <i>u<sub>ii</sub></i> = 1. What is <i>l</i><sub>33</sub>?",
      choices: [
        "11",
        "4",
        "8",
        "2",
      ],
      answer: 3,
      explain: "Column 1 of <i>L</i> is (2, 4, 2) and row 1 of <i>U</i> is (1, 2, 1). Then <i>l</i><sub>22</sub> = 9 − 4·2 = 1, <i>l</i><sub>32</sub> = 7 − 2·2 = 3 and <i>u</i><sub>23</sub> = (7 − 4·1)/1 = 3. So <i>l</i><sub>33</sub> = 13 − 2·1 − 3·3 = 2; dropping the <i>l</i><sub>32</sub><i>u</i><sub>23</sub> term gives 11."
    },
    {
      id: "final2-07",
      lecture: 4,
      topic: "Solving with LU",
      kind: "concept",
      q: "To solve <i>A</i><b>x</b> = <b>b</b> using <i>A</i> = <i>LU</i>, with <i>L</i> lower and <i>U</i> upper triangular, which procedure is correct?",
      choices: [
        "Solve <i>U</i><b>y</b> = <b>b</b> by backward substitution, then <i>L</i><b>x</b> = <b>y</b> by forward substitution",
        "Solve <i>L</i><b>x</b> = <b>b</b> and <i>U</i><b>x</b> = <b>b</b> separately and multiply the two answers",
        "Solve <i>L</i><b>y</b> = <b>b</b> by forward substitution, then <i>U</i><b>x</b> = <b>y</b> by backward substitution",
        "Solve <i>L</i><b>y</b> = <b>b</b> by backward substitution, then <i>U</i><b>x</b> = <b>y</b> by forward substitution",
      ],
      answer: 2,
      explain: "Writing (<i>LU</i>)<b>x</b> = <b>b</b> as <i>L</i>(<i>U</i><b>x</b>) = <b>b</b> and naming <i>U</i><b>x</b> = <b>y</b>, we first solve <i>L</i><b>y</b> = <b>b</b>, which is lower triangular and so is solved from the top down (forward). Then <i>U</i><b>x</b> = <b>y</b> is upper triangular and is solved from the bottom up (backward); the order cannot be swapped because <i>L</i> multiplies <i>U</i><b>x</b>, not <b>x</b>."
    },
    {
      id: "final2-08",
      lecture: 4,
      topic: "Cramer's rule",
      kind: "compute",
      q: "Use Cramer's rule to find <i>z</i> in<br>2<i>x</i> + <i>y</i> + 3<i>z</i> = 2<br>−<i>y</i> + 4<i>z</i> = −5<br><i>x</i> + 2<i>y</i> = 4",
      choices: [
        "−1",
        "1",
        "9",
        "−9",
      ],
      answer: 0,
      explain: "By Sarrus, |<i>A</i>| = {{d:2,1,3;0,−1,4;1,2,0}} = −9. Replacing column 3 by <b>b</b> gives |<i>A<sub>z</sub></i>| = {{d:2,1,2;0,−1,−5;1,2,4}} = 9, so <i>z</i> = 9/(−9) = −1. The values 9 and −9 are the determinants, not the unknown."
    },
    {
      id: "final2-09",
      lecture: 5,
      topic: "Cofactor signs",
      kind: "concept",
      q: "In the cofactor sign grid (−1)<sup><i>i</i>+<i>j</i></sup> of a 4×4 matrix, which pair of positions (row, column) both carry a minus sign?",
      choices: [
        "(1, 3) and (3, 1)",
        "(2, 2) and (4, 4)",
        "(1, 1) and (2, 4)",
        "(2, 1) and (4, 3)",
      ],
      answer: 3,
      explain: "The sign is − exactly when <i>i</i> + <i>j</i> is odd. Positions (2, 1) and (4, 3) have sums 3 and 7. The other pairs have even sums (4, 4; 4, 8; 2, 6), so they carry +."
    },
    {
      id: "final2-10",
      lecture: 5,
      topic: "Cofactor expansion",
      kind: "compute",
      q: "Evaluate {{d:2,0,1,0;1,3,0,2;0,1,1,0;4,0,−1,1}}.",
      choices: [
        "5",
        "9",
        "−6",
        "−5",
      ],
      answer: 3,
      explain: "Expand along row 1, which has two zeros: det = 2·<i>C</i><sub>11</sub> + 1·<i>C</i><sub>13</sub>. Here <i>C</i><sub>11</sub> = +{{d:3,0,2;1,1,0;0,−1,1}} = 1 and <i>C</i><sub>13</sub> = +{{d:1,3,2;0,1,0;4,0,1}} = −7, so det = 2 − 7 = −5."
    },
    {
      id: "final2-11",
      lecture: 6,
      topic: "Splitting a row of a determinant",
      kind: "compute",
      q: "<i>A</i> is the 3×3 matrix with rows <b>r</b><sub>1</sub>, <b>r</b><sub>2</sub>, <b>r</b><sub>3</sub> and |<i>A</i>| = 5. The matrix <i>B</i> has rows <b>r</b><sub>1</sub>, <b>r</b><sub>2</sub>, <b>s</b> and |<i>B</i>| = −2. What is the determinant of the matrix with rows <b>r</b><sub>1</sub>, <b>r</b><sub>2</sub>, 2<b>r</b><sub>3</sub> + 3<b>s</b>?",
      choices: [
        "4",
        "3",
        "−60",
        "16",
      ],
      answer: 0,
      explain: "The determinant is linear in a single row when the other rows are fixed, so the third row 2<b>r</b><sub>3</sub> + 3<b>s</b> splits: det = 2·|<i>A</i>| + 3·|<i>B</i>| = 2(5) + 3(−2) = 4. Multiplying the two determinants (−60) or adding them (3) are common slips."
    },
    {
      id: "final2-12",
      lecture: 6,
      topic: "Singular matrix and k",
      kind: "compute",
      q: "For which values of <i>k</i> is {{m:1,<i>k</i>,0;<i>k</i>,1,0;2,3,<i>k</i>}} singular?",
      choices: [
        "<i>k</i> = 1 or <i>k</i> = −1 only",
        "<i>k</i> = 0 only",
        "<i>k</i> = 0 or <i>k</i> = 1",
        "<i>k</i> = 0, <i>k</i> = 1 or <i>k</i> = −1",
      ],
      answer: 3,
      explain: "Expand along column 3, which has a single nonzero entry <i>k</i> in position (3, 3) with sign +: |<i>A</i>| = <i>k</i>(1 − <i>k</i><sup>2</sup>) = <i>k</i>(1 − <i>k</i>)(1 + <i>k</i>). The matrix is singular exactly when |<i>A</i>| = 0, so <i>k</i> = 0, 1 or −1; forgetting the factor <i>k</i> loses the root 0."
    },
    {
      id: "final2-13",
      lecture: 6,
      topic: "Properties of determinants",
      kind: "concept",
      q: "<i>A</i> and <i>B</i> are <i>n</i>×<i>n</i> matrices. Which statement is always true?",
      choices: [
        "|<i>A</i> + <i>B</i>| = |<i>A</i>| + |<i>B</i>|",
        "|<i>kA</i>| = <i>k</i>|<i>A</i>| for every scalar <i>k</i>",
        "|<i>AB</i>| = |<i>BA</i>|",
        "|<i>A</i><sup>−1</sup>| = |<i>A</i>| whenever <i>A</i> is invertible",
      ],
      answer: 2,
      explain: "|<i>AB</i>| = |<i>A</i>||<i>B</i>| = |<i>B</i>||<i>A</i>| = |<i>BA</i>|, even though <i>AB</i> ≠ <i>BA</i> in general. The determinant is not additive, |<i>kA</i>| = <i>k<sup>n</sup></i>|<i>A</i>|, and |<i>A</i><sup>−1</sup>| = 1/|<i>A</i>|."
    },
    {
      id: "final2-14",
      lecture: 7,
      topic: "Types of solutions with a parameter",
      kind: "compute",
      q: "The system with augmented matrix {{a:1,2,1|3;0,1,<i>k</i>|1;0,0,<i>k</i><sup>2</sup> − 4|<i>k</i> − 2}} is already in REF. For which value of <i>k</i> does it have infinitely many solutions?",
      choices: [
        "<i>k</i> = −2",
        "every <i>k</i> except <i>k</i> = 2 and <i>k</i> = −2",
        "<i>k</i> = 2",
        "<i>k</i> = 2 and <i>k</i> = −2",
      ],
      answer: 2,
      explain: "The last row says (<i>k</i> − 2)(<i>k</i> + 2)<i>z</i> = <i>k</i> − 2. For <i>k</i> = 2 it becomes 0 = 0, so <i>r</i>(<i>A</i>) = <i>r</i>(<i>A</i>:<i>B</i>) = 2 < 3 and there are infinitely many solutions. For <i>k</i> = −2 it becomes 0 = −4, so there is no solution, and any other <i>k</i> gives a unique solution."
    },
    {
      id: "final2-15",
      lecture: 7,
      topic: "Rank and solutions",
      kind: "concept",
      q: "<i>A</i> is 5×3 with <i>r</i>(<i>A</i>) = 3. Which statement about <i>A</i><b>x</b> = <b>b</b> is true?",
      choices: [
        "It has a solution for every <b>b</b>",
        "It has at most one solution, whatever <b>b</b> is",
        "It has infinitely many solutions whenever it is consistent",
        "It has no solution for any <b>b</b>",
      ],
      answer: 1,
      explain: "Since <i>r</i>(<i>A</i>) = <i>n</i> = 3, there are no free variables, so a consistent system has exactly one solution. But there are 5 equations and only 3 pivots, so <i>r</i>(<i>A</i>:<i>B</i>) can be 4 and some <b>b</b> give no solution."
    },
    {
      id: "final2-16",
      lecture: 8,
      topic: "Solution sets and subspaces",
      kind: "concept",
      q: "<i>A</i> is a 3×4 matrix and <b>b</b> ≠ <b>0</b> is a vector in ℝ<sup>3</sup>. Which subset of ℝ<sup>4</sup> is a subspace?",
      choices: [
        "{<b>x</b> : <i>A</i><b>x</b> = <b>b</b>}",
        "{<b>x</b> : <i>A</i><b>x</b> = <b>0</b>}",
        "{<b>x</b> : <i>x</i><sub>1</sub> = 1}",
        "{<b>x</b> : every component of <b>x</b> is ≥ 0}",
      ],
      answer: 1,
      explain: "{<b>x</b> : <i>A</i><b>x</b> = <b>0</b>} is <i>N</i>(<i>A</i>), which contains <b>0</b> and is closed under addition and scalar multiples. The sets <i>A</i><b>x</b> = <b>b</b> and <i>x</i><sub>1</sub> = 1 do not contain the zero vector, and the nonnegative set fails for negative scalars."
    },
    {
      id: "final2-17",
      lecture: 8,
      topic: "Column space and null space",
      kind: "concept",
      q: "<i>A</i> is 3×5. The system <i>A</i><b>x</b> = <b>b</b> is solvable exactly when <b>b</b> lies in which subspace, and in which space does <i>N</i>(<i>A</i>) live?",
      choices: [
        "<i>C</i>(<i>A</i>), a subspace of ℝ<sup>5</sup>; <i>N</i>(<i>A</i>) lives in ℝ<sup>3</sup>",
        "<i>N</i>(<i>A</i>), a subspace of ℝ<sup>5</sup>; <i>C</i>(<i>A</i>) lives in ℝ<sup>3</sup>",
        "<i>C</i>(<i>A</i><sup>T</sup>), a subspace of ℝ<sup>5</sup>; <i>N</i>(<i>A</i>) lives in ℝ<sup>3</sup>",
        "<i>C</i>(<i>A</i>), a subspace of ℝ<sup>3</sup>; <i>N</i>(<i>A</i>) lives in ℝ<sup>5</sup>",
      ],
      answer: 3,
      explain: "A<b>x</b> is a combination of the 5 columns, each a vector in ℝ<sup>3</sup>, so <i>A</i><b>x</b> = <b>b</b> is solvable exactly when <b>b</b> ∈ <i>C</i>(<i>A</i>) ⊆ ℝ<sup>3</sup>. The solutions <b>x</b> of <i>A</i><b>x</b> = <b>0</b> have 5 components, so <i>N</i>(<i>A</i>) ⊆ ℝ<sup>5</sup>."
    },
    {
      id: "final2-18",
      lecture: 9,
      topic: "Basis of R3",
      kind: "compute",
      q: "Which of these sets is a basis of ℝ<sup>3</sup>?",
      choices: [
        "{(1, 1, 0), (0, 1, 1), (1, 0, 1)}",
        "{(1, 1, 0), (0, 1, 1), (1, 2, 1)}",
        "{(1, 0, 0), (0, 1, 0)}",
        "{(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)}",
      ],
      answer: 0,
      explain: "A basis of ℝ<sup>3</sup> needs exactly 3 independent vectors. {(1, 1, 0), (0, 1, 1), (1, 0, 1)} has determinant {{d:1,0,1;1,1,0;0,1,1}} = 2 ≠ 0, so it is independent. In the set with (1, 2, 1), (1, 2, 1) = (1, 1, 0) + (0, 1, 1); two vectors cannot span ℝ<sup>3</sup>, and four vectors in ℝ<sup>3</sup> are always dependent."
    },
    {
      id: "final2-19",
      lecture: 9,
      topic: "Dependence facts",
      kind: "concept",
      q: "Which collection of vectors is necessarily linearly dependent?",
      choices: [
        "Three nonzero vectors in ℝ<sup>5</sup>",
        "Four distinct vectors in ℝ<sup>4</sup>",
        "Two nonzero vectors in ℝ<sup>3</sup>",
        "Five vectors in ℝ<sup>4</sup>",
      ],
      answer: 3,
      explain: "Five vectors in ℝ<sup>4</sup> give a 4×5 matrix, which has at most 4 pivots, so some column is free and the vectors are dependent. The other collections may well be independent."
    },
    {
      id: "final2-20",
      lecture: 10,
      topic: "Basis of the null space",
      kind: "compute",
      q: "The RREF of <i>A</i> is {{m:1,0,2,−1;0,1,−3,4}}. Which pair of vectors is a basis of <i>N</i>(<i>A</i>)?",
      choices: [
        "(2, −3, 1, 0) and (−1, 4, 0, 1)",
        "(1, 0, 2, −1) and (0, 1, −3, 4)",
        "(−2, 3, 1, 0) and (1, −4, 0, 1)",
        "(−2, 3, 1, 0) and (−1, 4, 0, 1)",
      ],
      answer: 2,
      explain: "The free variables are <i>x</i><sub>3</sub> and <i>x</i><sub>4</sub>, and the equations give <i>x</i><sub>1</sub> = −2<i>x</i><sub>3</sub> + <i>x</i><sub>4</sub>, <i>x</i><sub>2</sub> = 3<i>x</i><sub>3</sub> − 4<i>x</i><sub>4</sub>. Setting (<i>x</i><sub>3</sub>, <i>x</i><sub>4</sub>) = (1, 0) and (0, 1) gives (−2, 3, 1, 0) and (1, −4, 0, 1). The rows of the RREF span the row space, not the null space, and the pivot entries change sign when moved across."
    },
    {
      id: "final2-21",
      lecture: 10,
      topic: "Complete solution x = xp + xn",
      kind: "compute",
      q: "<i>A</i><b>x</b> = <b>b</b> with <b>b</b> ≠ <b>0</b> has the particular solution <b>x</b><sub>p</sub> = (1, 2, 0, 1), and <i>N</i>(<i>A</i>) is spanned by (1, 1, 0, 0) and (0, 0, 1, 1). Which vector is also a solution of <i>A</i><b>x</b> = <b>b</b>?",
      choices: [
        "(3, 4, −1, 0)",
        "(2, 2, 0, 1)",
        "(1, 1, 1, 1)",
        "(0, 0, 0, 0)",
      ],
      answer: 0,
      explain: "Every solution has the form <b>x</b><sub>p</sub> + <b>x</b><sub>n</sub> with <b>x</b><sub>n</sub> ∈ <i>N</i>(<i>A</i>). Taking 2(1, 1, 0, 0) − (0, 0, 1, 1) gives (1, 2, 0, 1) + (2, 2, −1, −1) = (3, 4, −1, 0). The vector (1, 1, 1, 1) is in <i>N</i>(<i>A</i>), so it solves <i>A</i><b>x</b> = <b>0</b> but not <i>A</i><b>x</b> = <b>b</b>."
    },
    {
      id: "final2-22",
      lecture: 11,
      topic: "Residuals of the least squares line",
      kind: "compute",
      q: "The least-squares line ŷ = <i>mx</i> + <i>c</i> is fitted to the data points (0, 1), (1, 3) and (2, 2). What is the sum of the squared residuals?",
      choices: [
        "0",
        "3/2",
        "2",
        "1/2",
      ],
      answer: 1,
      explain: "The normal equations 3<i>c</i> + 3<i>m</i> = 6 and 3<i>c</i> + 5<i>m</i> = 7 give <i>m</i> = 1/2 and <i>c</i> = 3/2, so the fitted values are 3/2, 2, 5/2 and the residuals are −1/2, 1, −1/2. Their squares add to 1/4 + 1 + 1/4 = 3/2. The residuals themselves add to 0, and 2 is what the flat line ŷ = 2 would give."
    },
    {
      id: "final2-23",
      lecture: 11,
      topic: "Residual and orthogonality",
      kind: "concept",
      q: "In a least-squares problem <i>A</i><b>x</b> ≈ <b>y</b>, the vector <b>x̂</b> solves the normal equations <i>A</i><sup>T</sup><i>A</i><b>x</b> = <i>A</i><sup>T</sup><b>y</b>. In which subspace does the residual vector <b>y</b> − <i>A</i><b>x̂</b> lie?",
      choices: [
        "<i>C</i>(<i>A</i>)",
        "<i>C</i>(<i>A</i><sup>T</sup>)",
        "<i>N</i>(<i>A</i>)",
        "<i>N</i>(<i>A</i><sup>T</sup>)",
      ],
      answer: 3,
      explain: "The normal equations say <i>A</i><sup>T</sup>(<b>y</b> − <i>A</i><b>x̂</b>) = <b>0</b>, so the residual is in <i>N</i>(<i>A</i><sup>T</sup>), which is the orthogonal complement of <i>C</i>(<i>A</i>). The fitted vector <i>A</i><b>x̂</b> is the part that lies in <i>C</i>(<i>A</i>)."
    },
    {
      id: "final2-24",
      lecture: 12,
      topic: "Reflection matrices",
      kind: "concept",
      q: "Which matrix reflects the plane in the line <i>y</i> = <i>x</i>?",
      choices: [
        "{{m:0,−1;−1,0}}",
        "{{m:0,1;1,0}}",
        "{{m:1,0;0,−1}}",
        "{{m:−1,0;0,1}}",
      ],
      answer: 1,
      explain: "Reflection in <i>y</i> = <i>x</i> swaps the coordinates, so <i>T</i>(<b>e</b><sub>1</sub>) = (0, 1) and <i>T</i>(<b>e</b><sub>2</sub>) = (1, 0), and these are the columns. The matrix with −1 entries reflects in <i>y</i> = −<i>x</i>, and the diagonal ones reflect in the coordinate axes."
    },
    {
      id: "final2-25",
      lecture: 12,
      topic: "Linear transformation from a basis",
      kind: "compute",
      q: "<i>T</i> : ℝ<sup>2</sup> → ℝ<sup>2</sup> is linear with <i>T</i>(1, 1) = (3, −1) and <i>T</i>(1, −1) = (1, 5). What is <i>T</i>(2, 3)?",
      choices: [
        "(7, −5)",
        "(9, 13)",
        "(8, 0)",
        "(1, 13)",
      ],
      answer: 0,
      explain: "Adding and subtracting: <i>T</i>(2, 0) = (4, 4) so <i>T</i>(<b>e</b><sub>1</sub>) = (2, 2), and <i>T</i>(0, 2) = (2, −6) so <i>T</i>(<b>e</b><sub>2</sub>) = (1, −3). Then <i>T</i>(2, 3) = 2(2, 2) + 3(1, −3) = (7, −5). Using 2<i>T</i>(1, 1) + 3<i>T</i>(1, −1) would be wrong because (2, 3) ≠ 2(1, 1) + 3(1, −1)."
    },
    {
      id: "final2-26",
      lecture: 13,
      topic: "Meaning of the eigenvalue 0",
      kind: "concept",
      q: "Which statement is equivalent to 0 being an eigenvalue of an <i>n</i>×<i>n</i> matrix <i>A</i>?",
      choices: [
        "<i>A</i> is the zero matrix",
        "tr(<i>A</i>) = 0",
        "<i>A</i> is singular, |<i>A</i>| = 0",
        "<i>A</i> is not diagonalizable",
      ],
      answer: 2,
      explain: "λ = 0 is a root of |<i>A</i> − λ<i>I</i>| = 0 exactly when |<i>A</i>| = 0, which means <i>A</i> collapses some nonzero vector to <b>0</b> (<i>N</i>(<i>A</i>) ≠ {<b>0</b>}). A zero trace, or a matrix that is not diagonalizable, says nothing about the eigenvalue 0."
    },
    {
      id: "final2-27",
      lecture: 13,
      topic: "Algebraic and geometric multiplicity",
      kind: "concept",
      q: "An eigenvalue λ of a matrix has algebraic multiplicity 3. Which value of its geometric multiplicity is impossible?",
      choices: [
        "1",
        "4",
        "2",
        "3",
      ],
      answer: 1,
      explain: "The geometric multiplicity (dim <i>E</i><sub>λ</sub>) satisfies 1 ≤ GM ≤ AM, so with AM = 3 it can be 1, 2 or 3 but never 4."
    },
    {
      id: "final2-28",
      lecture: 14,
      topic: "Matching C and D in A = CDC⁻¹",
      kind: "concept",
      q: "<i>A</i> has eigenvalue 5 with eigenvector (1, 2) and eigenvalue −1 with eigenvector (1, −1). Which choice of <i>C</i> and <i>D</i> gives <i>A</i> = <i>CDC</i><sup>−1</sup>?",
      choices: [
        "<i>C</i> = {{m:1,1;2,−1}}, <i>D</i> = {{m:5,0;0,−1}}",
        "<i>C</i> = {{m:1,1;2,−1}}, <i>D</i> = {{m:−1,0;0,5}}",
        "<i>C</i> = {{m:1,2;1,−1}}, <i>D</i> = {{m:5,0;0,−1}}",
        "<i>C</i> = {{m:5,0;0,−1}}, <i>D</i> = {{m:1,1;2,−1}}",
      ],
      answer: 0,
      explain: "The eigenvectors are the columns of <i>C</i>, and <i>D</i> holds the eigenvalues on its diagonal in the same order: column 1 (1, 2) goes with 5 and column 2 (1, −1) goes with −1. Reversing the order of <i>D</i>, writing the eigenvectors as rows, or swapping the roles of <i>C</i> and <i>D</i> all give a different matrix."
    },
    {
      id: "final2-29",
      lecture: 14,
      topic: "Diagonalizability and multiplicity",
      kind: "concept",
      q: "<i>A</i> is 3×3 with eigenvalues 1, 1 and 4. Which statement is correct?",
      choices: [
        "<i>A</i> is never diagonalizable, since λ = 1 is repeated",
        "<i>A</i> is diagonalizable whenever dim <i>E</i><sub>1</sub> = 1",
        "<i>A</i> is diagonalizable only if dim <i>E</i><sub>1</sub> = 3",
        "<i>A</i> is diagonalizable exactly when dim <i>E</i><sub>1</sub> = 2",
      ],
      answer: 3,
      explain: "Diagonalizable means 3 independent eigenvectors. The eigenvalue 4 supplies one, so λ = 1 must supply two: GM = dim <i>E</i><sub>1</sub> = 2 = AM. A repeated eigenvalue is fine if GM = AM, and GM = 3 is impossible because GM ≤ AM = 2."
    },
    {
      id: "final2-30",
      lecture: 14,
      topic: "Orthogonal diagonalization",
      kind: "concept",
      q: "A real symmetric matrix is diagonalized as <i>A</i> = <i>QDQ</i><sup>T</sup>. Which statement is correct?",
      choices: [
        "Any eigenvectors may be the columns of <i>Q</i>, and <i>Q</i><sup>−1</sup> = <i>Q</i><sup>T</sup> still holds",
        "The columns of <i>Q</i> are unit eigenvectors, so <i>Q</i><sup>−1</sup> = <i>Q</i>",
        "The columns of <i>Q</i> are unit eigenvectors, so <i>Q</i><sup>−1</sup> = <i>Q</i><sup>T</sup>",
        "<i>Q</i> is the diagonal matrix of eigenvalues",
      ],
      answer: 2,
      explain: "For a symmetric matrix, eigenvectors of different eigenvalues are orthogonal, and after normalizing them to length 1 the columns of <i>Q</i> are orthonormal, which means <i>Q</i><sup>T</sup><i>Q</i> = <i>I</i>. Without normalizing, <i>Q</i><sup>T</sup><i>Q</i> is only diagonal, and the eigenvalues belong in <i>D</i>."
    },
    {
      id: "final2-31",
      lecture: 15,
      topic: "IVP and BVP",
      kind: "concept",
      q: "Which of these is a boundary value problem (BVP)?",
      choices: [
        "<i>y</i>″ + 4<i>y</i> = 0, <i>y</i>(0) = 0, <i>y</i>(π/4) = 1",
        "<i>y</i>″ − <i>y</i> = 0, <i>y</i>(0) = 1, <i>y</i>′(0) = 2",
        "<i>y</i>′ = 2<i>y</i>, <i>y</i>(0) = 5",
        "<i>y</i>‴ = 0, <i>y</i>(1) = 1, <i>y</i>′(1) = 0, <i>y</i>″(1) = 2",
      ],
      answer: 0,
      explain: "A BVP gives conditions at two different values of the independent variable (here <i>x</i> = 0 and <i>x</i> = π/4). In the others all conditions are given at one point, which makes them initial value problems."
    },
    {
      id: "final2-32",
      lecture: 15,
      topic: "Variable separable equations",
      kind: "concept",
      q: "Which of these differential equations is variable separable?",
      choices: [
        "{{f:dy|dx}} = <i>x</i> + <i>y</i>",
        "{{f:dy|dx}} = sin(<i>x</i> + <i>y</i>)",
        "{{f:dy|dx}} = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>",
        "{{f:dy|dx}} = <i>e</i><sup><i>x</i>+<i>y</i></sup>",
      ],
      answer: 3,
      explain: "Separable means the equation can be written as <i>g</i>(<i>y</i>) <i>dy</i> = <i>h</i>(<i>x</i>) <i>dx</i>. Here <i>e</i><sup><i>x</i>+<i>y</i></sup> = <i>e<sup>x</sup></i><i>e<sup>y</sup></i>, so <i>e</i><sup>−<i>y</i></sup> <i>dy</i> = <i>e<sup>x</sup></i> <i>dx</i>. The sums <i>x</i> + <i>y</i>, <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> and sin(<i>x</i> + <i>y</i>) cannot be split into a product of a function of <i>x</i> and a function of <i>y</i>."
    },
    {
      id: "final2-33",
      lecture: 16,
      topic: "Exact equations",
      kind: "compute",
      q: "Solve (3<i>x</i><sup>2</sup><i>y</i><sup>2</sup> + 2<i>x</i>) <i>dx</i> + (2<i>x</i><sup>3</sup><i>y</i> + 3<i>y</i><sup>2</sup>) <i>dy</i> = 0.",
      choices: [
        "<i>x</i><sup>3</sup><i>y</i><sup>2</sup> + <i>x</i><sup>2</sup> + <i>y</i><sup>3</sup> = <i>C</i>",
        "<i>x</i><sup>3</sup><i>y</i><sup>2</sup> + <i>x</i><sup>2</sup> + 3<i>y</i><sup>3</sup> = <i>C</i>",
        "<i>x</i><sup>3</sup><i>y</i><sup>2</sup> + 2<i>x</i> + <i>y</i><sup>3</sup> = <i>C</i>",
        "2<i>x</i><sup>3</sup><i>y</i><sup>2</sup> + <i>x</i><sup>2</sup> + <i>y</i><sup>3</sup> = <i>C</i>",
      ],
      answer: 0,
      explain: "<i>M<sub>y</sub></i> = 6<i>x</i><sup>2</sup><i>y</i> = <i>N<sub>x</sub></i>, so the equation is exact. Integrating <i>M</i> in <i>x</i> gives <i>x</i><sup>3</sup><i>y</i><sup>2</sup> + <i>x</i><sup>2</sup> + <i>g</i>(<i>y</i>), and <i>F<sub>y</sub></i> = <i>N</i> forces <i>g</i>′ = 3<i>y</i><sup>2</sup>, so <i>g</i> = <i>y</i><sup>3</sup>. The shared term <i>x</i><sup>3</sup><i>y</i><sup>2</sup> is counted once, not twice."
    },
    {
      id: "final2-34",
      lecture: 16,
      topic: "Exactness with a parameter",
      kind: "compute",
      q: "For which value of <i>k</i> is (<i>kxy</i> + 3<i>x</i><sup>2</sup>) <i>dx</i> + (<i>x</i><sup>2</sup> + 4<i>y</i>) <i>dy</i> = 0 exact?",
      choices: [
        "<i>k</i> = 2",
        "<i>k</i> = 1",
        "<i>k</i> = 4",
        "<i>k</i> = −2",
      ],
      answer: 0,
      explain: "Exactness needs <i>M<sub>y</sub></i> = <i>N<sub>x</sub></i>. Here <i>M<sub>y</sub></i> = <i>kx</i> and <i>N<sub>x</sub></i> = 2<i>x</i>, so <i>k</i> = 2."
    },
    {
      id: "final2-35",
      lecture: 17,
      topic: "Integrating factor Φ(x)",
      kind: "compute",
      q: "(3<i>xy</i> + <i>y</i><sup>2</sup>) <i>dx</i> + (<i>x</i><sup>2</sup> + <i>xy</i>) <i>dy</i> = 0 is not exact. Which integrating factor makes it exact?",
      choices: [
        "Φ = 1/<i>x</i>",
        "Φ = <i>x</i>",
        "Φ = <i>y</i>",
        "Φ = <i>x</i><sup>2</sup>",
      ],
      answer: 1,
      explain: "<i>M<sub>y</sub></i> = 3<i>x</i> + 2<i>y</i> and <i>N<sub>x</sub></i> = 2<i>x</i> + <i>y</i>. Then (<i>M<sub>y</sub></i> − <i>N<sub>x</sub></i>)/<i>N</i> = (<i>x</i> + <i>y</i>)/(<i>x</i>(<i>x</i> + <i>y</i>)) = 1/<i>x</i>, a function of <i>x</i> alone, so Φ = <i>e</i><sup>∫<i>dx</i>/<i>x</i></sup> = <i>x</i>. Check: <i>xM</i> and <i>xN</i> have (<i>xM</i>)<sub><i>y</i></sub> = 3<i>x</i><sup>2</sup> + 2<i>xy</i> = (<i>xN</i>)<sub><i>x</i></sub>. The version with <i>M</i> in the denominator is not a function of <i>y</i> alone."
    },
    {
      id: "final2-36",
      lecture: 17,
      topic: "Choosing an integrating factor",
      kind: "concept",
      q: "For <i>M</i> <i>dx</i> + <i>N</i> <i>dy</i> = 0 with <i>M<sub>y</sub></i> ≠ <i>N<sub>x</sub></i>, when can we use Φ = <i>e</i><sup>∫<i>g</i>(<i>y</i>) <i>dy</i></sup>?",
      choices: [
        "When (<i>M<sub>y</sub></i> − <i>N<sub>x</sub></i>)/<i>M</i> depends on <i>y</i> alone; it is then <i>g</i>(<i>y</i>)",
        "When −(<i>M<sub>y</sub></i> − <i>N<sub>x</sub></i>)/<i>M</i> depends on <i>y</i> alone; it is then <i>g</i>(<i>y</i>)",
        "When (<i>M<sub>y</sub></i> − <i>N<sub>x</sub></i>)/<i>N</i> depends on <i>y</i> alone; it is then <i>g</i>(<i>y</i>)",
        "Whenever <i>M</i> is a function of <i>y</i> alone",
      ],
      answer: 1,
      explain: "The factor Φ(<i>y</i>) comes from requiring (Φ<i>M</i>)<sub><i>y</i></sub> = (Φ<i>N</i>)<sub><i>x</i></sub>, which leads to Φ′/Φ = −(<i>M<sub>y</sub></i> − <i>N<sub>x</sub></i>)/<i>M</i>. This must depend on <i>y</i> only; the version with <i>N</i> in the denominator is the test for Φ(<i>x</i>)."
    },
    {
      id: "final2-37",
      lecture: 18,
      topic: "Reducible SHODE",
      kind: "compute",
      q: "Solve <i>y</i>″ + <i>y</i>′ = 2<i>x</i>. (Hint: the left side is the derivative of <i>y</i>′ + <i>y</i>.)",
      choices: [
        "<i>y</i> = <i>x</i><sup>2</sup> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup><i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> + 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>x</i></sup>",
        "<i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i> + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>x</i></sup>",
      ],
      answer: 3,
      explain: "Integrating once gives the FOLDE <i>y</i>′ + <i>y</i> = <i>x</i><sup>2</sup> + <i>C</i><sub>1</sub> with Φ = <i>e<sup>x</sup></i>. Then <i>ye<sup>x</sup></i> = ∫<i>e<sup>x</sup></i>(<i>x</i><sup>2</sup> + <i>C</i><sub>1</sub>) <i>dx</i> = <i>e<sup>x</sup></i>(<i>x</i><sup>2</sup> − 2<i>x</i> + 2) + <i>C</i><sub>1</sub><i>e<sup>x</sup></i> + <i>C</i><sub>2</sub>, so <i>y</i> = <i>x</i><sup>2</sup> − 2<i>x</i> + 2 + <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>x</i></sup>; the constant 2 merges into <i>C</i><sub>1</sub>."
    },
    {
      id: "final2-38",
      lecture: 18,
      topic: "Backlog model",
      kind: "compute",
      q: "A facility receives 30 orders per day. Orders are processed at a rate proportional to the current backlog <i>B</i>(<i>t</i>) (units, with <i>t</i> in days), with proportionality constant <i>k</i> = 0.1 per day, and <i>B</i>(0) = 500. Which is <i>B</i>(<i>t</i>)?",
      choices: [
        "<i>B</i> = 300 − 200<i>e</i><sup>−0.1<i>t</i></sup>",
        "<i>B</i> = 300 + 200<i>e</i><sup>0.1<i>t</i></sup>",
        "<i>B</i> = 300 + 200<i>e</i><sup>−0.1<i>t</i></sup>",
        "<i>B</i> = 30 + 470<i>e</i><sup>−0.1<i>t</i></sup>",
      ],
      answer: 2,
      explain: "Rate of change = in − out gives <i>dB</i>/<i>dt</i> = 30 − 0.1<i>B</i>, i.e. <i>B</i>′ + 0.1<i>B</i> = 30 with Φ = <i>e</i><sup>0.1<i>t</i></sup>. Then <i>B</i> = 300 + <i>Ce</i><sup>−0.1<i>t</i></sup>, and <i>B</i>(0) = 500 gives <i>C</i> = 200. The particular part is 30/0.1 = 300, not 30."
    },
    {
      id: "final2-39",
      lecture: 19,
      topic: "From the roots to the DE",
      kind: "compute",
      q: "A homogeneous linear DE with constant coefficients has the general solution <i>y</i> = <i>C</i><sub>1</sub><i>e<sup>x</sup></i> + <i>C</i><sub>2</sub> cos 2<i>x</i> + <i>C</i><sub>3</sub> sin 2<i>x</i>. Which DE is it?",
      choices: [
        "<i>y</i>‴ + <i>y</i>″ + 4<i>y</i>′ + 4<i>y</i> = 0",
        "<i>y</i>‴ − <i>y</i>″ + 4<i>y</i>′ − 4<i>y</i> = 0",
        "<i>y</i>‴ − <i>y</i>″ − 4<i>y</i>′ + 4<i>y</i> = 0",
        "<i>y</i>‴ − <i>y</i>″ + 2<i>y</i>′ − 2<i>y</i> = 0",
      ],
      answer: 1,
      explain: "The terms <i>e<sup>x</sup></i> and cos 2<i>x</i>, sin 2<i>x</i> come from the roots <i>m</i> = 1 and <i>m</i> = ±2<i>i</i>, so the auxiliary equation is (<i>m</i> − 1)(<i>m</i><sup>2</sup> + 4) = <i>m</i><sup>3</sup> − <i>m</i><sup>2</sup> + 4<i>m</i> − 4 = 0. Each power of <i>m</i> becomes the matching derivative. The choice with +4<i>y</i> and −4<i>y</i>′ has real roots ±2 instead of ±2<i>i</i>."
    },
    {
      id: "final2-40",
      lecture: 19,
      topic: "General solution y = yc + yp",
      kind: "concept",
      q: "For Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>) of order <i>n</i>, which statement is correct?",
      choices: [
        "<i>y<sub>p</sub></i> has <i>n</i> arbitrary constants and satisfies Φ(<i>D</i>)<i>y</i> = 0",
        "<i>y<sub>c</sub></i> satisfies Φ(<i>D</i>)<i>y</i> = <i>f</i>(<i>x</i>) and has no arbitrary constants",
        "<i>y<sub>c</sub></i> has <i>n</i> arbitrary constants and satisfies Φ(<i>D</i>)<i>y</i> = 0",
        "<i>y<sub>c</sub></i> and <i>y<sub>p</sub></i> each have <i>n</i> arbitrary constants",
      ],
      answer: 2,
      explain: "The complementary function solves the homogeneous equation Φ(<i>D</i>)<i>y</i> = 0 and carries all <i>n</i> constants. The particular integral is one fixed solution of the full equation with no arbitrary constants, and the general solution is <i>y</i> = <i>y<sub>c</sub></i> + <i>y<sub>p</sub></i>."
    },
    {
      id: "final2-41",
      lecture: 20,
      topic: "MUC with repeated duplication",
      kind: "compute",
      q: "Using MUC, find <i>y<sub>p</sub></i> for <i>y</i>″ − 4<i>y</i>′ + 4<i>y</i> = <i>e</i><sup>2<i>x</i></sup>.",
      choices: [
        "<i>y<sub>p</sub></i> = ½<i>x</i><sup>2</sup><i>e</i><sup>2<i>x</i></sup>",
        "<i>y<sub>p</sub></i> = <i>x</i><sup>2</sup><i>e</i><sup>2<i>x</i></sup>",
        "<i>y<sub>p</sub></i> = ½<i>xe</i><sup>2<i>x</i></sup>",
        "<i>y<sub>p</sub></i> = 2<i>x</i><sup>2</sup><i>e</i><sup>2<i>x</i></sup>",
      ],
      answer: 0,
      explain: "The auxiliary equation (<i>m</i> − 2)<sup>2</sup> = 0 gives <i>y<sub>c</sub></i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>x</i>)<i>e</i><sup>2<i>x</i></sup>, so both <i>Ae</i><sup>2<i>x</i></sup> and <i>Axe</i><sup>2<i>x</i></sup> duplicate <i>y<sub>c</sub></i> and the guess must be multiplied by <i>x</i> twice: <i>y<sub>p</sub></i> = <i>Ax</i><sup>2</sup><i>e</i><sup>2<i>x</i></sup>. Substituting gives 2<i>Ae</i><sup>2<i>x</i></sup> = <i>e</i><sup>2<i>x</i></sup>, so <i>A</i> = 1/2."
    },
    {
      id: "final2-42",
      lecture: 20,
      topic: "When MUC does not apply",
      kind: "concept",
      q: "Which right-hand side <i>f</i>(<i>x</i>) cannot be handled by the Method of Undetermined Coefficients?",
      choices: [
        "<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup><i>e</i><sup>2<i>x</i></sup>",
        "<i>f</i>(<i>x</i>) = 5 + sin 3<i>x</i>",
        "<i>f</i>(<i>x</i>) = 1/<i>x</i>",
        "<i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> cos <i>x</i>",
      ],
      answer: 2,
      explain: "MUC works when the derivatives of <i>f</i> span a finite family of functions (polynomials, exponentials, sines and cosines, and their products). The derivatives of 1/<i>x</i> are −1/<i>x</i><sup>2</sup>, 2/<i>x</i><sup>3</sup>, … , which never close up into a finite set, so another method is needed."
    },
    {
      id: "final2-43",
      lecture: 21,
      topic: "Cramer's rule with D on the right side",
      kind: "compute",
      q: "The system <i>Dx</i> − <i>y</i> = <i>t</i>, <i>x</i> + <i>Dy</i> = 0 (where <i>D</i> = <i>d</i>/<i>dt</i>) is solved by Cramer's rule. Which single equation for <i>x</i> results?",
      choices: [
        "(<i>D</i><sup>2</sup> + 1)<i>x</i> = <i>t</i>",
        "(<i>D</i><sup>2</sup> + 1)<i>x</i> = 1",
        "(<i>D</i><sup>2</sup> + 1)<i>x</i> = 0",
        "(<i>D</i><sup>2</sup> + 1)<i>x</i> = −<i>t</i>",
      ],
      answer: 1,
      explain: "The coefficient determinant is <i>D</i>·<i>D</i> − (−1)(1) = <i>D</i><sup>2</sup> + 1. For <i>x</i>, replace column 1 by (<i>t</i>, 0): {{d:<i>t</i>,−1;0,<i>D</i>}} = <i>Dt</i> = 1, because <i>D</i> acts on the right-hand side. So (<i>D</i><sup>2</sup> + 1)<i>x</i> = 1; the choice with <i>t</i> forgets that <i>D</i> differentiates it."
    },
    {
      id: "final2-44",
      lecture: 21,
      topic: "Constants in a system",
      kind: "concept",
      q: "Two first-order linear DEs in <i>x</i>(<i>t</i>) and <i>y</i>(<i>t</i>) are reduced by Cramer's rule to one second-order DE for each variable, giving <i>x<sub>c</sub></i> with <i>C</i><sub>1</sub>, <i>C</i><sub>2</sub> and <i>y<sub>c</sub></i> with <i>k</i><sub>1</sub>, <i>k</i><sub>2</sub>. How many arbitrary constants does the final general solution of the system have?",
      choices: [
        "4",
        "2",
        "1",
        "3",
      ],
      answer: 1,
      explain: "A system of <i>n</i> first-order equations has <i>n</i> arbitrary constants, here 2. Substituting <i>x</i> and <i>y</i> back into one of the original equations ties each <i>k</i> to a <i>C</i>, so the four constants reduce to two."
    },
    {
      id: "final2-45",
      lecture: 21,
      topic: "Relating the constants",
      kind: "compute",
      q: "For <i>x</i>′ = <i>x</i> + 2<i>y</i>, <i>y</i>′ = 3<i>x</i> + 2<i>y</i>, the solutions are <i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup>4<i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup> and <i>y</i> = <i>k</i><sub>1</sub><i>e</i><sup>4<i>t</i></sup> + <i>k</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>. How are the <i>k</i>'s related to the <i>C</i>'s?",
      choices: [
        "<i>k</i><sub>1</sub> = 2<i>C</i><sub>1</sub>/3 and <i>k</i><sub>2</sub> = −<i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = 3<i>C</i><sub>1</sub>/2 and <i>k</i><sub>2</sub> = <i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = 3<i>C</i><sub>1</sub> and <i>k</i><sub>2</sub> = −2<i>C</i><sub>2</sub>",
        "<i>k</i><sub>1</sub> = 3<i>C</i><sub>1</sub>/2 and <i>k</i><sub>2</sub> = −<i>C</i><sub>2</sub>",
      ],
      answer: 3,
      explain: "From the first equation, 2<i>y</i> = <i>x</i>′ − <i>x</i> = 3<i>C</i><sub>1</sub><i>e</i><sup>4<i>t</i></sup> − 2<i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>, so <i>y</i> = (3/2)<i>C</i><sub>1</sub><i>e</i><sup>4<i>t</i></sup> − <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>. The second equation agrees: 4<i>k</i><sub>1</sub> = 3<i>C</i><sub>1</sub> + 2<i>k</i><sub>1</sub> and −<i>k</i><sub>2</sub> = 3<i>C</i><sub>2</sub> + 2<i>k</i><sub>2</sub>."
    },
  ]
});
