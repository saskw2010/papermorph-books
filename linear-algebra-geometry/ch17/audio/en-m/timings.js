window.TIMINGS = {
 "intro": {
  "dur": 8.784,
  "marks": {
   "sub": 5.221
  },
  "cues": [
   [
    0.102,
    "Chapter seventeen."
   ],
   [
    2.331,
    "Eigenvalues and eigenvectors."
   ],
   [
    5.221,
    "The directions that a linear map does not turn."
   ]
  ]
 },
 "idea": {
  "dur": 29.64,
  "marks": {
   "turn": 4.258,
   "one": 12.201,
   "two": 18.32,
   "name": 23.698
  },
  "cues": [
   [
    0.102,
    "A linear map moves almost every arrow to a new direction."
   ],
   [
    4.258,
    "Watch the blue arrow v turn around."
   ],
   [
    7.292,
    "The orange arrow is A times v."
   ],
   [
    9.648,
    "Usually they point in different directions."
   ],
   [
    12.201,
    "But here, they are on the same line."
   ],
   [
    15.065,
    "A only stretches this arrow, by three."
   ],
   [
    18.32,
    "And here again."
   ],
   [
    20.156,
    "This time, A does not change the arrow at all."
   ],
   [
    23.698,
    "These special directions explain the whole map."
   ],
   [
    27.057,
    "They are called eigenvectors."
   ]
  ]
 },
 "def": {
  "dur": 32.184,
  "marks": {
   "v": 2.435,
   "l": 8.633,
   "chk": 11.771,
   "no": 20.586,
   "zero": 26.159
  },
  "cues": [
   [
    0.102,
    "Here is the definition."
   ],
   [
    2.435,
    "A vector v, not zero, is an eigenvector of T, if T of v is a multiple of v."
   ],
   [
    8.633,
    "The number lambda is its eigenvalue."
   ],
   [
    11.771,
    "To check a vector, just multiply."
   ],
   [
    14.844,
    "Here the result is two times v, so v is an eigenvector, with eigenvalue two."
   ],
   [
    20.586,
    "This second vector changes direction."
   ],
   [
    23.672,
    "It is not an eigenvector."
   ],
   [
    26.159,
    "Lambda may be negative, and it may be zero."
   ],
   [
    29.635,
    "But v may not be zero."
   ]
  ]
 },
 "q1": {
  "dur": 7.896,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "This vector is an eigenvector."
   ],
   [
    4.596,
    "Multiply, and read the eigenvalue."
   ]
  ]
 },
 "how": {
  "dur": 33.336,
  "marks": {
   "a": 3.034,
   "b": 7.435,
   "c": 15.234,
   "d": 21.51,
   "e": 26.133
  },
  "cues": [
   [
    0.102,
    "How do we find them, without guessing?"
   ],
   [
    3.034,
    "Write A v equals lambda v, and bring everything to one side."
   ],
   [
    7.435,
    "Lambda v is lambda times the identity times v."
   ],
   [
    11.354,
    "So A minus lambda I, times v, is zero."
   ],
   [
    15.234,
    "We want a solution that is not zero."
   ],
   [
    18.255,
    "So the kernel must be larger than zero."
   ],
   [
    21.51,
    "So the matrix is not invertible, and its determinant is zero."
   ],
   [
    26.133,
    "This is an equation for lambda alone."
   ],
   [
    29.349,
    "Its left side is called the characteristic polynomial."
   ]
  ]
 },
 "poly": {
  "dur": 27.096,
  "marks": {
   "a": 2.018,
   "d": 4.961,
   "p": 10.482,
   "r": 14.87,
   "s": 19.961
  },
  "cues": [
   [
    0.102,
    "Let us do it."
   ],
   [
    2.018,
    "Take away lambda on the diagonal."
   ],
   [
    4.961,
    "Compute the determinant: four minus lambda, times one minus lambda, plus two."
   ],
   [
    10.482,
    "That gives lambda squared, minus five lambda, plus six."
   ],
   [
    14.87,
    "Its roots are two and three."
   ],
   [
    17.409,
    "These are the eigenvalues."
   ],
   [
    19.961,
    "For two by two matrices there is a shortcut: lambda squared, minus the trace times lambda, plus the determinant."
   ]
  ]
 },
 "vecs": {
  "dur": 31.2,
  "marks": {
   "two": 6.628,
   "three": 16.172,
   "sp": 22.37,
   "warn": 25.911
  },
  "cues": [
   [
    0.102,
    "Now the eigenvectors."
   ],
   [
    2.539,
    "For each eigenvalue, solve a homogeneous system."
   ],
   [
    6.628,
    "Lambda equals two."
   ],
   [
    8.893,
    "The two rows say the same: x equals y."
   ],
   [
    12.227,
    "So the eigenvectors are the multiples of one, one."
   ],
   [
    16.172,
    "Lambda equals three."
   ],
   [
    18.542,
    "Here x is two y: the multiples of two, one."
   ],
   [
    22.37,
    "Each of these subspaces is called an eigenspace."
   ],
   [
    25.911,
    "If the system has only the zero solution, stop: your eigenvalue is wrong."
   ]
  ]
 },
 "q2": {
  "dur": 4.824,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the trace and the determinant."
   ]
  ]
 },
 "three": {
  "dur": 26.736,
  "marks": {
   "e": 2.76,
   "r": 6.992,
   "a": 10.651,
   "b": 19.049,
   "c": 22.526
  },
  "cues": [
   [
    0.102,
    "Now a three by three matrix."
   ],
   [
    2.76,
    "Expand along the second row, because it has two zeros."
   ],
   [
    6.992,
    "The roots are three, three again, and minus one."
   ],
   [
    10.651,
    "For lambda equals three, the matrix has rank one."
   ],
   [
    14.544,
    "So there are two free variables, and the eigenspace is a plane."
   ],
   [
    19.049,
    "For minus one, the eigenspace is a line."
   ],
   [
    22.526,
    "Three independent eigenvectors: a basis of R three."
   ]
  ]
 },
 "facts": {
  "dur": 33.144,
  "marks": {
   "tri": 2.721,
   "sum": 7.409,
   "sim": 14.935,
   "ind": 23.451,
   "n": 27.969
  },
  "cues": [
   [
    0.102,
    "Some facts that save time."
   ],
   [
    2.721,
    "For a triangular matrix, the eigenvalues are on the diagonal."
   ],
   [
    7.409,
    "The sum of all the eigenvalues is the trace, and their product is the determinant."
   ],
   [
    12.708,
    "Use this as a check."
   ],
   [
    14.935,
    "Similar matrices have the same characteristic polynomial."
   ],
   [
    19.31,
    "So eigenvalues belong to the map, not to the basis."
   ],
   [
    23.451,
    "And eigenvectors of different eigenvalues are always independent."
   ],
   [
    27.969,
    "So if there are n different eigenvalues, there is a basis of eigenvectors."
   ]
  ]
 },
 "q3": {
  "dur": 5.016,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "No long computation is needed here."
   ]
  ]
 },
 "lab": {
  "dur": 6.792,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Turn the arrow v, and find the directions where A v stays on the same line."
   ]
  ]
 },
 "why_apply": {
  "dur": 27.888,
  "marks": {
   "t1": 3.06,
   "t2": 9.675,
   "t3": 16.341,
   "t4": 23.75
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why do we set the determinant to zero?"
   ],
   [
    6.185,
    "Because we need a solution v that is not zero."
   ],
   [
    9.675,
    "What if lambda is zero?"
   ],
   [
    12.044,
    "Then the eigenspace is the kernel, and A is not invertible."
   ],
   [
    16.341,
    "Five v is an eigenvector too, with the same eigenvalue."
   ],
   [
    20.872,
    "Not five times the eigenvalue."
   ],
   [
    23.75,
    "To check your eigenvalues, compare their sum with the trace."
   ]
  ]
 },
 "wrap": {
  "dur": 16.296,
  "marks": {
   "w1": 2.148,
   "w2": 5.143,
   "w3": 9.544,
   "w4": 12.578
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "An eigenvector keeps its direction."
   ],
   [
    5.143,
    "The eigenvalues are the roots of the characteristic polynomial."
   ],
   [
    9.544,
    "The eigenvectors are in the kernel of A minus lambda I."
   ],
   [
    12.578,
    "Different eigenvalues give independent eigenvectors."
   ]
  ]
 },
 "final1": {
  "dur": 5.16,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on eigenvalues."
   ]
  ]
 },
 "finish": {
  "dur": 4.68,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter seventeen is complete."
   ]
  ]
 }
};
