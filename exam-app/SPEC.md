# IE 40 practice exams: shared spec

A static web app (no build step, no framework) of multiple-choice practice exams for IE 40
(Mathematical Methods for Industrial Engineers, UP Diliman, Lectures 1-21). The student picks an
exam, clicks an answer, and sees right away whether it was correct, with a short explanation.

## Files

```
exam-app/
  index.html        UI agent
  styles.css        UI agent
  app.js            UI agent
  data/le1-a.js     LE 1 agent      data/le1-b.js
  data/le2-a.js     LE 2 agent      data/le2-b.js
  data/le3-a.js     LE 3 agent      data/le3-b.js
  data/final-1.js   Final 1 agent
  data/final-2.js   Final 2 agent
  tools/validate.mjs  checks data files: node tools/validate.mjs data/le1-a.js data/le1-b.js
```

`index.html` loads the eight data files with plain `<script src="data/....js">` tags (in the order
above), then `app.js`. No `fetch`, no modules, so the app works from `file://` and when hosted.

## The eight exams

| id | unit | title | lectures | questions |
|---|---|---|---|---|
| le1-a, le1-b | LE 1 | LE 1 Set A / Set B | 1-7 | 30 each |
| le2-a, le2-b | LE 2 | LE 2 Set A / Set B | 8-14 | 30 each |
| le3-a, le3-b | LE 3 | LE 3 Set A / Set B | 15-21 | 30 each |
| final-1, final-2 | Final | Final exam 1 / 2 | 1-21 | 45 each (15 per LE) |

Each set is a full mock exam for its unit: every lecture of the unit appears in **each** set (at least
3 questions per lecture), and Set A and Set B **together** cover every item of the unit's checklist
below. A and B never repeat a question (same idea with only the numbers changed counts as a repeat;
test the idea from a different angle instead). Each final covers all 21 lectures (at least 2
questions per lecture) and is new material, not copied from the unit sets.

## Data file format

Each data file is plain JavaScript that pushes one exam object:

```js
(window.IE40_EXAMS = window.IE40_EXAMS || []).push({
  id: "le1-a",
  unit: "LE 1",                 // "LE 1" | "LE 2" | "LE 3" | "Final"
  set: "A",                     // "A" | "B" for units, "1" | "2" for finals
  title: "LE 1 Set A",          // finals: "Final exam 1"
  lectures: [1, 2, 3, 4, 5, 6, 7],
  blurb: "Matrices, row reduction, inverses, LU, determinants, Cramer's rule and rank.",  // one sentence, under 110 characters
  questions: [
    {
      id: "le1a-01",            // exam id without the dash, then a two-digit number
      lecture: 1,               // the lecture this question tests
      topic: "Matrix multiplication",   // short sentence-case label, reused across questions of the same topic
      kind: "compute",          // "compute" (needs a calculation) or "concept"
      q: "If <i>A</i> is 2×3 and <i>B</i> is 3×4, what is the size of <i>AB</i>?",
      choices: ["2×4", "3×3", "4×2", "<i>AB</i> is not defined"],
      answer: 0,                // index into choices, 0-3
      explain: "The inner sizes match (3 and 3), so <i>AB</i> exists and takes the outer sizes: 2×4."
    }
  ]
});
```

Rules for every question:

- Exactly **4 choices**, all different, one correct. Never "all of the above", "none of the
  above", "both A and B" or anything that refers to another choice: the app **shuffles the choice
  order**. For the same reason the explanation never says "choice B" or "(c)".
- Distractors are the answers a student gets from a real mistake (wrong sign, wrong order of
  multiplication, forgetting a constant, using r(A) instead of n, ...). Each must look plausible.
- `explain` is 1 to 3 sentences: the key step or reason, and where useful why the tempting wrong
  answer is wrong. It must agree exactly with the keyed answer.
- About half the questions of each exam are `compute`, half `concept`. Computation must be doable
  **by hand without a calculator** (the real exams ban calculators): small integers, 2×2 or 3×3
  matrices (an occasional 4×4 with many zeros), roots that factor nicely.
