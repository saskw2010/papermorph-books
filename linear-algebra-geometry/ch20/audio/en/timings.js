window.TIMINGS = {
 "intro": {
  "dur": 9.432,
  "marks": {
   "sub": 4.154
  },
  "cues": [
   [
    0.102,
    "Chapter twenty."
   ],
   [
    2.018,
    "Quadratic forms."
   ],
   [
    4.154,
    "Bowls, valleys and saddles, and the eigenvalues that tell them apart."
   ]
  ]
 },
 "form": {
  "dur": 34.776,
  "marks": {
   "ex": 4.844,
   "m": 10.768,
   "d": 16.484,
   "h": 20.104,
   "sym": 26.875
  },
  "cues": [
   [
    0.102,
    "A quadratic form is a polynomial where every term has degree two."
   ],
   [
    4.844,
    "For example: five x squared, plus four x y, plus two y squared."
   ],
   [
    10.768,
    "We can write it with a symmetric matrix: x transposed, times A, times x."
   ],
   [
    16.484,
    "The squares give the diagonal: five and two."
   ],
   [
    20.104,
    "The mixed term, four x y, is shared."
   ],
   [
    23.62,
    "Half goes to each side: two and two."
   ],
   [
    26.875,
    "So every quadratic form has exactly one symmetric matrix, and every symmetric matrix gives a quadratic form."
   ]
  ]
 },
 "q1": {
  "dur": 5.16,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Find two entries of the symmetric matrix."
   ]
  ]
 },
 "sign": {
  "dur": 35.208,
  "marks": {
   "pd": 2.891,
   "sd": 10.169,
   "in": 17.604,
   "nd": 24.388,
   "deg": 30.469
  },
  "cues": [
   [
    0.102,
    "The important question is the sign."
   ],
   [
    2.891,
    "Positive definite: the form is positive everywhere, except at zero."
   ],
   [
    7.956,
    "The surface is a bowl."
   ],
   [
    10.169,
    "Positive semidefinite: never negative, but it is zero along some direction."
   ],
   [
    15.625,
    "That is a valley."
   ],
   [
    17.604,
    "Indefinite: positive in some directions, and negative in others."
   ],
   [
    22.422,
    "That is a saddle."
   ],
   [
    24.388,
    "Turn the bowl and the valley upside down, and you get negative definite and negative semidefinite."
   ],
   [
    30.469,
    "And if the determinant of A is zero, we say that the form is degenerate."
   ]
  ]
 },
 "change": {
  "dur": 39.648,
  "marks": {
   "x": 6.172,
   "f": 8.542,
   "p": 13.216,
   "c": 21.549,
   "w": 30.938
  },
  "cues": [
   [
    0.102,
    "With a mixed term, the sign is hard to see."
   ],
   [
    3.503,
    "So let us change the axes."
   ],
   [
    6.172,
    "Put x equals C y."
   ],
   [
    8.542,
    "Then the matrix of the form becomes C transposed, A, C."
   ],
   [
    13.216,
    "A is symmetric."
   ],
   [
    15.182,
    "So the spectral theorem gives an orthogonal matrix P, and P transposed A P is diagonal."
   ],
   [
    21.549,
    "In the new axes there are no mixed terms."
   ],
   [
    24.74,
    "Only squares, with the eigenvalues in front."
   ],
   [
    28.464,
    "This is the canonical form."
   ],
   [
    30.938,
    "Be careful: for a form we use the transpose, not the inverse."
   ],
   [
    35.885,
    "Only for an orthogonal matrix, they are the same."
   ]
  ]
 },
 "example": {
  "dur": 32.64,
  "marks": {
   "a": 7.435,
   "c": 12.682,
   "p": 16.992,
   "e": 21.497,
   "s": 27.018
  },
  "cues": [
   [
    0.102,
    "Back to our form."
   ],
   [
    2.109,
    "In chapter nineteen we found the eigenvalues of this matrix: six and one."
   ],
   [
    7.435,
    "The new axes go along two, one, and along minus one, two."
   ],
   [
    12.682,
    "So the canonical form is six X squared plus Y squared."
   ],
   [
    16.992,
    "Both coefficients are positive: the form is positive definite."
   ],
   [
    21.497,
    "The level curves are ellipses."
   ],
   [
    24.154,
    "Their axes are the eigenvectors."
   ],
   [
    27.018,
    "The larger eigenvalue gives the shorter axis, because there the form grows faster."
   ]
  ]
 },
 "table": {
  "dur": 26.376,
  "marks": {
   "a": 3.49,
   "b": 6.497,
   "c": 10.326,
   "d": 13.268,
   "e": 16.979,
   "z": 21.81
  },
  "cues": [
   [
    0.102,
    "So the sign can be read from the eigenvalues."
   ],
   [
    3.49,
    "All positive: positive definite."
   ],
   [
    6.497,
    "All positive or zero: positive semidefinite."
   ],
   [
    10.326,
    "All negative: negative definite."
   ],
   [
    13.268,
    "All negative or zero: negative semidefinite."
   ],
   [
    16.979,
    "At least one positive, and at least one negative: indefinite."
   ],
   [
    21.81,
    "And the form is degenerate exactly when zero is an eigenvalue."
   ]
  ]
 },
 "q2": {
  "dur": 6.552,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "You know the eigenvalues."
   ],
   [
    4.232,
    "What is the sign of the form?"
   ]
  ]
 },
 "cart": {
  "dur": 37.776,
  "marks": {
   "r": 6.289,
   "ex": 14.349,
   "s": 19.609,
   "z": 26.628,
   "n": 31.237
  },
  "cues": [
   [
    0.102,
    "For a large matrix, the roots may be ugly."
   ],
   [
    3.672,
    "But we only need their signs."
   ],
   [
    6.289,
    "Descartes gives a simple rule: if all the roots are real, the number of positive roots is the number of sign changes in the coefficients."
   ],
   [
    14.349,
    "Take this matrix."
   ],
   [
    16.471,
    "Here is its characteristic polynomial."
   ],
   [
    19.609,
    "Minus, plus, minus: two changes."
   ],
   [
    23.555,
    "So there are two positive eigenvalues."
   ],
   [
    26.628,
    "The last coefficient is not zero, so zero is not a root."
   ],
   [
    31.237,
    "Then the third eigenvalue is negative."
   ],
   [
    34.258,
    "The form is indefinite, and not degenerate."
   ]
  ]
 },
 "q3": {
  "dur": 7.656,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "This is the characteristic polynomial of a symmetric matrix."
   ],
   [
    6.25,
    "Count."
   ]
  ]
 },
 "param": {
  "dur": 35.256,
  "marks": {
   "m": 5.977,
   "t": 8.112,
   "d": 13.438,
   "a": 19.583,
   "b": 25.312,
   "c": 30.964
  },
  "cues": [
   [
    0.102,
    "One more exam question."
   ],
   [
    2.5,
    "Study the sign of this form, for every k."
   ],
   [
    5.977,
    "Here is the matrix."
   ],
   [
    8.112,
    "The trace is five."
   ],
   [
    10.208,
    "So the sum of the eigenvalues is positive."
   ],
   [
    13.438,
    "The determinant is four minus k squared."
   ],
   [
    16.641,
    "It is the product of the eigenvalues."
   ],
   [
    19.583,
    "If k is between minus two and two, the product is positive: positive definite."
   ],
   [
    25.312,
    "If k is two or minus two, one eigenvalue is zero: semidefinite."
   ],
   [
    30.964,
    "In all the other cases the product is negative: indefinite."
   ]
  ]
 },
 "lab": {
  "dur": 9.456,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Change the three numbers, and watch the level curves."
   ],
   [
    5.573,
    "Can a form be indefinite when a and c are both positive?"
   ]
  ]
 },
 "why_apply": {
  "dur": 29.376,
  "marks": {
   "t1": 2.943,
   "t2": 8.451,
   "t3": 16.745,
   "t4": 24.453
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why half of the mixed term?"
   ],
   [
    5.195,
    "Because x y appears twice in the product."
   ],
   [
    8.451,
    "What if all the coefficients of the form are positive?"
   ],
   [
    11.94,
    "It may still be indefinite."
   ],
   [
    14.362,
    "Look at the eigenvalues."
   ],
   [
    16.745,
    "Transpose or inverse?"
   ],
   [
    18.971,
    "For forms, the transpose."
   ],
   [
    21.862,
    "For maps, the inverse."
   ],
   [
    24.453,
    "For two by two, the trace and the determinant are enough to find the sign."
   ]
  ]
 },
 "wrap": {
  "dur": 17.112,
  "marks": {
   "w1": 2.161,
   "w2": 6.055,
   "w3": 10.352,
   "w4": 14.05
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "Every quadratic form has one symmetric matrix."
   ],
   [
    6.055,
    "In the axes of the eigenvectors, only squares are left."
   ],
   [
    10.352,
    "The signs of the eigenvalues give the sign of the form."
   ],
   [
    14.05,
    "And Descartes counts the positive ones."
   ]
  ]
 },
 "final1": {
  "dur": 5.28,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "The last six questions of the course."
   ]
  ]
 },
 "finish": {
  "dur": 5.736,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter twenty is complete, and so is the whole course."
   ]
  ]
 }
};
