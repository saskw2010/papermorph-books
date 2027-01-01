window.TIMINGS = {
 "intro": {
  "dur": 7.776,
  "marks": {
   "sub": 4.453
  },
  "cues": [
   [
    0.102,
    "Chapter six."
   ],
   [
    2.057,
    "Matrix times vector."
   ],
   [
    4.453,
    "How a table of numbers moves the whole plane."
   ]
  ]
 },
 "prod": {
  "dur": 27.0,
  "marks": {
   "a": 5.352,
   "mix": 10.547,
   "add": 14.74,
   "name": 19.232
  },
  "cues": [
   [
    0.102,
    "We know how to mix columns."
   ],
   [
    2.617,
    "Now we give the mix a short name."
   ],
   [
    5.352,
    "Here are a matrix A, and a vector x."
   ],
   [
    8.75,
    "The entries of x are amounts: two of the first column, one of the second, three of the third."
   ],
   [
    14.74,
    "Add them up."
   ],
   [
    16.589,
    "The result is four, eight."
   ],
   [
    19.232,
    "This is A times x."
   ],
   [
    21.536,
    "So a matrix times a vector is a linear combination of the columns of the matrix."
   ]
  ]
 },
 "rows": {
  "dur": 31.008,
  "marks": {
   "r1": 2.982,
   "r2": 12.435,
   "size": 22.201
  },
  "cues": [
   [
    0.102,
    "There is a faster way to compute it."
   ],
   [
    2.982,
    "Take the first row, and go down the vector."
   ],
   [
    6.302,
    "One times two, plus two times one, plus zero times three."
   ],
   [
    10.925,
    "Four."
   ],
   [
    12.435,
    "Second row."
   ],
   [
    14.323,
    "Three times two, minus one times one, plus one times three."
   ],
   [
    18.802,
    "Eight."
   ],
   [
    20.247,
    "The same answer."
   ],
   [
    22.201,
    "Look at the sizes."
   ],
   [
    24.323,
    "Three columns, so x must have three entries."
   ],
   [
    27.839,
    "Two rows, so the result has two."
   ]
  ]
 },
 "q1": {
  "dur": 4.896,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Multiply the matrix by the vector."
   ]
  ]
 },
 "forms": {
  "dur": 24.888,
  "marks": {
   "s": 3.516,
   "v": 5.977,
   "x": 9.675,
   "short": 18.75
  },
  "cues": [
   [
    0.102,
    "This gives a third way to write a linear system."
   ],
   [
    3.516,
    "First, the equations."
   ],
   [
    5.977,
    "Second, the vector form: a mix of columns."
   ],
   [
    9.675,
    "Third, the matrix form."
   ],
   [
    12.266,
    "A is the matrix of coefficients, x is the vector of unknowns, and b is the vector of constants."
   ],
   [
    18.75,
    "A times x equals b."
   ],
   [
    21.276,
    "Three letters, however large the system is."
   ]
  ]
 },
 "rules": {
  "dur": 27.384,
  "marks": {
   "sum": 2.695,
   "mul": 5.925,
   "go": 16.029,
   "still": 23.828
  },
  "cues": [
   [
    0.102,
    "Two rules make everything work."
   ],
   [
    2.695,
    "A of a sum is the sum of the results."
   ],
   [
    5.925,
    "A of a multiple is the multiple of the result."
   ],
   [
    9.518,
    "You can see both on the picture."
   ],
   [
    12.279,
    "Here is the plane, with two vectors and their sum."
   ],
   [
    16.029,
    "Now multiply every point by A."
   ],
   [
    19.115,
    "The grid changes, but the parallelogram is still a parallelogram."
   ],
   [
    23.828,
    "The sum of the images is the image of the sum."
   ]
  ]
 },
 "shift": {
  "dur": 33.552,
  "marks": {
   "hom": 8.477,
   "part": 12.747,
   "slide": 17.331,
   "why": 23.451
  },
  "cues": [
   [
    0.102,
    "The rules tell us something about solutions."
   ],
   [
    3.346,
    "Take the system A x equals b, and the same system with zeros on the right."
   ],
   [
    8.477,
    "Here the homogeneous solutions form a line through the origin."
   ],
   [
    12.747,
    "Now find just one solution of A x equals b."
   ],
   [
    15.391,
    "Call it x zero."
   ],
   [
    17.331,
    "Move the line so that it passes through x zero."
   ],
   [
    20.964,
    "You have all the solutions."
   ],
   [
    23.451,
    "Why?"
   ],
   [
    24.896,
    "A of x zero plus y is A of x zero, plus A of y."
   ],
   [
    29.427,
    "That is b plus zero."
   ],
   [
    31.758,
    "Which is b."
   ]
  ]
 },
 "q2": {
  "dur": 6.84,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Two solutions of the same system."
   ],
   [
    4.753,
    "What is their difference?"
   ]
  ]
 },
 "map": {
  "dur": 22.776,
  "marks": {
   "in": 5.964,
   "out": 7.109,
   "lin": 12.865,
   "so": 18.073
  },
  "cues": [
   [
    0.102,
    "Now change your point of view."
   ],
   [
    2.617,
    "Fix the matrix, and let x be anything."
   ],
   [
    5.964,
    "A vector goes in, and another vector comes out."
   ],
   [
    9.531,
    "This is a function, from R n to R m."
   ],
   [
    12.865,
    "A function is called a linear transformation if it respects sums and multiples."
   ],
   [
    18.073,
    "So multiplying by a matrix is always a linear transformation."
   ]
  ]
 },
 "gallery": {
  "dur": 26.568,
  "marks": {
   "rot": 3.945,
   "ref": 8.594,
   "str": 16.875,
   "id": 22.76
  },
  "cues": [
   [
    0.102,
    "Let us watch three matrices at work on the letter F."
   ],
   [
    3.945,
    "The first one turns the plane by a quarter turn, anticlockwise."
   ],
   [
    8.594,
    "Start again."
   ],
   [
    10.417,
    "This one is a reflection: left becomes right."
   ],
   [
    13.958,
    "Look, the F is now backwards."
   ],
   [
    16.875,
    "Start again."
   ],
   [
    18.698,
    "This one stretches the plane by two along the x axis."
   ],
   [
    22.76,
    "And the identity matrix leaves everything where it is."
   ]
  ]
 },
 "test": {
  "dur": 35.976,
  "marks": {
   "zero": 3.711,
   "sq": 13.867,
   "ok": 25.273,
   "mat": 32.839
  },
  "cues": [
   [
    0.102,
    "How can you recognise a linear transformation?"
   ],
   [
    3.711,
    "First test: zero must go to zero."
   ],
   [
    6.914,
    "This one moves everything one step to the right, so zero goes to one, zero."
   ],
   [
    11.94,
    "Not linear."
   ],
   [
    13.867,
    "Second example."
   ],
   [
    16.068,
    "It contains a square."
   ],
   [
    18.359,
    "Zero goes to zero, but doubling x makes the result four times larger."
   ],
   [
    23.346,
    "Not linear."
   ],
   [
    25.273,
    "Third example."
   ],
   [
    27.305,
    "Only multiples of x and y, added together."
   ],
   [
    31.12,
    "Linear."
   ],
   [
    32.839,
    "And you can read its matrix directly."
   ]
  ]
 },
 "q3": {
  "dur": 7.08,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Three of these are linear transformations."
   ],
   [
    5.195,
    "One is not."
   ]
  ]
 },
 "image": {
  "dur": 27.312,
  "marks": {
   "def": 3.177,
   "sp": 9.01,
   "flat": 11.823,
   "yes": 18.763,
   "no": 23.346
  },
  "cues": [
   [
    0.102,
    "Which vectors can come out of the machine?"
   ],
   [
    3.177,
    "The set of all results is called the image of T."
   ],
   [
    6.862,
    "Since A x is a mix of the columns, the image is the span of the columns."
   ],
   [
    11.823,
    "Look at this matrix."
   ],
   [
    14.062,
    "Its columns are parallel, so the whole plane is pressed onto one line."
   ],
   [
    18.763,
    "b is on the line: the system A x equals b has solutions."
   ],
   [
    23.346,
    "c is not on the line: the system with c has none."
   ]
  ]
 },
 "lab": {
  "dur": 6.744,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Choose a target, and change the four numbers until your F covers the pink one."
   ]
  ]
 },
 "why_apply": {
  "dur": 30.84,
  "marks": {
   "t1": 3.06,
   "t2": 9.831,
   "t3": 17.995,
   "t4": 24.297
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why must T of zero be zero?"
   ],
   [
    5.794,
    "Because T of zero times x is zero times T of x."
   ],
   [
    9.831,
    "What if T of zero is zero: is T linear?"
   ],
   [
    13.438,
    "Not always."
   ],
   [
    15.286,
    "Check sums and multiples too."
   ],
   [
    17.995,
    "Solutions of A x equals b, and of A x equals zero: the same shape, in a different place."
   ],
   [
    24.297,
    "Is b in the image?"
   ],
   [
    26.523,
    "Solve A x equals b, or look at the span of the columns."
   ]
  ]
 },
 "wrap": {
  "dur": 16.584,
  "marks": {
   "w1": 2.148,
   "w2": 5.3,
   "w3": 9.154,
   "w4": 13.581
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "A x is a mix of the columns of A."
   ],
   [
    5.3,
    "A map is linear when it respects sums and multiples."
   ],
   [
    9.154,
    "All the solutions are one solution plus the homogeneous ones."
   ],
   [
    13.581,
    "The image is the span of the columns."
   ]
  ]
 },
 "final1": {
  "dur": 5.472,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on matrices and maps."
   ]
  ]
 },
 "finish": {
  "dur": 4.416,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter six is complete."
   ]
  ]
 }
};
