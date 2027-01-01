window.TIMINGS = {
 "intro": {
  "dur": 7.44,
  "marks": {
   "sub": 3.841
  },
  "cues": [
   [
    0.102,
    "Chapter twelve."
   ],
   [
    1.992,
    "Determinants."
   ],
   [
    3.841,
    "One number that knows if a matrix can be undone."
   ]
  ]
 },
 "idea": {
  "dur": 28.968,
  "marks": {
   "two": 2.943,
   "want": 10.469,
   "key": 16.667,
   "how": 21.797
  },
  "cues": [
   [
    0.102,
    "In the last chapter we met a number."
   ],
   [
    2.943,
    "For a two by two matrix, a d minus b c decides everything: if it is not zero, there is an inverse."
   ],
   [
    10.469,
    "We want the same for every square matrix."
   ],
   [
    13.75,
    "One number, called the determinant."
   ],
   [
    16.667,
    "Not zero: invertible."
   ],
   [
    19.258,
    "Zero: not invertible."
   ],
   [
    21.797,
    "To find it, we do not start with a formula."
   ],
   [
    25.312,
    "We ask how it must behave when we work on the rows."
   ]
  ]
 },
 "ops": {
  "dur": 30.72,
  "marks": {
   "sw": 6.745,
   "mu": 12.604,
   "ad": 18.958,
   "best": 25.599
  },
  "cues": [
   [
    0.102,
    "Look at the two rows as arrows."
   ],
   [
    2.721,
    "The determinant measures the area they build, with a sign."
   ],
   [
    6.745,
    "Swap the two rows."
   ],
   [
    8.919,
    "The area is the same, but the sign changes."
   ],
   [
    12.604,
    "Multiply one row by two."
   ],
   [
    15.273,
    "The area is doubled, and so is the determinant."
   ],
   [
    18.958,
    "Add a multiple of one row to the other."
   ],
   [
    21.888,
    "The shape slides, but the area stays the same."
   ],
   [
    25.599,
    "So this third operation is free."
   ],
   [
    28.281,
    "Use it as much as you like."
   ]
  ]
 },
 "zero": {
  "dur": 31.008,
  "marks": {
   "eq": 3.294,
   "ro": 12.526,
   "dep": 15.104,
   "tri": 22.253,
   "id": 27.214
  },
  "cues": [
   [
    0.102,
    "From these rules, we get more for free."
   ],
   [
    3.294,
    "Two equal rows give zero."
   ],
   [
    5.846,
    "Swap them: nothing changes, but the sign must change."
   ],
   [
    10.143,
    "Only zero can do that."
   ],
   [
    12.526,
    "A row of zeros gives zero."
   ],
   [
    15.104,
    "And if one row is a combination of the others, the determinant is zero, because we can create a row of zeros."
   ],
   [
    22.253,
    "For a triangular matrix, just multiply the numbers on the diagonal."
   ],
   [
    27.214,
    "In particular, the identity has determinant one."
   ]
  ]
 },
 "q1": {
  "dur": 4.848,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "No calculation trick is needed here."
   ]
  ]
 },
 "reduce": {
  "dur": 31.56,
  "marks": {
   "sw": 5.0,
   "r1": 11.615,
   "r2": 15.3,
   "pr": 19.062,
   "si": 26.445
  },
  "cues": [
   [
    0.102,
    "The first method: make the matrix triangular, and watch the sign."
   ],
   [
    5.0,
    "The first entry is zero, so swap two rows."
   ],
   [
    8.841,
    "That costs one change of sign."
   ],
   [
    11.615,
    "Row three minus two times row one: free."
   ],
   [
    15.3,
    "Row three plus one half of row two: free."
   ],
   [
    19.062,
    "Now it is triangular."
   ],
   [
    21.341,
    "One, times two, times minus five halves, is minus five."
   ],
   [
    26.445,
    "Do not forget the sign of the swap."
   ],
   [
    29.141,
    "The determinant is five."
   ]
  ]
 },
 "laplace": {
  "dur": 27.528,
  "marks": {
   "a": 5.3,
   "b": 13.177,
   "c": 15.052,
   "sg": 16.888,
   "sum": 21.38
  },
  "cues": [
   [
    0.102,
    "The second method is called Laplace expansion."
   ],
   [
    3.568,
    "Choose a row."
   ],
   [
    5.3,
    "Take its first entry, and delete its row and its column."
   ],
   [
    9.492,
    "What remains is a smaller determinant: a minor."
   ],
   [
    13.177,
    "Do the same for the second entry, and for the third."
   ],
   [
    16.888,
    "The signs follow a chessboard: plus, minus, plus."
   ],
   [
    21.38,
    "Two times two, minus zero, plus one times minus one."
   ],
   [
    26.185,
    "Three."
   ]
  ]
 },
 "smart": {
  "dur": 25.8,
  "marks": {
   "col": 6.615,
   "one": 11.602,
   "res": 16.471,
   "tip": 20.052
  },
  "cues": [
   [
    0.102,
    "You may expand along any row, or any column."
   ],
   [
    3.971,
    "The answer is always the same."
   ],
   [
    6.615,
    "So look for zeros."
   ],
   [
    8.906,
    "The second column has two of them."
   ],
   [
    11.602,
    "Only one term survives: one, times the minor that is left."
   ],
   [
    16.471,
    "Four minus one is three, in a single step."
   ],
   [
    20.052,
    "In an exam, first create zeros with free row operations, and then expand."
   ]
  ]
 },
 "q2": {
  "dur": 5.208,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Choose a good row or column, then expand."
   ]
  ]
 },
 "more": {
  "dur": 30.432,
  "marks": {
   "t": 2.005,
   "l": 8.828,
   "s": 16.536,
   "ex": 21.315
  },
  "cues": [
   [
    0.102,
    "Three remarks."
   ],
   [
    2.005,
    "The transpose has the same determinant."
   ],
   [
    5.0,
    "So every rule for rows is also true for columns."
   ],
   [
    8.828,
    "If you multiply the whole matrix by lambda, every row is multiplied."
   ],
   [
    13.776,
    "So lambda comes out n times."
   ],
   [
    16.536,
    "And a warning: the determinant of a sum is not the sum of the determinants."
   ],
   [
    21.315,
    "The identity has determinant one, and minus the identity, in the plane, also has determinant one."
   ],
   [
    28.255,
    "But their sum is zero."
   ]
  ]
 },
 "param": {
  "dur": 29.832,
  "marks": {
   "ex": 6.328,
   "a": 9.062,
   "b": 12.24,
   "sum": 15.716,
   "fac": 19.115,
   "ans": 22.057
  },
  "cues": [
   [
    0.102,
    "Determinants are perfect for parameters."
   ],
   [
    3.268,
    "For which k is this matrix invertible?"
   ],
   [
    6.328,
    "Expand along the first column."
   ],
   [
    9.062,
    "One times, three k minus two."
   ],
   [
    12.24,
    "Plus one times, two minus k squared."
   ],
   [
    15.716,
    "Together: three k minus k squared."
   ],
   [
    19.115,
    "That is k times three minus k."
   ],
   [
    22.057,
    "So the matrix is invertible for every k, except zero and three."
   ],
   [
    26.927,
    "No cases, no divisions."
   ]
  ]
 },
 "q3": {
  "dur": 4.344,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Do not compute anything new."
   ]
  ]
 },
 "lab": {
  "dur": 8.208,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Choose an operation, and change the number."
   ],
   [
    5.039,
    "Watch the area, and the determinant."
   ]
  ]
 },
 "why_apply": {
  "dur": 27.672,
  "marks": {
   "t1": 2.943,
   "t2": 9.635,
   "t3": 15.508,
   "t4": 21.849
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why do equal rows give zero?"
   ],
   [
    5.547,
    "Because a swap changes the sign, but not the matrix."
   ],
   [
    9.635,
    "What is the determinant of two A, if A is three by three?"
   ],
   [
    13.841,
    "Eight times the determinant of A."
   ],
   [
    15.508,
    "Expansion is good when there are zeros."
   ],
   [
    18.62,
    "Reduction is good for large matrices."
   ],
   [
    21.849,
    "With a parameter, compute the determinant, factor it, and read the special values."
   ]
  ]
 },
 "wrap": {
  "dur": 18.216,
  "marks": {
   "w1": 2.161,
   "w2": 5.69,
   "w3": 10.365,
   "w4": 14.375
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "A determinant different from zero means invertible."
   ],
   [
    5.69,
    "A swap changes the sign, and adding a multiple changes nothing."
   ],
   [
    10.365,
    "For a triangular matrix, multiply the diagonal."
   ],
   [
    14.375,
    "Expand along the row or column with most zeros."
   ]
  ]
 },
 "final1": {
  "dur": 4.992,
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
  "dur": 4.2,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter twelve is complete."
   ]
  ]
 }
};