- Spread the keyed answer: in each exam each position 0-3 is the answer 20-30% of the time.
- Every keyed answer to a `compute` question is checked by running code (see "Checking" below).
- Use the lectures' own notation: r(A), A:B for the augmented matrix, C(A), N(A), C(A<sup>T</sup>),
  N(A<sup>T</sup>), E<sub>λ</sub>, AM and GM, A = CDC<sup>−1</sup>, A = QDQ<sup>T</sup>, GEM, GJRM, LU with
  the diagonal of U equal to 1, Φ for an integrating factor, FOLDE, SHODE, MUC, y<sub>c</sub>,
  y<sub>p</sub>, the operator D, Φ(D)y = f(x). Where the lecture slides contain a typo (listed at the end of
  `IE40_Reviewer.tex`), use the corrected mathematics.

## Text and maths markup

Question, choice and explanation strings are a small HTML subset plus a few maths tokens. Allowed
tags only: `<i> <b> <em> <strong> <sup> <sub> <br>`, with no attributes. Use real Unicode symbols:
− (minus, U+2212), ×, ·, λ, Φ, φ, ∫, √, ≠, ≤, ≥, ⇒, ⇔, ∞, ⊥, ∈, ℝ (write ℝ<sup>3</sup>), ∂, ′ for
primes (y′, y″, y‴), θ, π. Variables in `<i>`, vectors in `<b>` (<b>x</b>, <b>b</b>). Write fractions
inline as a/b when simple; use the fraction token when it reads better.

Maths tokens (the app turns them into typeset blocks; they cannot be nested):

| Token | Meaning | Example |
|---|---|---|
| `{{m:1,2;3,4}}` | matrix in square brackets; `,` between entries, `;` between rows | `{{m:1;2;3}}` is a column vector |
| `{{d:1,2;3,4}}` | determinant (vertical bars) | |
| `{{a:1,2|5;3,4|6}}` | augmented matrix: each row is `left entries|right entries` | |
| `{{f:numerator|denominator}}` | stacked fraction | `{{f:dy|dx}}` |

Entries may contain the allowed tags and Unicode (`{{m:<i>k</i>,1;1,<i>k</i>}}`) but no `, ; | { }`.

## Checking

Every data file must pass `node tools/validate.mjs <files>` with no ERROR. Every `compute` answer is
checked by a short Python script (numpy is installed; sympy is not): solve the system, compute the
determinant, eigenvalues, rank, least squares fit; for a differential equation substitute the keyed
solution back into the equation with numeric derivatives at two or three points and check the
conditions. Keep checking scripts in your own scratch folder, not in `exam-app/`.

## Coverage checklists

### LE 1 (Lectures 1-7)
- L1: matrix size and entry notation, equality, scalar multiple, sum, product (when defined, one entry,
  size), AB ≠ BA, AB = O without A or B zero, no cancellation, special matrices (zero, upper/lower
  triangular, diagonal, scalar, identity, symmetric, skew-symmetric), trace, transpose and its rules,
  the three EROs, row equivalence.
- L2: augmented matrix, identifying REF and RREF, pivots, GEM (back substitution), GJRM, why EROs keep
  the solution set.
- L3: inverse by [A|I] → [I|A<sup>−1</sup>], when an inverse exists (square, Ax = 0 only for x = 0),
  solving x = A<sup>−1</sup>b, (AB)<sup>−1</sup>, (A<sup>T</sup>)<sup>−1</sup>, LU decomposition with
  u<sub>ii</sub> = 1 and its entry formulas.
- L4: solving with LU (forward then backward substitution), 2×2 and Sarrus determinants, determinant
  and invertibility, Cramer's rule.
- L5: permutations, inversions and sign, n! terms, permutation definition of |A|, minors, cofactors,
  sign grid, expansion along a row or column.
- L6: effect of each ERO on |A|, |kA| = k<sup>n</sup>|A|, |A<sup>T</sup>|, |AB|, |A<sup>−1</sup>|, zero
  row, identical or proportional rows, splitting a row of binomials, triangular determinant, k values
  making a matrix singular.
