window.TIMINGS = {
 "intro": {
  "dur": 8.568,
  "marks": {
   "sub": 4.792
  },
  "cues": [
   [
    0.102,
    "Chapter ten."
   ],
   [
    1.94,
    "Matrix product and transpose."
   ],
   [
    4.792,
    "Do one map, then another: that is a product."
   ]
  ]
 },
 "comp": {
  "dur": 23.28,
  "marks": {
   "x": 2.474,
   "b": 4.258,
   "a": 6.445,
   "one": 10.677,
   "ab": 18.229,
   "right": 20.352
  },
  "cues": [
   [
    0.102,
    "Put two machines in a row."
   ],
   [
    2.474,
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
    14.596,
    "So there must be one matrix that does the whole job."
   ],
   [
    18.229,
    "We call it A B."
   ],
   [
    19.232,
    "Notice the order: the matrix on the right acts first."
   ]
  ]
 },
 "cols": {
  "dur": 25.392,
  "marks": {
   "c1": 4.857,
   "c2": 9.193,
   "e": 13.021,
   "ex": 17.448
  },
  "cues": [
   [
    0.102,
    "How do we compute the product?"
   ],
   [
    2.526,
    "One column at a time."
   ],
   [
    4.857,
    "A times the first column of B gives the first column of the product."
   ],
   [
    9.193,
    "A times the second column of B gives the second column."
   ],
   [
    13.021,
    "And each single entry is a row of A, times a column of B."
   ],
   [
    17.448,
    "For example, row one, column two: one times four, plus two times one."
   ],
   [
    23.828,
    "Six."
   ]
  ]
 },
 "sizes": {
  "dur": 25.824,
  "marks": {
   "fit": 2.747,
   "out": 9.167,
   "ex": 12.383,
   "no": 17.266
  },
  "cues": [
   [
    0.102,
    "Not every product exists."
   ],
   [
    2.747,
    "A row of A must be as long as a column of B."
   ],
   [
    6.107,
    "So the two inner numbers must be equal."
   ],
   [
    9.167,
    "The outer numbers give the size of the result."
   ],
   [
    12.383,
    "A two by three, times a three by four, gives a two by four."
   ],
   [
    17.266,
    "In the other order, three by four times two by three, the inner numbers are different."
   ],
   [
    22.995,
    "That product does not exist."
   ]
  ]
 },
 "q1": {
  "dur": 5.112,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Compute only the entry with the question mark."
   ]
  ]
 },
 "order": {
  "dur": 24.72,
  "marks": {
   "l": 4.518,
   "r": 8.112,
   "end": 11.706,
   "mat": 15.729,
   "gen": 18.984
  },
  "cues": [
   [
    0.102,
    "Here is the big surprise."
   ],
   [
    2.513,
    "The order matters."
   ],
   [
    4.518,
    "On the left: first turn, then stretch."
   ],
   [
    8.112,
    "On the right: first stretch, then turn."
   ],
   [
    11.706,
    "Look at the two results."
   ],
   [
    13.906,
    "They are different."
   ],
   [
    15.729,
    "And the two products are different matrices."
   ],
   [
    18.984,
    "So in general A B is not B A."
   ],
   [
    21.94,
    "Never change the order of a product."
   ]
  ]
 },
 "rules": {
  "dur": 27.432,
  "marks": {
   "y1": 2.786,
   "y2": 5.026,
   "y3": 8.451,
   "n1": 11.992,
   "n2": 14.492,
   "ex": 19.297,
   "n3": 23.789
  },
  "cues": [
   [
    0.102,
    "Which rules of numbers still work?"
   ],
   [
    2.786,
    "You may move brackets."
   ],
   [
    5.026,
    "You may open brackets, if you keep the order."
   ],
   [
    8.451,
    "The identity matrix behaves like the number one."
   ],
   [
    11.992,
    "But you may not change the order."
   ],
   [
    14.492,
    "A product can be zero, even if no factor is zero."
   ],
   [
    18.685,
    "Look: one, one, times one, minus one, gives zero."
   ],
   [
    23.789,
    "And you may not cancel a matrix from both sides."
   ]
  ]
 },
 "q2": {
  "dur": 4.464,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Read the product as two maps."
   ]
  ]
 },
 "rank": {
  "dur": 25.416,
  "marks": {
   "b": 2.396,
   "never": 8.62,
   "r": 11.94,
   "ex": 16.979
  },
  "cues": [
   [
    0.102,
    "What happens to the rank?"
   ],
   [
    2.396,
    "B sends the plane into a smaller or equal space."
   ],
   [
    6.159,
    "Then A works on what is left."
   ],
   [
    8.62,
    "What B has crushed, A cannot bring back."
   ],
   [
    11.94,
    "So the rank of A B is at most the rank of A, and at most the rank of B."
   ],
   [
    16.979,
    "It can even be smaller than both."
   ],
   [
    19.792,
    "In our example, two matrices of rank one gave zero, which has rank zero."
   ]
  ]
 },
 "transpose": {
  "dur": 28.776,
  "marks": {
   "t": 2.266,
   "r1": 6.276,
   "r2": 9.362,
   "p": 15.977,
   "rk": 19.089,
   "s": 23.789
  },
  "cues": [
   [
    0.102,
    "One more operation."
   ],
   [
    2.266,
    "The transpose of a matrix turns its rows into columns."
   ],
   [
    6.276,
    "The first row becomes the first column."
   ],
   [
    9.362,
    "The second row becomes the second column."
   ],
   [
    12.513,
    "So a two by three becomes a three by two."
   ],
   [
    15.977,
    "For products, the order is reversed."
   ],
   [
    19.089,
    "The rank does not change, because rows and columns have the same rank."
   ],
   [
    23.789,
    "If the transpose is equal to the matrix itself, we call it symmetric."
   ]
  ]
 },
 "q3": {
  "dur": 7.128,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "A has two rows and five columns."
   ],
   [
    4.714,
    "Which product exists?"
   ]
  ]
 },
 "lab": {
  "dur": 11.016,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Choose two maps."
   ],
   [
    3.685,
    "On the left you see one order, on the right the other."
   ],
   [
    7.409,
    "Can you find two maps for which the order does not matter?"
   ]
  ]
 },
 "why_apply": {
  "dur": 24.744,
  "marks": {
   "t1": 2.943,
   "t2": 8.503,
   "t3": 13.763,
   "t4": 19.909
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why does the map on the right act first?"
   ],
   [
    5.859,
    "Because x stands on the right."
   ],
   [
    8.503,
    "What if A B is zero?"
   ],
   [
    10.677,
    "It does not mean that A or B is zero."
   ],
   [
    13.763,
    "A transpose A, and A A transpose: both exist, but the sizes are different."
   ],
   [
    19.909,
    "Before you compute, write the sizes, and check the inner numbers."
   ]
  ]
 },
 "wrap": {
  "dur": 12.888,
  "marks": {
   "w1": 2.161,
   "w2": 4.518,
   "w3": 7.539,
   "w4": 9.544
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "A B means: first B, then A."
   ],
   [
    4.518,
    "Each entry is a row times a column."
   ],
   [
    7.539,
    "The order matters."
   ],
   [
    9.544,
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
  "dur": 4.2,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter ten is complete."
   ]
  ]
 }
};
