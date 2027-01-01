window.TIMINGS = {
 "intro": {
  "dur": 7.704,
  "marks": {
   "sub": 4.01
  },
  "cues": [
   [
    0.102,
    "Chapter twelve."
   ],
   [
    2.07,
    "Determinants."
   ],
   [
    4.01,
    "One number that knows if a matrix can be undone."
   ]
  ]
 },
 "idea": {
  "dur": 28.656,
  "marks": {
   "two": 3.112,
   "want": 9.688,
   "key": 16.016,
   "how": 21.393
  },
  "cues": [
   [
    0.102,
    "In the last chapter we met a number."
   ],
   [
    3.112,
    "For a two by two matrix, a d minus b c decides everything: if it is not zero, there is an inverse."
   ],
   [
    9.688,
    "We want the same for every square matrix."
   ],
   [
    13.008,
    "One number, called the determinant."
   ],
   [
    16.016,
    "Not zero: invertible."
   ],
   [
    18.711,
    "Zero: not invertible."
   ],
   [
    21.393,
    "To find it, we do not start with a formula."
   ],
   [
    24.961,
    "We ask how it must behave when we work on the rows."
   ]
  ]
 },
 "ops": {
  "dur": 31.488,
  "marks": {
   "sw": 7.031,
   "mu": 12.839,
   "ad": 19.349,
   "best": 26.133
  },
  "cues": [
   [
    0.102,
    "Look at the two rows as arrows."
   ],
   [
    2.891,
    "The determinant measures the area they build, with a sign."
   ],
   [
    7.031,
    "Swap the two rows."
   ],
   [
    9.284,
    "The area is the same, but the sign changes."
   ],
   [
    12.839,
    "Multiply one row by two."
   ],
   [
    15.612,
    "The area is doubled, and so is the determinant."
   ],
   [
    19.349,
    "Add a multiple of one row to the other."
   ],
   [
    22.5,
    "The shape slides, but the area stays the same."
   ],
   [
    26.133,
    "So this third operation is free."
   ],
   [
    29.01,
    "Use it as much as you like."
   ]
  ]
 },
 "zero": {
  "dur": 31.104,
  "marks": {
   "eq": 3.372,
   "ro": 12.422,
   "dep": 15.052,
   "tri": 22.031,
   "id": 27.018
  },
  "cues": [
   [
    0.102,
    "From these rules, we get more for free."
   ],
   [
    3.372,
    "Two equal rows give zero."
   ],
   [
    5.911,
    "Swap them: nothing changes, but the sign must change."
   ],
   [
    9.961,
    "Only zero can do that."
   ],
   [
    12.422,
    "A row of zeros gives zero."
   ],
   [
    15.052,
    "And if one row is a combination of the others, the determinant is zero, because we can create a row of zeros."
   ],
   [
    22.031,
    "For a triangular matrix, just multiply the numbers on the diagonal."
   ],
   [
    27.018,
    "In particular, the identity has determinant one."
   ]
  ]
 },
 "q1": {
  "dur": 4.992,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "No calculation trick is needed here."
   ]
  ]
 },
 "reduce": {
  "dur": 30.36,
  "marks": {
   "sw": 4.596,
   "r1": 11.081,
   "r2": 14.479,
   "pr": 17.995,
   "si": 24.909
  },
  "cues": [
   [
    0.102,
    "The first method: make the matrix triangular, and watch the sign."
   ],
   [
    4.596,
    "The first entry is zero, so swap two rows."
   ],
   [
    8.242,
    "That costs one change of sign."
   ],
   [
    11.081,
    "Row three minus two times row one: free."
   ],
   [
    14.479,
    "Row three plus one half of row two: free."
   ],
   [
    17.995,
    "Now it is triangular."
   ],
   [
    20.391,
    "One, times two, times minus five halves, is minus five."
   ],
   [
    24.909,
    "Do not forget the sign of the swap."
   ],
   [
    27.839,
    "The determinant is five."
   ]
  ]
 },
 "laplace": {
  "dur": 26.76,
  "marks": {
   "a": 5.286,
   "b": 13.125,
   "c": 15.026,
   "sg": 16.875,
   "sum": 20.833
  },
  "cues": [
   [
    0.102,
    "The second method is called Laplace expansion."
   ],
   [
    3.503,
    "Choose a row."
   ],
   [
    5.286,
    "Take its first entry, and delete its row and its column."
   ],
   [
    9.271,
    "What remains is a smaller determinant: a minor."
   ],
   [
    13.125,
    "Do the same for the second entry, and for the third."
   ],
   [
    16.875,
    "The signs follow a chessboard: plus, minus, plus."
   ],
   [
    20.833,
    "Two times two, minus zero, plus one times minus one."
   ],
   [
    25.143,
    "Three."
   ]
  ]
 },
 "smart": {
  "dur": 24.936,
  "marks": {
   "col": 6.602,
   "one": 11.562,
   "res": 16.107,
   "tip": 19.518
  },
  "cues": [
   [
    0.102,
    "You may expand along any row, or any column."
   ],
   [
    3.958,
    "The answer is always the same."
   ],
   [
    6.602,
    "So look for zeros."
   ],
   [
    8.841,
    "The second column has two of them."
   ],
   [
    11.562,
    "Only one term survives: one, times the minor that is left."
   ],
   [
    16.107,
    "Four minus one is three, in a single step."
   ],
   [
    19.518,
    "In an exam, first create zeros with free row operations, and then expand."
   ]
  ]
 },
 "q2": {
  "dur": 5.184,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Choose a good row or column, then expand."
   ]
  ]
 },
 "more": {
  "dur": 30.888,
  "marks": {
   "t": 2.227,
   "l": 9.18,
   "s": 16.901,
   "ex": 21.875
  },
  "cues": [
   [
    0.102,
    "Three remarks."
   ],
   [
    2.227,
    "The transpose has the same determinant."
   ],
   [
    5.495,
    "So every rule for rows is also true for columns."
   ],
   [
    9.18,
    "If you multiply the whole matrix by lambda, every row is multiplied."
   ],
   [
    14.154,
    "So lambda comes out n times."
   ],
   [
    16.901,
    "And a warning: the determinant of a sum is not the sum of the determinants."
   ],
   [
    21.875,
    "The identity has determinant one, and minus the identity, in the plane, also has determinant one."
   ],
   [
    28.659,
    "But their sum is zero."
   ]
  ]
 },
 "param": {
  "dur": 29.808,
  "marks": {
   "ex": 6.602,
   "a": 9.362,
   "b": 12.396,
   "sum": 15.768,
   "fac": 19.049,
   "ans": 21.953
  },
  "cues": [
   [
    0.102,
    "Determinants are perfect for parameters."
   ],
   [
    3.385,
    "For which k is this matrix invertible?"
   ],
   [
    6.602,
    "Expand along the first column."
   ],
   [
    9.362,
    "One times, three k minus two."
   ],
   [
    12.396,
    "Plus one times, two minus k squared."
   ],
   [
    15.768,
    "Together: three k minus k squared."
   ],
   [
    19.049,
    "That is k times three minus k."
   ],
   [
    21.953,
    "So the matrix is invertible for every k, except zero and three."
   ],
   [
    27.044,
    "No cases, no divisions."
   ]
  ]
 },
 "q3": {
  "dur": 4.44,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Do not compute anything new."
   ]
  ]
 },
 "lab": {
  "dur": 8.256,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Choose an operation, and change the number."
   ],
   [
    5.078,
    "Watch the area, and the determinant."
   ]
  ]
 },
 "why_apply": {
  "dur": 27.576,
  "marks": {
   "t1": 3.06,
   "t2": 9.753,
   "t3": 15.625,
   "t4": 21.875
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why do equal rows give zero?"
   ],
   [
    5.716,
    "Because a swap changes the sign, but not the matrix."
   ],
   [
    9.753,
    "What is the determinant of two A, if A is three by three?"
   ],
   [
    13.932,
    "Eight times the determinant of A."
   ],
   [
    15.625,
    "Expansion is good when there are zeros."
   ],
   [
    18.646,
    "Reduction is good for large matrices."
   ],
   [
    21.875,
    "With a parameter, compute the determinant, factor it, and read the special values."
   ]
  ]
 },
 "wrap": {
  "dur": 18.264,
  "marks": {
   "w1": 2.148,
   "w2": 5.898,
   "w3": 10.443,
   "w4": 14.583
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "A determinant different from zero means invertible."
   ],
   [
    5.898,
    "A swap changes the sign, and adding a multiple changes nothing."
   ],
   [
    10.443,
    "For a triangular matrix, multiply the diagonal."
   ],
   [
    14.583,
    "Expand along the row or column with most zeros."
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
    "Six questions on determinants."
   ]
  ]
 },
 "finish": {
  "dur": 4.44,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter twelve is complete."
   ]
  ]
 }
};