- L7: rank by submatrices and by REF, rank unchanged by EROs, types of solution from r(A), r(A:B) and n,
  "find k for unique / non-unique / no solution".

### LE 2 (Lectures 8-14)
- L8: closure, vector space, zero vector test, subspaces of ℝ<sup>2</sup> and ℝ<sup>3</sup>, non-examples
  (line off the origin, positive quadrant, union of planes), column way of Ax, C(A) and N(A) and where
  each lives, Ax = b solvable ⇔ b ∈ C(A).
- L9: span, does a set span ℝ<sup>m</sup>, linear independence test, dependence facts (more than m
  vectors in ℝ<sup>m</sup>, a set with the zero vector), basis, standard basis, basis of C(A) from
  pivot columns of the original matrix.
- L10: dimension, describing a subspace (point, line, plane), basis of N(A) from free variables,
  restricted and free variables, row space, left null space, rank–nullity for A and A<sup>T</sup>,
  dimensions of the four subspaces, x = x<sub>p</sub> + x<sub>n</sub>.
- L11: orthogonal vectors, vector orthogonal to a subspace, orthogonal subspaces, the two
  orthogonal-complement pairs, least squares, normal equations A<sup>T</sup>Ax = A<sup>T</sup>y,
  best-fit line ŷ = mx + c, residuals.
- L12: transformation, domain and codomain, additivity and homogeneity, testing linearity, every
  matrix is linear, matrix from T(e<sub>1</sub>), T(e<sub>2</sub>), ..., stretch / rotation /
  reflection matrices, composition order (first one on the right), T on any vector from T on a basis.
- L13: meaning of λ (stretch, shrink, reverse, collapse), characteristic equation |A − λI| = 0,
  eigenvectors as a null space, eigenspace E<sub>λ</sub>, AM and GM, 1 ≤ GM ≤ AM, sum = trace and
  product = |A|.
- L14: diagonalizable ⇔ n independent eigenvectors, A = CDC<sup>−1</sup> with matching order,
  A<sup>k</sup> = CD<sup>k</sup>C<sup>−1</sup>, x<sub>k</sub> = A<sup>k</sup>x<sub>0</sub>, distinct
  eigenvalues ⇒ diagonalizable, not diagonalizable examples, symmetric ⇒ orthogonally diagonalizable,
  Q<sup>−1</sup> = Q<sup>T</sup>, normalizing eigenvectors.

### LE 3 (Lectures 15-21)
- L15: DE, dependent and independent variable, type (ordinary/partial), order, degree (after clearing
  fractional exponents), linearity, steadiness, what counts as a solution, complete / general /
  particular, number of constants = order, IVP vs BVP, integration techniques, variable separable.
- L16: FOLDE standard form, Φ = e<sup>∫P dx</sup>, yΦ = ∫ΦQ dx + C, why the constant in Φ is
  dropped, exact DE: total differential, test M<sub>y</sub> = N<sub>x</sub>, finding F by the three
  methods, answer F(x, y) = C.
- L17: integrating factor Φ(x) from (M<sub>y</sub> − N<sub>x</sub>)/N, Φ(y) from
  −(M<sub>y</sub> − N<sub>x</sub>)/M, re-checking exactness, solving.
- L18: reducible SHODE (integrate n − 1 times, a constant each time), modelling rate of change = in −
  out, inventory with deterioration, backlog, learning curve, long-run value, units of k.
- L19: linear DE with constant coefficients, homogeneous vs non-homogeneous, operator D, auxiliary
  equation, real distinct, complex, repeated real and repeated complex roots, y<sub>c</sub>,
  y = y<sub>c</sub> + y<sub>p</sub>.
- L20: MUC guess table (constant, polynomial, e<sup>mx</sup>, products, sin and cos together),
  duplication rule (multiply by x until no overlap), when MUC does not apply, finding coefficients.
- L21: systems of linear DEs in operator form, Cramer's rule with D (D acting on the right-hand
  side), same auxiliary equation for every variable, particular integrals by MUC, reducing the
  constants (n first-order equations ⇒ n constants), relating k's to C's.
