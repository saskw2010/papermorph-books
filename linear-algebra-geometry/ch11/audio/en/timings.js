window.TIMINGS = {
 "intro": {
  "dur": 7.224,
  "marks": {
   "sub": 4.167
  },
  "cues": [
   [
    0.102,
    "Chapter eleven."
   ],
   [
    1.992,
    "The inverse matrix."
   ],
   [
    4.167,
    "Going back exactly to where you started."
   ]
  ]
 },
 "undo": {
  "dur": 25.272,
  "marks": {
   "f": 4.427,
   "b": 8.581,
   "i": 14.206,
   "def": 19.18
  },
  "cues": [
   [
    0.102,
    "A matrix moves the plane."
   ],
   [
    2.565,
    "Can we go back?"
   ],
   [
    4.427,
    "Here is a shear: it pushes the top of the letter to the right."
   ],
   [
    8.581,
    "And here is the map that undoes it: it pushes back to the left, by the same amount."
   ],
   [
    14.206,
    "Together they change nothing."
   ],
   [
    16.693,
    "The product is the identity."
   ],
   [
    19.18,
    "A matrix that undoes A is called the inverse of A."
   ],
   [
    22.76,
    "We write A to the minus one."
   ]
  ]
 },
 "when": {
  "dur": 25.128,
  "marks": {
   "c": 2.93,
   "no": 11.979,
   "need": 14.089,
   "rk": 17.539,
   "full": 21.484
  },
  "cues": [
   [
    0.102,
    "Not every matrix has an inverse."
   ],
   [
    2.93,
    "This one presses the plane onto a line."
   ],
   [
    6.068,
    "Many points land in the same place."
   ],
   [
    9.102,
    "Nobody can tell where they came from."
   ],
   [
    11.979,
    "There is no way back."
   ],
   [
    14.089,
    "We need a map that is injective and surjective."
   ],
   [
    17.539,
    "So A must be square, and its rank must be n."
   ],
   [
    21.484,
    "A pivot in every row, and in every column."
   ]
  ]
 },
 "two": {
  "dur": 33.192,
  "marks": {
   "sw": 3.867,
   "sg": 4.883,
   "dv": 7.578,
   "z": 11.159,
   "ex": 22.461
  },
  "cues": [
   [
    0.102,
    "For a two by two matrix there is a short formula."
   ],
   [
    3.867,
    "Swap a and d."
   ],
   [
    4.883,
    "Change the signs of b and c."
   ],
   [
    7.578,
    "And divide everything by a d minus b c."
   ],
   [
    11.159,
    "If a d minus b c is zero, you cannot divide, and there is no inverse."
   ],
   [
    16.536,
    "This number has a name: the determinant."
   ],
   [
    19.74,
    "We will meet it in the next chapter."
   ],
   [
    22.461,
    "An example."
   ],
   [
    24.245,
    "Three times two, minus five times one, is one."
   ],
   [
    28.516,
    "So the inverse is two, minus one, minus five, three."
   ]
  ]
 },
 "q1": {
  "dur": 3.864,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the formula."
   ]
  ]
 },
 "gauss": {
  "dur": 30.24,
  "marks": {
   "w": 3.581,
   "r1": 6.732,
   "r2": 9.141,
   "r3": 11.641,
   "i": 14.102,
   "a": 16.901,
   "why": 20.052
  },
  "cues": [
   [
    0.102,
    "For larger matrices we use row reduction."
   ],
   [
    3.581,
    "Write A, and beside it the identity."
   ],
   [
    6.732,
    "Row two minus row one."
   ],
   [
    9.141,
    "Row three minus row two."
   ],
   [
    11.641,
    "Row one minus row three."
   ],
   [
    14.102,
    "Now the identity is on the left."
   ],
   [
    16.901,
    "And on the right, we read the inverse."
   ],
   [
    20.052,
    "Why does this work?"
   ],
   [
    22.044,
    "The columns of the inverse solve A x equals e one, e two, e three."
   ],
   [
    27.37,
    "We solved the three systems together."
   ]
  ]
 },
 "fail": {
  "dur": 20.736,
  "marks": {
   "r": 5.039,
   "no": 8.607,
   "ok": 13.099
  },
  "cues": [
   [
    0.102,
    "What if you do not know whether A is invertible?"
   ],
   [
    3.19,
    "Start anyway."
   ],
   [
    5.039,
    "If a row of zeros appears on the left, stop."
   ],
   [
    8.607,
    "There are fewer than n pivots, so the matrix has no inverse."
   ],
   [
    13.099,
    "If you reach the identity, you have the answer."
   ],
   [
    16.549,
    "The method decides, and computes, at the same time."
   ]
  ]
 },
 "solve": {
  "dur": 26.76,
  "marks": {
   "a": 3.151,
   "x": 8.203,
   "ex": 10.964,
   "mul": 15.586,
   "res": 19.049,
   "many": 21.432
  },
  "cues": [
   [
    0.102,
    "An inverse solves systems in one line."
   ],
   [
    3.151,
    "A x equals b."
   ],
   [
    4.154,
    "Multiply both sides by the inverse, from the left."
   ],
   [
    8.203,
    "Then x is A inverse times b."
   ],
   [
    10.964,
    "Here is an example."
   ],
   [
    13.047,
    "We know the inverse from before."
   ],
   [
    15.586,
    "Multiply it by the vector seven, twelve."
   ],
   [
    19.049,
    "We get two, one."
   ],
   [
    21.432,
    "This is useful when you must solve many systems with the same A, and different b."
   ]
  ]
 },
 "q2": {
  "dur": 6.336,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "The inverse is already known."
   ],
   [
    4.323,
    "Solve the system."
   ]
  ]
 },
 "socks": {
  "dur": 31.032,
  "marks": {
   "ab": 7.331,
   "chk": 13.802,
   "oth": 21.003,
   "tr": 24.622,
   "lam": 27.982
  },
  "cues": [
   [
    0.102,
    "In the morning you put on your socks, then your shoes."
   ],
   [
    3.984,
    "In the evening, you take off the shoes first."
   ],
   [
    7.331,
    "The same happens with products."
   ],
   [
    9.987,
    "The inverse of A B is B inverse times A inverse."
   ],
   [
    13.802,
    "Check it: in the middle, A inverse meets A, and they disappear."
   ],
   [
    18.62,
    "Then B inverse meets B."
   ],
   [
    21.003,
    "Three more rules."
   ],
   [
    23.008,
    "The inverse of the inverse is A."
   ],
   [
    24.622,
    "Transpose and inverse can change places."
   ],
   [
    27.982,
    "And a number comes out as its reciprocal."
   ]
  ]
 },
 "list": {
  "dur": 30.984,
  "marks": {
   "a": 5.573,
   "b": 7.604,
   "c": 9.505,
   "d": 12.305,
   "e": 14.87,
   "f": 17.344,
   "all": 21.641
  },
  "cues": [
   [
    0.102,
    "Everything we learned comes together here."
   ],
   [
    3.073,
    "Let A be a square matrix."
   ],
   [
    5.573,
    "A has an inverse."
   ],
   [
    7.604,
    "The rank is n."
   ],
   [
    9.505,
    "The kernel contains only zero."
   ],
   [
    12.305,
    "The image is the whole space."
   ],
   [
    14.87,
    "The columns are a basis."
   ],
   [
    17.344,
    "Every system A x equals b has exactly one solution."
   ],
   [
    21.641,
    "These sentences all say the same thing."
   ],
   [
    24.74,
    "If one is true, they are all true."
   ],
   [
    27.76,
    "If one is false, they are all false."
   ]
  ]
 },
 "q3": {
  "dur": 5.136,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Only one of these matrices has an inverse."
   ]
  ]
 },
 "lab": {
  "dur": 6.6,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "The matrix A has moved the letter F."
   ],
   [
    3.685,
    "Find the matrix that brings it back."
   ]
  ]
 },
 "why_apply": {
  "dur": 25.368,
  "marks": {
   "t1": 2.943,
   "t2": 9.544,
   "t3": 17.37,
   "t4": 21.849
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why must an invertible matrix be square?"
   ],
   [
    6.107,
    "Because n and m are both equal to the rank."
   ],
   [
    9.544,
    "What if A B is the identity, and both are square?"
   ],
   [
    13.294,
    "Then B is the inverse, and you do not need to check B A."
   ],
   [
    17.37,
    "The inverse of a product reverses the order, like the transpose."
   ],
   [
    21.849,
    "Always check your inverse with one multiplication."
   ]
  ]
 },
 "wrap": {
  "dur": 13.32,
  "marks": {
   "w1": 2.161,
   "w2": 4.323,
   "w3": 6.849,
   "w4": 10.143
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The inverse undoes A."
   ],
   [
    4.323,
    "It exists when A is square and has rank n."
   ],
   [
    6.849,
    "Reduce A beside I until I is on the left."
   ],
   [
    10.143,
    "The inverse of a product reverses the order."
   ]
  ]
 },
 "final1": {
  "dur": 4.968,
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
  "dur": 4.272,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter eleven is complete."
   ]
  ]
 }
};
