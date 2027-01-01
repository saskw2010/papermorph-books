window.TIMINGS = {
 "intro": {
  "dur": 8.928,
  "marks": {
   "sub": 4.414
  },
  "cues": [
   [
    0.102,
    "Chapter eighteen."
   ],
   [
    2.161,
    "Diagonalization."
   ],
   [
    4.414,
    "In a basis of eigenvectors, the matrix becomes diagonal."
   ]
  ]
 },
 "diag": {
  "dur": 37.8,
  "marks": {
   "c": 9.635,
   "d": 12.839,
   "why": 20.456,
   "ord": 27.812,
   "def": 32.8
  },
  "cues": [
   [
    0.102,
    "In the last chapter, this matrix had two eigenvectors."
   ],
   [
    4.271,
    "One, one for lambda equals two, and two, one for lambda equals three."
   ],
   [
    9.635,
    "Put them in the columns of a matrix C."
   ],
   [
    12.839,
    "Then C inverse, times A, times C, is the matrix of the map in the new basis."
   ],
   [
    18.333,
    "It is diagonal."
   ],
   [
    20.456,
    "Why?"
   ],
   [
    21.901,
    "T of v one is two v one."
   ],
   [
    24.648,
    "So the first column is two, zero."
   ],
   [
    27.812,
    "The order matters: the first column of C goes with the first number in D."
   ],
   [
    32.8,
    "A matrix that can be made diagonal in this way is called diagonalizable."
   ]
  ]
 },
 "q1": {
  "dur": 4.584,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Look at the order of the columns."
   ]
  ]
 },
 "mult": {
  "dur": 34.848,
  "marks": {
   "p": 5.521,
   "ma": 10.612,
   "mg": 16.328,
   "one": 24.453,
   "no": 30.0
  },
  "cues": [
   [
    0.102,
    "Not every matrix is diagonalizable."
   ],
   [
    3.529,
    "Compare these two."
   ],
   [
    5.521,
    "They have the same characteristic polynomial: lambda minus two, squared."
   ],
   [
    10.612,
    "So two is a double root."
   ],
   [
    13.112,
    "This is the algebraic multiplicity."
   ],
   [
    16.328,
    "Now count independent eigenvectors: the dimension of the eigenspace."
   ],
   [
    21.172,
    "This is the geometric multiplicity."
   ],
   [
    24.453,
    "For the first matrix it is two."
   ],
   [
    27.266,
    "For the second, only one."
   ],
   [
    30.0,
    "One eigenvector is missing, so there is no basis of eigenvectors."
   ]
  ]
 },
 "crit": {
  "dur": 35.736,
  "marks": {
   "c": 7.917,
   "one": 13.529,
   "two": 17.305,
   "fast": 22.135,
   "how": 27.474
  },
  "cues": [
   [
    0.102,
    "Here is the rule."
   ],
   [
    2.057,
    "The geometric multiplicity is at least one, and never larger than the algebraic one."
   ],
   [
    7.917,
    "So A is diagonalizable over the real numbers, exactly when two things are true."
   ],
   [
    13.529,
    "First: all the roots of the polynomial are real."
   ],
   [
    17.305,
    "Second: for every eigenvalue, the two multiplicities are equal."
   ],
   [
    22.135,
    "If the n eigenvalues are all different, the answer is yes, with no more work."
   ],
   [
    27.474,
    "To find the geometric multiplicity, you do not need the vectors."
   ],
   [
    32.253,
    "It is n minus the rank of A minus lambda I."
   ]
  ]
 },
 "q2": {
  "dur": 5.784,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the rank to find the geometric multiplicity."
   ]
  ]
 },
 "test": {
  "dur": 32.712,
  "marks": {
   "e": 3.177,
   "s": 8.138,
   "d": 11.536,
   "r": 16.055,
   "g": 19.818,
   "n": 26.445
  },
  "cues": [
   [
    0.102,
    "Let us test a three by three matrix."
   ],
   [
    3.177,
    "It is triangular, so the eigenvalues are three, three, and one."
   ],
   [
    8.138,
    "One is a simple root: no problem there."
   ],
   [
    11.536,
    "Check the double root."
   ],
   [
    13.633,
    "Compute A minus three I."
   ],
   [
    16.055,
    "Two rows are independent, so the rank is two."
   ],
   [
    19.818,
    "Three minus two is one."
   ],
   [
    22.214,
    "The geometric multiplicity is one, smaller than two."
   ],
   [
    26.445,
    "So A is not diagonalizable."
   ],
   [
    29.557,
    "We did not need a single eigenvector."
   ]
  ]
 },
 "param": {
  "dur": 36.672,
  "marks": {
   "e": 5.365,
   "a": 9.023,
   "b": 15.365,
   "c": 25.156,
   "r": 32.812
  },
  "cues": [
   [
    0.102,
    "A typical exam question: for which k is this matrix diagonalizable?"
   ],
   [
    5.365,
    "The eigenvalues are one, two, and k."
   ],
   [
    9.023,
    "If k is different from one and two, there are three different eigenvalues."
   ],
   [
    13.854,
    "Yes."
   ],
   [
    15.365,
    "If k is two, the double root is two."
   ],
   [
    18.581,
    "A minus two I has rank one, so the geometric multiplicity is two."
   ],
   [
    23.646,
    "Yes."
   ],
   [
    25.156,
    "If k is one, A minus I has rank two, so the geometric multiplicity is only one."
   ],
   [
    31.289,
    "No."
   ],
   [
    32.812,
    "So the answer is: for every k different from one."
   ]
  ]
 },
 "q3": {
  "dur": 8.376,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Three of these matrices are diagonalizable over the real numbers."
   ],
   [
    6.497,
    "One is not."
   ]
  ]
 },
 "complex": {
  "dur": 33.792,
  "marks": {
   "p": 3.659,
   "r": 9.141,
   "why": 16.979,
   "c": 21.471,
   "t": 30.612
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
    9.141,
    "Its roots are one plus i, and one minus i."
   ],
   [
    12.786,
    "So over the real numbers there are no eigenvectors at all."
   ],
   [
    16.979,
    "No wonder: this matrix turns the plane by forty-five degrees."
   ],
   [
    21.471,
    "But over the complex numbers, there are two different eigenvalues."
   ],
   [
    26.159,
    "So it is diagonalizable, with complex eigenvectors."
   ],
   [
    30.612,
    "Always say over which numbers you work."
   ]
  ]
 },
 "power": {
  "dur": 34.728,
  "marks": {
   "a": 5.768,
   "k": 13.477,
   "d": 17.617,
   "ex": 22.773,
   "use": 30.807
  },
  "cues": [
   [
    0.102,
    "Why do we want a diagonal matrix?"
   ],
   [
    3.177,
    "Because powers become easy."
   ],
   [
    5.768,
    "A is C D C inverse."
   ],
   [
    8.503,
    "Multiply A by itself: the C inverse and the C in the middle cancel."
   ],
   [
    13.477,
    "So A to the k is C, D to the k, C inverse."
   ],
   [
    17.617,
    "And the power of a diagonal matrix is trivial: take the power of each entry."
   ],
   [
    22.773,
    "For our matrix, A to the five uses thirty-two, and two hundred and forty-three."
   ],
   [
    28.203,
    "Only two products are left."
   ],
   [
    30.807,
    "This is how we study things that repeat step after step."
   ]
  ]
 },
 "lab": {
  "dur": 8.664,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Move the two numbers, and watch the lines of eigenvectors."
   ],
   [
    5.846,
    "When do the two lines become one?"
   ]
  ]
 },
 "why_apply": {
  "dur": 29.712,
  "marks": {
   "t1": 3.06,
   "t2": 10.3,
   "t3": 16.719,
   "t4": 25.729
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why do we only check repeated roots?"
   ],
   [
    6.12,
    "For a simple root, the two multiplicities are both one."
   ],
   [
    10.3,
    "What if the polynomial has roots that are not real?"
   ],
   [
    13.984,
    "Then the matrix is not diagonalizable over R."
   ],
   [
    16.719,
    "Diagonalizable and invertible are two different things."
   ],
   [
    20.638,
    "A diagonal zero matrix is diagonalizable, but not invertible."
   ],
   [
    25.729,
    "To write the answer, give C and D in the same order."
   ]
  ]
 },
 "wrap": {
  "dur": 17.424,
  "marks": {
   "w1": 2.148,
   "w2": 6.784,
   "w3": 10.885,
   "w4": 14.596
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "The columns of C are eigenvectors, and D holds the eigenvalues."
   ],
   [
    6.784,
    "Compare the two multiplicities, for every eigenvalue."
   ],
   [
    10.885,
    "n different eigenvalues: yes, at once."
   ],
   [
    14.596,
    "Powers: only D changes."
   ]
  ]
 },
 "final1": {
  "dur": 5.448,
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
  "dur": 4.488,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter eighteen is complete."
   ]
  ]
 }
};
