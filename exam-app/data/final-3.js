(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "final-3",
  unit: "Final",
  set: "3",
  title: "Final exam 3",
  level: "hard",
  lectures: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  blurb: "The harder final: tricky multi-step questions across all 21 lectures.",
  questions: [
    {
      id: "final3-01",
      lecture: 1,
      topic: "Symmetric matrices",
      kind: "concept",
      q: "<i>A</i> and <i>B</i> are symmetric <i>n</i>×<i>n</i> matrices. Which statement must be true?",
      choices: [
        "<i>AB</i> is symmetric",
        "<i>AB</i> + <i>BA</i> is symmetric",
        "<i>AB</i> − <i>BA</i> is symmetric",
        "<i>A</i> − <i>B</i> is skew-symmetric"
      ],
      answer: 1,
      explain: "(<i>AB</i> + <i>BA</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup> + <i>A</i><sup>T</sup><i>B</i><sup>T</sup> = <i>BA</i> + <i>AB</i>. By itself (<i>AB</i>)<sup>T</sup> = <i>BA</i>, which equals <i>AB</i> only when they commute, and <i>AB</i> − <i>BA</i> is skew-symmetric, not symmetric."
    },
    {
      id: "final3-02",
      lecture: 1,
      topic: "Matrices that commute with a given matrix",
      kind: "compute",
      q: "Which matrices <i>X</i> satisfy <i>AX</i> = <i>XA</i> for <i>A</i> = {{m:1,1;0,1}}? (<i>a</i>, <i>b</i>, <i>c</i>, <i>d</i> are any real numbers.)",
      choices: [
        "{{m:<i>a</i>,<i>b</i>;<i>b</i>,<i>a</i>}}",
        "{{m:<i>a</i>,<i>b</i>;0,<i>d</i>}}",
        "{{m:<i>a</i>,<i>b</i>;0,<i>a</i>}}",
        "{{m:<i>a</i>,0;<i>c</i>,<i>a</i>}}"
      ],
      answer: 2,
      explain: "For <i>X</i> = {{m:<i>a</i>,<i>b</i>;<i>c</i>,<i>d</i>}}, <i>AX</i> = {{m:<i>a</i> + <i>c</i>,<i>b</i> + <i>d</i>;<i>c</i>,<i>d</i>}} while <i>XA</i> = {{m:<i>a</i>,<i>a</i> + <i>b</i>;<i>c</i>,<i>c</i> + <i>d</i>}}. Equal entries force <i>c</i> = 0 and <i>d</i> = <i>a</i>, so <i>X</i> = {{m:<i>a</i>,<i>b</i>;0,<i>a</i>}}. A general upper triangular matrix such as diag(1, 2) does not commute with <i>A</i>, so commuting is a strong restriction."
    },
    {
      id: "final3-03",
      lecture: 2,
      topic: "Undoing a sequence of EROs",
      kind: "concept",
      q: "To simplify a system, R2 ← R2 − 3R1 is applied to [<i>A</i>:<i>B</i>], and then R3 ← R3 + 2R2 is applied to the result. Which sequence of row operations restores the original augmented matrix?",
      choices: [
        "First R2 ← R2 + 3R1, then R3 ← R3 − 2R2",
        "First R3 ← R3 − 2R2, then R2 ← R2 + 3R1",
        "First R3 ← R3 + 2R2, then R2 ← R2 − 3R1",
        "First R2 ← R2 + 3R1, then R3 ← R3 + 2R2"
      ],
      answer: 1,
      explain: "Each ERO is undone by the inverse ERO, which is why the solution set is kept, but the undoing must run in reverse order: the last operation is undone first. If R2 is repaired first, row 3 is left holding r3 − 6r1 instead of r3, because it was built from the changed row 2."
    },
    {
      id: "final3-04",
      lecture: 2,
      topic: "GEM on a 4×4 system",
      kind: "compute",
      q: "Solve by GEM: <i>x</i> + <i>y</i> + <i>z</i> + <i>w</i> = 4, 2<i>x</i> + 2<i>y</i> + 3<i>z</i> + <i>w</i> = 5, <i>x</i> + 2<i>y</i> + <i>z</i> + 3<i>w</i> = 10, <i>y</i> − <i>z</i> + 2<i>w</i> = 7. What is <i>w</i>?",
      choices: [
        "3",
        "1",
        "2",
        "4"
      ],
      answer: 2,
      explain: "R2 − 2R1 gives <i>z</i> − <i>w</i> = −3 and R3 − R1 gives <i>y</i> + 2<i>w</i> = 6. Subtracting this from the fourth equation leaves −<i>z</i> = 1, so <i>z</i> = −1 and <i>w</i> = <i>z</i> + 3 = 2 (then <i>y</i> = 2 and <i>x</i> = 1). The value 4 is only the sum <i>x</i> + <i>y</i> + <i>z</i> + <i>w</i>, not <i>w</i>."
    },
    {
      id: "final3-05",
      lecture: 3,
      topic: "Invertibility consequences",
      kind: "concept",
      q: "<i>A</i> is an invertible <i>n</i>×<i>n</i> matrix. Which statement can be false?",
      choices: [
        "<i>A</i> + <i>I</i> is invertible",
        "<i>A</i><sup>T</sup> is invertible",
        "<i>A</i><sup>2</sup> is invertible",
        "<i>A</i><sup>−1</sup><i>A</i><sup>T</sup> is invertible"
      ],
      answer: 0,
      explain: "Take <i>A</i> = −<i>I</i>: it is invertible, but <i>A</i> + <i>I</i> = <i>O</i> is not. Transposes, powers and products of invertible matrices are always invertible, but sums need not be."
    },
    {
      id: "final3-06",
      lecture: 3,
      topic: "Entry of an inverse",
      kind: "compute",
      q: "Let <i>A</i> = {{m:1,0,2;0,1,1;1,1,0}}. What is the entry in row 1, column 3 of <i>A</i><sup>−1</sup>?",
      choices: [
        "1/3",
        "−2/3",
        "−2",
        "2/3"
      ],
      answer: 3,
      explain: "Row-reducing [<i>A</i>|<i>I</i>] (or using |<i>A</i>| = −3 and cofactors) gives <i>A</i><sup>−1</sup> = (1/3){{m:1,−2,2;−1,2,1;1,1,−1}}, so the (1,3) entry is 2/3. The value 1/3 is the (3,1) entry, and −2 forgets to divide by the determinant."
    },
    {
      id: "final3-07",
      lecture: 3,
      topic: "Inverse of a transpose",
      kind: "compute",
      q: "<i>A</i><sup>−1</sup> = {{m:1,2;3,5}} and <b>b</b> = {{m:1;−1}}. Solve <i>A</i><sup>T</sup><b>x</b> = <b>b</b>.",
      choices: [
        "{{m:−1;−2}}",
        "{{m:−2;−3}}",
        "{{m:−7;4}}",
        "{{m:−8;3}}"
      ],
      answer: 1,
      explain: "Since (<i>A</i><sup>T</sup>)<sup>−1</sup> = (<i>A</i><sup>−1</sup>)<sup>T</sup>, <b>x</b> = (<i>A</i><sup>−1</sup>)<sup>T</sup><b>b</b> = {{m:1,3;2,5}}·{{m:1;−1}} = {{m:−2;−3}}. Using <i>A</i><sup>−1</sup><b>b</b> forgets the transpose."
    },
    {
      id: "final3-08",
      lecture: 4,
      topic: "Cramer's rule in reverse",
      kind: "compute",
      q: "<i>A</i><b>x</b> = <b>b</b> is a 3×3 system with |<i>A</i>| = 4. Replacing column 2 of <i>A</i> by <b>b</b> gives determinant −6, replacing column 3 gives 10, and <i>x</i><sub>1</sub> = 1/2. What is <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> + <i>x</i><sub>3</sub>?",
      choices: [
        "6",
        "3/2",
        "9/2",
        "1/2"
      ],
      answer: 1,
      explain: "Cramer's rule gives <i>x</i><sub><i>i</i></sub> = |<i>A</i><sub><i>i</i></sub>|/|<i>A</i>|, so <i>x</i><sub>2</sub> = −6/4 = −3/2 and <i>x</i><sub>3</sub> = 10/4 = 5/2. The sum is 1/2 − 3/2 + 5/2 = 3/2. Adding the determinants without dividing by |<i>A</i>| gives a wrong total."
    },
    {
      id: "final3-09",
      lecture: 4,
      topic: "Cramer's rule with a parameter",
      kind: "compute",
      q: "Consider <i>kx</i> + <i>y</i> = 1, <i>ky</i> + <i>z</i> = 0, <i>x</i> + <i>kz</i> = 0. Which statement about Cramer's rule is correct?",
      choices: [
        "It fails only for <i>k</i> = 1, and for <i>k</i> = 2 it gives <i>y</i> = 1/7",
        "It fails only for <i>k</i> = −1, and for <i>k</i> = 2 it gives <i>y</i> = 1",
        "It fails only for <i>k</i> = −1, and for <i>k</i> = 2 it gives <i>y</i> = 1/9",
        "It fails only for <i>k</i> = −1, and for <i>k</i> = 2 it gives <i>y</i> = −1/9"
      ],
      answer: 2,
      explain: "By Sarrus, |<i>A</i>| = <i>k</i><sup>3</sup> + 1, which is 0 only for <i>k</i> = −1. For <i>k</i> = 2, |<i>A</i>| = 9, and replacing column 2 of <i>A</i> by <b>b</b> = (1, 0, 0) gives determinant 1, so <i>y</i> = 1/9. A sign slip that gives <i>k</i><sup>3</sup> − 1 leads to 1/7, and forgetting to divide by |<i>A</i>| leads to 1."
    },
    {
      id: "final3-10",
      lecture: 5,
      topic: "Cofactors as coefficients",
      kind: "compute",
      q: "The determinant {{d:<i>x</i>,1,2;<i>y</i>,0,3;<i>z</i>,1,1}} can be written as <i>px</i> + <i>qy</i> + <i>rz</i>. What is (<i>p</i>, <i>q</i>, <i>r</i>)?",
      choices: [
        "(−3, 1, 3)",
        "(−3, −1, 3)",
        "(3, −1, −3)",
        "(−3, 1, −3)"
      ],
      answer: 0,
      explain: "Expanding along column 1, the coefficients are the cofactors <i>C</i><sub>11</sub>, <i>C</i><sub>21</sub>, <i>C</i><sub>31</sub>. <i>C</i><sub>11</sub> = +(0·1 − 3·1) = −3, <i>C</i><sub>21</sub> = −(1·1 − 2·1) = 1 and <i>C</i><sub>31</sub> = +(1·3 − 2·0) = 3. Using the minors without the sign grid gives −1 for the middle coefficient."
    },
    {
      id: "final3-11",
      lecture: 5,
      topic: "Cofactor expansion of a 4×4",
      kind: "compute",
      q: "Evaluate {{d:0,2,0,1;3,0,0,0;1,4,2,0;0,1,0,3}}.",
      choices: [
        "30",
        "−10",
        "−20",
        "−30"
      ],
      answer: 3,
      explain: "Expand along row 2, which has one nonzero entry, 3 in position (2,1) with sign (−1)<sup>3</sup> = −. The remaining 3×3 minor {{d:2,0,1;4,2,0;1,0,3}} equals 10, so the determinant is −3·10 = −30; the sign is the usual slip."
    },
    {
      id: "final3-12",
      lecture: 6,
      topic: "Rows summing to zero",
      kind: "concept",
      q: "Every row of a 3×3 matrix <i>A</i> adds up to 0, for example (1, 2, −3), (4, −1, −3) and (2, 5, −7). Which statement is correct?",
      choices: [
        "|<i>A</i>| ≠ 0, because no row of <i>A</i> is a zero row",
        "|<i>A</i>| = 0 only if two rows of <i>A</i> are equal",
        "|<i>A</i>| = 0 and the only solution of <i>A</i><b>x</b> = <b>0</b> is <b>x</b> = <b>0</b>",
        "|<i>A</i>| = 0 and <i>A</i><b>x</b> = <b>0</b> has the nonzero solution (1, 1, 1)"
      ],
      answer: 3,
      explain: "Row sums of 0 mean <i>A</i>(1, 1, 1)<sup>T</sup> = <b>0</b>, so the columns add to the zero vector. Adding columns 1 and 2 to column 3 gives a zero column, so |<i>A</i>| = 0 and <i>A</i> is singular with a nonzero null-space vector. A determinant can vanish without any zero or equal rows."
    },
    {
      id: "final3-13",
      lecture: 6,
      topic: "Determinant when A^T A is a multiple of I",
      kind: "concept",
      q: "<i>A</i> is a real 3×3 matrix with <i>A</i><sup>T</sup><i>A</i> = 4<i>I</i>. Which values can |<i>A</i>| take?",
      choices: [
        "8 only",
        "2 or −2",
        "8 or −8",
        "64 or −64"
      ],
      answer: 2,
      explain: "Taking determinants, |<i>A</i><sup>T</sup>||<i>A</i>| = |<i>A</i>|<sup>2</sup> = |4<i>I</i>| = 4<sup>3</sup> = 64, so |<i>A</i>| = 8 or −8. Both occur: <i>A</i> = 2<i>I</i> and <i>A</i> = diag(−2, 2, 2). Using 4 instead of 4<sup>3</sup> gives ±2, and forgetting the square root gives ±64."
    },
    {
      id: "final3-14",
      lecture: 7,
      topic: "Rank and consistency of a 4×4 system",
      kind: "compute",
      q: "Let <i>A</i> = {{m:1,1,0,0;0,1,1,0;0,0,1,1;1,0,0,<i>k</i>}} and <b>b</b> = (1, 2, 2, 1). Which statement about <i>A</i><b>x</b> = <b>b</b> is correct?",
      choices: [
        "Unique solution if <i>k</i> ≠ 1; infinitely many solutions with one free variable if <i>k</i> = 1",
        "Unique solution if <i>k</i> ≠ 1; no solution if <i>k</i> = 1",
        "Unique solution for every <i>k</i>",
        "Unique solution if <i>k</i> ≠ 1; infinitely many solutions with two free variables if <i>k</i> = 1"
      ],
      answer: 0,
      explain: "R1 − R2 + R3 − R4 gives (0, 0, 0, 1 − <i>k</i>) on the left and 1 − 2 + 2 − 1 = 0 on the right, so the equation (1 − <i>k</i>)<i>w</i> = 0 is the only constraint on the last variable. For <i>k</i> ≠ 1 the rank is 4 and the solution is unique. For <i>k</i> = 1 the last row becomes 0 = 0 and the rank is 3 < 4 with r(<i>A</i>:<i>B</i>) = 3, giving exactly one free variable."
    },
    {
      id: "final3-15",
      lecture: 7,
      topic: "Rank and consistency",
      kind: "concept",
      q: "<i>A</i> is a 3×4 matrix and <i>A</i><b>x</b> = <b>b</b> has a solution for every <b>b</b> in ℝ<sup>3</sup>. Which statement must be true?",
      choices: [
        "For every <b>b</b>, <i>A</i><b>x</b> = <b>b</b> has infinitely many solutions",
        "For some <b>b</b>, <i>A</i><b>x</b> = <b>b</b> has exactly one solution",
        "N(<i>A</i>) = {<b>0</b>}",
        "For some <b>b</b>, r(<i>A</i>:<i>B</i>) > r(<i>A</i>)"
      ],
      answer: 0,
      explain: "Solvable for every <b>b</b> means C(<i>A</i>) = ℝ<sup>3</sup>, so r(<i>A</i>) = 3 and r(<i>A</i>:<i>B</i>) = 3 always. With 4 unknowns, r = 3 < 4 leaves one free variable, so N(<i>A</i>) is a line and every solution set is infinite."
    },
    {
      id: "final3-16",
      lecture: 8,
      topic: "Trivial null space of a square matrix",
      kind: "concept",
      q: "<i>A</i> is a 3×3 matrix and N(<i>A</i>) = {<b>0</b>}. Which statement is true?",
      choices: [
        "C(<i>A</i>) is a plane in ℝ<sup>3</sup>",
        "<i>A</i><b>x</b> = <b>b</b> has infinitely many solutions for some <b>b</b>",
        "<i>A</i><b>x</b> = <b>b</b> is unsolvable for some <b>b</b> in ℝ<sup>3</sup>",
        "<i>A</i><b>x</b> = <b>b</b> is solvable for every <b>b</b> in ℝ<sup>3</sup>"
      ],
      answer: 3,
      explain: "N(<i>A</i>) = {<b>0</b>} means r(<i>A</i>) = 3 = <i>n</i>, and since <i>A</i> is 3×3 the three columns are independent and span ℝ<sup>3</sup>, so C(<i>A</i>) = ℝ<sup>3</sup>. Every <b>b</b> lies in C(<i>A</i>) and the solution is unique; this needs <i>A</i> to be square, since a 4×3 matrix with the same null space would miss some <b>b</b>."
    },
    {
      id: "final3-17",
      lecture: 8,
      topic: "Describing a null space",
      kind: "compute",
      q: "<i>S</i> is the set of all (<i>x</i>, <i>y</i>, <i>z</i>) in ℝ<sup>3</sup> with <i>x</i> + 2<i>y</i> − <i>z</i> = 0 and <i>y</i> − <i>z</i> = 0. Which vector spans <i>S</i>?",
      choices: [
        "(−3, 1, 1)",
        "(−1, 1, 1)",
        "(1, 1, 3)",
        "(2, −1, −1)"
      ],
      answer: 1,
      explain: "<i>S</i> = N(<i>A</i>) for <i>A</i> = {{m:1,2,−1;0,1,−1}}. From the second equation <i>y</i> = <i>z</i>, then <i>x</i> = <i>z</i> − 2<i>y</i> = −<i>z</i>, so <i>S</i> is the line through (−1, 1, 1). The other vectors satisfy only one of the two equations."
    },
    {
      id: "final3-18",
      lecture: 9,
      topic: "Dependent set containing an independent pair",
      kind: "concept",
      q: "<b>u</b>, <b>v</b> and <b>w</b> are vectors in ℝ<sup><i>n</i></sup>. The set {<b>u</b>, <b>v</b>} is linearly independent but {<b>u</b>, <b>v</b>, <b>w</b>} is linearly dependent. Which statement must be true?",
      choices: [
        "<b>w</b> is a scalar multiple of <b>u</b>",
        "<b>w</b> is a linear combination of <b>u</b> and <b>v</b>",
        "{<b>v</b>, <b>w</b>} is linearly dependent",
        "<b>u</b> is a linear combination of <b>v</b> and <b>w</b>"
      ],
      answer: 1,
      explain: "In a nontrivial relation <i>a</i><b>u</b> + <i>b</i><b>v</b> + <i>c</i><b>w</b> = <b>0</b> we must have <i>c</i> ≠ 0, otherwise {<b>u</b>, <b>v</b>} would be dependent, so <b>w</b> is a combination of <b>u</b> and <b>v</b>. The other statements can fail: take <b>u</b> = (1, 0), <b>v</b> = (0, 1), <b>w</b> = (1, 1) for the first and third, and <b>w</b> = <b>v</b> for the last."
    },
    {
      id: "final3-19",
      lecture: 9,
      topic: "Independence with a parameter",
      kind: "compute",
      q: "For which values of <i>k</i> are (1, 2, 1, 0), (0, 1, 1, 1) and (1, 3, 2, <i>k</i>) linearly independent in ℝ<sup>4</sup>?",
      choices: [
        "All <i>k</i> except <i>k</i> = 0",
        "Only <i>k</i> = 1",
        "All real <i>k</i>",
        "All <i>k</i> except <i>k</i> = 1"
      ],
      answer: 3,
      explain: "Compute <b>v</b><sub>3</sub> − <b>v</b><sub>1</sub> − <b>v</b><sub>2</sub> = (0, 0, 0, <i>k</i> − 1). The first two vectors are independent, and the third is a combination of them exactly when this difference is <b>0</b>, i.e. <i>k</i> = 1. So the set is dependent only at <i>k</i> = 1 and independent for every other value."
    },
    {
      id: "final3-20",
      lecture: 10,
      topic: "Dimensions of the four subspaces",
      kind: "concept",
      q: "A matrix <i>A</i> has dim C(<i>A</i><sup>T</sup>) = 3, dim N(<i>A</i>) = 4 and dim N(<i>A</i><sup>T</sup>) = 2. What is the size of <i>A</i>?",
      choices: [
        "7×5",
        "6×7",
        "5×7",
        "5×6"
      ],
      answer: 2,
      explain: "The rank is 3. Rank–nullity gives <i>n</i> = r + dim N(<i>A</i>) = 3 + 4 = 7 columns and <i>m</i> = r + dim N(<i>A</i><sup>T</sup>) = 3 + 2 = 5 rows, so <i>A</i> is 5×7; N(<i>A</i>) lives in ℝ<sup>7</sup> and N(<i>A</i><sup>T</sup>) in ℝ<sup>5</sup>."
    },
    {
      id: "final3-21",
      lecture: 10,
      topic: "Solution set and the four subspaces",
      kind: "concept",
      q: "<i>A</i> is a 4×5 matrix. Every solution of <i>A</i><b>x</b> = <b>b</b> has the form <b>x</b> = (1, 0, 2, 0, 1) + <i>s</i>(1, 1, 0, 0, 0) + <i>t</i>(0, 0, 1, 1, 0) for real <i>s</i> and <i>t</i>. What is dim N(<i>A</i><sup>T</sup>)?",
      choices: [
        "0",
        "2",
        "1",
        "3"
      ],
      answer: 2,
      explain: "The solutions differ by the null-space vectors, so N(<i>A</i>) is spanned by the two independent vectors and dim N(<i>A</i>) = 2. Then r = 5 − 2 = 3, and dim N(<i>A</i><sup>T</sup>) = 4 − 3 = 1. The value 2 is dim N(<i>A</i>) and 3 is the rank."
    },
    {
      id: "final3-22",
      lecture: 11,
      topic: "Residual vector of a least-squares line",
      kind: "compute",
      q: "The line ŷ = <i>mx</i> + <i>c</i> is fitted by least squares to (−1, 0), (0, 0), (1, 1) and (2, 3). Which is the residual vector (<i>y</i><sub>1</sub> − ŷ<sub>1</sub>, …, <i>y</i><sub>4</sub> − ŷ<sub>4</sub>)?",
      choices: [
        "{{m:1/2;−1/2;−1/2;1/2}}",
        "{{m:−1/2;1/2;1/2;−1/2}}",
        "{{m:1/2;−1/2;1/2;−1/2}}",
        "{{m:1/2;1/2;−1/2;−1/2}}"
      ],
      answer: 0,
      explain: "The normal equations 6<i>m</i> + 2<i>c</i> = 7 and 2<i>m</i> + 4<i>c</i> = 4 give <i>m</i> = 1 and <i>c</i> = 1/2, so ŷ = (−1/2, 1/2, 3/2, 5/2) and <i>y</i> − ŷ = (1/2, −1/2, −1/2, 1/2). It is orthogonal to the column of ones and to the column of <i>x</i>-values. The reversed vector ŷ − <i>y</i> is the common sign slip."
    },
    {
      id: "final3-23",
      lecture: 11,
      topic: "Orthogonal subspaces",
      kind: "concept",
      q: "<i>U</i> and <i>W</i> are orthogonal subspaces of ℝ<sup>5</sup> and dim <i>W</i> = 3. What is the largest possible value of dim <i>U</i>?",
      choices: [
        "1",
        "2",
        "3",
        "5"
      ],
      answer: 1,
      explain: "Every vector of <i>U</i> is orthogonal to all of <i>W</i>, so <i>U</i> lies inside the orthogonal complement <i>W</i><sup>⊥</sup>, which has dimension 5 − 3 = 2. Hence dim <i>U</i> ≤ 2, and 2 is reached when <i>U</i> = <i>W</i><sup>⊥</sup>."
    },
    {
      id: "final3-24",
      lecture: 12,
      topic: "Order of composition",
      kind: "compute",
      q: "The plane is first rotated 90° counterclockwise about the origin and then reflected in the line <i>y</i> = <i>x</i>. This single transformation is:",
      choices: [
        "A reflection in the <i>x</i>-axis",
        "A reflection in the <i>y</i>-axis",
        "A rotation by 90° clockwise",
        "A reflection in the line <i>y</i> = −<i>x</i>"
      ],
      answer: 0,
      explain: "With rotation <i>R</i> = {{m:0,−1;1,0}} and reflection <i>F</i> = {{m:0,1;1,0}}, the first-then-second order gives <i>FR</i> = {{m:1,0;0,−1}}, a reflection in the <i>x</i>-axis. The reverse order <i>RF</i> = {{m:−1,0;0,1}} would give the <i>y</i>-axis reflection."
    },
    {
      id: "final3-25",
      lecture: 12,
      topic: "Maps built from linear transformations",
      kind: "concept",
      q: "<i>S</i> and <i>T</i> are linear transformations of ℝ<sup>2</sup> and <b>b</b> ≠ <b>0</b> is a fixed vector. Which of these maps <i>U</i>: ℝ<sup>2</sup> → ℝ<sup>2</sup> is NOT linear?",
      choices: [
        "<i>U</i>(<b>x</b>) = <i>S</i>(<i>T</i>(<b>x</b>))",
        "<i>U</i>(<b>x</b>) = 2<i>S</i>(<b>x</b>) − 3<i>T</i>(<b>x</b>)",
        "<i>U</i>(<b>x</b>) = <i>T</i>(<b>x</b>) + <b>b</b>",
        "<i>U</i>(<b>x</b>) = <i>T</i>(−<b>x</b>)"
      ],
      answer: 2,
      explain: "A linear map sends <b>0</b> to <b>0</b>, but <i>T</i>(<b>x</b>) + <b>b</b> sends <b>0</b> to <b>b</b> ≠ <b>0</b>, so it fails. If <i>S</i> and <i>T</i> have matrices <i>B</i> and <i>A</i>, the other three maps have matrices <i>BA</i>, 2<i>B</i> − 3<i>A</i> and −<i>A</i>, so they are linear."
    },
    {
      id: "final3-26",
      lecture: 13,
      topic: "Geometric multiplicity",
      kind: "compute",
      q: "<i>A</i> = {{m:3,1,<i>a</i>;0,3,0;0,0,3}} where <i>a</i> is any real number. What are the algebraic and geometric multiplicities of λ = 3?",
      choices: [
        "AM = 3 and GM = 3 when <i>a</i> = 0, otherwise GM = 2",
        "AM = 3 and GM = 2 for every <i>a</i>",
        "AM = 3 and GM = 1 for every <i>a</i>",
        "AM = 3 and GM = 3 for every <i>a</i>"
      ],
      answer: 1,
      explain: "|<i>A</i> − λ<i>I</i>| = (3 − λ)<sup>3</sup>, so AM = 3. <i>A</i> − 3<i>I</i> = {{m:0,1,<i>a</i>;0,0,0;0,0,0}} has rank 1 whatever <i>a</i> is (the 1 in position (1,2) is always there), so GM = 3 − 1 = 2 and <i>A</i> is never diagonalizable."
    },
    {
      id: "final3-27",
      lecture: 13,
      topic: "Eigenvectors of a matrix and its transpose",
      kind: "concept",
      q: "<i>A</i> is an <i>n</i>×<i>n</i> matrix. Which statement is NOT always true?",
      choices: [
        "<i>A</i> and <i>A</i><sup>T</sup> have the same eigenvalues",
        "The eigenvalues of <i>A</i> add up to its trace",
        "<i>A</i> and <i>A</i><sup>T</sup> have the same eigenvectors",
        "Every nonzero multiple of an eigenvector of <i>A</i> is again an eigenvector of <i>A</i>"
      ],
      answer: 2,
      explain: "|<i>A</i><sup>T</sup> − λ<i>I</i>| = |<i>A</i> − λ<i>I</i>|, so the eigenvalues agree, but the eigenvectors need not. For <i>A</i> = {{m:1,1;0,2}} the eigenvector for λ = 1 is (1, 0), while for <i>A</i><sup>T</sup> it is (1, −1)."
    },
    {
      id: "final3-28",
      lecture: 14,
      topic: "Order of eigenvectors in C and D",
      kind: "concept",
      q: "<i>A</i> = <i>CDC</i><sup>−1</sup> with <i>C</i> = [<b>v</b><sub>1</sub> <b>v</b><sub>2</sub> <b>v</b><sub>3</sub>] and <i>D</i> = diag(2, 5, −1), where <i>A</i><b>v</b><sub><i>j</i></sub> = λ<sub><i>j</i></sub><b>v</b><sub><i>j</i></sub>. If the columns are reordered as <i>C</i>′ = [<b>v</b><sub>3</sub> <b>v</b><sub>1</sub> <b>v</b><sub>2</sub>], which <i>D</i>′ still gives <i>A</i> = <i>C</i>′<i>D</i>′<i>C</i>′<sup>−1</sup>?",
      choices: [
        "diag(−1, 2, 5)",
        "diag(2, 5, −1)",
        "diag(5, −1, 2)",
        "diag(−1, 5, 2)"
      ],
      answer: 0,
      explain: "The <i>j</i>-th diagonal entry of <i>D</i> must be the eigenvalue of the <i>j</i>-th column of <i>C</i>. The new columns are <b>v</b><sub>3</sub>, <b>v</b><sub>1</sub>, <b>v</b><sub>2</sub>, with eigenvalues −1, 2, 5, so <i>D</i>′ = diag(−1, 2, 5). Keeping <i>D</i> unchanged would mismatch eigenvectors and eigenvalues."
    },
    {
      id: "final3-29",
      lecture: 14,
      topic: "Rebuilding A from C and D",
      kind: "compute",
      q: "<i>C</i> = {{m:1,1;1,2}} has the eigenvectors of <i>A</i> as columns, and <i>D</i> = {{m:3,0;0,1}}. Compute <i>A</i> = <i>CDC</i><sup>−1</sup>.",
      choices: [
        "{{m:−1,2;−4,5}}",
        "{{m:5,4;−2,−1}}",
        "{{m:4,5;5,7}}",
        "{{m:5,−2;4,−1}}"
      ],
      answer: 3,
      explain: "<i>C</i><sup>−1</sup> = {{m:2,−1;−1,1}}. Then <i>CD</i> = {{m:3,1;3,2}} and <i>CDC</i><sup>−1</sup> = {{m:5,−2;4,−1}}. Swapping the order of the diagonal entries, computing <i>C</i><sup>−1</sup><i>DC</i>, or using <i>C</i> in place of <i>C</i><sup>−1</sup> gives the other matrices."
    },
    {
      id: "final3-30",
      lecture: 14,
      topic: "Reading rank and subspaces from A = CDC⁻¹",
      kind: "concept",
      q: "<i>A</i> = <i>CDC</i><sup>−1</sup> with <i>C</i> = [<b>v</b><sub>1</sub> <b>v</b><sub>2</sub> <b>v</b><sub>3</sub>] and <i>D</i> = diag(2, 0, 3). Which statement is correct?",
      choices: [
        "r(<i>A</i>) = 3, because a diagonalizable matrix is invertible",
        "r(<i>A</i>) = 2, N(<i>A</i>) is spanned by <b>v</b><sub>2</sub>, and C(<i>A</i>) is spanned by <b>v</b><sub>1</sub> and <b>v</b><sub>3</sub>",
        "r(<i>A</i>) = 1, N(<i>A</i>) is spanned by <b>v</b><sub>1</sub> and <b>v</b><sub>3</sub>, and C(<i>A</i>) is spanned by <b>v</b><sub>2</sub>",
        "r(<i>A</i>) = 2, N(<i>A</i>) is spanned by <b>v</b><sub>2</sub>, and C(<i>A</i>) is spanned by <b>v</b><sub>1</sub> and <b>v</b><sub>2</sub>"
      ],
      answer: 1,
      explain: "<i>A</i><b>v</b><sub>2</sub> = 0·<b>v</b><sub>2</sub> = <b>0</b>, so <b>v</b><sub>2</sub> spans N(<i>A</i>) and <i>A</i> is singular with r(<i>A</i>) = 3 − 1 = 2. The vectors <b>v</b><sub>1</sub> and <b>v</b><sub>3</sub> satisfy <i>A</i><b>v</b> = 2<b>v</b><sub>1</sub> and 3<b>v</b><sub>3</sub>, so they lie in C(<i>A</i>) and span it. Diagonalizable does not mean invertible; that needs every eigenvalue to be nonzero."
    },
    {
      id: "final3-31",
      lecture: 15,
      topic: "Separable IVP with arctan",
      kind: "compute",
      q: "Solve {{f:dy|dx}} = {{f:1 + <i>y</i><sup>2</sup>|1 + <i>x</i><sup>2</sup>}} with <i>y</i>(0) = 1. What is <i>y</i>(1/3)?",
      choices: [
        "1/3",
        "1/2",
        "4/3",
        "2"
      ],
      answer: 3,
      explain: "Separating gives arctan <i>y</i> = arctan <i>x</i> + <i>C</i>, and <i>y</i>(0) = 1 gives <i>C</i> = π/4. Taking tangents, <i>y</i> = tan(arctan <i>x</i> + π/4) = (1 + <i>x</i>)/(1 − <i>x</i>), so <i>y</i>(1/3) = (4/3)/(2/3) = 2. Dropping <i>C</i> gives <i>y</i> = <i>x</i> and the value 1/3."
    },
    {
      id: "final3-32",
      lecture: 15,
      topic: "Particular and general solutions",
      kind: "concept",
      q: "The DE <i>y</i>′ = 2<i>y</i> − 6 has the complete solution <i>y</i> = <i>Ce</i><sup>2<i>x</i></sup> + 3. Which statement is correct?",
      choices: [
        "<i>y</i> = 3 is a particular solution, obtained with <i>C</i> = 0",
        "<i>y</i> = 3 is not a solution because it has no arbitrary constant",
        "<i>y</i> = <i>Ce</i><sup>2<i>x</i></sup> is also a solution for every <i>C</i>",
        "The complete solution of this first-order DE has two arbitrary constants"
      ],
      answer: 0,
      explain: "A particular solution is the complete solution with a specific constant, so <i>C</i> = 0 gives <i>y</i> = 3, and indeed 0 = 2(3) − 6. The part <i>Ce</i><sup>2<i>x</i></sup> alone gives <i>y</i>′ = 2<i>y</i>, not 2<i>y</i> − 6, and a first-order DE has one constant."
    },
    {
      id: "final3-33",
      lecture: 16,
      topic: "Exact DE with an initial condition",
      kind: "compute",
      q: "Solve (<i>e</i><sup><i>x</i></sup> + <i>y</i>) <i>dx</i> + (<i>x</i> + 2<i>y</i>) <i>dy</i> = 0 with <i>y</i>(0) = 1.",
      choices: [
        "<i>e</i><sup><i>x</i></sup> + <i>xy</i> + <i>y</i><sup>2</sup> = 2",
        "<i>e</i><sup><i>x</i></sup> + <i>xy</i> + <i>y</i><sup>2</sup> = 1",
        "<i>e</i><sup><i>x</i></sup> + <i>xy</i> + 2<i>y</i><sup>2</sup> = 3",
        "<i>xe</i><sup><i>x</i></sup> + <i>xy</i> + <i>y</i><sup>2</sup> = 1"
      ],
      answer: 0,
      explain: "<i>M</i><sub><i>y</i></sub> = 1 = <i>N</i><sub><i>x</i></sub>, so the DE is exact. <i>F</i> = ∫<i>M dx</i> + <i>g</i>(<i>y</i>) = <i>e</i><sup><i>x</i></sup> + <i>xy</i> + <i>g</i>(<i>y</i>), and <i>F</i><sub><i>y</i></sub> = <i>x</i> + <i>g</i>′ = <i>x</i> + 2<i>y</i> gives <i>g</i> = <i>y</i><sup>2</sup>. At (0, 1), <i>F</i> = 1 + 0 + 1 = 2, so the constant is 2, not 1."
    },
    {
      id: "final3-34",
      lecture: 16,
      topic: "FOLDE with a resonant right side",
      kind: "compute",
      q: "Find the general solution of <i>y</i>′ + 2<i>y</i> = <i>e</i><sup>−2<i>x</i></sup>.",
      choices: [
        "<i>y</i> = (<i>x</i> + <i>C</i>)<i>e</i><sup>2<i>x</i></sup>",
        "<i>y</i> = (<i>x</i> + <i>C</i>)<i>e</i><sup>−2<i>x</i></sup>",
        "<i>y</i> = <i>Ce</i><sup>−2<i>x</i></sup> + <i>e</i><sup>−2<i>x</i></sup>",
        "<i>y</i> = <i>Cxe</i><sup>−2<i>x</i></sup>"
      ],
      answer: 1,
      explain: "Φ = <i>e</i><sup>∫2 <i>dx</i></sup> = <i>e</i><sup>2<i>x</i></sup>, so <i>y</i>Φ = ∫<i>e</i><sup>2<i>x</i></sup><i>e</i><sup>−2<i>x</i></sup> <i>dx</i> = ∫1 <i>dx</i> = <i>x</i> + <i>C</i>. Dividing by Φ gives (<i>x</i> + <i>C</i>)<i>e</i><sup>−2<i>x</i></sup>. The tempting <i>Ce</i><sup>−2<i>x</i></sup> + <i>e</i><sup>−2<i>x</i></sup> is just a multiple of <i>e</i><sup>−2<i>x</i></sup> and does not satisfy the DE."
    },
    {
      id: "final3-35",
      lecture: 17,
      topic: "Integrating factor Φ(x)",
      kind: "compute",
      q: "Solve (2<i>y</i><sup>2</sup> + 3<i>x</i>) <i>dx</i> + 2<i>xy</i> <i>dy</i> = 0 with <i>y</i>(1) = 1 using an integrating factor.",
      choices: [
        "<i>x</i><sup>2</sup><i>y</i><sup>2</sup> + <i>x</i><sup>3</sup> = 1",
        "2<i>xy</i><sup>2</sup> + (3/2)<i>x</i><sup>2</sup> = 7/2",
        "<i>x</i><sup>2</sup><i>y</i><sup>2</sup> + <i>x</i><sup>3</sup> = 2",
        "<i>x</i><sup>2</sup><i>y</i><sup>2</sup> + 3<i>x</i><sup>3</sup> = 4"
      ],
      answer: 2,
      explain: "<i>M</i><sub><i>y</i></sub> = 4<i>y</i> and <i>N</i><sub><i>x</i></sub> = 2<i>y</i>, so (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = 2<i>y</i>/(2<i>xy</i>) = 1/<i>x</i> and Φ = <i>x</i>. The exact equation (2<i>xy</i><sup>2</sup> + 3<i>x</i><sup>2</sup>) <i>dx</i> + 2<i>x</i><sup>2</sup><i>y</i> <i>dy</i> = 0 has <i>F</i> = <i>x</i><sup>2</sup><i>y</i><sup>2</sup> + <i>x</i><sup>3</sup>, and at (1, 1) it equals 2. Integrating the original <i>M</i> directly (without Φ) does not give a solution."
    },
    {
      id: "final3-36",
      lecture: 17,
      topic: "Choosing Φ(x) or Φ(y)",
      kind: "concept",
      q: "Which of these DEs can be made exact by an integrating factor that depends on <i>y</i> alone?",
      choices: [
        "(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 1) <i>dx</i> − 2<i>xy</i> <i>dy</i> = 0",
        "(<i>x</i><sup>2</sup> + 2<i>y</i>) <i>dx</i> − <i>x</i> <i>dy</i> = 0",
        "<i>xy</i> <i>dx</i> + (<i>x</i> + <i>y</i>) <i>dy</i> = 0",
        "<i>y</i> <i>dx</i> + (3<i>x</i> − <i>y</i><sup>2</sup>) <i>dy</i> = 0"
      ],
      answer: 3,
      explain: "For the keyed equation −(<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>M</i> = −(1 − 3)/<i>y</i> = 2/<i>y</i>, a function of <i>y</i> alone, so Φ = <i>y</i><sup>2</sup> works. The first two DEs give (<i>M</i><sub><i>y</i></sub> − <i>N</i><sub><i>x</i></sub>)/<i>N</i> = −2/<i>x</i> and −3/<i>x</i>, which suits Φ(<i>x</i>) instead, and for the third both quotients depend on <i>x</i> and <i>y</i>."
    },
    {
      id: "final3-37",
      lecture: 18,
      topic: "Model with a growing input",
      kind: "compute",
      q: "Orders arrive at rate 2<i>t</i> per day (<i>t</i> in days) and are processed at a rate equal to the backlog <i>B</i>, so {{f:dB|dt}} = 2<i>t</i> − <i>B</i> with <i>B</i>(0) = 0. What is <i>B</i>(ln 2)?",
      choices: [
        "2 ln 2 − 2",
        "2 ln 2 − 3/2",
        "2 ln 2 − 1",
        "2 ln 2 + 1"
      ],
      answer: 2,
      explain: "Write <i>B</i>′ + <i>B</i> = 2<i>t</i>, so Φ = <i>e</i><sup><i>t</i></sup> and <i>Be</i><sup><i>t</i></sup> = ∫2<i>te</i><sup><i>t</i></sup> <i>dt</i> = 2(<i>t</i> − 1)<i>e</i><sup><i>t</i></sup> + <i>C</i>. Then <i>B</i> = 2(<i>t</i> − 1) + <i>Ce</i><sup>−<i>t</i></sup>, and <i>B</i>(0) = 0 gives <i>C</i> = 2. At <i>t</i> = ln 2, <i>B</i> = 2 ln 2 − 2 + 2(1/2) = 2 ln 2 − 1."
    },
    {
      id: "final3-38",
      lecture: 18,
      topic: "Reducibility test for a SHODE",
      kind: "concept",
      q: "A SHODE is reducible to first order, as in Lecture 18, when its left side equals <i>d</i><sup><i>n</i>−1</sup>/<i>dx</i><sup><i>n</i>−1</sup>[<i>f</i>(<i>x</i>, <i>y</i>, <i>y</i>′)] and its right side depends on <i>x</i> alone. Which of these DEs passes this test?",
      choices: [
        "<i>y</i>″ + <i>xy</i>′ = <i>x</i>",
        "<i>y</i>″ + <i>y</i> = <i>x</i>",
        "<i>y</i>″ + (<i>y</i>′)<sup>2</sup> = <i>x</i>",
        "<i>y</i>″ + 2<i>xy</i>′ + 2<i>y</i> = <i>x</i><sup>2</sup>"
      ],
      answer: 3,
      explain: "For the keyed DE the left side is the derivative of <i>y</i>′ + 2<i>xy</i>, so integrating once gives the FOLDE <i>y</i>′ + 2<i>xy</i> = <i>x</i><sup>3</sup>/3 + <i>C</i><sub>1</sub>. In the others the lower-order part is not an exact derivative: <i>xy</i>′ is (<i>xy</i>)′ − <i>y</i>, which leaves a stray <i>y</i>, and neither <i>y</i> nor (<i>y</i>′)<sup>2</sup> is the derivative of a function of <i>x</i>, <i>y</i> and <i>y</i>′."
    },
    {
      id: "final3-39",
      lecture: 19,
      topic: "IVP for a third-order equation",
      kind: "compute",
      q: "Solve (<i>D</i><sup>3</sup> − <i>D</i>)<i>y</i> = 0 with <i>y</i>(0) = 1, <i>y</i>′(0) = 1 and <i>y</i>″(0) = 0. What is <i>y</i>(ln 2)?",
      choices: [
        "3/4",
        "9/4",
        "3/2",
        "7/4"
      ],
      answer: 3,
      explain: "The roots are 0, 1, −1, so <i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>e</i><sup><i>x</i></sup> + <i>C</i><sub>3</sub><i>e</i><sup>−<i>x</i></sup>. The conditions give <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> + <i>C</i><sub>3</sub> = 1, <i>C</i><sub>2</sub> − <i>C</i><sub>3</sub> = 1 and <i>C</i><sub>2</sub> + <i>C</i><sub>3</sub> = 0, so <i>C</i><sub>2</sub> = 1/2, <i>C</i><sub>3</sub> = −1/2, <i>C</i><sub>1</sub> = 1. Then <i>y</i>(ln 2) = 1 + (2 − 1/2)/2 = 7/4; omitting the constant term gives 3/4."
    },
    {
      id: "final3-40",
      lecture: 19,
      topic: "Repeated complex roots",
      kind: "concept",
      q: "Which of these cannot be the complementary function of a third-order homogeneous linear DE with real constant coefficients?",
      choices: [
        "<i>y</i> = <i>C</i><sub>1</sub><i>e</i><sup>2<i>x</i></sup> + <i>C</i><sub>2</sub><i>xe</i><sup>2<i>x</i></sup> + <i>C</i><sub>3</sub><i>x</i><sup>2</sup><i>e</i><sup>2<i>x</i></sup>",
        "<i>y</i> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> cos 3<i>x</i> + <i>C</i><sub>3</sub> sin 3<i>x</i>",
        "<i>y</i> = <i>e</i><sup><i>x</i></sup>(<i>C</i><sub>1</sub> cos <i>x</i> + <i>C</i><sub>2</sub> sin <i>x</i>) + <i>C</i><sub>3</sub><i>e</i><sup>−2<i>x</i></sup>",
        "<i>y</i> = <i>C</i><sub>1</sub> cos <i>x</i> + <i>C</i><sub>2</sub><i>x</i> cos <i>x</i> + <i>C</i><sub>3</sub> sin <i>x</i>"
      ],
      answer: 3,
      explain: "A term <i>x</i> cos <i>x</i> comes from a repeated complex root <i>i</i>, and with real coefficients −<i>i</i> is repeated too, which also brings <i>x</i> sin <i>x</i> and makes the order at least 4. The other three come from (<i>m</i> − 2)<sup>3</sup>, <i>m</i>(<i>m</i><sup>2</sup> + 9) and (<i>m</i><sup>2</sup> − 2<i>m</i> + 2)(<i>m</i> + 2), all real cubics."
    },
    {
      id: "final3-41",
      lecture: 20,
      topic: "Form of y_p with a simple duplication",
      kind: "concept",
      q: "For (<i>D</i> − 1)(<i>D</i> + 2)<i>y</i> = <i>xe</i><sup><i>x</i></sup>, what is the correct form of <i>y</i><sub>p</sub> under MUC?",
      choices: [
        "<i>x</i>(<i>Ax</i> + <i>B</i>)<i>e</i><sup><i>x</i></sup>",
        "(<i>Ax</i> + <i>B</i>)<i>e</i><sup><i>x</i></sup>",
        "<i>x</i><sup>2</sup>(<i>Ax</i> + <i>B</i>)<i>e</i><sup><i>x</i></sup>",
        "<i>Axe</i><sup><i>x</i></sup>"
      ],
      answer: 0,
      explain: "The roots are 1 and −2, so <i>y</i><sub>c</sub> = <i>C</i><sub>1</sub><i>e</i><sup><i>x</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>−2<i>x</i></sup>. The basic guess (<i>Ax</i> + <i>B</i>)<i>e</i><sup><i>x</i></sup> contains <i>Be</i><sup><i>x</i></sup>, which duplicates <i>y</i><sub>c</sub>, so multiply by <i>x</i> once, since 1 is a simple root. A second factor of <i>x</i> would be needed only for a double root."
    },
    {
      id: "final3-42",
      lecture: 20,
      topic: "MUC with resonance",
      kind: "compute",
      q: "Find a particular solution of <i>y</i>″ + 9<i>y</i> = 12 cos 3<i>x</i> by MUC.",
      choices: [
        "<i>y</i><sub>p</sub> = <i>x</i> sin 3<i>x</i>",
        "<i>y</i><sub>p</sub> = 2<i>x</i> cos 3<i>x</i>",
        "<i>y</i><sub>p</sub> = (4/3) cos 3<i>x</i>",
        "<i>y</i><sub>p</sub> = 2<i>x</i> sin 3<i>x</i>"
      ],
      answer: 3,
      explain: "<i>y</i><sub>c</sub> = <i>C</i><sub>1</sub> cos 3<i>x</i> + <i>C</i><sub>2</sub> sin 3<i>x</i> duplicates the usual guess, so use <i>y</i><sub>p</sub> = <i>x</i>(<i>A</i> cos 3<i>x</i> + <i>B</i> sin 3<i>x</i>). Substituting, (<i>y</i><sub>p</sub>)″ + 9<i>y</i><sub>p</sub> = 6<i>B</i> cos 3<i>x</i> − 6<i>A</i> sin 3<i>x</i> = 12 cos 3<i>x</i>, so <i>B</i> = 2 and <i>A</i> = 0. The unmodified guess would give 0 = 12 cos 3<i>x</i>."
    },
    {
      id: "final3-43",
      lecture: 20,
      topic: "Superposition of particular integrals",
      kind: "concept",
      q: "For <i>y</i>″ − <i>y</i> = <i>x</i> a particular integral is <i>y</i><sub>p</sub> = −<i>x</i>, and for <i>y</i>″ − <i>y</i> = <i>e</i><sup><i>x</i></sup> one is <i>y</i><sub>p</sub> = <sup>1</sup>/<sub>2</sub><i>xe</i><sup><i>x</i></sup>. Which is a particular integral of <i>y</i>″ − <i>y</i> = 4<i>x</i> − 6<i>e</i><sup><i>x</i></sup>?",
      choices: [
        "<i>y</i><sub>p</sub> = −4<i>x</i> + 3<i>xe</i><sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = −4<i>x</i> − 12<i>xe</i><sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = −4<i>x</i> − 3<i>xe</i><sup><i>x</i></sup>",
        "<i>y</i><sub>p</sub> = 4<i>x</i> − 3<i>xe</i><sup><i>x</i></sup>"
      ],
      answer: 2,
      explain: "The operator is linear, so the right side 4<i>x</i> − 6<i>e</i><sup><i>x</i></sup> = 4(<i>x</i>) − 6(<i>e</i><sup><i>x</i></sup>) has the particular integral 4(−<i>x</i>) − 6(<sup>1</sup>/<sub>2</sub><i>xe</i><sup><i>x</i></sup>) = −4<i>x</i> − 3<i>xe</i><sup><i>x</i></sup>. Check: (−3<i>xe</i><sup><i>x</i></sup>)″ − (−3<i>xe</i><sup><i>x</i></sup>) = −3·2<i>e</i><sup><i>x</i></sup> = −6<i>e</i><sup><i>x</i></sup>. The other choices have a wrong sign or the factor 6 used without halving."
    },
    {
      id: "final3-44",
      lecture: 21,
      topic: "System with a repeated root",
      kind: "compute",
      q: "For <i>x</i>′ = <i>x</i> + <i>y</i> and <i>y</i>′ = −<i>x</i> + 3<i>y</i> (′ is <i>d</i>/<i>dt</i>), Cramer's rule gives <i>x</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>. Which is <i>y</i>?",
      choices: [
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> + <i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>",
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>",
        "<i>y</i> = (<i>C</i><sub>1</sub> − <i>C</i><sub>2</sub> + <i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>",
        "<i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> + 2<i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>"
      ],
      answer: 0,
      explain: "The first equation gives <i>y</i> = <i>x</i>′ − <i>x</i>. With <i>x</i>′ = (<i>C</i><sub>2</sub> + 2<i>C</i><sub>1</sub> + 2<i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>, this is <i>y</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> + <i>C</i><sub>2</sub><i>t</i>)<i>e</i><sup>2<i>t</i></sup>. Giving <i>y</i> the same constants as <i>x</i> ignores the link between the <i>k</i>'s and the <i>C</i>'s and fails the second equation."
    },
    {
      id: "final3-45",
      lecture: 21,
      topic: "Initial conditions for a system",
      kind: "compute",
      q: "For <i>x</i>′ = <i>x</i> + 2<i>y</i> and <i>y</i>′ = 2<i>x</i> + <i>y</i> (′ is <i>d</i>/<i>dt</i>) with <i>x</i>(0) = 3 and <i>y</i>(0) = 1, what is <i>x</i>(ln 2)?",
      choices: [
        "9",
        "33/2",
        "17/2",
        "51/4"
      ],
      answer: 1,
      explain: "Cramer's rule gives (<i>D</i> − 3)(<i>D</i> + 1) for both variables, so <i>x</i> = <i>C</i><sub>1</sub><i>e</i><sup>3<i>t</i></sup> + <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>. From <i>x</i>′ = <i>x</i> + 2<i>y</i>, <i>y</i> = (<i>x</i>′ − <i>x</i>)/2 = <i>C</i><sub>1</sub><i>e</i><sup>3<i>t</i></sup> − <i>C</i><sub>2</sub><i>e</i><sup>−<i>t</i></sup>, so only two constants remain. Then <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub> = 3 and <i>C</i><sub>1</sub> − <i>C</i><sub>2</sub> = 1 give <i>C</i><sub>1</sub> = 2, <i>C</i><sub>2</sub> = 1, and <i>x</i>(ln 2) = 2·8 + 1/2 = 33/2."
    }
  ]
});
