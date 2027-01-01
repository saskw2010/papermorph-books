window.TIMINGS = {
 "intro": {
  "dur": 9.048,
  "marks": {
   "sub": 5.573
  },
  "cues": [
   [
    0.102,
    "Chapter fourteen."
   ],
   [
    2.122,
    "Vector spaces, and change of basis."
   ],
   [
    5.573,
    "The same arrow, seen on two different grids."
   ]
  ]
 },
 "space": {
  "dur": 30.288,
  "marks": {
   "two": 4.661,
   "set": 8.698,
   "p": 14.089,
   "m": 18.034,
   "f": 20.286,
   "all": 22.474
  },
  "cues": [
   [
    0.102,
    "What did we really use in the last chapters?"
   ],
   [
    3.372,
    "Only two things: we added vectors, and we multiplied them by numbers."
   ],
   [
    8.698,
    "A set where this is possible, with the usual rules, is called a vector space."
   ],
   [
    14.089,
    "Polynomials can be added and multiplied by numbers."
   ],
   [
    18.034,
    "So can matrices."
   ],
   [
    20.286,
    "So can functions."
   ],
   [
    22.474,
    "So everything we proved is true for them too: span, independence, basis, dimension, kernel, image."
   ]
  ]
 },
 "q1": {
  "dur": 6.648,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Three of these sets are vector spaces."
   ],
   [
    4.844,
    "One is not."
   ]
  ]
 },
 "coords": {
  "dur": 31.584,
  "marks": {
   "b": 3.555,
   "p": 9.87,
   "c": 15.898,
   "r": 19.766,
   "m": 26.641
  },
  "cues": [
   [
    0.102,
    "Take the polynomials of degree at most two."
   ],
   [
    3.555,
    "One, x, and x squared are a basis."
   ],
   [
    7.513,
    "So the dimension is three."
   ],
   [
    9.87,
    "This polynomial uses five of the first, minus two of the second, and three of the third."
   ],
   [
    15.898,
    "Its coordinates are five, minus two, three."
   ],
   [
    19.766,
    "With a basis, every vector of V becomes a column of numbers, and every sum becomes a sum of columns."
   ],
   [
    26.641,
    "In the same way, two by two matrices become columns of R four."
   ]
  ]
 },
 "sum": {
  "dur": 27.408,
  "marks": {
   "i": 3.385,
   "s": 10.117,
   "no": 18.451
  },
  "cues": [
   [
    0.102,
    "Take two subspaces, U and V."
   ],
   [
    3.385,
    "Their intersection contains the vectors that are in both."
   ],
   [
    7.201,
    "Here, two planes share a line."
   ],
   [
    10.117,
    "Their sum contains all the sums, of one vector from U and one vector from V."
   ],
   [
    15.612,
    "Here, it is the whole space."
   ],
   [
    18.451,
    "Do not confuse the sum with the union."
   ],
   [
    21.276,
    "The union of two planes is not a subspace: add one arrow from each, and you leave both."
   ]
  ]
 },
 "grass": {
  "dur": 29.952,
  "marks": {
   "f": 2.305,
   "ex": 8.945,
   "use": 13.529,
   "d": 23.737
  },
  "cues": [
   [
    0.102,
    "How large is the sum?"
   ],
   [
    2.305,
    "Add the two dimensions, and subtract the dimension of the intersection, because it was counted twice."
   ],
   [
    8.945,
    "In our picture: two plus two, minus one, is three."
   ],
   [
    13.529,
    "The formula works backwards too."
   ],
   [
    16.38,
    "In R three, two planes through the origin always share at least a line, because the sum cannot have dimension four."
   ],
   [
    23.737,
    "If the intersection is only zero, the sum is called direct, and the dimensions simply add up."
   ]
  ]
 },
 "q2": {
  "dur": 4.368,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the Grassmann formula."
   ]
  ]
 },
 "change": {
  "dur": 24.552,
  "marks": {
   "old": 2.891,
   "new": 5.573,
   "addr": 11.745,
   "q": 20.911
  },
  "cues": [
   [
    0.102,
    "Here is an arrow on the usual grid."
   ],
   [
    2.891,
    "Its coordinates are one and three."
   ],
   [
    5.573,
    "Now take a new basis: w one and w two."
   ],
   [
    9.922,
    "Draw their grid."
   ],
   [
    11.745,
    "The arrow has not moved."
   ],
   [
    14.023,
    "But on the new grid its address is two and one: two steps of w one, one step of w two."
   ],
   [
    20.911,
    "How can we compute the new address, without drawing?"
   ]
  ]
 },
 "rule": {
  "dur": 31.2,
  "marks": {
   "back": 4.336,
   "to": 9.779,
   "ex": 14.375,
   "mul": 17.122,
   "res": 19.922,
   "gen": 23.646
  },
  "cues": [
   [
    0.102,
    "Put the new basis vectors in the columns of a matrix W."
   ],
   [
    4.336,
    "If you know the new coordinates, multiply by W: that is just the combination."
   ],
   [
    9.779,
    "So to find the new coordinates, multiply by the inverse of W."
   ],
   [
    14.375,
    "Here is the inverse of our matrix."
   ],
   [
    17.122,
    "Multiply it by one, three."
   ],
   [
    19.922,
    "Two, one: exactly the address we saw."
   ],
   [
    23.646,
    "For two general bases, the matrix of the change has as columns the old basis vectors, written in the new basis."
   ]
  ]
 },
 "both": {
  "dur": 28.464,
  "marks": {
   "v": 3.477,
   "c": 13.88,
   "use": 16.745,
   "ans": 22.448,
   "inv": 25.286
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
    6.393,
    "v one is w one plus two w two."
   ],
   [
    10.0,
    "v two is w one plus three w two."
   ],
   [
    13.88,
    "These numbers are the columns of C."
   ],
   [
    16.745,
    "Now every vector can be translated."
   ],
   [
    19.727,
    "If the old coordinates are four, minus one, the new ones are three, five."
   ],
   [
    25.286,
    "To go back, use the inverse of C."
   ]
  ]
 },
 "q3": {
  "dur": 5.544,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Write x squared with the powers of x minus one."
   ]
  ]
 },
 "lab": {
  "dur": 8.832,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Move the yellow arrow, then change the basis."
   ],
   [
    5.312,
    "The arrow stays, only its address changes."
   ]
  ]
 },
 "why_apply": {
  "dur": 29.616,
  "marks": {
   "t1": 2.943,
   "t2": 9.87,
   "t3": 15.56,
   "t4": 23.906
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why can we replace polynomials by columns?"
   ],
   [
    6.367,
    "Because coordinates respect sums and multiples."
   ],
   [
    9.87,
    "What if the two subspaces have only zero in common?"
   ],
   [
    13.49,
    "The sum is direct."
   ],
   [
    15.56,
    "W or W inverse?"
   ],
   [
    18.242,
    "W goes from the new coordinates to the usual ones, and the inverse goes the other way."
   ],
   [
    23.906,
    "To find a sum of spans, put all the vectors together, and keep the pivot columns."
   ]
  ]
 },
 "wrap": {
  "dur": 17.808,
  "marks": {
   "w1": 2.161,
   "w2": 6.719,
   "w3": 10.026,
   "w4": 13.776
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "A vector space is a set where you can add and multiply by numbers."
   ],
   [
    6.719,
    "A basis turns every vector into a column."
   ],
   [
    10.026,
    "Grassmann: do not count the common part twice."
   ],
   [
    13.776,
    "New coordinates: multiply by the inverse of W."
   ]
  ]
 },
 "final1": {
  "dur": 5.616,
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
  "dur": 4.368,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter fourteen is complete."
   ]
  ]
 }
};
