window.TIMINGS = {
 "intro": {
  "dur": 8.52,
  "marks": {
   "sub": 5.065
  },
  "cues": [
   [
    0.102,
    "Chapter seventeen."
   ],
   [
    2.214,
    "Eigenvalues and eigenvectors."
   ],
   [
    5.065,
    "The directions that a linear map does not turn."
   ]
  ]
 },
 "idea": {
  "dur": 29.472,
  "marks": {
   "turn": 4.349,
   "one": 12.188,
   "two": 18.398,
   "name": 23.659
  },
  "cues": [
   [
    0.102,
    "A linear map moves almost every arrow to a new direction."
   ],
   [
    4.349,
    "Watch the blue arrow v turn around."
   ],
   [
    7.201,
    "The orange arrow is A times v."
   ],
   [
    9.557,
    "Usually they point in different directions."
   ],
   [
    12.188,
    "But here, they are on the same line."
   ],
   [
    15.156,
    "A only stretches this arrow, by three."
   ],
   [
    18.398,
    "And here again."
   ],
   [
    20.234,
    "This time, A does not change the arrow at all."
   ],
   [
    23.659,
    "These special directions explain the whole map."
   ],
   [
    26.966,
    "They are called eigenvectors."
   ]
  ]
 },
 "def": {
  "dur": 32.064,
  "marks": {
   "v": 2.305,
   "l": 8.815,
   "chk": 11.836,
   "no": 20.794,
   "zero": 26.146
  },
  "cues": [
   [
    0.102,
    "Here is the definition."
   ],
   [
    2.305,
    "A vector v, not zero, is an eigenvector of T, if T of v is a multiple of v."
   ],
   [
    8.815,
    "The number lambda is its eigenvalue."
   ],
   [
    11.836,
    "To check a vector, just multiply."
   ],
   [
    14.948,
    "Here the result is two times v, so v is an eigenvector, with eigenvalue two."
   ],
   [
    20.794,
    "This second vector changes direction."
   ],
   [
    23.737,
    "It is not an eigenvector."
   ],
   [
    26.146,
    "Lambda may be negative, and it may be zero."
   ],
   [
    29.661,
    "But v may not be zero."
   ]
  ]
 },
 "q1": {
  "dur": 7.752,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "This vector is an eigenvector."
   ],
   [
    4.479,
    "Multiply, and read the eigenvalue."
   ]
  ]
 },
 "how": {
  "dur": 33.0,
  "marks": {
   "a": 3.099,
   "b": 7.656,
   "c": 15.508,
   "d": 21.667,
   "e": 26.133
  },
  "cues": [
   [
    0.102,
    "How do we find them, without guessing?"
   ],
   [
    3.099,
    "Write A v equals lambda v, and bring everything to one side."
   ],
   [
    7.656,
    "Lambda v is lambda times the identity times v."
   ],
   [
    11.406,
    "So A minus lambda I, times v, is zero."
   ],
   [
    15.508,
    "We want a solution that is not zero."
   ],
   [
    18.555,
    "So the kernel must be larger than zero."
   ],
   [
    21.667,
    "So the matrix is not invertible, and its determinant is zero."
   ],
   [
    26.133,
    "This is an equation for lambda alone."
   ],
   [
    29.062,
    "Its left side is called the characteristic polynomial."
   ]
  ]
 },
 "poly": {
  "dur": 27.48,
  "marks": {
   "a": 1.901,
   "d": 4.688,
   "p": 10.521,
   "r": 15.065,
   "s": 19.805
  },
  "cues": [
   [
    0.102,
    "Let us do it."
   ],
   [
    1.901,
    "Take away lambda on the diagonal."
   ],
   [
    4.688,
    "Compute the determinant: four minus lambda, times one minus lambda, plus two."
   ],
   [
    10.521,
    "That gives lambda squared, minus five lambda, plus six."
   ],
   [
    15.065,
    "Its roots are two and three."
   ],
   [
    17.383,
    "These are the eigenvalues."
   ],
   [
    19.805,
    "For two by two matrices there is a shortcut: lambda squared, minus the trace times lambda, plus the determinant."
   ]
  ]
 },
 "vecs": {
  "dur": 31.104,
  "marks": {
   "two": 6.38,
   "three": 15.651,
   "sp": 21.966,
   "warn": 25.599
  },
  "cues": [
   [
    0.102,
    "Now the eigenvectors."
   ],
   [
    2.409,
    "For each eigenvalue, solve a homogeneous system."
   ],
   [
    6.38,
    "Lambda equals two."
   ],
   [
    8.568,
    "The two rows say the same: x equals y."
   ],
   [
    11.771,
    "So the eigenvectors are the multiples of one, one."
   ],
   [
    15.651,
    "Lambda equals three."
   ],
   [
    17.812,
    "Here x is two y: the multiples of two, one."
   ],
   [
    21.966,
    "Each of these subspaces is called an eigenspace."
   ],
   [
    25.599,
    "If the system has only the zero solution, stop: your eigenvalue is wrong."
   ]
  ]
 },
 "q2": {
  "dur": 4.536,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the trace and the determinant."
   ]
  ]
 },
 "three": {
  "dur": 27.192,
  "marks": {
   "e": 2.852,
   "r": 7.175,
   "a": 11.094,
   "b": 19.492,
   "c": 23.086
  },
  "cues": [
   [
    0.102,
    "Now a three by three matrix."
   ],
   [
    2.852,
    "Expand along the second row, because it has two zeros."
   ],
   [
    7.175,
    "The roots are three, three again, and minus one."
   ],
   [
    11.094,
    "For lambda equals three, the matrix has rank one."
   ],
   [
    15.039,
    "So there are two free variables, and the eigenspace is a plane."
   ],
   [
    19.492,
    "For minus one, the eigenspace is a line."
   ],
   [
    23.086,
    "Three independent eigenvectors: a basis of R three."
   ]
  ]
 },
 "facts": {
  "dur": 32.904,
  "marks": {
   "tri": 2.8,
   "sum": 7.565,
   "sim": 14.844,
   "ind": 23.307,
   "n": 27.812
  },
  "cues": [
   [
    0.102,
    "Some facts that save time."
   ],
   [
    2.8,
    "For a triangular matrix, the eigenvalues are on the diagonal."
   ],
   [
    7.565,
    "The sum of all the eigenvalues is the trace, and their product is the determinant."
   ],
   [
    12.708,
    "Use this as a check."
   ],
   [
    14.844,
    "Similar matrices have the same characteristic polynomial."
   ],
   [
    19.128,
    "So eigenvalues belong to the map, not to the basis."
   ],
   [
    23.307,
    "And eigenvectors of different eigenvalues are always independent."
   ],
   [
    27.812,
    "So if there are n different eigenvalues, there is a basis of eigenvectors."
   ]
  ]
 },
 "q3": {
  "dur": 4.824,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "No long computation is needed here."
   ]
  ]
 },
 "lab": {
  "dur": 6.984,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Turn the arrow v, and find the directions where A v stays on the same line."
   ]
  ]
 },
 "why_apply": {
  "dur": 27.144,
  "marks": {
   "t1": 2.943,
   "t2": 9.336,
   "t3": 15.755,
   "t4": 22.93
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why do we set the determinant to zero?"
   ],
   [
    5.833,
    "Because we need a solution v that is not zero."
   ],
   [
    9.336,
    "What if lambda is zero?"
   ],
   [
    11.615,
    "Then the eigenspace is the kernel, and A is not invertible."
   ],
   [
    15.755,
    "Five v is an eigenvector too, with the same eigenvalue."
   ],
   [
    20.117,
    "Not five times the eigenvalue."
   ],
   [
    22.93,
    "To check your eigenvalues, compare their sum with the trace."
   ]
  ]
 },
 "wrap": {
  "dur": 16.104,
  "marks": {
   "w1": 2.161,
   "w2": 5.078,
   "w3": 9.388,
   "w4": 12.383
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "An eigenvector keeps its direction."
   ],
   [
    5.078,
    "The eigenvalues are the roots of the characteristic polynomial."
   ],
   [
    9.388,
    "The eigenvectors are in the kernel of A minus lambda I."
   ],
   [
    12.383,
    "Different eigenvalues give independent eigenvectors."
   ]
  ]
 },
 "final1": {
  "dur": 5.112,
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
  "dur": 4.488,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter seventeen is complete."
   ]
  ]
 }
};
