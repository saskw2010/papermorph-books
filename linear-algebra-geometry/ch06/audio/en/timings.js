window.TIMINGS = {
 "intro": {
  "dur": 7.584,
  "marks": {
   "sub": 4.375
  },
  "cues": [
   [
    0.102,
    "Chapter six."
   ],
   [
    2.07,
    "Matrix times vector."
   ],
   [
    4.375,
    "How a table of numbers moves the whole plane."
   ]
  ]
 },
 "prod": {
  "dur": 27.024,
  "marks": {
   "a": 5.208,
   "mix": 10.521,
   "add": 14.831,
   "name": 19.102
  },
  "cues": [
   [
    0.102,
    "We know how to mix columns."
   ],
   [
    2.591,
    "Now we give the mix a short name."
   ],
   [
    5.208,
    "Here are a matrix A, and a vector x."
   ],
   [
    8.672,
    "The entries of x are amounts: two of the first column, one of the second, three of the third."
   ],
   [
    14.831,
    "Add them up."
   ],
   [
    16.458,
    "The result is four, eight."
   ],
   [
    19.102,
    "This is A times x."
   ],
   [
    21.419,
    "So a matrix times a vector is a linear combination of the columns of the matrix."
   ]
  ]
 },
 "rows": {
  "dur": 31.872,
  "marks": {
   "r1": 2.865,
   "r2": 12.786,
   "size": 22.826
  },
  "cues": [
   [
    0.102,
    "There is a faster way to compute it."
   ],
   [
    2.865,
    "Take the first row, and go down the vector."
   ],
   [
    6.367,
    "One times two, plus two times one, plus zero times three."
   ],
   [
    11.289,
    "Four."
   ],
   [
    12.786,
    "Second row."
   ],
   [
    14.57,
    "Three times two, minus one times one, plus one times three."
   ],
   [
    19.531,
    "Eight."
   ],
   [
    20.898,
    "The same answer."
   ],
   [
    22.826,
    "Look at the sizes."
   ],
   [
    24.922,
    "Three columns, so x must have three entries."
   ],
   [
    28.763,
    "Two rows, so the result has two."
   ]
  ]
 },
 "q1": {
  "dur": 4.752,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Multiply the matrix by the vector."
   ]
  ]
 },
 "forms": {
  "dur": 25.056,
  "marks": {
   "s": 3.542,
   "v": 6.042,
   "x": 9.883,
   "short": 18.971
  },
  "cues": [
   [
    0.102,
    "This gives a third way to write a linear system."
   ],
   [
    3.542,
    "First, the equations."
   ],
   [
    6.042,
    "Second, the vector form: a mix of columns."
   ],
   [
    9.883,
    "Third, the matrix form."
   ],
   [
    12.435,
    "A is the matrix of coefficients, x is the vector of unknowns, and b is the vector of constants."
   ],
   [
    18.971,
    "A times x equals b."
   ],
   [
    21.445,
    "Three letters, however large the system is."
   ]
  ]
 },
 "rules": {
  "dur": 26.304,
  "marks": {
   "sum": 2.747,
   "mul": 5.716,
   "go": 15.391,
   "still": 23.06
  },
  "cues": [
   [
    0.102,
    "Two rules make everything work."
   ],
   [
    2.747,
    "A of a sum is the sum of the results."
   ],
   [
    5.716,
    "A of a multiple is the multiple of the result."
   ],
   [
    9.128,
    "You can see both on the picture."
   ],
   [
    11.745,
    "Here is the plane, with two vectors and their sum."
   ],
   [
    15.391,
    "Now multiply every point by A."
   ],
   [
    18.372,
    "The grid changes, but the parallelogram is still a parallelogram."
   ],
   [
    23.06,
    "The sum of the images is the image of the sum."
   ]
  ]
 },
 "shift": {
  "dur": 33.696,
  "marks": {
   "hom": 8.685,
   "part": 12.76,
   "slide": 17.747,
   "why": 23.672
  },
  "cues": [
   [
    0.102,
    "The rules tell us something about solutions."
   ],
   [
    3.438,
    "Take the system A x equals b, and the same system with zeros on the right."
   ],
   [
    8.685,
    "Here the homogeneous solutions form a line through the origin."
   ],
   [
    12.76,
    "Now find just one solution of A x equals b."
   ],
   [
    15.69,
    "Call it x zero."
   ],
   [
    17.747,
    "Move the line so that it passes through x zero."
   ],
   [
    21.263,
    "You have all the solutions."
   ],
   [
    23.672,
    "Why?"
   ],
   [
    25.013,
    "A of x zero plus y is A of x zero, plus A of y."
   ],
   [
    29.661,
    "That is b plus zero."
   ],
   [
    31.966,
    "Which is b."
   ]
  ]
 },
 "q2": {
  "dur": 6.792,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Two solutions of the same system."
   ],
   [
    4.661,
    "What is their difference?"
   ]
  ]
 },
 "map": {
  "dur": 23.208,
  "marks": {
   "in": 6.185,
   "out": 7.513,
   "lin": 13.425,
   "so": 18.568
  },
  "cues": [
   [
    0.102,
    "Now change your point of view."
   ],
   [
    2.565,
    "Fix the matrix, and let x be anything."
   ],
   [
    6.185,
    "A vector goes in, and another vector comes out."
   ],
   [
    10.013,
    "This is a function, from R n to R m."
   ],
   [
    13.425,
    "A function is called a linear transformation if it respects sums and multiples."
   ],
   [
    18.568,
    "So multiplying by a matrix is always a linear transformation."
   ]
  ]
 },
 "gallery": {
  "dur": 26.712,
  "marks": {
   "rot": 3.932,
   "ref": 8.581,
   "str": 16.888,
   "id": 22.904
  },
  "cues": [
   [
    0.102,
    "Let us watch three matrices at work on the letter F."
   ],
   [
    3.932,
    "The first one turns the plane by a quarter turn, anticlockwise."
   ],
   [
    8.581,
    "Start again."
   ],
   [
    10.391,
    "This one is a reflection: left becomes right."
   ],
   [
    13.971,
    "Look, the F is now backwards."
   ],
   [
    16.888,
    "Start again."
   ],
   [
    18.698,
    "This one stretches the plane by two along the x axis."
   ],
   [
    22.904,
    "And the identity matrix leaves everything where it is."
   ]
  ]
 },
 "test": {
  "dur": 35.928,
  "marks": {
   "zero": 3.411,
   "sq": 14.336,
   "ok": 25.729,
   "mat": 32.956
  },
  "cues": [
   [
    0.102,
    "How can you recognise a linear transformation?"
   ],
   [
    3.411,
    "First test: zero must go to zero."
   ],
   [
    6.823,
    "This one moves everything one step to the right, so zero goes to one, zero."
   ],
   [
    12.539,
    "Not linear."
   ],
   [
    14.336,
    "Second example."
   ],
   [
    16.406,
    "It contains a square."
   ],
   [
    18.594,
    "Zero goes to zero, but doubling x makes the result four times larger."
   ],
   [
    23.932,
    "Not linear."
   ],
   [
    25.729,
    "Third example."
   ],
   [
    27.617,
    "Only multiples of x and y, added together."
   ],
   [
    31.419,
    "Linear."
   ],
   [
    32.956,
    "And you can read its matrix directly."
   ]
  ]
 },
 "q3": {
  "dur": 6.816,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Three of these are linear transformations."
   ],
   [
    5.013,
    "One is not."
   ]
  ]
 },
 "image": {
  "dur": 26.76,
  "marks": {
   "def": 2.943,
   "sp": 8.503,
   "flat": 11.328,
   "yes": 18.294,
   "no": 22.917
  },
  "cues": [
   [
    0.102,
    "Which vectors can come out of the machine?"
   ],
   [
    2.943,
    "The set of all results is called the image of T."
   ],
   [
    6.38,
    "Since A x is a mix of the columns, the image is the span of the columns."
   ],
   [
    11.328,
    "Look at this matrix."
   ],
   [
    13.542,
    "Its columns are parallel, so the whole plane is pressed onto one line."
   ],
   [
    18.294,
    "b is on the line: the system A x equals b has solutions."
   ],
   [
    22.917,
    "c is not on the line: the system with c has none."
   ]
  ]
 },
 "lab": {
  "dur": 6.96,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Choose a target, and change the four numbers until your F covers the pink one."
   ]
  ]
 },
 "why_apply": {
  "dur": 31.704,
  "marks": {
   "t1": 2.943,
   "t2": 10.052,
   "t3": 18.255,
   "t4": 25.326
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why must T of zero be zero?"
   ],
   [
    5.664,
    "Because T of zero times x is zero times T of x."
   ],
   [
    10.052,
    "What if T of zero is zero: is T linear?"
   ],
   [
    13.737,
    "Not always."
   ],
   [
    15.586,
    "Check sums and multiples too."
   ],
   [
    18.255,
    "Solutions of A x equals b, and of A x equals zero: the same shape, in a different place."
   ],
   [
    25.326,
    "Is b in the image?"
   ],
   [
    27.344,
    "Solve A x equals b, or look at the span of the columns."
   ]
  ]
 },
 "wrap": {
  "dur": 16.32,
  "marks": {
   "w1": 2.161,
   "w2": 5.091,
   "w3": 8.919,
   "w4": 13.411
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "A x is a mix of the columns of A."
   ],
   [
    5.091,
    "A map is linear when it respects sums and multiples."
   ],
   [
    8.919,
    "All the solutions are one solution plus the homogeneous ones."
   ],
   [
    13.411,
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
  "dur": 4.224,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter six is complete."
   ]
  ]
 }
};
