window.TIMINGS = {
 "intro": {
  "dur": 8.712,
  "marks": {
   "sub": 4.453
  },
  "cues": [
   [
    0.102,
    "Chapter nineteen."
   ],
   [
    2.227,
    "The spectral theorem."
   ],
   [
    4.453,
    "Symmetric matrices have perpendicular eigenvectors."
   ]
  ]
 },
 "recap": {
  "dur": 26.592,
  "marks": {
   "s": 3.867,
   "z": 9.01,
   "l": 13.62,
   "n": 16.719,
   "o": 20.352
  },
  "cues": [
   [
    0.102,
    "First, a short reminder about lengths and angles."
   ],
   [
    3.867,
    "The scalar product of two vectors: multiply entry by entry, and add."
   ],
   [
    9.01,
    "If it is zero, the vectors are orthogonal: they make a right angle."
   ],
   [
    13.62,
    "The length of v is the square root of v times v."
   ],
   [
    16.719,
    "Divide v by its length, and the new vector has length one."
   ],
   [
    20.352,
    "A basis is orthonormal if all its vectors have length one, and any two of them are orthogonal."
   ]
  ]
 },
 "gs": {
  "dur": 36.12,
  "marks": {
   "pr": 6.198,
   "sub": 11.719,
   "ex": 17.305,
   "res": 25.807,
   "n": 32.5
  },
  "cues": [
   [
    0.102,
    "Often two vectors are not orthogonal."
   ],
   [
    3.268,
    "The Gram Schmidt method repairs this."
   ],
   [
    6.198,
    "Take the part of w that goes along u."
   ],
   [
    9.362,
    "This is the projection."
   ],
   [
    11.719,
    "Subtract it from w."
   ],
   [
    14.232,
    "What is left is orthogonal to u."
   ],
   [
    17.305,
    "An example."
   ],
   [
    19.128,
    "w times u is one, and u times u is two."
   ],
   [
    22.982,
    "So we subtract one half of u."
   ],
   [
    25.807,
    "The result is minus one half, one half, one."
   ],
   [
    29.714,
    "We may multiply it by two."
   ],
   [
    32.5,
    "At the end, divide each vector by its length."
   ]
  ]
 },
 "q1": {
  "dur": 5.712,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Find k, so that the two vectors are orthogonal."
   ]
  ]
 },
 "orth": {
  "dur": 33.048,
  "marks": {
   "t": 7.591,
   "i": 16.823,
   "g": 20.469,
   "d": 28.19
  },
  "cues": [
   [
    0.102,
    "Put an orthonormal basis in the columns of a matrix P."
   ],
   [
    4.284,
    "Then P is called an orthogonal matrix."
   ],
   [
    7.591,
    "Multiply P transposed by P."
   ],
   [
    10.742,
    "Each entry is a scalar product of two columns: one on the diagonal, and zero outside."
   ],
   [
    16.823,
    "So the inverse of P is simply its transpose."
   ],
   [
    20.469,
    "Such a map keeps all lengths and angles."
   ],
   [
    23.607,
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
    1.836,
    "Look at the columns: length one, and a right angle."
   ]
  ]
 },
 "thm": {
  "dur": 34.248,
  "marks": {
   "r": 7.161,
   "b": 10.104,
   "p": 14.193,
   "c": 19.414,
   "u": 27.253
  },
  "cues": [
   [
    0.102,
    "Now the main theorem."
   ],
   [
    2.396,
    "Let A be a real symmetric matrix: it is equal to its transpose."
   ],
   [
    7.161,
    "Then all its eigenvalues are real."
   ],
   [
    10.104,
    "And there is an orthonormal basis made of eigenvectors."
   ],
   [
    14.193,
    "So with an orthogonal matrix P, P transposed A P is diagonal."
   ],
   [
    19.414,
    "The converse is also true."
   ],
   [
    21.875,
    "If a matrix has an orthonormal basis of eigenvectors, then it is symmetric."
   ],
   [
    27.253,
    "So there is nothing to test."
   ],
   [
    29.831,
    "Look at the matrix: if it is symmetric, the answer is yes."
   ]
  ]
 },
 "why": {
  "dur": 33.864,
  "marks": {
   "m": 3.19,
   "l": 8.646,
   "d": 18.138,
   "t": 23.672
  },
  "cues": [
   [
    0.102,
    "Why are the eigenvectors orthogonal?"
   ],
   [
    3.19,
    "For a symmetric matrix, A can jump from one side of the scalar product to the other."
   ],
   [
    8.646,
    "Let v belong to lambda, and w to mu."
   ],
   [
    12.318,
    "On the left we get lambda times v w."
   ],
   [
    15.885,
    "On the right, mu times v w."
   ],
   [
    18.138,
    "Lambda and mu are different."
   ],
   [
    20.534,
    "So v times w must be zero."
   ],
   [
    23.672,
    "And why are the eigenvalues real?"
   ],
   [
    26.497,
    "For two by two, look at the number under the root: a sum of two squares."
   ],
   [
    31.628,
    "It is never negative."
   ]
  ]
 },
 "two": {
  "dur": 34.56,
  "marks": {
   "e": 3.555,
   "v": 10.326,
   "o": 17.24,
   "n": 22.63,
   "r": 27.279
  },
  "cues": [
   [
    0.102,
    "Let us diagonalize a symmetric matrix."
   ],
   [
    3.555,
    "The trace is seven and the determinant is six."
   ],
   [
    7.148,
    "So the eigenvalues are six and one."
   ],
   [
    10.326,
    "For six, the eigenvector is two, one."
   ],
   [
    14.023,
    "For one, it is minus one, two."
   ],
   [
    17.24,
    "Look: they are orthogonal."
   ],
   [
    20.078,
    "No Gram Schmidt is needed."
   ],
   [
    22.63,
    "Both have length root five."
   ],
   [
    25.117,
    "Divide by it, and put them in P."
   ],
   [
    27.279,
    "P is a rotation."
   ],
   [
    29.375,
    "In the turned axes, the map only stretches: by six, and by one."
   ]
  ]
 },
 "three": {
  "dur": 31.392,
  "marks": {
   "e": 2.904,
   "l": 7.513,
   "p": 10.143,
   "b": 17.708,
   "n": 26.016
  },
  "cues": [
   [
    0.102,
    "And with a repeated eigenvalue?"
   ],
   [
    2.904,
    "This matrix has the eigenvalues five, and two, and two."
   ],
   [
    7.513,
    "For five, we get a line."
   ],
   [
    10.143,
    "For two, we get a plane, x minus y plus z equals zero."
   ],
   [
    14.701,
    "The plane is orthogonal to the line."
   ],
   [
    17.708,
    "Choose two vectors in the plane."
   ],
   [
    20.352,
    "They are not orthogonal, so use Gram Schmidt."
   ],
   [
    23.854,
    "We did it already."
   ],
   [
    26.016,
    "Divide each vector by its length."
   ],
   [
    28.802,
    "These are the columns of P."
   ]
  ]
 },
 "q3": {
  "dur": 8.232,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "A is symmetric, with two different eigenvalues."
   ],
   [
    5.768,
    "You know one eigenvector."
   ]
  ]
 },
 "lab": {
  "dur": 9.168,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Change the two numbers outside the diagonal."
   ],
   [
    5.247,
    "When do the two lines of eigenvectors make a right angle?"
   ]
  ]
 },
 "why_apply": {
  "dur": 31.92,
  "marks": {
   "t1": 3.06,
   "t2": 8.854,
   "t3": 19.219,
   "t4": 24.792
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why is P easy to invert?"
   ],
   [
    5.729,
    "Because its inverse is its transpose."
   ],
   [
    8.854,
    "What if the exam asks for an orthonormal basis of eigenvectors, with a parameter?"
   ],
   [
    14.622,
    "Do not compute eigenvalues: ask when the matrix is symmetric."
   ],
   [
    19.219,
    "Diagonalizable, or symmetric?"
   ],
   [
    22.331,
    "Symmetric is stronger."
   ],
   [
    24.792,
    "The method: eigenvalues, a basis of each eigenspace, Gram Schmidt inside each one, and divide by the lengths."
   ]
  ]
 },
 "wrap": {
  "dur": 16.824,
  "marks": {
   "w1": 2.148,
   "w2": 6.094,
   "w3": 9.661,
   "w4": 12.891
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "Orthogonal matrix: the inverse is the transpose."
   ],
   [
    6.094,
    "Symmetric matrices have real eigenvalues."
   ],
   [
    9.661,
    "Their eigenspaces are perpendicular."
   ],
   [
    12.891,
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
  "dur": 4.512,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter nineteen is complete."
   ]
  ]
 }
};
