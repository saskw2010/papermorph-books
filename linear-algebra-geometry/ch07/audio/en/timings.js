window.TIMINGS = {
 "intro": {
  "dur": 9.408,
  "marks": {
   "sub": 6.302
  },
  "cues": [
   [
    0.102,
    "Chapter seven."
   ],
   [
    1.953,
    "The matrix of a linear map, its kernel, and its image."
   ],
   [
    6.302,
    "What is lost, and what can be reached?"
   ]
  ]
 },
 "basis": {
  "dur": 27.264,
  "marks": {
   "e": 6.432,
   "v": 10.052,
   "t": 15.117,
   "key": 22.63
  },
  "cues": [
   [
    0.102,
    "Suppose T is linear, but nobody gives you its matrix."
   ],
   [
    4.414,
    "What must you ask?"
   ],
   [
    6.432,
    "Take e one and e two, the two unit arrows."
   ],
   [
    10.052,
    "Every vector is a mix of them: here, three e one plus two e two."
   ],
   [
    15.117,
    "Since T respects sums and multiples, T of v is three times T of e one, plus two times T of e two."
   ],
   [
    22.63,
    "So if you know where these two arrows go, you know where everything goes."
   ]
  ]
 },
 "matrix": {
  "dur": 32.376,
  "marks": {
   "e1": 7.096,
   "e2": 14.766,
   "all": 22.591,
   "size": 28.138
  },
  "cues": [
   [
    0.102,
    "Let us build a matrix."
   ],
   [
    2.461,
    "T of x, y is x plus two y, three x, and minus y."
   ],
   [
    7.096,
    "Put in one, zero."
   ],
   [
    9.44,
    "We get one, three, zero."
   ],
   [
    12.409,
    "That is the first column."
   ],
   [
    14.766,
    "Put in zero, one."
   ],
   [
    17.148,
    "We get two, zero, minus one."
   ],
   [
    20.534,
    "The second column."
   ],
   [
    22.591,
    "This works for every linear transformation, and there is only one such matrix."
   ],
   [
    28.138,
    "From R n to R m, it has m rows and n columns."
   ]
  ]
 },
 "q1": {
  "dur": 4.728,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Write the matrix of this linear map."
   ]
  ]
 },
 "rot": {
  "dur": 25.368,
  "marks": {
   "e1": 5.964,
   "e2": 9.831,
   "mat": 14.089,
   "ex": 19.023
  },
  "cues": [
   [
    0.102,
    "Now a map described in words: turn the plane by an angle theta, anticlockwise."
   ],
   [
    5.964,
    "The arrow e one goes to cosine theta, sine theta."
   ],
   [
    9.831,
    "The arrow e two goes to minus sine theta, cosine theta."
   ],
   [
    14.089,
    "Write them as columns."
   ],
   [
    16.341,
    "This is the rotation matrix."
   ],
   [
    19.023,
    "With theta equal to ninety degrees, cosine is zero and sine is one: our quarter turn."
   ]
  ]
 },
 "proj": {
  "dur": 27.456,
  "marks": {
   "sh": 2.643,
   "col": 9.479,
   "mat": 16.81,
   "lost": 22.161
  },
  "cues": [
   [
    0.102,
    "Another map: the shadow."
   ],
   [
    2.643,
    "Send each point x, y, z straight down to the floor."
   ],
   [
    7.109,
    "We keep x and y, and we forget z."
   ],
   [
    9.479,
    "e one and e two are already on the floor."
   ],
   [
    12.904,
    "They stay."
   ],
   [
    14.531,
    "e three goes to zero."
   ],
   [
    16.81,
    "So the matrix has two rows and three columns, and its last column is zero."
   ],
   [
    22.161,
    "Something is lost here."
   ],
   [
    24.401,
    "Many different points have the same shadow."
   ]
  ]
 },
 "q2": {
  "dur": 9.744,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "T of e one is three, one, and T of e two is zero, two."
   ],
   [
    7.083,
    "Find T of two, one."
   ]
  ]
 },
 "kernel": {
  "dur": 25.824,
  "marks": {
   "def": 1.287,
   "how": 4.688,
   "see": 8.099,
   "crush": 12.682,
   "z": 18.294
  },
  "cues": [
   [
    0.102,
    "The kernel of T is the set of all the vectors that T sends to zero."
   ],
   [
    4.688,
    "To find it, solve A x equals zero."
   ],
   [
    8.099,
    "Watch this map."
   ],
   [
    10.026,
    "The purple line is in the kernel."
   ],
   [
    12.682,
    "The whole plane is pressed onto the green line, and the purple line falls into the origin."
   ],
   [
    18.294,
    "Zero is always in the kernel, so the kernel is never empty."
   ],
   [
    22.604,
    "The question is whether there is anything else."
   ]
  ]
 },
 "inj": {
  "dur": 32.376,
  "marks": {
   "def": 1.938,
   "no": 5.195,
   "th": 9.844,
   "why": 17.617,
   "piv": 27.995
  },
  "cues": [
   [
    0.102,
    "A function is called injective when different inputs always give different outputs."
   ],
   [
    5.195,
    "Here two inputs share an output."
   ],
   [
    7.904,
    "Not injective."
   ],
   [
    9.844,
    "For linear maps there is a beautiful test."
   ],
   [
    13.216,
    "T is injective exactly when its kernel contains only zero."
   ],
   [
    17.617,
    "Why?"
   ],
   [
    18.958,
    "If T of x equals T of y, then T of x minus y is zero."
   ],
   [
    24.193,
    "If only zero goes to zero, then x is y."
   ],
   [
    27.995,
    "And that means no free variables: a pivot in every column."
   ]
  ]
 },
 "surj": {
  "dur": 27.312,
  "marks": {
   "def": 1.678,
   "no": 4.544,
   "im": 8.854,
   "piv": 13.333,
   "bij": 19.206
  },
  "cues": [
   [
    0.102,
    "A function is surjective when every element of the target is reached."
   ],
   [
    4.544,
    "Here one of them is missed."
   ],
   [
    6.862,
    "Not surjective."
   ],
   [
    8.854,
    "For a linear map, this means that the image is the whole of R m."
   ],
   [
    13.333,
    "So A x equals b is consistent for every b, and that needs a pivot in every row."
   ],
   [
    19.206,
    "If a map is injective and surjective, it is called bijective."
   ],
   [
    23.594,
    "Then every output comes from exactly one input."
   ]
  ]
 },
 "shape": {
  "dur": 26.496,
  "marks": {
   "w": 3.607,
   "t": 12.812,
   "s": 21.784
  },
  "cues": [
   [
    0.102,
    "The shape of the matrix already tells you something."
   ],
   [
    3.607,
    "A wide matrix has more columns than rows."
   ],
   [
    7.096,
    "It cannot have a pivot in every column."
   ],
   [
    10.13,
    "So the map is never injective."
   ],
   [
    12.812,
    "A tall matrix has more rows than columns."
   ],
   [
    16.172,
    "It cannot have a pivot in every row."
   ],
   [
    19.01,
    "So the map is never surjective."
   ],
   [
    21.784,
    "A square matrix has the two properties together, or neither of them."
   ]
  ]
 },
 "q3": {
  "dur": 8.208,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "A matrix has three rows, two columns, and two pivots."
   ],
   [
    6.354,
    "What is its map?"
   ]
  ]
 },
 "full": {
  "dur": 37.416,
  "marks": {
   "red": 4.635,
   "two": 10.664,
   "ker": 18.281,
   "im": 29.479
  },
  "cues": [
   [
    0.102,
    "Let us do everything on one matrix, from R four to R three."
   ],
   [
    4.635,
    "Reduce."
   ],
   [
    6.211,
    "The third row is the sum of the other two, so it disappears."
   ],
   [
    10.664,
    "Two pivots."
   ],
   [
    12.461,
    "Four columns: not injective."
   ],
   [
    15.391,
    "Three rows: not surjective."
   ],
   [
    18.281,
    "The kernel."
   ],
   [
    19.922,
    "z is s, w is t, x is minus s minus two t, y is minus s minus t."
   ],
   [
    27.331,
    "Two vectors span it."
   ],
   [
    29.479,
    "The image."
   ],
   [
    31.159,
    "Take columns one and two of the original matrix."
   ],
   [
    34.87,
    "They span a plane in R three."
   ]
  ]
 },
 "lab": {
  "dur": 7.92,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Change the four numbers."
   ],
   [
    3.997,
    "When does the kernel grow, and what happens to the image?"
   ]
  ]
 },
 "why_apply": {
  "dur": 27.768,
  "marks": {
   "t1": 2.943,
   "t2": 9.648,
   "t3": 15.286,
   "t4": 21.367
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why does a kernel with only zero mean injective?"
   ],
   [
    6.354,
    "Subtract two inputs with the same output."
   ],
   [
    9.648,
    "What if the map goes from R four to R three?"
   ],
   [
    12.839,
    "It can never be injective."
   ],
   [
    15.286,
    "Kernel or image?"
   ],
   [
    17.266,
    "The kernel lives with the inputs, the image with the outputs."
   ],
   [
    21.367,
    "To find the matrix of a map, compute the images of e one to e n, and write them as columns."
   ]
  ]
 },
 "wrap": {
  "dur": 15.432,
  "marks": {
   "w1": 2.161,
   "w2": 6.276,
   "w3": 9.01,
   "w4": 12.292
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The columns of the matrix are the images of e one to e n."
   ],
   [
    6.276,
    "The kernel is what becomes zero."
   ],
   [
    9.01,
    "Injective: a pivot in every column."
   ],
   [
    12.292,
    "Surjective: a pivot in every row."
   ]
  ]
 },
 "final1": {
  "dur": 5.232,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on kernel and image."
   ]
  ]
 },
 "finish": {
  "dur": 4.248,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter seven is complete."
   ]
  ]
 }
};
