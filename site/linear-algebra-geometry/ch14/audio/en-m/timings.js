window.TIMINGS = {
 "intro": {
  "dur": 8.976,
  "marks": {
   "sub": 5.495
  },
  "cues": [
   [
    0.102,
    "Chapter fourteen."
   ],
   [
    2.188,
    "Vector spaces, and change of basis."
   ],
   [
    5.495,
    "The same arrow, seen on two different grids."
   ]
  ]
 },
 "space": {
  "dur": 28.896,
  "marks": {
   "two": 4.466,
   "set": 8.281,
   "p": 13.503,
   "m": 17.526,
   "f": 19.844,
   "all": 21.979
  },
  "cues": [
   [
    0.102,
    "What did we really use in the last chapters?"
   ],
   [
    3.385,
    "Only two things: we added vectors, and we multiplied them by numbers."
   ],
   [
    8.281,
    "A set where this is possible, with the usual rules, is called a vector space."
   ],
   [
    13.503,
    "Polynomials can be added and multiplied by numbers."
   ],
   [
    17.526,
    "So can matrices."
   ],
   [
    19.844,
    "So can functions."
   ],
   [
    21.979,
    "So everything we proved is true for them too: span, independence, basis, dimension, kernel, image."
   ]
  ]
 },
 "q1": {
  "dur": 6.792,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Three of these sets are vector spaces."
   ],
   [
    4.896,
    "One is not."
   ]
  ]
 },
 "coords": {
  "dur": 30.48,
  "marks": {
   "b": 3.581,
   "p": 9.609,
   "c": 15.456,
   "r": 19.271,
   "m": 25.794
  },
  "cues": [
   [
    0.102,
    "Take the polynomials of degree at most two."
   ],
   [
    3.581,
    "One, x, and x squared are a basis."
   ],
   [
    7.07,
    "So the dimension is three."
   ],
   [
    9.609,
    "This polynomial uses five of the first, minus two of the second, and three of the third."
   ],
   [
    15.456,
    "Its coordinates are five, minus two, three."
   ],
   [
    19.271,
    "With a basis, every vector of V becomes a column of numbers, and every sum becomes a sum of columns."
   ],
   [
    25.794,
    "In the same way, two by two matrices become columns of R four."
   ]
  ]
 },
 "sum": {
  "dur": 26.952,
  "marks": {
   "i": 3.425,
   "s": 10.052,
   "no": 18.125
  },
  "cues": [
   [
    0.102,
    "Take two subspaces, U and V."
   ],
   [
    3.425,
    "Their intersection contains the vectors that are in both."
   ],
   [
    7.318,
    "Here, two planes share a line."
   ],
   [
    10.052,
    "Their sum contains all the sums, of one vector from U and one vector from V."
   ],
   [
    15.469,
    "Here, it is the whole space."
   ],
   [
    18.125,
    "Do not confuse the sum with the union."
   ],
   [
    21.276,
    "The union of two planes is not a subspace: add one arrow from each, and you leave both."
   ]
  ]
 },
 "grass": {
  "dur": 28.536,
  "marks": {
   "f": 2.279,
   "ex": 8.555,
   "use": 12.682,
   "d": 22.552
  },
  "cues": [
   [
    0.102,
    "How large is the sum?"
   ],
   [
    2.279,
    "Add the two dimensions, and subtract the dimension of the intersection, because it was counted twice."
   ],
   [
    8.555,
    "In our picture: two plus two, minus one, is three."
   ],
   [
    12.682,
    "The formula works backwards too."
   ],
   [
    15.599,
    "In R three, two planes through the origin always share at least a line, because the sum cannot have dimension four."
   ],
   [
    22.552,
    "If the intersection is only zero, the sum is called direct, and the dimensions simply add up."
   ]
  ]
 },
 "q2": {
  "dur": 4.512,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the Grassmann formula."
   ]
  ]
 },
 "change": {
  "dur": 24.48,
  "marks": {
   "old": 3.151,
   "new": 5.977,
   "addr": 11.875,
   "q": 20.794
  },
  "cues": [
   [
    0.102,
    "Here is an arrow on the usual grid."
   ],
   [
    3.151,
    "Its coordinates are one and three."
   ],
   [
    5.977,
    "Now take a new basis: w one and w two."
   ],
   [
    9.987,
    "Draw their grid."
   ],
   [
    11.875,
    "The arrow has not moved."
   ],
   [
    14.349,
    "But on the new grid its address is two and one: two steps of w one, one step of w two."
   ],
   [
    20.794,
    "How can we compute the new address, without drawing?"
   ]
  ]
 },
 "rule": {
  "dur": 31.176,
  "marks": {
   "back": 4.375,
   "to": 9.857,
   "ex": 14.622,
   "mul": 17.435,
   "res": 20.404,
   "gen": 24.102
  },
  "cues": [
   [
    0.102,
    "Put the new basis vectors in the columns of a matrix W."
   ],
   [
    4.375,
    "If you know the new coordinates, multiply by W: that is just the combination."
   ],
   [
    9.857,
    "So to find the new coordinates, multiply by the inverse of W."
   ],
   [
    14.622,
    "Here is the inverse of our matrix."
   ],
   [
    17.435,
    "Multiply it by one, three."
   ],
   [
    20.404,
    "Two, one: exactly the address we saw."
   ],
   [
    24.102,
    "For two general bases, the matrix of the change has as columns the old basis vectors, written in the new basis."
   ]
  ]
 },
 "both": {
  "dur": 28.152,
  "marks": {
   "v": 3.477,
   "c": 13.711,
   "use": 16.667,
   "ans": 22.357,
   "inv": 24.948
  },
  "cues": [
   [
    0.102,
    "Let us do it for two bases of the same plane."
   ],
   [
    3.477,
    "Write each old vector with the new ones."
   ],
   [
    6.38,
    "v one is w one plus two w two."
   ],
   [
    10.013,
    "v two is w one plus three w two."
   ],
   [
    13.711,
    "These numbers are the columns of C."
   ],
   [
    16.667,
    "Now every vector can be translated."
   ],
   [
    19.831,
    "If the old coordinates are four, minus one, the new ones are three, five."
   ],
   [
    24.948,
    "To go back, use the inverse of C."
   ]
  ]
 },
 "q3": {
  "dur": 5.472,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Write x squared with the powers of x minus one."
   ]
  ]
 },
 "lab": {
  "dur": 8.88,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Move the yellow arrow, then change the basis."
   ],
   [
    5.339,
    "The arrow stays, only its address changes."
   ]
  ]
 },
 "why_apply": {
  "dur": 29.88,
  "marks": {
   "t1": 3.06,
   "t2": 10.195,
   "t3": 16.133,
   "t4": 24.466
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why can we replace polynomials by columns?"
   ],
   [
    6.589,
    "Because coordinates respect sums and multiples."
   ],
   [
    10.195,
    "What if the two subspaces have only zero in common?"
   ],
   [
    13.984,
    "The sum is direct."
   ],
   [
    16.133,
    "W or W inverse?"
   ],
   [
    18.919,
    "W goes from the new coordinates to the usual ones, and the inverse goes the other way."
   ],
   [
    24.466,
    "To find a sum of spans, put all the vectors together, and keep the pivot columns."
   ]
  ]
 },
 "wrap": {
  "dur": 17.76,
  "marks": {
   "w1": 2.148,
   "w2": 6.536,
   "w3": 9.922,
   "w4": 13.542
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "A vector space is a set where you can add and multiply by numbers."
   ],
   [
    6.536,
    "A basis turns every vector into a column."
   ],
   [
    9.922,
    "Grassmann: do not count the common part twice."
   ],
   [
    13.542,
    "New coordinates: multiply by the inverse of W."
   ]
  ]
 },
 "final1": {
  "dur": 5.64,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on spaces and coordinates."
   ]
  ]
 },
 "finish": {
  "dur": 4.56,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter fourteen is complete."
   ]
  ]
 }
};
