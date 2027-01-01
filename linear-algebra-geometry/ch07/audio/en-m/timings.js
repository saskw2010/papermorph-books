window.TIMINGS = {
 "intro": {
  "dur": 9.408,
  "marks": {
   "sub": 6.328
  },
  "cues": [
   [
    0.102,
    "Chapter seven."
   ],
   [
    2.057,
    "The matrix of a linear map, its kernel, and its image."
   ],
   [
    6.328,
    "What is lost, and what can be reached?"
   ]
  ]
 },
 "basis": {
  "dur": 25.512,
  "marks": {
   "e": 6.432,
   "v": 9.961,
   "t": 14.805,
   "key": 21.367
  },
  "cues": [
   [
    0.102,
    "Suppose T is linear, but nobody gives you its matrix."
   ],
   [
    4.388,
    "What must you ask?"
   ],
   [
    6.432,
    "Take e one and e two, the two unit arrows."
   ],
   [
    9.961,
    "Every vector is a mix of them: here, three e one plus two e two."
   ],
   [
    14.805,
    "Since T respects sums and multiples, T of v is three times T of e one, plus two times T of e two."
   ],
   [
    21.367,
    "So if you know where these two arrows go, you know where everything goes."
   ]
  ]
 },
 "matrix": {
  "dur": 30.192,
  "marks": {
   "e1": 6.211,
   "e2": 13.49,
   "all": 20.885,
   "size": 26.25
  },
  "cues": [
   [
    0.102,
    "Let us build a matrix."
   ],
   [
    2.513,
    "T of x, y is x plus two y, three x, and minus y."
   ],
   [
    6.211,
    "Put in one, zero."
   ],
   [
    8.203,
    "We get one, three, zero."
   ],
   [
    11.094,
    "That is the first column."
   ],
   [
    13.49,
    "Put in zero, one."
   ],
   [
    15.716,
    "We get two, zero, minus one."
   ],
   [
    18.828,
    "The second column."
   ],
   [
    20.885,
    "This works for every linear transformation, and there is only one such matrix."
   ],
   [
    26.25,
    "From R n to R m, it has m rows and n columns."
   ]
  ]
 },
 "q1": {
  "dur": 4.92,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Write the matrix of this linear map."
   ]
  ]
 },
 "rot": {
  "dur": 24.72,
  "marks": {
   "e1": 5.703,
   "e2": 9.622,
   "mat": 13.867,
   "ex": 18.763
  },
  "cues": [
   [
    0.102,
    "Now a map described in words: turn the plane by an angle theta, anticlockwise."
   ],
   [
    5.703,
    "The arrow e one goes to cosine theta, sine theta."
   ],
   [
    9.622,
    "The arrow e two goes to minus sine theta, cosine theta."
   ],
   [
    13.867,
    "Write them as columns."
   ],
   [
    16.042,
    "This is the rotation matrix."
   ],
   [
    18.763,
    "With theta equal to ninety degrees, cosine is zero and sine is one: our quarter turn."
   ]
  ]
 },
 "proj": {
  "dur": 26.88,
  "marks": {
   "sh": 2.63,
   "col": 9.102,
   "mat": 16.328,
   "lost": 21.328
  },
  "cues": [
   [
    0.102,
    "Another map: the shadow."
   ],
   [
    2.63,
    "Send each point x, y, z straight down to the floor."
   ],
   [
    6.771,
    "We keep x and y, and we forget z."
   ],
   [
    9.102,
    "e one and e two are already on the floor."
   ],
   [
    12.188,
    "They stay."
   ],
   [
    13.906,
    "e three goes to zero."
   ],
   [
    16.328,
    "So the matrix has two rows and three columns, and its last column is zero."
   ],
   [
    21.328,
    "Something is lost here."
   ],
   [
    23.607,
    "Many different points have the same shadow."
   ]
  ]
 },
 "q2": {
  "dur": 8.832,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "T of e one is three, one, and T of e two is zero, two."
   ],
   [
    6.289,
    "Find T of two, one."
   ]
  ]
 },
 "kernel": {
  "dur": 25.872,
  "marks": {
   "def": 1.222,
   "how": 4.857,
   "see": 8.151,
   "crush": 12.812,
   "z": 18.229
  },
  "cues": [
   [
    0.102,
    "The kernel of T is the set of all the vectors that T sends to zero."
   ],
   [
    4.857,
    "To find it, solve A x equals zero."
   ],
   [
    8.151,
    "Watch this map."
   ],
   [
    10.13,
    "The purple line is in the kernel."
   ],
   [
    12.812,
    "The whole plane is pressed onto the green line, and the purple line falls into the origin."
   ],
   [
    18.229,
    "Zero is always in the kernel, so the kernel is never empty."
   ],
   [
    22.656,
    "The question is whether there is anything else."
   ]
  ]
 },
 "inj": {
  "dur": 31.92,
  "marks": {
   "def": 1.873,
   "no": 5.195,
   "th": 9.883,
   "why": 17.773,
   "piv": 27.63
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
    7.93,
    "Not injective."
   ],
   [
    9.883,
    "For linear maps there is a beautiful test."
   ],
   [
    13.372,
    "T is injective exactly when its kernel contains only zero."
   ],
   [
    17.773,
    "Why?"
   ],
   [
    19.219,
    "If T of x equals T of y, then T of x minus y is zero."
   ],
   [
    23.945,
    "If only zero goes to zero, then x is y."
   ],
   [
    27.63,
    "And that means no free variables: a pivot in every column."
   ]
  ]
 },
 "surj": {
  "dur": 27.36,
  "marks": {
   "def": 1.704,
   "no": 4.596,
   "im": 8.945,
   "piv": 13.398,
   "bij": 19.141
  },
  "cues": [
   [
    0.102,
    "A function is surjective when every element of the target is reached."
   ],
   [
    4.596,
    "Here one of them is missed."
   ],
   [
    6.888,
    "Not surjective."
   ],
   [
    8.945,
    "For a linear map, this means that the image is the whole of R m."
   ],
   [
    13.398,
    "So A x equals b is consistent for every b, and that needs a pivot in every row."
   ],
   [
    19.141,
    "If a map is injective and surjective, it is called bijective."
   ],
   [
    23.633,
    "Then every output comes from exactly one input."
   ]
  ]
 },
 "shape": {
  "dur": 26.76,
  "marks": {
   "w": 3.672,
   "t": 12.969,
   "s": 22.148
  },
  "cues": [
   [
    0.102,
    "The shape of the matrix already tells you something."
   ],
   [
    3.672,
    "A wide matrix has more columns than rows."
   ],
   [
    7.122,
    "It cannot have a pivot in every column."
   ],
   [
    10.169,
    "So the map is never injective."
   ],
   [
    12.969,
    "A tall matrix has more rows than columns."
   ],
   [
    16.302,
    "It cannot have a pivot in every row."
   ],
   [
    19.297,
    "So the map is never surjective."
   ],
   [
    22.148,
    "A square matrix has the two properties together, or neither of them."
   ]
  ]
 },
 "q3": {
  "dur": 7.968,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "A matrix has three rows, two columns, and two pivots."
   ],
   [
    5.99,
    "What is its map?"
   ]
  ]
 },
 "full": {
  "dur": 35.928,
  "marks": {
   "red": 4.609,
   "two": 10.599,
   "ker": 18.06,
   "im": 28.021
  },
  "cues": [
   [
    0.102,
    "Let us do everything on one matrix, from R four to R three."
   ],
   [
    4.609,
    "Reduce."
   ],
   [
    6.341,
    "The third row is the sum of the other two, so it disappears."
   ],
   [
    10.599,
    "Two pivots."
   ],
   [
    12.383,
    "Four columns: not injective."
   ],
   [
    15.156,
    "Three rows: not surjective."
   ],
   [
    18.06,
    "The kernel."
   ],
   [
    19.792,
    "z is s, w is t, x is minus s minus two t, y is minus s minus t."
   ],
   [
    25.807,
    "Two vectors span it."
   ],
   [
    28.021,
    "The image."
   ],
   [
    29.714,
    "Take columns one and two of the original matrix."
   ],
   [
    33.32,
    "They span a plane in R three."
   ]
  ]
 },
 "lab": {
  "dur": 8.184,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Change the four numbers."
   ],
   [
    4.115,
    "When does the kernel grow, and what happens to the image?"
   ]
  ]
 },
 "why_apply": {
  "dur": 28.128,
  "marks": {
   "t1": 3.06,
   "t2": 10.026,
   "t3": 15.807,
   "t4": 21.927
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why does a kernel with only zero mean injective?"
   ],
   [
    6.641,
    "Subtract two inputs with the same output."
   ],
   [
    10.026,
    "What if the map goes from R four to R three?"
   ],
   [
    13.307,
    "It can never be injective."
   ],
   [
    15.807,
    "Kernel or image?"
   ],
   [
    17.878,
    "The kernel lives with the inputs, the image with the outputs."
   ],
   [
    21.927,
    "To find the matrix of a map, compute the images of e one to e n, and write them as columns."
   ]
  ]
 },
 "wrap": {
  "dur": 15.432,
  "marks": {
   "w1": 2.148,
   "w2": 6.328,
   "w3": 9.089,
   "w4": 12.227
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "The columns of the matrix are the images of e one to e n."
   ],
   [
    6.328,
    "The kernel is what becomes zero."
   ],
   [
    9.089,
    "Injective: a pivot in every column."
   ],
   [
    12.227,
    "Surjective: a pivot in every row."
   ]
  ]
 },
 "final1": {
  "dur": 5.304,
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
  "dur": 4.464,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter seven is complete."
   ]
  ]
 }
};
