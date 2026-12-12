(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "le1-b",
  unit: "LE 1",
  set: "B",
  title: "LE 1 Set B",
  lectures: [1, 2, 3, 4, 5, 6, 7],
  blurb: "Matrices, row reduction, inverses, LU, determinants, Cramer's rule and rank.",
  questions: [
    {
      "id": "le1b-01",
      "lecture": 1,
      "topic": "Special matrices",
      "kind": "concept",
      "q": "Which matrix is both upper triangular and lower triangular, but is NOT a scalar matrix?",
      "choices": [
        "{{m:3,0;0,3}}",
        "{{m:3,1;0,2}}",
        "{{m:3,0;1,2}}",
        "{{m:3,0;0,2}}"
      ],
      "answer": 3,
      "explain": "A matrix that is both upper and lower triangular has zeros off the diagonal, so it is diagonal. It is scalar only if the diagonal entries are all equal, which rules out {{m:3,0;0,3}}. The other two are triangular on one side only."
    },
    {
      "id": "le1b-02",
      "lecture": 1,
      "topic": "AB = O with nonzero factors",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:1,−1;−1,1}} and <i>B</i> = {{m:1,2;1,2}}. Find <i>AB</i>.",
      "choices": [
        "{{m:−1,1;−1,1}}",
        "{{m:0,0;0,0}}",
        "{{m:2,4;2,4}}",
        "{{m:1,−2;−1,2}}"
      ],
      "answer": 1,
      "explain": "Row 1 of <i>A</i> times each column of <i>B</i> gives 1 − 1 = 0 and 2 − 2 = 0, and row 2 does the same. So <i>AB</i> = <i>O</i> although neither <i>A</i> nor <i>B</i> is the zero matrix. (<i>BA</i> is a different matrix, {{m:−1,1;−1,1}}.)"
    },
    {
      "id": "le1b-03",
      "lecture": 1,
      "topic": "Trace and transpose",
      "kind": "compute",
      "q": "Let <i>A</i> = {{m:1,2;0,3}} and <i>B</i> = {{m:4,1;0,2}}. What is the trace of <i>A</i><sup>T</sup><i>B</i>?",
      "choices": [
        "10",
        "12",
        "24",
        "6"
      ],
      "answer": 1,
      "explain": "<i>A</i><sup>T</sup> = {{m:1,0;2,3}}, so <i>A</i><sup>T</sup><i>B</i> = {{m:4,1;8,8}}. Its trace, the sum of the diagonal entries, is 4 + 8 = 12. Using <i>AB</i> gives 10, and multiplying the separate traces gives 24."
    },
    {
      "id": "le1b-04",
      "lecture": 1,
      "topic": "Row equivalence",
      "kind": "concept",
      "q": "Matrix <i>B</i> is row equivalent to matrix <i>A</i>. Which statement must be true?",
      "choices": [
        "<i>A</i><b>x</b> = <b>0</b> and <i>B</i><b>x</b> = <b>0</b> have the same solutions",
        "<i>A</i> = <i>B</i>",
        "|<i>A</i>| = |<i>B</i>|",
        "<i>A</i> and <i>B</i> have the same trace"
      ],
      "answer": 0,
      "explain": "Row equivalent means <i>B</i> comes from <i>A</i> by a sequence of EROs, and EROs keep the solution set of a homogeneous system. The matrices themselves differ, and scaling or swapping rows changes the determinant and the trace."
    },
    {
      "id": "le1b-05",
      "lecture": 1,
      "topic": "Symmetric matrices",
      "kind": "concept",
      "q": "<i>A</i> is any square matrix. Which of these is always symmetric?",
      "choices": [
        "<i>A</i> − <i>A</i><sup>T</sup>",
        "<i>A</i><sup>2</sup>",
        "<i>A</i> + <i>A</i><sup>T</sup>",
        "<i>A</i>(<i>A</i><sup>T</sup>)<sup>−1</sup>"
      ],
      "answer": 2,
      "explain": "(<i>A</i> + <i>A</i><sup>T</sup>)<sup>T</sup> = <i>A</i><sup>T</sup> + <i>A</i> = <i>A</i> + <i>A</i><sup>T</sup>. In contrast, <i>A</i> − <i>A</i><sup>T</sup> is skew-symmetric, and <i>A</i><sup>2</sup> need not be symmetric."
    },
    {
      "id": "le1b-06",
      "lecture": 2,
      "topic": "EROs as matrix multiplication",
      "kind": "concept",
      "q": "Which matrix <i>E</i> makes <i>EA</i> the result of applying <i>R</i><sub>2</sub> ← <i>R</i><sub>2</sub> − 3<i>R</i><sub>1</sub> to any 3×3 matrix <i>A</i>?",
      "choices": [
        "{{m:1,0,0;3,1,0;0,0,1}}",
        "{{m:1,−3,0;0,1,0;0,0,1}}",
        "{{m:1,0,0;0,1,0;−3,0,1}}",
        "{{m:1,0,0;−3,1,0;0,0,1}}"
      ],
      "answer": 3,
      "explain": "Apply the same ERO to <i>I</i>. Row 2 of <i>E</i> is (−3, 1, 0), so row 2 of <i>EA</i> is −3(row 1 of <i>A</i>) + (row 2 of <i>A</i>). The other matrices add instead of subtract, or change a different row."
    },
    {
      "id": "le1b-07",
      "lecture": 2,
      "topic": "Gaussian elimination",
      "kind": "compute",
      "q": "After applying GEM to<br><i>x</i> + <i>y</i> + <i>z</i> = 4<br>2<i>x</i> − <i>y</i> + <i>z</i> = 8<br><i>x</i> + 2<i>y</i> − <i>z</i> = −3<br>and back substituting, what is <i>z</i>?",
      "choices": [
        "3",
        "2",
        "−1",
        "1"
      ],
      "answer": 0,
      "explain": "<i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> gives −3<i>y</i> − <i>z</i> = 0 and <i>R</i><sub>3</sub> − <i>R</i><sub>1</sub> gives <i>y</i> − 2<i>z</i> = −7. Eliminating <i>y</i> leaves −7<i>z</i> = −21, so <i>z</i> = 3, then <i>y</i> = −1 and <i>x</i> = 2."
    },
    {
      "id": "le1b-08",
      "lecture": 2,
      "topic": "Row-echelon form",
      "kind": "concept",
      "q": "Which matrix is NOT in row-echelon form?",
      "choices": [
        "{{m:1,2,3;0,1,4;0,0,1}}",
        "{{m:1,0,5;0,0,1;0,0,0}}",
        "{{m:0,1,2;0,0,1;0,0,0}}",
        "{{m:1,2,3;0,0,1;0,1,2}}"
      ],
      "answer": 3,
      "explain": "In REF the pivots must move strictly to the right going down. In the correct choice the pivot of row 3 (column 2) is to the left of the pivot of row 2 (column 3). The other three satisfy every REF condition."
    },
    {
      "id": "le1b-09",
      "lecture": 2,
      "topic": "GEM versus GJRM",
      "kind": "concept",
      "q": "What is the main difference between GEM and GJRM?",
      "choices": [
        "GEM uses only row swaps, while GJRM uses only scaling",
        "GEM stops at REF and finishes with back substitution; GJRM continues to RREF, so the solution can be read off directly",
        "GJRM changes the solution set of the system, while GEM does not",
        "GEM works only for square systems, while GJRM works for any system"
      ],
      "answer": 1,
      "explain": "Both methods use the same three EROs and keep the solution set. GEM reduces to REF and then back substitutes. GJRM also clears the entries above each pivot, reaching RREF."
    },
    {
      "id": "le1b-10",
      "lecture": 3,
      "topic": "Inverse by [A:I]",
      "kind": "compute",
      "q": "Find the (1,3) entry of the inverse of <i>A</i> = {{m:1,2,0;0,1,3;0,0,1}}.",
      "choices": [
        "6",
        "−6",
        "−3",
        "3"
      ],
      "answer": 0,
      "explain": "Solve <i>A</i><b>c</b> = (0, 0, 1) for the third column of <i>A</i><sup>−1</sup>: <i>c</i><sub>3</sub> = 1, <i>c</i><sub>2</sub> + 3<i>c</i><sub>3</sub> = 0 gives <i>c</i><sub>2</sub> = −3, and <i>c</i><sub>1</sub> + 2<i>c</i><sub>2</sub> = 0 gives <i>c</i><sub>1</sub> = 6. Row reducing [<i>A</i>:<i>I</i>] gives the same entry."
    },
    {
      "id": "le1b-11",
      "lecture": 3,
      "topic": "Solving with the inverse",
      "kind": "compute",
      "q": "For <i>A</i> = {{m:3,1;5,2}}, the inverse is <i>A</i><sup>−1</sup> = {{m:2,−1;−5,3}}. Solve <i>A</i><b>x</b> = {{m:3;4}}.",
      "choices": [
        "{{m:13;23}}",
        "{{m:−2;3}}",
        "{{m:2;−3}}",
        "{{m:5;−7}}"
      ],
      "answer": 2,
      "explain": "Multiply by the inverse on the left: <b>x</b> = <i>A</i><sup>−1</sup><b>b</b> = {{m:2·3 + (−1)·4;−5·3 + 3·4}} = {{m:2;−3}}. Check: 6 − 3 = 3 and 10 − 6 = 4. Multiplying <b>b</b> by <i>A</i> instead of <i>A</i><sup>−1</sup> gives the wrong vector (13, 23)."
    },
    {
      "id": "le1b-12",
      "lecture": 3,
      "topic": "Invertible times a zero product",
      "kind": "concept",
      "q": "<i>A</i> is an invertible matrix and <i>AB</i> = <i>O</i>. What can we conclude about <i>B</i>?",
      "choices": [
        "<i>B</i> = <i>O</i>",
        "<i>B</i> is invertible",
        "<i>B</i> can be any nonzero matrix",
        "<i>B</i> is nonzero but singular"
      ],
      "answer": 0,
      "explain": "Multiply <i>AB</i> = <i>O</i> on the left by <i>A</i><sup>−1</sup>: <i>B</i> = <i>A</i><sup>−1</sup><i>O</i> = <i>O</i>. Nonzero <i>B</i> with <i>AB</i> = <i>O</i> is only possible when <i>A</i> is singular."
    },
    {
      "id": "le1b-13",
      "lecture": 3,
      "topic": "Inverse of a product",
      "kind": "compute",
      "q": "<i>A</i> and <i>B</i> are invertible with <i>A</i><sup>−1</sup> = {{m:1,2;0,1}} and <i>B</i><sup>−1</sup> = {{m:1,0;3,1}}. Find (<i>AB</i>)<sup>−1</sup>.",
      "choices": [
        "{{m:7,2;3,1}}",
        "{{m:1,2;3,7}}",
        "{{m:2,2;3,2}}",
        "{{m:1,3;2,7}}"
      ],
      "answer": 1,
      "explain": "(<i>AB</i>)<sup>−1</sup> = <i>B</i><sup>−1</sup><i>A</i><sup>−1</sup>, with the order reversed: {{m:1,0;3,1}}{{m:1,2;0,1}} = {{m:1,2;3,7}}. The product <i>A</i><sup>−1</sup><i>B</i><sup>−1</sup> is the common wrong answer."
    },
    {
      "id": "le1b-14",
      "lecture": 3,
      "topic": "LU decomposition",
      "kind": "compute",
      "q": "Decompose <i>A</i> = {{m:2,4,6;1,4,7;3,7,15}} as <i>LU</i> with every diagonal entry of <i>U</i> equal to 1. What is <i>u</i><sub>23</sub>?",
      "choices": [
        "4",
        "5",
        "2",
        "3"
      ],
      "answer": 2,
      "explain": "<i>l</i><sub>11</sub> = 2, <i>l</i><sub>21</sub> = 1, so <i>u</i><sub>12</sub> = 2 and <i>u</i><sub>13</sub> = 3. Then <i>l</i><sub>22</sub> = 4 − 1·2 = 2 and <i>u</i><sub>23</sub> = (7 − <i>l</i><sub>21</sub><i>u</i><sub>13</sub>)/<i>l</i><sub>22</sub> = (7 − 3)/2 = 2. Forgetting to divide by <i>l</i><sub>22</sub> gives 4."
    },
    {
      "id": "le1b-15",
      "lecture": 4,
      "topic": "Solving with LU",
      "kind": "compute",
      "q": "<i>A</i> = <i>LU</i> with <i>L</i> = {{m:2,0,0;1,1,0;3,1,2}} and <i>U</i> = {{m:1,2,1;0,1,3;0,0,1}}. To solve <i>A</i><b>x</b> = {{m:8;8;18}}, forward substitution is applied to <i>L</i><b>y</b> = <b>b</b>. What is <b>y</b>?",
      "choices": [
        "{{m:4;4;1}}",
        "{{m:1;1;1}}",
        "{{m:4;4;2}}",
        "{{m:8;0;−6}}"
      ],
      "answer": 0,
      "explain": "<i>y</i><sub>1</sub> = 8/2 = 4, <i>y</i><sub>2</sub> = 8 − 4 = 4, <i>y</i><sub>3</sub> = (18 − 3·4 − 4)/2 = 1. (Back substitution on <i>U</i><b>x</b> = <b>y</b> would then give <b>x</b> = (1, 1, 1), which is the final answer, not <b>y</b>.)"
    },
    {
      "id": "le1b-16",
      "lecture": 4,
      "topic": "Determinant and invertibility",
      "kind": "concept",
      "q": "What is the determinant of {{m:2,−3;−4,6}}, and is the matrix invertible?",
      "choices": [
        "The determinant is 24, so it is invertible",
        "The determinant is 0, so it is invertible",
        "The determinant is 0, so it is not invertible",
        "The determinant is 12, so it is invertible"
      ],
      "answer": 2,
      "explain": "For a 2×2 matrix the determinant is <i>ad</i> − <i>bc</i> = 2·6 − (−3)(−4) = 12 − 12 = 0. A square matrix is invertible exactly when its determinant is nonzero."
    },
    {
      "id": "le1b-17",
      "lecture": 4,
      "topic": "Cramer's rule",
      "kind": "concept",
      "q": "The 3×3 system <i>A</i><b>x</b> = <b>b</b> has |<i>A</i>| = 0. What does this say about Cramer's rule?",
      "choices": [
        "It gives <i>x<sub>i</sub></i> = 0 for every unknown",
        "It still works, because |<i>A<sub>i</sub></i>|/0 is defined as 0",
        "It can be used, and then the system has exactly one solution",
        "It cannot be used, because it needs |<i>A</i>| ≠ 0; the system has no solution or infinitely many"
      ],
      "answer": 3,
      "explain": "Cramer's rule says <i>x<sub>i</sub></i> = |<i>A<sub>i</sub></i>|/|<i>A</i>|, which requires |<i>A</i>| ≠ 0. When |<i>A</i>| = 0 the matrix is singular, so there is never a unique solution."
    },
    {
      "id": "le1b-18",
      "lecture": 4,
      "topic": "Cramer's rule",
      "kind": "compute",
      "q": "Use Cramer's rule to find <i>x</i><sub>1</sub> in<br><i>x</i><sub>1</sub> + <i>x</i><sub>2</sub> = 4<br><i>x</i><sub>2</sub> + <i>x</i><sub>3</sub> = 6<br><i>x</i><sub>1</sub> + <i>x</i><sub>3</sub> = 8",
      "choices": [
        "3",
        "6",
        "1/3",
        "2"
      ],
      "answer": 0,
      "explain": "|<i>A</i>| = 2. Replacing column 1 by the right-hand side gives {{d:4,1,0;6,1,1;8,0,1}} = 6. So <i>x</i><sub>1</sub> = 6/2 = 3. The value 6 forgets to divide by |<i>A</i>|."
    },
    {
      "id": "le1b-19",
      "lecture": 5,
      "topic": "Cofactor sign grid",
      "kind": "concept",
      "q": "In <i>C<sub>ij</sub></i> = (−1)<sup><i>i</i>+<i>j</i></sup><i>M<sub>ij</sub></i>, which cofactor equals its minor (sign +)?",
      "choices": [
        "<i>C</i><sub>12</sub>",
        "<i>C</i><sub>23</sub>",
        "<i>C</i><sub>43</sub>",
        "<i>C</i><sub>24</sub>"
      ],
      "answer": 3,
      "explain": "The sign is + when <i>i</i> + <i>j</i> is even. For <i>C</i><sub>24</sub> the sum is 6, so the sign is +. The sums 3, 5 and 7 for the others give a minus sign (checkerboard pattern)."
    },
    {
      "id": "le1b-20",
      "lecture": 5,
      "topic": "Sign of a permutation term",
      "kind": "concept",
      "q": "In the permutation definition of a 3×3 determinant, which statement is correct for the term <i>a</i><sub>12</sub><i>a</i><sub>23</sub><i>a</i><sub>31</sub> (columns 2, 3, 1)?",
      "choices": [
        "Its sign is −, because (2, 3, 1) has 2 inversions",
        "Its sign is −, because (2, 3, 1) has 3 inversions",
        "Its sign is +, because (2, 3, 1) has 3 inversions",
        "Its sign is +, because (2, 3, 1) has 2 inversions"
      ],
      "answer": 3,
      "explain": "The out-of-order pairs in (2, 3, 1) are (2,1) and (3,1), so there are 2 inversions. An even number of inversions gives sign +1."
    },
    {
      "id": "le1b-21",
      "lecture": 5,
      "topic": "Cofactor expansion",
      "kind": "compute",
      "q": "Evaluate {{d:2,1,0,0;1,2,1,0;0,1,2,1;0,0,1,2}} by cofactor expansion along row 1.",
      "choices": [
        "16",
        "5",
        "11",
        "8"
      ],
      "answer": 1,
      "explain": "Along row 1: 2·{{d:2,1,0;1,2,1;0,1,2}} − 1·{{d:1,1,0;0,2,1;0,1,2}} = 2·4 − 1·3 = 5. The signs alternate (+, −), so 2·4 + 3 = 11 is wrong, and 16 is just the product of the diagonal."
    },
    {
      "id": "le1b-22",
      "lecture": 5,
      "topic": "Expansion along a row",
      "kind": "compute",
      "q": "Expand {{d:1,2,3;0,−1,4;2,0,5}} along row 2 to find its value.",
      "choices": [
        "−15",
        "1",
        "17",
        "16"
      ],
      "answer": 2,
      "explain": "Row 2 gives 0·<i>C</i><sub>21</sub> + (−1)<i>C</i><sub>22</sub> + 4<i>C</i><sub>23</sub>. Here <i>C</i><sub>22</sub> = +(5 − 6) = −1 and <i>C</i><sub>23</sub> = −(0 − 4) = 4, so the value is 1 + 16 = 17. Dropping the minus sign in <i>C</i><sub>23</sub> gives the tempting −15."
    },
    {
      "id": "le1b-23",
      "lecture": 6,
      "topic": "Determinant by row reduction",
      "kind": "compute",
      "q": "Use EROs to reduce {{d:2,4,2;1,3,4;3,5,5}} to triangular form and find its value.",
      "choices": [
        "−10",
        "5",
        "10",
        "20"
      ],
      "answer": 2,
      "explain": "Factor 2 out of row 1 (this multiplies the determinant by 2): 2·{{d:1,2,1;1,3,4;3,5,5}}. Then <i>R</i><sub>2</sub> − <i>R</i><sub>1</sub> and <i>R</i><sub>3</sub> − 3<i>R</i><sub>1</sub> leave {{d:1,2,1;0,1,3;0,−1,2}}, and adding row 2 to row 3 gives diagonal 1, 1, 5. So the value is 2·5 = 10."
    },
    {
      "id": "le1b-24",
      "lecture": 6,
      "topic": "Determinant rules",
      "kind": "compute",
      "q": "<i>A</i> is 3×3 with |<i>A</i>| = −2. Find |3<i>A</i><sup>−1</sup>|.",
      "choices": [
        "−27/2",
        "−3/2",
        "27/2",
        "−2/27"
      ],
      "answer": 0,
      "explain": "|<i>A</i><sup>−1</sup>| = 1/|<i>A</i>| = −1/2, and pulling the factor 3 out of all three rows gives 3<sup>3</sup> = 27. So |3<i>A</i><sup>−1</sup>| = 27·(−1/2) = −27/2."
    },
    {
      "id": "le1b-25",
      "lecture": 6,
      "topic": "Splitting a row of binomials",
      "kind": "concept",
      "q": "Which expression equals {{d:<i>p</i> + 1,<i>q</i> + 2;<i>r</i>,<i>s</i>}}?",
      "choices": [
        "{{d:<i>p</i>,<i>q</i>;<i>r</i>,<i>s</i>}} · {{d:1,2;<i>r</i>,<i>s</i>}}",
        "{{d:<i>p</i>,<i>q</i>;<i>r</i>,<i>s</i>}} + {{d:1,2;<i>r</i>,<i>s</i>}}",
        "{{d:<i>p</i>,<i>q</i>;<i>r</i>,<i>s</i>}} + {{d:1,2;1,2}}",
        "{{d:<i>p</i>,<i>q</i>;<i>r</i>,<i>s</i>}} + {{d:1,2;0,0}}"
      ],
      "answer": 1,
      "explain": "A determinant is additive in a single row when the other rows are kept fixed, so a row of binomials splits into a sum of two determinants. The other rows (<i>r</i>, <i>s</i>) must stay the same in both."
    },
    {
      "id": "le1b-26",
      "lecture": 6,
      "topic": "Singular matrices and k",
      "kind": "compute",
      "q": "For which values of <i>k</i> is {{m:<i>k</i>,1,1;1,<i>k</i>,1;1,1,<i>k</i>}} singular?",
      "choices": [
        "<i>k</i> = −1 or <i>k</i> = 2",
        "<i>k</i> = 1 or <i>k</i> = −2",
        "<i>k</i> = 1 or <i>k</i> = 2",
        "<i>k</i> = 0 or <i>k</i> = 1"
      ],
      "answer": 1,
      "explain": "By Sarrus, the determinant is <i>k</i><sup>3</sup> + 1 + 1 − <i>k</i> − <i>k</i> − <i>k</i> = <i>k</i><sup>3</sup> − 3<i>k</i> + 2 = (<i>k</i> − 1)<sup>2</sup>(<i>k</i> + 2). It is 0 only for <i>k</i> = 1 and <i>k</i> = −2."
    },
    {
      "id": "le1b-27",
      "lecture": 6,
      "topic": "Zero row",
      "kind": "concept",
      "q": "A 4×4 matrix <i>A</i> has a row of zeros. Which statement is true?",
      "choices": [
        "|<i>A</i>| = 0, so <i>A</i> is not invertible",
        "|<i>A</i>| = 0, but <i>A</i> is still invertible",
        "|<i>A</i>| = 1, because a zero row is unchanged by EROs",
        "|<i>A</i>| can have any value, because a zero row only affects the rank"
      ],
      "answer": 0,
      "explain": "Expanding along the zero row gives a determinant of 0, so <i>A</i> is singular. Equivalently <i>r</i>(<i>A</i>) ≤ 3 < 4, so <i>A</i> cannot be invertible."
    },
    {
      "id": "le1b-28",
      "lecture": 7,
      "topic": "Rank of a matrix",
      "kind": "compute",
      "q": "Find the rank of <i>A</i> = {{m:1,−1,2;2,1,1;3,0,3}}.",
      "choices": [
        "3",
        "2",
        "1",
        "0"
      ],
      "answer": 1,
      "explain": "Row 3 equals row 1 plus row 2, so |<i>A</i>| = 0 and <i>r</i>(<i>A</i>) < 3. The 2×2 submatrix {{d:1,−1;2,1}} = 3 ≠ 0, so <i>r</i>(<i>A</i>) = 2."
    },
    {
      "id": "le1b-29",
      "lecture": 7,
      "topic": "Types of solutions",
      "kind": "compute",
      "q": "For which <i>k</i> and <i>m</i> does {{a:1,2|3;2,<i>k</i>|<i>m</i>}} have no solution?",
      "choices": [
        "<i>k</i> = 4 and <i>m</i> = 6",
        "<i>k</i> ≠ 4",
        "<i>k</i> ≠ 4 and <i>m</i> ≠ 6",
        "<i>k</i> = 4 and <i>m</i> ≠ 6"
      ],
      "answer": 3,
      "explain": "<i>R</i><sub>2</sub> − 2<i>R</i><sub>1</sub> = (0, <i>k</i> − 4 : <i>m</i> − 6). With <i>k</i> = 4 and <i>m</i> ≠ 6 it reads 0 = <i>m</i> − 6 ≠ 0, so <i>r</i>(<i>A</i>) < <i>r</i>(<i>A</i>:<i>B</i>). With <i>k</i> = 4 and <i>m</i> = 6 there are infinitely many solutions, and with <i>k</i> ≠ 4 exactly one."
    },
    {
      "id": "le1b-30",
      "lecture": 7,
      "topic": "Homogeneous systems",
      "kind": "concept",
      "q": "A homogeneous system of 3 equations in 4 unknowns, <i>A</i><b>x</b> = <b>0</b>, has",
      "choices": [
        "only the trivial solution",
        "no solution",
        "infinitely many solutions",
        "exactly one nonzero solution"
      ],
      "answer": 2,
      "explain": "A homogeneous system is always consistent (<b>x</b> = <b>0</b> works). Since <i>r</i>(<i>A</i>) ≤ 3 < 4 unknowns, there is at least one free variable, so there are infinitely many solutions."
    }
  ]
});
