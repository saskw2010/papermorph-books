window.TIMINGS = {
 "intro": {
  "dur": 9.456,
  "marks": {
   "sub": 5.612
  },
  "cues": [
   [
    0.102,
    "Chapter sixteen."
   ],
   [
    2.24,
    "Matrices of linear transformations."
   ],
   [
    5.612,
    "One map, and a different matrix in every basis."
   ]
  ]
 },
 "maps": {
  "dur": 31.632,
  "marks": {
   "d": 5.547,
   "deg": 12.122,
   "k": 18.411,
   "i": 22.799,
   "dim": 26.992
  },
  "cues": [
   [
    0.102,
    "A map T between two vector spaces is linear if it respects sums and multiples."
   ],
   [
    5.547,
    "The derivative is an example."
   ],
   [
    8.268,
    "The derivative of a sum is the sum of the derivatives."
   ],
   [
    12.122,
    "Here, it takes polynomials of degree at most three, to polynomials of degree at most two."
   ],
   [
    18.411,
    "Its kernel: the constants, because their derivative is zero."
   ],
   [
    22.799,
    "Its image: all the polynomials of degree at most two."
   ],
   [
    26.992,
    "And the dimension theorem is still true: four is one plus three."
   ]
  ]
 },
 "basis": {
  "dur": 35.472,
  "marks": {
   "b": 3.047,
   "l": 5.768,
   "ex": 10.964,
   "add": 17.604,
   "sub": 25.495,
   "any": 29.635
  },
  "cues": [
   [
    0.102,
    "How much do we need to know about T?"
   ],
   [
    3.047,
    "Only what it does to a basis."
   ],
   [
    5.768,
    "Every vector is a combination of the basis, and T keeps combinations."
   ],
   [
    10.964,
    "For example, T sends one, one to two, zero, and it sends one, minus one to zero, four."
   ],
   [
    17.604,
    "The sum of the two vectors is two times e one."
   ],
   [
    21.055,
    "So T of e one is half of two, four: that is one, two."
   ],
   [
    25.495,
    "And with the difference, T of e two is one, minus two."
   ],
   [
    29.635,
    "The images can be chosen freely: for any choice, there is exactly one linear map."
   ]
  ]
 },
 "matrix": {
  "dur": 29.232,
  "marks": {
   "rule": 3.071,
   "ex": 7.552,
   "c1": 12.474,
   "c2": 14.505,
   "c3": 16.081,
   "m": 19.935,
   "size": 22.865
  },
  "cues": [
   [
    0.102,
    "Now choose a basis of V, and a basis of W."
   ],
   [
    3.071,
    "Column j of the matrix contains the coordinates of T of v j."
   ],
   [
    7.552,
    "Let us take a map on polynomials: replace x by x plus one."
   ],
   [
    12.474,
    "One stays one."
   ],
   [
    14.505,
    "x becomes one plus x."
   ],
   [
    16.081,
    "x squared becomes one plus two x plus x squared."
   ],
   [
    19.935,
    "The coordinates are the columns of M."
   ],
   [
    22.865,
    "There is one column for each basis vector of V, and one row for each basis vector of W."
   ]
  ]
 },
 "use": {
  "dur": 29.256,
  "marks": {
   "p": 2.8,
   "mul": 9.102,
   "res": 11.289,
   "back": 13.802,
   "sq": 20.938
  },
  "cues": [
   [
    0.102,
    "What is the matrix good for?"
   ],
   [
    2.8,
    "Take a polynomial: two minus x plus x squared."
   ],
   [
    6.836,
    "Write its coordinates."
   ],
   [
    9.102,
    "Multiply by M."
   ],
   [
    11.289,
    "Two, one, one."
   ],
   [
    13.802,
    "Read it as a polynomial: two plus x plus x squared."
   ],
   [
    18.268,
    "That is p of x plus one."
   ],
   [
    20.938,
    "This picture says the same."
   ],
   [
    23.451,
    "Going down means taking coordinates."
   ],
   [
    26.419,
    "Both ways give the same result."
   ]
  ]
 },
 "q1": {
  "dur": 9.552,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "The derivative goes from degree at most two, to degree at most one."
   ],
   [
    6.471,
    "Find the third column of its matrix."
   ]
  ]
 },
 "kerim": {
  "dur": 34.2,
  "marks": {
   "t": 3.62,
   "m": 7.826,
   "rk": 10.117,
   "k": 17.096,
   "i": 24.557,
   "tr": 28.802
  },
  "cues": [
   [
    0.102,
    "The matrix also gives the kernel and the image."
   ],
   [
    3.62,
    "Take this map: p of x plus one, minus p of x."
   ],
   [
    7.826,
    "Here is its matrix."
   ],
   [
    10.117,
    "Its rank is two."
   ],
   [
    12.266,
    "So the image has dimension two, and the kernel has dimension one."
   ],
   [
    17.096,
    "The kernel of the matrix is the span of one, zero, zero."
   ],
   [
    21.471,
    "As polynomials: the constants."
   ],
   [
    24.557,
    "The pivot columns give a basis of the image: one, and one plus two x."
   ],
   [
    28.802,
    "Remember the last step: translate the columns back into vectors of V and W."
   ]
  ]
 },
 "change": {
  "dur": 34.104,
  "marks": {
   "mir": 6.276,
   "w": 13.919,
   "d": 24.401,
   "say": 29.049
  },
  "cues": [
   [
    0.102,
    "Now the key question."
   ],
   [
    2.435,
    "What happens to the matrix, if we change the basis?"
   ],
   [
    6.276,
    "Here is a mirror: the line y equals x."
   ],
   [
    9.727,
    "In the usual basis its matrix exchanges the coordinates."
   ],
   [
    13.919,
    "Now take a basis that fits the mirror."
   ],
   [
    17.031,
    "w one is on the line: it does not move."
   ],
   [
    20.625,
    "w two is across the line: it is reversed."
   ],
   [
    24.401,
    "So in this basis the matrix is diagonal: one, minus one."
   ],
   [
    29.049,
    "The map is the same."
   ],
   [
    31.276,
    "Only the description is simpler."
   ]
  ]
 },
 "rule": {
  "dur": 36.12,
  "marks": {
   "f": 6.276,
   "r": 10.169,
   "ex": 20.586,
   "res": 25.326,
   "def": 29.01
  },
  "cues": [
   [
    0.102,
    "Here is the general rule."
   ],
   [
    2.474,
    "Let W have the new basis vectors as columns."
   ],
   [
    6.276,
    "Then the new matrix is W inverse, times A, times W."
   ],
   [
    10.169,
    "Read it from the right."
   ],
   [
    12.07,
    "W goes from new coordinates to the usual ones."
   ],
   [
    15.885,
    "A applies the map."
   ],
   [
    18.034,
    "W inverse goes back."
   ],
   [
    20.586,
    "One example."
   ],
   [
    22.513,
    "First compute A times W."
   ],
   [
    25.326,
    "Then multiply by W inverse from the left."
   ],
   [
    29.01,
    "Two matrices related in this way are called similar."
   ],
   [
    32.865,
    "They describe the same map in two bases."
   ]
  ]
 },
 "q2": {
  "dur": 7.344,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "You know the images of the basis vectors."
   ],
   [
    5.195,
    "Which matrix is it?"
   ]
  ]
 },
 "same": {
  "dur": 35.088,
  "marks": {
   "det": 6.146,
   "rk": 11.81,
   "tr": 15.625,
   "chk": 19.219,
   "use": 27.708
  },
  "cues": [
   [
    0.102,
    "Similar matrices can look very different."
   ],
   [
    3.477,
    "But some numbers never change."
   ],
   [
    6.146,
    "The determinant: by Binet, the determinants of W and of its inverse cancel."
   ],
   [
    11.81,
    "The rank, because it is the dimension of the image."
   ],
   [
    15.625,
    "And the trace, which is the sum of the diagonal."
   ],
   [
    19.219,
    "Look at our example."
   ],
   [
    21.497,
    "Determinant: minus six, and minus six."
   ],
   [
    25.169,
    "Trace: one, and one."
   ],
   [
    27.708,
    "Use this to check your result."
   ],
   [
    30.391,
    "But equal numbers alone do not prove that two matrices are similar."
   ]
  ]
 },
 "q3": {
  "dur": 5.496,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "B is similar to A."
   ],
   [
    3.138,
    "Use what never changes."
   ]
  ]
 },
 "lab": {
  "dur": 7.824,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Choose a map and a basis."
   ],
   [
    4.297,
    "Look for the pairs that give a diagonal matrix."
   ]
  ]
 },
 "why_apply": {
  "dur": 30.864,
  "marks": {
   "t1": 3.06,
   "t2": 9.401,
   "t3": 17.161,
   "t4": 24.935
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why are the images of a basis enough?"
   ],
   [
    6.107,
    "Because T keeps linear combinations."
   ],
   [
    9.401,
    "What if V and W have different dimensions?"
   ],
   [
    12.943,
    "Then the matrix is not square, and T is not bijective."
   ],
   [
    17.161,
    "W inverse on the left, or on the right?"
   ],
   [
    20.703,
    "Read from the right: new to usual, the map, and back."
   ],
   [
    24.935,
    "To find the kernel of a map on polynomials, find the kernel of the matrix, and translate."
   ]
  ]
 },
 "wrap": {
  "dur": 16.272,
  "marks": {
   "w1": 2.148,
   "w2": 6.198,
   "w3": 9.245,
   "w4": 12.292
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "The columns are the images of the basis, in coordinates."
   ],
   [
    6.198,
    "Coordinates in, coordinates out."
   ],
   [
    9.245,
    "A change of basis gives W inverse A W."
   ],
   [
    12.292,
    "Similar matrices share determinant, rank and trace."
   ]
  ]
 },
 "final1": {
  "dur": 5.52,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on maps and matrices."
   ]
  ]
 },
 "finish": {
  "dur": 4.608,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter sixteen is complete."
   ]
  ]
 }
};
