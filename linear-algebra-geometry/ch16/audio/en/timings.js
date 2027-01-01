window.TIMINGS = {
 "intro": {
  "dur": 9.432,
  "marks": {
   "sub": 5.404
  },
  "cues": [
   [
    0.102,
    "Chapter sixteen."
   ],
   [
    2.188,
    "Matrices of linear transformations."
   ],
   [
    5.404,
    "One map, and a different matrix in every basis."
   ]
  ]
 },
 "maps": {
  "dur": 31.776,
  "marks": {
   "d": 5.521,
   "deg": 11.562,
   "k": 18.346,
   "i": 22.799,
   "dim": 27.122
  },
  "cues": [
   [
    0.102,
    "A map T between two vector spaces is linear if it respects sums and multiples."
   ],
   [
    5.521,
    "The derivative is an example."
   ],
   [
    8.008,
    "The derivative of a sum is the sum of the derivatives."
   ],
   [
    11.562,
    "Here, it takes polynomials of degree at most three, to polynomials of degree at most two."
   ],
   [
    18.346,
    "Its kernel: the constants, because their derivative is zero."
   ],
   [
    22.799,
    "Its image: all the polynomials of degree at most two."
   ],
   [
    27.122,
    "And the dimension theorem is still true: four is one plus three."
   ]
  ]
 },
 "basis": {
  "dur": 37.752,
  "marks": {
   "b": 2.917,
   "l": 5.573,
   "ex": 10.846,
   "add": 18.763,
   "sub": 27.227,
   "any": 31.615
  },
  "cues": [
   [
    0.102,
    "How much do we need to know about T?"
   ],
   [
    2.917,
    "Only what it does to a basis."
   ],
   [
    5.573,
    "Every vector is a combination of the basis, and T keeps combinations."
   ],
   [
    10.846,
    "For example, T sends one, one to two, zero, and it sends one, minus one to zero, four."
   ],
   [
    18.763,
    "The sum of the two vectors is two times e one."
   ],
   [
    22.135,
    "So T of e one is half of two, four: that is one, two."
   ],
   [
    27.227,
    "And with the difference, T of e two is one, minus two."
   ],
   [
    31.615,
    "The images can be chosen freely: for any choice, there is exactly one linear map."
   ]
  ]
 },
 "matrix": {
  "dur": 30.096,
  "marks": {
   "rule": 3.201,
   "ex": 7.747,
   "c1": 12.773,
   "c2": 14.766,
   "c3": 16.406,
   "m": 20.664,
   "size": 23.477
  },
  "cues": [
   [
    0.102,
    "Now choose a basis of V, and a basis of W."
   ],
   [
    3.201,
    "Column j of the matrix contains the coordinates of T of v j."
   ],
   [
    7.747,
    "Let us take a map on polynomials: replace x by x plus one."
   ],
   [
    12.773,
    "One stays one."
   ],
   [
    14.766,
    "x becomes one plus x."
   ],
   [
    16.406,
    "x squared becomes one plus two x plus x squared."
   ],
   [
    20.664,
    "The coordinates are the columns of M."
   ],
   [
    23.477,
    "There is one column for each basis vector of V, and one row for each basis vector of W."
   ]
  ]
 },
 "use": {
  "dur": 28.752,
  "marks": {
   "p": 2.617,
   "mul": 8.893,
   "res": 11.016,
   "back": 13.503,
   "sq": 20.638
  },
  "cues": [
   [
    0.102,
    "What is the matrix good for?"
   ],
   [
    2.617,
    "Take a polynomial: two minus x plus x squared."
   ],
   [
    6.797,
    "Write its coordinates."
   ],
   [
    8.893,
    "Multiply by M."
   ],
   [
    11.016,
    "Two, one, one."
   ],
   [
    13.503,
    "Read it as a polynomial: two plus x plus x squared."
   ],
   [
    17.995,
    "That is p of x plus one."
   ],
   [
    20.638,
    "This picture says the same."
   ],
   [
    23.099,
    "Going down means taking coordinates."
   ],
   [
    26.042,
    "Both ways give the same result."
   ]
  ]
 },
 "q1": {
  "dur": 9.672,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "The derivative goes from degree at most two, to degree at most one."
   ],
   [
    6.615,
    "Find the third column of its matrix."
   ]
  ]
 },
 "kerim": {
  "dur": 35.256,
  "marks": {
   "t": 3.542,
   "m": 8.125,
   "rk": 10.352,
   "k": 16.992,
   "i": 24.857,
   "tr": 29.414
  },
  "cues": [
   [
    0.102,
    "The matrix also gives the kernel and the image."
   ],
   [
    3.542,
    "Take this map: p of x plus one, minus p of x."
   ],
   [
    8.125,
    "Here is its matrix."
   ],
   [
    10.352,
    "Its rank is two."
   ],
   [
    12.383,
    "So the image has dimension two, and the kernel has dimension one."
   ],
   [
    16.992,
    "The kernel of the matrix is the span of one, zero, zero."
   ],
   [
    21.706,
    "As polynomials: the constants."
   ],
   [
    24.857,
    "The pivot columns give a basis of the image: one, and one plus two x."
   ],
   [
    29.414,
    "Remember the last step: translate the columns back into vectors of V and W."
   ]
  ]
 },
 "change": {
  "dur": 34.224,
  "marks": {
   "mir": 6.237,
   "w": 14.076,
   "d": 24.674,
   "say": 29.492
  },
  "cues": [
   [
    0.102,
    "Now the key question."
   ],
   [
    2.24,
    "What happens to the matrix, if we change the basis?"
   ],
   [
    6.237,
    "Here is a mirror: the line y equals x."
   ],
   [
    9.935,
    "In the usual basis its matrix exchanges the coordinates."
   ],
   [
    14.076,
    "Now take a basis that fits the mirror."
   ],
   [
    17.122,
    "w one is on the line: it does not move."
   ],
   [
    20.768,
    "w two is across the line: it is reversed."
   ],
   [
    24.674,
    "So in this basis the matrix is diagonal: one, minus one."
   ],
   [
    29.492,
    "The map is the same."
   ],
   [
    31.576,
    "Only the description is simpler."
   ]
  ]
 },
 "rule": {
  "dur": 35.736,
  "marks": {
   "f": 6.107,
   "r": 10.195,
   "ex": 20.482,
   "res": 25.065,
   "def": 28.659
  },
  "cues": [
   [
    0.102,
    "Here is the general rule."
   ],
   [
    2.357,
    "Let W have the new basis vectors as columns."
   ],
   [
    6.107,
    "Then the new matrix is W inverse, times A, times W."
   ],
   [
    10.195,
    "Read it from the right."
   ],
   [
    12.175,
    "W goes from new coordinates to the usual ones."
   ],
   [
    15.898,
    "A applies the map."
   ],
   [
    17.943,
    "W inverse goes back."
   ],
   [
    20.482,
    "One example."
   ],
   [
    22.357,
    "First compute A times W."
   ],
   [
    25.065,
    "Then multiply by W inverse from the left."
   ],
   [
    28.659,
    "Two matrices related in this way are called similar."
   ],
   [
    32.513,
    "They describe the same map in two bases."
   ]
  ]
 },
 "q2": {
  "dur": 7.008,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "You know the images of the basis vectors."
   ],
   [
    4.883,
    "Which matrix is it?"
   ]
  ]
 },
 "same": {
  "dur": 34.944,
  "marks": {
   "det": 6.107,
   "rk": 11.771,
   "tr": 15.417,
   "chk": 18.867,
   "use": 27.708
  },
  "cues": [
   [
    0.102,
    "Similar matrices can look very different."
   ],
   [
    3.451,
    "But some numbers never change."
   ],
   [
    6.107,
    "The determinant: by Binet, the determinants of W and of its inverse cancel."
   ],
   [
    11.771,
    "The rank, because it is the dimension of the image."
   ],
   [
    15.417,
    "And the trace, which is the sum of the diagonal."
   ],
   [
    18.867,
    "Look at our example."
   ],
   [
    20.964,
    "Determinant: minus six, and minus six."
   ],
   [
    24.896,
    "Trace: one, and one."
   ],
   [
    27.708,
    "Use this to check your result."
   ],
   [
    30.195,
    "But equal numbers alone do not prove that two matrices are similar."
   ]
  ]
 },
 "q3": {
  "dur": 5.4,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "B is similar to A."
   ],
   [
    2.943,
    "Use what never changes."
   ]
  ]
 },
 "lab": {
  "dur": 7.68,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Choose a map and a basis."
   ],
   [
    4.167,
    "Look for the pairs that give a diagonal matrix."
   ]
  ]
 },
 "why_apply": {
  "dur": 30.816,
  "marks": {
   "t1": 2.943,
   "t2": 9.089,
   "t3": 16.784,
   "t4": 24.635
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why are the images of a basis enough?"
   ],
   [
    5.925,
    "Because T keeps linear combinations."
   ],
   [
    9.089,
    "What if V and W have different dimensions?"
   ],
   [
    12.461,
    "Then the matrix is not square, and T is not bijective."
   ],
   [
    16.784,
    "W inverse on the left, or on the right?"
   ],
   [
    20.234,
    "Read from the right: new to usual, the map, and back."
   ],
   [
    24.635,
    "To find the kernel of a map on polynomials, find the kernel of the matrix, and translate."
   ]
  ]
 },
 "wrap": {
  "dur": 16.368,
  "marks": {
   "w1": 2.161,
   "w2": 6.237,
   "w3": 9.154,
   "w4": 12.096
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The columns are the images of the basis, in coordinates."
   ],
   [
    6.237,
    "Coordinates in, coordinates out."
   ],
   [
    9.154,
    "A change of basis gives W inverse A W."
   ],
   [
    12.096,
    "Similar matrices share determinant, rank and trace."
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
    "Six questions on maps and matrices."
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
    1.745,
    "Chapter sixteen is complete."
   ]
  ]
 }
};
