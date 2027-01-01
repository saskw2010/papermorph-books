window.TIMINGS = {
 "intro": {
  "dur": 8.232,
  "marks": {
   "sub": 4.193
  },
  "cues": [
   [
    0.102,
    "Chapter nineteen."
   ],
   [
    2.096,
    "The spectral theorem."
   ],
   [
    4.193,
    "Symmetric matrices have perpendicular eigenvectors."
   ]
  ]
 },
 "recap": {
  "dur": 27.456,
  "marks": {
   "s": 3.88,
   "z": 9.284,
   "l": 14.036,
   "n": 17.396,
   "o": 21.224
  },
  "cues": [
   [
    0.102,
    "First, a short reminder about lengths and angles."
   ],
   [
    3.88,
    "The scalar product of two vectors: multiply entry by entry, and add."
   ],
   [
    9.284,
    "If it is zero, the vectors are orthogonal: they make a right angle."
   ],
   [
    14.036,
    "The length of v is the square root of v times v."
   ],
   [
    17.396,
    "Divide v by its length, and the new vector has length one."
   ],
   [
    21.224,
    "A basis is orthonormal if all its vectors have length one, and any two of them are orthogonal."
   ]
  ]
 },
 "gs": {
  "dur": 35.52,
  "marks": {
   "pr": 6.185,
   "sub": 11.602,
   "ex": 16.771,
   "res": 25.299,
   "n": 31.94
  },
  "cues": [
   [
    0.102,
    "Often two vectors are not orthogonal."
   ],
   [
    3.19,
    "The Gram Schmidt method repairs this."
   ],
   [
    6.185,
    "Take the part of w that goes along u."
   ],
   [
    9.401,
    "This is the projection."
   ],
   [
    11.602,
    "Subtract it from w."
   ],
   [
    14.01,
    "What is left is orthogonal to u."
   ],
   [
    16.771,
    "An example."
   ],
   [
    18.555,
    "w times u is one, and u times u is two."
   ],
   [
    22.526,
    "So we subtract one half of u."
   ],
   [
    25.299,
    "The result is minus one half, one half, one."
   ],
   [
    29.271,
    "We may multiply it by two."
   ],
   [
    31.94,
    "At the end, divide each vector by its length."
   ]
  ]
 },
 "q1": {
  "dur": 5.592,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Find k, so that the two vectors are orthogonal."
   ]
  ]
 },
 "orth": {
  "dur": 33.312,
  "marks": {
   "t": 7.344,
   "i": 16.641,
   "g": 20.182,
   "d": 28.19
  },
  "cues": [
   [
    0.102,
    "Put an orthonormal basis in the columns of a matrix P."
   ],
   [
    4.141,
    "Then P is called an orthogonal matrix."
   ],
   [
    7.344,
    "Multiply P transposed by P."
   ],
   [
    10.326,
    "Each entry is a scalar product of two columns: one on the diagonal, and zero outside."
   ],
   [
    16.641,
    "So the inverse of P is simply its transpose."
   ],
   [
    20.182,
    "Such a map keeps all lengths and angles."
   ],
   [
    23.424,
    "In the plane there are only two kinds: rotations and reflections."
   ],
   [
    28.19,
    "The determinant is one for rotations, and minus one for reflections."
   ]
  ]
 },
 "q2": {
  "dur": 5.76,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Look at the columns: length one, and a right angle."
   ]
  ]
 },
 "thm": {
  "dur": 33.864,
  "marks": {
   "r": 7.083,
   "b": 9.935,
   "p": 13.75,
   "c": 18.854,
   "u": 26.732
  },
  "cues": [
   [
    0.102,
    "Now the main theorem."
   ],
   [
    2.188,
    "Let A be a real symmetric matrix: it is equal to its transpose."
   ],
   [
    7.083,
    "Then all its eigenvalues are real."
   ],
   [
    9.935,
    "And there is an orthonormal basis made of eigenvectors."
   ],
   [
    13.75,
    "So with an orthogonal matrix P, P transposed A P is diagonal."
   ],
   [
    18.854,
    "The converse is also true."
   ],
   [
    21.328,
    "If a matrix has an orthonormal basis of eigenvectors, then it is symmetric."
   ],
   [
    26.732,
    "So there is nothing to test."
   ],
   [
    29.258,
    "Look at the matrix: if it is symmetric, the answer is yes."
   ]
  ]
 },
 "why": {
  "dur": 33.432,
  "marks": {
   "m": 2.943,
   "l": 8.659,
   "d": 17.773,
   "t": 23.346
  },
  "cues": [
   [
    0.102,
    "Why are the eigenvectors orthogonal?"
   ],
   [
    2.943,
    "For a symmetric matrix, A can jump from one side of the scalar product to the other."
   ],
   [
    8.659,
    "Let v belong to lambda, and w to mu."
   ],
   [
    12.253,
    "On the left we get lambda times v w."
   ],
   [
    15.599,
    "On the right, mu times v w."
   ],
   [
    17.773,
    "Lambda and mu are different."
   ],
   [
    20.208,
    "So v times w must be zero."
   ],
   [
    23.346,
    "And why are the eigenvalues real?"
   ],
   [
    26.081,
    "For two by two, look at the number under the root: a sum of two squares."
   ],
   [
    31.302,
    "It is never negative."
   ]
  ]
 },
 "two": {
  "dur": 34.104,
  "marks": {
   "e": 3.503,
   "v": 10.065,
   "o": 17.266,
   "n": 22.188,
   "r": 26.562
  },
  "cues": [
   [
    0.102,
    "Let us diagonalize a symmetric matrix."
   ],
   [
    3.503,
    "The trace is seven and the determinant is six."
   ],
   [
    7.005,
    "So the eigenvalues are six and one."
   ],
   [
    10.065,
    "For six, the eigenvector is two, one."
   ],
   [
    13.854,
    "For one, it is minus one, two."
   ],
   [
    17.266,
    "Look: they are orthogonal."
   ],
   [
    19.883,
    "No Gram Schmidt is needed."
   ],
   [
    22.188,
    "Both have length root five."
   ],
   [
    24.648,
    "Divide by it, and put them in P."
   ],
   [
    26.562,
    "P is a rotation."
   ],
   [
    28.711,
    "In the turned axes, the map only stretches: by six, and by one."
   ]
  ]
 },
 "three": {
  "dur": 31.344,
  "marks": {
   "e": 2.682,
   "l": 7.422,
   "p": 10.221,
   "b": 18.086,
   "n": 26.159
  },
  "cues": [
   [
    0.102,
    "And with a repeated eigenvalue?"
   ],
   [
    2.682,
    "This matrix has the eigenvalues five, and two, and two."
   ],
   [
    7.422,
    "For five, we get a line."
   ],
   [
    10.221,
    "For two, we get a plane, x minus y plus z equals zero."
   ],
   [
    15.208,
    "The plane is orthogonal to the line."
   ],
   [
    18.086,
    "Choose two vectors in the plane."
   ],
   [
    20.664,
    "They are not orthogonal, so use Gram Schmidt."
   ],
   [
    24.154,
    "We did it already."
   ],
   [
    26.159,
    "Divide each vector by its length."
   ],
   [
    28.958,
    "These are the columns of P."
   ]
  ]
 },
 "q3": {
  "dur": 7.872,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "A is symmetric, with two different eigenvalues."
   ],
   [
    5.56,
    "You know one eigenvector."
   ]
  ]
 },
 "lab": {
  "dur": 8.664,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Change the two numbers outside the diagonal."
   ],
   [
    4.922,
    "When do the two lines of eigenvectors make a right angle?"
   ]
  ]
 },
 "why_apply": {
  "dur": 31.752,
  "marks": {
   "t1": 2.943,
   "t2": 8.425,
   "t3": 18.568,
   "t4": 23.893
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why is P easy to invert?"
   ],
   [
    5.404,
    "Because its inverse is its transpose."
   ],
   [
    8.425,
    "What if the exam asks for an orthonormal basis of eigenvectors, with a parameter?"
   ],
   [
    13.893,
    "Do not compute eigenvalues: ask when the matrix is symmetric."
   ],
   [
    18.568,
    "Diagonalizable, or symmetric?"
   ],
   [
    21.602,
    "Symmetric is stronger."
   ],
   [
    23.893,
    "The method: eigenvalues, a basis of each eigenspace, Gram Schmidt inside each one, and divide by the lengths."
   ]
  ]
 },
 "wrap": {
  "dur": 16.488,
  "marks": {
   "w1": 2.161,
   "w2": 6.237,
   "w3": 9.766,
   "w4": 12.865
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "Orthogonal matrix: the inverse is the transpose."
   ],
   [
    6.237,
    "Symmetric matrices have real eigenvalues."
   ],
   [
    9.766,
    "Their eigenspaces are perpendicular."
   ],
   [
    12.865,
    "So there is an orthogonal P that makes A diagonal."
   ]
  ]
 },
 "final1": {
  "dur": 5.328,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on the spectral theorem."
   ]
  ]
 },
 "finish": {
  "dur": 4.344,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter nineteen is complete."
   ]
  ]
 }
};
