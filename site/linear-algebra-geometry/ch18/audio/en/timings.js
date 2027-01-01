window.TIMINGS = {
 "intro": {
  "dur": 8.688,
  "marks": {
   "sub": 4.206
  },
  "cues": [
   [
    0.102,
    "Chapter eighteen."
   ],
   [
    2.044,
    "Diagonalization."
   ],
   [
    4.206,
    "In a basis of eigenvectors, the matrix becomes diagonal."
   ]
  ]
 },
 "diag": {
  "dur": 38.76,
  "marks": {
   "c": 10.273,
   "d": 13.346,
   "why": 21.419,
   "ord": 28.685,
   "def": 33.698
  },
  "cues": [
   [
    0.102,
    "In the last chapter, this matrix had two eigenvectors."
   ],
   [
    4.44,
    "One, one for lambda equals two, and two, one for lambda equals three."
   ],
   [
    10.273,
    "Put them in the columns of a matrix C."
   ],
   [
    13.346,
    "Then C inverse, times A, times C, is the matrix of the map in the new basis."
   ],
   [
    19.453,
    "It is diagonal."
   ],
   [
    21.419,
    "Why?"
   ],
   [
    22.76,
    "T of v one is two v one."
   ],
   [
    25.43,
    "So the first column is two, zero."
   ],
   [
    28.685,
    "The order matters: the first column of C goes with the first number in D."
   ],
   [
    33.698,
    "A matrix that can be made diagonal in this way is called diagonalizable."
   ]
  ]
 },
 "q1": {
  "dur": 4.344,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Look at the order of the columns."
   ]
  ]
 },
 "mult": {
  "dur": 34.296,
  "marks": {
   "p": 5.391,
   "ma": 10.625,
   "mg": 16.159,
   "one": 24.076,
   "no": 29.518
  },
  "cues": [
   [
    0.102,
    "Not every matrix is diagonalizable."
   ],
   [
    3.333,
    "Compare these two."
   ],
   [
    5.391,
    "They have the same characteristic polynomial: lambda minus two, squared."
   ],
   [
    10.625,
    "So two is a double root."
   ],
   [
    13.151,
    "This is the algebraic multiplicity."
   ],
   [
    16.159,
    "Now count independent eigenvectors: the dimension of the eigenspace."
   ],
   [
    21.133,
    "This is the geometric multiplicity."
   ],
   [
    24.076,
    "For the first matrix it is two."
   ],
   [
    26.875,
    "For the second, only one."
   ],
   [
    29.518,
    "One eigenvector is missing, so there is no basis of eigenvectors."
   ]
  ]
 },
 "crit": {
  "dur": 36.312,
  "marks": {
   "c": 7.943,
   "one": 13.776,
   "two": 17.513,
   "fast": 22.643,
   "how": 28.125
  },
  "cues": [
   [
    0.102,
    "Here is the rule."
   ],
   [
    2.031,
    "The geometric multiplicity is at least one, and never larger than the algebraic one."
   ],
   [
    7.943,
    "So A is diagonalizable over the real numbers, exactly when two things are true."
   ],
   [
    13.776,
    "First: all the roots of the polynomial are real."
   ],
   [
    17.513,
    "Second: for every eigenvalue, the two multiplicities are equal."
   ],
   [
    22.643,
    "If the n eigenvalues are all different, the answer is yes, with no more work."
   ],
   [
    28.125,
    "To find the geometric multiplicity, you do not need the vectors."
   ],
   [
    32.8,
    "It is n minus the rank of A minus lambda I."
   ]
  ]
 },
 "q2": {
  "dur": 5.448,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the rank to find the geometric multiplicity."
   ]
  ]
 },
 "test": {
  "dur": 32.496,
  "marks": {
   "e": 3.281,
   "s": 8.542,
   "d": 11.849,
   "r": 16.354,
   "g": 19.922,
   "n": 26.615
  },
  "cues": [
   [
    0.102,
    "Let us test a three by three matrix."
   ],
   [
    3.281,
    "It is triangular, so the eigenvalues are three, three, and one."
   ],
   [
    8.542,
    "One is a simple root: no problem there."
   ],
   [
    11.849,
    "Check the double root."
   ],
   [
    13.932,
    "Compute A minus three I."
   ],
   [
    16.354,
    "Two rows are independent, so the rank is two."
   ],
   [
    19.922,
    "Three minus two is one."
   ],
   [
    22.318,
    "The geometric multiplicity is one, smaller than two."
   ],
   [
    26.615,
    "So A is not diagonalizable."
   ],
   [
    29.518,
    "We did not need a single eigenvector."
   ]
  ]
 },
 "param": {
  "dur": 37.104,
  "marks": {
   "e": 5.417,
   "a": 9.206,
   "b": 15.56,
   "c": 25.534,
   "r": 33.203
  },
  "cues": [
   [
    0.102,
    "A typical exam question: for which k is this matrix diagonalizable?"
   ],
   [
    5.417,
    "The eigenvalues are one, two, and k."
   ],
   [
    9.206,
    "If k is different from one and two, there are three different eigenvalues."
   ],
   [
    14.036,
    "Yes."
   ],
   [
    15.56,
    "If k is two, the double root is two."
   ],
   [
    18.88,
    "A minus two I has rank one, so the geometric multiplicity is two."
   ],
   [
    24.01,
    "Yes."
   ],
   [
    25.534,
    "If k is one, A minus I has rank two, so the geometric multiplicity is only one."
   ],
   [
    31.784,
    "No."
   ],
   [
    33.203,
    "So the answer is: for every k different from one."
   ]
  ]
 },
 "q3": {
  "dur": 8.28,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Three of these matrices are diagonalizable over the real numbers."
   ],
   [
    6.484,
    "One is not."
   ]
  ]
 },
 "complex": {
  "dur": 33.816,
  "marks": {
   "p": 3.659,
   "r": 9.31,
   "why": 17.096,
   "c": 21.966,
   "t": 30.794
  },
  "cues": [
   [
    0.102,
    "Now the other obstacle: roots that are not real."
   ],
   [
    3.659,
    "This matrix has the polynomial lambda squared, minus two lambda, plus two."
   ],
   [
    9.31,
    "Its roots are one plus i, and one minus i."
   ],
   [
    13.125,
    "So over the real numbers there are no eigenvectors at all."
   ],
   [
    17.096,
    "No wonder: this matrix turns the plane by forty-five degrees."
   ],
   [
    21.966,
    "But over the complex numbers, there are two different eigenvalues."
   ],
   [
    26.419,
    "So it is diagonalizable, with complex eigenvectors."
   ],
   [
    30.794,
    "Always say over which numbers you work."
   ]
  ]
 },
 "power": {
  "dur": 35.088,
  "marks": {
   "a": 5.651,
   "k": 13.177,
   "d": 17.565,
   "ex": 22.93,
   "use": 31.159
  },
  "cues": [
   [
    0.102,
    "Why do we want a diagonal matrix?"
   ],
   [
    3.099,
    "Because powers become easy."
   ],
   [
    5.651,
    "A is C D C inverse."
   ],
   [
    8.099,
    "Multiply A by itself: the C inverse and the C in the middle cancel."
   ],
   [
    13.177,
    "So A to the k is C, D to the k, C inverse."
   ],
   [
    17.565,
    "And the power of a diagonal matrix is trivial: take the power of each entry."
   ],
   [
    22.93,
    "For our matrix, A to the five uses thirty-two, and two hundred and forty-three."
   ],
   [
    28.581,
    "Only two products are left."
   ],
   [
    31.159,
    "This is how we study things that repeat step after step."
   ]
  ]
 },
 "lab": {
  "dur": 8.712,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Move the two numbers, and watch the lines of eigenvectors."
   ],
   [
    5.977,
    "When do the two lines become one?"
   ]
  ]
 },
 "why_apply": {
  "dur": 29.76,
  "marks": {
   "t1": 2.943,
   "t2": 9.922,
   "t3": 16.159,
   "t4": 25.469
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why do we only check repeated roots?"
   ],
   [
    5.846,
    "For a simple root, the two multiplicities are both one."
   ],
   [
    9.922,
    "What if the polynomial has roots that are not real?"
   ],
   [
    13.398,
    "Then the matrix is not diagonalizable over R."
   ],
   [
    16.159,
    "Diagonalizable and invertible are two different things."
   ],
   [
    20.391,
    "A diagonal zero matrix is diagonalizable, but not invertible."
   ],
   [
    25.469,
    "To write the answer, give C and D in the same order."
   ]
  ]
 },
 "wrap": {
  "dur": 17.832,
  "marks": {
   "w1": 2.161,
   "w2": 7.07,
   "w3": 11.276,
   "w4": 15.026
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The columns of C are eigenvectors, and D holds the eigenvalues."
   ],
   [
    7.07,
    "Compare the two multiplicities, for every eigenvalue."
   ],
   [
    11.276,
    "n different eigenvalues: yes, at once."
   ],
   [
    15.026,
    "Powers: only D changes."
   ]
  ]
 },
 "final1": {
  "dur": 5.328,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on diagonalization."
   ]
  ]
 },
 "finish": {
  "dur": 4.344,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter eighteen is complete."
   ]
  ]
 }
};
