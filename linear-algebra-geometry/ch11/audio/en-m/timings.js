window.TIMINGS = {
 "intro": {
  "dur": 7.488,
  "marks": {
   "sub": 4.323
  },
  "cues": [
   [
    0.102,
    "Chapter eleven."
   ],
   [
    2.096,
    "The inverse matrix."
   ],
   [
    4.323,
    "Going back exactly to where you started."
   ]
  ]
 },
 "undo": {
  "dur": 25.392,
  "marks": {
   "f": 4.57,
   "b": 8.685,
   "i": 14.01,
   "def": 19.154
  },
  "cues": [
   [
    0.102,
    "A matrix moves the plane."
   ],
   [
    2.604,
    "Can we go back?"
   ],
   [
    4.57,
    "Here is a shear: it pushes the top of the letter to the right."
   ],
   [
    8.685,
    "And here is the map that undoes it: it pushes back to the left, by the same amount."
   ],
   [
    14.01,
    "Together they change nothing."
   ],
   [
    16.458,
    "The product is the identity."
   ],
   [
    19.154,
    "A matrix that undoes A is called the inverse of A."
   ],
   [
    22.865,
    "We write A to the minus one."
   ]
  ]
 },
 "when": {
  "dur": 24.84,
  "marks": {
   "c": 3.086,
   "no": 12.07,
   "need": 14.245,
   "rk": 17.734,
   "full": 21.328
  },
  "cues": [
   [
    0.102,
    "Not every matrix has an inverse."
   ],
   [
    3.086,
    "This one presses the plane onto a line."
   ],
   [
    6.172,
    "Many points land in the same place."
   ],
   [
    9.245,
    "Nobody can tell where they came from."
   ],
   [
    12.07,
    "There is no way back."
   ],
   [
    14.245,
    "We need a map that is injective and surjective."
   ],
   [
    17.734,
    "So A must be square, and its rank must be n."
   ],
   [
    21.328,
    "A pivot in every row, and in every column."
   ]
  ]
 },
 "two": {
  "dur": 32.52,
  "marks": {
   "sw": 3.893,
   "sg": 5.065,
   "dv": 7.747,
   "z": 11.302,
   "ex": 22.513
  },
  "cues": [
   [
    0.102,
    "For a two by two matrix there is a short formula."
   ],
   [
    3.893,
    "Swap a and d."
   ],
   [
    5.065,
    "Change the signs of b and c."
   ],
   [
    7.747,
    "And divide everything by a d minus b c."
   ],
   [
    11.302,
    "If a d minus b c is zero, you cannot divide, and there is no inverse."
   ],
   [
    16.354,
    "This number has a name: the determinant."
   ],
   [
    19.661,
    "We will meet it in the next chapter."
   ],
   [
    22.513,
    "An example."
   ],
   [
    24.336,
    "Three times two, minus five times one, is one."
   ],
   [
    28.164,
    "So the inverse is two, minus one, minus five, three."
   ]
  ]
 },
 "q1": {
  "dur": 4.008,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the formula."
   ]
  ]
 },
 "gauss": {
  "dur": 30.528,
  "marks": {
   "w": 3.646,
   "r1": 6.914,
   "r2": 9.388,
   "r3": 11.901,
   "i": 14.44,
   "a": 17.409,
   "why": 20.365
  },
  "cues": [
   [
    0.102,
    "For larger matrices we use row reduction."
   ],
   [
    3.646,
    "Write A, and beside it the identity."
   ],
   [
    6.914,
    "Row two minus row one."
   ],
   [
    9.388,
    "Row three minus row two."
   ],
   [
    11.901,
    "Row one minus row three."
   ],
   [
    14.44,
    "Now the identity is on the left."
   ],
   [
    17.409,
    "And on the right, we read the inverse."
   ],
   [
    20.365,
    "Why does this work?"
   ],
   [
    22.344,
    "The columns of the inverse solve A x equals e one, e two, e three."
   ],
   [
    27.435,
    "We solved the three systems together."
   ]
  ]
 },
 "fail": {
  "dur": 21.024,
  "marks": {
   "r": 5.482,
   "no": 9.062,
   "ok": 13.464
  },
  "cues": [
   [
    0.102,
    "What if you do not know whether A is invertible?"
   ],
   [
    3.503,
    "Start anyway."
   ],
   [
    5.482,
    "If a row of zeros appears on the left, stop."
   ],
   [
    9.062,
    "There are fewer than n pivots, so the matrix has no inverse."
   ],
   [
    13.464,
    "If you reach the identity, you have the answer."
   ],
   [
    17.044,
    "The method decides, and computes, at the same time."
   ]
  ]
 },
 "solve": {
  "dur": 26.928,
  "marks": {
   "a": 3.255,
   "x": 8.177,
   "ex": 11.042,
   "mul": 15.951,
   "res": 19.453,
   "many": 21.641
  },
  "cues": [
   [
    0.102,
    "An inverse solves systems in one line."
   ],
   [
    3.255,
    "A x equals b."
   ],
   [
    4.336,
    "Multiply both sides by the inverse, from the left."
   ],
   [
    8.177,
    "Then x is A inverse times b."
   ],
   [
    11.042,
    "Here is an example."
   ],
   [
    13.268,
    "We know the inverse from before."
   ],
   [
    15.951,
    "Multiply it by the vector seven, twelve."
   ],
   [
    19.453,
    "We get two, one."
   ],
   [
    21.641,
    "This is useful when you must solve many systems with the same A, and different b."
   ]
  ]
 },
 "q2": {
  "dur": 6.504,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "The inverse is already known."
   ],
   [
    4.427,
    "Solve the system."
   ]
  ]
 },
 "socks": {
  "dur": 30.912,
  "marks": {
   "ab": 7.305,
   "chk": 13.594,
   "oth": 20.703,
   "tr": 24.388,
   "lam": 27.578
  },
  "cues": [
   [
    0.102,
    "In the morning you put on your socks, then your shoes."
   ],
   [
    3.906,
    "In the evening, you take off the shoes first."
   ],
   [
    7.305,
    "The same happens with products."
   ],
   [
    9.948,
    "The inverse of A B is B inverse times A inverse."
   ],
   [
    13.594,
    "Check it: in the middle, A inverse meets A, and they disappear."
   ],
   [
    18.216,
    "Then B inverse meets B."
   ],
   [
    20.703,
    "Three more rules."
   ],
   [
    22.773,
    "The inverse of the inverse is A."
   ],
   [
    24.388,
    "Transpose and inverse can change places."
   ],
   [
    27.578,
    "And a number comes out as its reciprocal."
   ]
  ]
 },
 "list": {
  "dur": 31.152,
  "marks": {
   "a": 5.807,
   "b": 7.865,
   "c": 9.831,
   "d": 12.669,
   "e": 15.273,
   "f": 17.734,
   "all": 22.07
  },
  "cues": [
   [
    0.102,
    "Everything we learned comes together here."
   ],
   [
    3.281,
    "Let A be a square matrix."
   ],
   [
    5.807,
    "A has an inverse."
   ],
   [
    7.865,
    "The rank is n."
   ],
   [
    9.831,
    "The kernel contains only zero."
   ],
   [
    12.669,
    "The image is the whole space."
   ],
   [
    15.273,
    "The columns are a basis."
   ],
   [
    17.734,
    "Every system A x equals b has exactly one solution."
   ],
   [
    22.07,
    "These sentences all say the same thing."
   ],
   [
    25.182,
    "If one is true, they are all true."
   ],
   [
    28.073,
    "If one is false, they are all false."
   ]
  ]
 },
 "q3": {
  "dur": 5.208,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Only one of these matrices has an inverse."
   ]
  ]
 },
 "lab": {
  "dur": 6.624,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "The matrix A has moved the letter F."
   ],
   [
    3.828,
    "Find the matrix that brings it back."
   ]
  ]
 },
 "why_apply": {
  "dur": 25.536,
  "marks": {
   "t1": 3.06,
   "t2": 9.792,
   "t3": 17.513,
   "t4": 21.901
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why must an invertible matrix be square?"
   ],
   [
    6.51,
    "Because n and m are both equal to the rank."
   ],
   [
    9.792,
    "What if A B is the identity, and both are square?"
   ],
   [
    13.555,
    "Then B is the inverse, and you do not need to check B A."
   ],
   [
    17.513,
    "The inverse of a product reverses the order, like the transpose."
   ],
   [
    21.901,
    "Always check your inverse with one multiplication."
   ]
  ]
 },
 "wrap": {
  "dur": 13.392,
  "marks": {
   "w1": 2.148,
   "w2": 4.557,
   "w3": 6.953,
   "w4": 10.026
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "The inverse undoes A."
   ],
   [
    4.557,
    "It exists when A is square and has rank n."
   ],
   [
    6.953,
    "Reduce A beside I until I is on the left."
   ],
   [
    10.026,
    "The inverse of a product reverses the order."
   ]
  ]
 },
 "final1": {
  "dur": 4.944,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on inverses."
   ]
  ]
 },
 "finish": {
  "dur": 4.512,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter eleven is complete."
   ]
  ]
 }
};
