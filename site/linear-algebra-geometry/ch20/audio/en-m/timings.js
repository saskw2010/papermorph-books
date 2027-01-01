window.TIMINGS = {
 "intro": {
  "dur": 9.144,
  "marks": {
   "sub": 4.284
  },
  "cues": [
   [
    0.102,
    "Chapter twenty."
   ],
   [
    2.083,
    "Quadratic forms."
   ],
   [
    4.284,
    "Bowls, valleys and saddles, and the eigenvalues that tell them apart."
   ]
  ]
 },
 "form": {
  "dur": 32.928,
  "marks": {
   "ex": 4.922,
   "m": 10.195,
   "d": 15.534,
   "h": 19.049,
   "sym": 25.625
  },
  "cues": [
   [
    0.102,
    "A quadratic form is a polynomial where every term has degree two."
   ],
   [
    4.922,
    "For example: five x squared, plus four x y, plus two y squared."
   ],
   [
    10.195,
    "We can write it with a symmetric matrix: x transposed, times A, times x."
   ],
   [
    15.534,
    "The squares give the diagonal: five and two."
   ],
   [
    19.049,
    "The mixed term, four x y, is shared."
   ],
   [
    22.461,
    "Half goes to each side: two and two."
   ],
   [
    25.625,
    "So every quadratic form has exactly one symmetric matrix, and every symmetric matrix gives a quadratic form."
   ]
  ]
 },
 "q1": {
  "dur": 5.232,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Find two entries of the symmetric matrix."
   ]
  ]
 },
 "sign": {
  "dur": 35.736,
  "marks": {
   "pd": 3.034,
   "sd": 10.26,
   "in": 17.812,
   "nd": 24.583,
   "deg": 30.82
  },
  "cues": [
   [
    0.102,
    "The important question is the sign."
   ],
   [
    3.034,
    "Positive definite: the form is positive everywhere, except at zero."
   ],
   [
    7.943,
    "The surface is a bowl."
   ],
   [
    10.26,
    "Positive semidefinite: never negative, but it is zero along some direction."
   ],
   [
    15.768,
    "That is a valley."
   ],
   [
    17.812,
    "Indefinite: positive in some directions, and negative in others."
   ],
   [
    22.513,
    "That is a saddle."
   ],
   [
    24.583,
    "Turn the bowl and the valley upside down, and you get negative definite and negative semidefinite."
   ],
   [
    30.82,
    "And if the determinant of A is zero, we say that the form is degenerate."
   ]
  ]
 },
 "change": {
  "dur": 39.768,
  "marks": {
   "x": 6.094,
   "f": 8.568,
   "p": 13.164,
   "c": 21.706,
   "w": 31.38
  },
  "cues": [
   [
    0.102,
    "With a mixed term, the sign is hard to see."
   ],
   [
    3.464,
    "So let us change the axes."
   ],
   [
    6.094,
    "Put x equals C y."
   ],
   [
    8.568,
    "Then the matrix of the form becomes C transposed, A, C."
   ],
   [
    13.164,
    "A is symmetric."
   ],
   [
    15.3,
    "So the spectral theorem gives an orthogonal matrix P, and P transposed A P is diagonal."
   ],
   [
    21.706,
    "In the new axes there are no mixed terms."
   ],
   [
    25.0,
    "Only squares, with the eigenvalues in front."
   ],
   [
    28.737,
    "This is the canonical form."
   ],
   [
    31.38,
    "Be careful: for a form we use the transpose, not the inverse."
   ],
   [
    35.885,
    "Only for an orthogonal matrix, they are the same."
   ]
  ]
 },
 "example": {
  "dur": 31.968,
  "marks": {
   "a": 7.448,
   "c": 12.083,
   "p": 16.497,
   "e": 21.042,
   "s": 26.549
  },
  "cues": [
   [
    0.102,
    "Back to our form."
   ],
   [
    2.214,
    "In chapter nineteen we found the eigenvalues of this matrix: six and one."
   ],
   [
    7.448,
    "The new axes go along two, one, and along minus one, two."
   ],
   [
    12.083,
    "So the canonical form is six X squared plus Y squared."
   ],
   [
    16.497,
    "Both coefficients are positive: the form is positive definite."
   ],
   [
    21.042,
    "The level curves are ellipses."
   ],
   [
    23.685,
    "Their axes are the eigenvectors."
   ],
   [
    26.549,
    "The larger eigenvalue gives the shorter axis, because there the form grows faster."
   ]
  ]
 },
 "table": {
  "dur": 26.544,
  "marks": {
   "a": 3.659,
   "b": 6.771,
   "c": 10.573,
   "d": 13.594,
   "e": 17.448,
   "z": 21.875
  },
  "cues": [
   [
    0.102,
    "So the sign can be read from the eigenvalues."
   ],
   [
    3.659,
    "All positive: positive definite."
   ],
   [
    6.771,
    "All positive or zero: positive semidefinite."
   ],
   [
    10.573,
    "All negative: negative definite."
   ],
   [
    13.594,
    "All negative or zero: negative semidefinite."
   ],
   [
    17.448,
    "At least one positive, and at least one negative: indefinite."
   ],
   [
    21.875,
    "And the form is degenerate exactly when zero is an eigenvalue."
   ]
  ]
 },
 "q2": {
  "dur": 6.936,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "You know the eigenvalues."
   ],
   [
    4.388,
    "What is the sign of the form?"
   ]
  ]
 },
 "cart": {
  "dur": 37.056,
  "marks": {
   "r": 6.211,
   "ex": 14.062,
   "s": 19.401,
   "z": 26.003,
   "n": 30.43
  },
  "cues": [
   [
    0.102,
    "For a large matrix, the roots may be ugly."
   ],
   [
    3.62,
    "But we only need their signs."
   ],
   [
    6.211,
    "Descartes gives a simple rule: if all the roots are real, the number of positive roots is the number of sign changes in the coefficients."
   ],
   [
    14.062,
    "Take this matrix."
   ],
   [
    16.133,
    "Here is its characteristic polynomial."
   ],
   [
    19.401,
    "Minus, plus, minus: two changes."
   ],
   [
    22.786,
    "So there are two positive eigenvalues."
   ],
   [
    26.003,
    "The last coefficient is not zero, so zero is not a root."
   ],
   [
    30.43,
    "Then the third eigenvalue is negative."
   ],
   [
    33.503,
    "The form is indefinite, and not degenerate."
   ]
  ]
 },
 "q3": {
  "dur": 7.8,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "This is the characteristic polynomial of a symmetric matrix."
   ],
   [
    6.328,
    "Count."
   ]
  ]
 },
 "param": {
  "dur": 35.52,
  "marks": {
   "m": 6.172,
   "t": 8.346,
   "d": 13.997,
   "a": 20.443,
   "b": 26.016,
   "c": 31.172
  },
  "cues": [
   [
    0.102,
    "One more exam question."
   ],
   [
    2.604,
    "Study the sign of this form, for every k."
   ],
   [
    6.172,
    "Here is the matrix."
   ],
   [
    8.346,
    "The trace is five."
   ],
   [
    10.456,
    "So the sum of the eigenvalues is positive."
   ],
   [
    13.997,
    "The determinant is four minus k squared."
   ],
   [
    17.331,
    "It is the product of the eigenvalues."
   ],
   [
    20.443,
    "If k is between minus two and two, the product is positive: positive definite."
   ],
   [
    26.016,
    "If k is two or minus two, one eigenvalue is zero: semidefinite."
   ],
   [
    31.172,
    "In all the other cases the product is negative: indefinite."
   ]
  ]
 },
 "lab": {
  "dur": 9.768,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Change the three numbers, and watch the level curves."
   ],
   [
    5.534,
    "Can a form be indefinite when a and c are both positive?"
   ]
  ]
 },
 "why_apply": {
  "dur": 29.976,
  "marks": {
   "t1": 3.06,
   "t2": 8.854,
   "t3": 17.643,
   "t4": 25.273
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why half of the mixed term?"
   ],
   [
    5.495,
    "Because x y appears twice in the product."
   ],
   [
    8.854,
    "What if all the coefficients of the form are positive?"
   ],
   [
    12.552,
    "It may still be indefinite."
   ],
   [
    15.156,
    "Look at the eigenvalues."
   ],
   [
    17.643,
    "Transpose or inverse?"
   ],
   [
    20.013,
    "For forms, the transpose."
   ],
   [
    22.799,
    "For maps, the inverse."
   ],
   [
    25.273,
    "For two by two, the trace and the determinant are enough to find the sign."
   ]
  ]
 },
 "wrap": {
  "dur": 17.208,
  "marks": {
   "w1": 2.148,
   "w2": 5.99,
   "w3": 10.195,
   "w4": 14.076
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "Every quadratic form has one symmetric matrix."
   ],
   [
    5.99,
    "In the axes of the eigenvectors, only squares are left."
   ],
   [
    10.195,
    "The signs of the eigenvalues give the sign of the form."
   ],
   [
    14.076,
    "And Descartes counts the positive ones."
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
    "The last six questions of the course."
   ]
  ]
 },
 "finish": {
  "dur": 5.832,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter twenty is complete, and so is the whole course."
   ]
  ]
 }
};
