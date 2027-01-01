window.TIMINGS = {
 "intro": {
  "dur": 8.496,
  "marks": {
   "sub": 4.883
  },
  "cues": [
   [
    0.102,
    "Chapter ten."
   ],
   [
    2.005,
    "Matrix product and transpose."
   ],
   [
    4.883,
    "Do one map, then another: that is a product."
   ]
  ]
 },
 "comp": {
  "dur": 22.92,
  "marks": {
   "x": 2.552,
   "b": 4.297,
   "a": 6.445,
   "one": 10.677,
   "ab": 18.281,
   "right": 20.169
  },
  "cues": [
   [
    0.102,
    "Put two machines in a row."
   ],
   [
    2.552,
    "A vector x goes into B, and B x comes out."
   ],
   [
    6.445,
    "Then it goes into A, and the result is A times B x."
   ],
   [
    10.677,
    "Two linear maps in a row are again one linear map."
   ],
   [
    14.609,
    "So there must be one matrix that does the whole job."
   ],
   [
    18.281,
    "We call it A B."
   ],
   [
    19.141,
    "Notice the order: the matrix on the right acts first."
   ]
  ]
 },
 "cols": {
  "dur": 24.768,
  "marks": {
   "c1": 5.078,
   "c2": 9.505,
   "e": 13.438,
   "ex": 17.669
  },
  "cues": [
   [
    0.102,
    "How do we compute the product?"
   ],
   [
    2.695,
    "One column at a time."
   ],
   [
    5.078,
    "A times the first column of B gives the first column of the product."
   ],
   [
    9.505,
    "A times the second column of B gives the second column."
   ],
   [
    13.438,
    "And each single entry is a row of A, times a column of B."
   ],
   [
    17.669,
    "For example, row one, column two: one times four, plus two times one."
   ],
   [
    23.138,
    "Six."
   ]
  ]
 },
 "sizes": {
  "dur": 25.32,
  "marks": {
   "fit": 2.812,
   "out": 9.505,
   "ex": 12.917,
   "no": 17.318
  },
  "cues": [
   [
    0.102,
    "Not every product exists."
   ],
   [
    2.812,
    "A row of A must be as long as a column of B."
   ],
   [
    6.276,
    "So the two inner numbers must be equal."
   ],
   [
    9.505,
    "The outer numbers give the size of the result."
   ],
   [
    12.917,
    "A two by three, times a three by four, gives a two by four."
   ],
   [
    17.318,
    "In the other order, three by four times two by three, the inner numbers are different."
   ],
   [
    22.656,
    "That product does not exist."
   ]
  ]
 },
 "q1": {
  "dur": 5.304,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Compute only the entry with the question mark."
   ]
  ]
 },
 "order": {
  "dur": 25.032,
  "marks": {
   "l": 4.74,
   "r": 8.112,
   "end": 11.406,
   "mat": 15.768,
   "gen": 19.089
  },
  "cues": [
   [
    0.102,
    "Here is the big surprise."
   ],
   [
    2.591,
    "The order matters."
   ],
   [
    4.74,
    "On the left: first turn, then stretch."
   ],
   [
    8.112,
    "On the right: first stretch, then turn."
   ],
   [
    11.406,
    "Look at the two results."
   ],
   [
    13.854,
    "They are different."
   ],
   [
    15.768,
    "And the two products are different matrices."
   ],
   [
    19.089,
    "So in general A B is not B A."
   ],
   [
    22.057,
    "Never change the order of a product."
   ]
  ]
 },
 "rules": {
  "dur": 27.408,
  "marks": {
   "y1": 2.891,
   "y2": 5.117,
   "y3": 8.581,
   "n1": 12.292,
   "n2": 15.078,
   "ex": 19.674,
   "n3": 23.698
  },
  "cues": [
   [
    0.102,
    "Which rules of numbers still work?"
   ],
   [
    2.891,
    "You may move brackets."
   ],
   [
    5.117,
    "You may open brackets, if you keep the order."
   ],
   [
    8.581,
    "The identity matrix behaves like the number one."
   ],
   [
    12.292,
    "But you may not change the order."
   ],
   [
    15.078,
    "A product can be zero, even if no factor is zero."
   ],
   [
    19.18,
    "Look: one, one, times one, minus one, gives zero."
   ],
   [
    23.698,
    "And you may not cancel a matrix from both sides."
   ]
  ]
 },
 "q2": {
  "dur": 4.56,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Read the product as two maps."
   ]
  ]
 },
 "rank": {
  "dur": 25.128,
  "marks": {
   "b": 2.383,
   "never": 8.698,
   "r": 11.953,
   "ex": 16.862
  },
  "cues": [
   [
    0.102,
    "What happens to the rank?"
   ],
   [
    2.383,
    "B sends the plane into a smaller or equal space."
   ],
   [
    6.172,
    "Then A works on what is left."
   ],
   [
    8.698,
    "What B has crushed, A cannot bring back."
   ],
   [
    11.953,
    "So the rank of A B is at most the rank of A, and at most the rank of B."
   ],
   [
    16.862,
    "It can even be smaller than both."
   ],
   [
    19.753,
    "In our example, two matrices of rank one gave zero, which has rank zero."
   ]
  ]
 },
 "transpose": {
  "dur": 28.464,
  "marks": {
   "t": 2.422,
   "r1": 6.445,
   "r2": 9.453,
   "p": 15.885,
   "rk": 19.062,
   "s": 23.607
  },
  "cues": [
   [
    0.102,
    "One more operation."
   ],
   [
    2.422,
    "The transpose of a matrix turns its rows into columns."
   ],
   [
    6.445,
    "The first row becomes the first column."
   ],
   [
    9.453,
    "The second row becomes the second column."
   ],
   [
    12.656,
    "So a two by three becomes a three by two."
   ],
   [
    15.885,
    "For products, the order is reversed."
   ],
   [
    19.062,
    "The rank does not change, because rows and columns have the same rank."
   ],
   [
    23.607,
    "If the transpose is equal to the matrix itself, we call it symmetric."
   ]
  ]
 },
 "q3": {
  "dur": 7.104,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "A has two rows and five columns."
   ],
   [
    4.766,
    "Which product exists?"
   ]
  ]
 },
 "lab": {
  "dur": 11.4,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Choose two maps."
   ],
   [
    3.776,
    "On the left you see one order, on the right the other."
   ],
   [
    7.448,
    "Can you find two maps for which the order does not matter?"
   ]
  ]
 },
 "why_apply": {
  "dur": 24.36,
  "marks": {
   "t1": 3.06,
   "t2": 8.789,
   "t3": 14.076,
   "t4": 19.818
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why does the map on the right act first?"
   ],
   [
    6.107,
    "Because x stands on the right."
   ],
   [
    8.789,
    "What if A B is zero?"
   ],
   [
    11.016,
    "It does not mean that A or B is zero."
   ],
   [
    14.076,
    "A transpose A, and A A transpose: both exist, but the sizes are different."
   ],
   [
    19.818,
    "Before you compute, write the sizes, and check the inner numbers."
   ]
  ]
 },
 "wrap": {
  "dur": 12.6,
  "marks": {
   "w1": 2.148,
   "w2": 4.18,
   "w3": 6.94,
   "w4": 9.089
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "A B means: first B, then A."
   ],
   [
    4.18,
    "Each entry is a row times a column."
   ],
   [
    6.94,
    "The order matters."
   ],
   [
    9.089,
    "The transpose of a product reverses the order."
   ]
  ]
 },
 "final1": {
  "dur": 4.872,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on products."
   ]
  ]
 },
 "finish": {
  "dur": 4.368,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter ten is complete."
   ]
  ]
 }
};
