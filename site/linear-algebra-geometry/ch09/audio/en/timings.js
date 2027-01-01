window.TIMINGS = {
 "intro": {
  "dur": 8.232,
  "marks": {
   "sub": 4.727
  },
  "cues": [
   [
    0.102,
    "Chapter nine."
   ],
   [
    1.927,
    "Rank, and the dimension theorem."
   ],
   [
    4.727,
    "One number that answers almost every question."
   ]
  ]
 },
 "spaces": {
  "dur": 25.824,
  "marks": {
   "c": 3.099,
   "r": 8.763,
   "where": 11.901,
   "q": 21.12
  },
  "cues": [
   [
    0.102,
    "A matrix hides two subspaces."
   ],
   [
    3.099,
    "The span of its columns is the column space."
   ],
   [
    6.497,
    "It is the image of the map."
   ],
   [
    8.763,
    "The span of its rows is the row space."
   ],
   [
    11.901,
    "They live in different worlds."
   ],
   [
    14.297,
    "With three rows and four columns, the columns are vectors of R three, and the rows are vectors of R four."
   ],
   [
    21.12,
    "How large are they?"
   ],
   [
    23.047,
    "That is the question of this chapter."
   ]
  ]
 },
 "same": {
  "dur": 32.784,
  "marks": {
   "row": 2.279,
   "col": 12.656,
   "th": 23.971,
   "rk": 27.552
  },
  "cues": [
   [
    0.102,
    "Reduce the matrix."
   ],
   [
    2.279,
    "Row operations only mix the rows."
   ],
   [
    5.404,
    "So the row space does not change, and the non zero rows are a basis of it."
   ],
   [
    10.677,
    "Here, two."
   ],
   [
    12.656,
    "The column space does change."
   ],
   [
    15.286,
    "But the relations between the columns stay, so the pivot columns of the original matrix are a basis."
   ],
   [
    21.94,
    "Again, two."
   ],
   [
    23.971,
    "Both dimensions are equal to the number of pivots."
   ],
   [
    27.552,
    "This number is the rank."
   ],
   [
    29.792,
    "It does not depend on how you reduce."
   ]
  ]
 },
 "q1": {
  "dur": 6.072,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Find the rank."
   ],
   [
    3.646,
    "You need only one step."
   ]
  ]
 },
 "theorem": {
  "dur": 29.232,
  "marks": {
   "piv": 2.773,
   "free": 8.477,
   "sum": 16.302,
   "th": 21.784
  },
  "cues": [
   [
    0.102,
    "Look at the columns one by one."
   ],
   [
    2.773,
    "Some have a pivot."
   ],
   [
    4.779,
    "Their number is the rank: the dimension of the image."
   ],
   [
    8.477,
    "The others are free."
   ],
   [
    10.469,
    "Each free variable gives one vector of the kernel, so their number is the dimension of the kernel."
   ],
   [
    16.302,
    "Every column is in one group or in the other."
   ],
   [
    19.596,
    "Together they make n."
   ],
   [
    21.784,
    "The dimension of the kernel, plus the rank, equals the number of columns."
   ],
   [
    26.758,
    "This is the dimension theorem."
   ]
  ]
 },
 "example": {
  "dur": 30.648,
  "marks": {
   "img": 3.971,
   "ker": 8.034,
   "sum": 20.339,
   "idea": 24.492
  },
  "cues": [
   [
    0.102,
    "Here is a map from space to space, with rank two."
   ],
   [
    3.971,
    "The image is a plane."
   ],
   [
    6.094,
    "Dimension two."
   ],
   [
    8.034,
    "The kernel is the set of points that go to zero."
   ],
   [
    11.562,
    "Solve the system: x is t, y is t, z is minus t."
   ],
   [
    16.628,
    "It is a line."
   ],
   [
    18.464,
    "Dimension one."
   ],
   [
    20.339,
    "One plus two is three: nothing is lost in the count."
   ],
   [
    24.492,
    "Space has three directions."
   ],
   [
    27.122,
    "This map crushes one of them, and keeps two."
   ]
  ]
 },
 "q2": {
  "dur": 4.152,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the dimension theorem."
   ]
  ]
 },
 "maps": {
  "dur": 28.44,
  "marks": {
   "i": 3.229,
   "s": 7.708,
   "b": 11.979,
   "sq": 17.135
  },
  "cues": [
   [
    0.102,
    "The rank decides everything about the map."
   ],
   [
    3.229,
    "Injective means a kernel of dimension zero."
   ],
   [
    6.576,
    "So the rank is n."
   ],
   [
    7.708,
    "Surjective means an image of dimension m."
   ],
   [
    10.911,
    "So the rank is m."
   ],
   [
    11.979,
    "Bijective means both, and this is possible only for a square matrix."
   ],
   [
    17.135,
    "And for square matrices there is a gift."
   ],
   [
    20.286,
    "If the kernel is only zero, the map is automatically surjective."
   ],
   [
    25.065,
    "You check one property, and you get the other."
   ]
  ]
 },
 "rc": {
  "dur": 29.52,
  "marks": {
   "ab": 3.75,
   "eq": 7.734,
   "ne": 14.375,
   "count": 20.573,
   "name": 26.628
  },
  "cues": [
   [
    0.102,
    "Now go back to systems, with this new language."
   ],
   [
    3.75,
    "Compare the rank of A with the rank of the augmented matrix."
   ],
   [
    7.734,
    "If they are equal, b adds nothing new: it is in the column space, and the system is consistent."
   ],
   [
    14.375,
    "If the second is larger by one, there is a pivot in the last column, and there is no solution."
   ],
   [
    20.573,
    "And when the system is consistent, the solutions depend on n minus rank of A parameters."
   ],
   [
    26.628,
    "This is the Rouch\u00e9\u2013Capelli theorem."
   ]
  ]
 },
 "param": {
  "dur": 34.08,
  "marks": {
   "sw": 4.219,
   "red": 8.802,
   "sum": 14.193,
   "fac": 16.875,
   "k1": 22.031,
   "k2": 25.938,
   "else": 31.068
  },
  "cues": [
   [
    0.102,
    "A typical exam question."
   ],
   [
    2.604,
    "Find the rank for every k."
   ],
   [
    4.219,
    "Swap rows one and three, so that the first pivot is simply one."
   ],
   [
    8.802,
    "Row two minus row one."
   ],
   [
    11.211,
    "Row three minus k times row one."
   ],
   [
    14.193,
    "Then add row two to row three."
   ],
   [
    16.875,
    "The last entry is minus, k minus one, times k plus two."
   ],
   [
    22.031,
    "When k is one, two rows vanish: rank one."
   ],
   [
    25.938,
    "When k is minus two, only the last one vanishes: rank two."
   ],
   [
    31.068,
    "For every other k, rank three."
   ]
  ]
 },
 "given": {
  "dur": 35.136,
  "marks": {
   "q": 4.583,
   "add": 13.125,
   "sub": 21.211,
   "a": 29.232,
   "rk": 31.458
  },
  "cues": [
   [
    0.102,
    "Sometimes the map is given on vectors that are not e one and e two."
   ],
   [
    4.583,
    "T of one, one is four, two, and T of one, minus one is two, zero."
   ],
   [
    11.055,
    "Find the matrix."
   ],
   [
    13.125,
    "Add the two lines."
   ],
   [
    15.208,
    "T of two e one is six, two."
   ],
   [
    18.229,
    "So T of e one is three, one."
   ],
   [
    21.211,
    "Subtract them."
   ],
   [
    23.112,
    "T of two e two is two, two."
   ],
   [
    26.25,
    "So T of e two is one, one."
   ],
   [
    29.232,
    "Now write the columns."
   ],
   [
    31.458,
    "The rank is two, so this map is bijective."
   ]
  ]
 },
 "q3": {
  "dur": 7.608,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Three equations, five variables."
   ],
   [
    5.0,
    "Both ranks are equal to three."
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
    1.719,
    "Change k, and watch the box built by the three columns."
   ],
   [
    5.977,
    "Find the two values where the rank drops."
   ]
  ]
 },
 "why_apply": {
  "dur": 29.88,
  "marks": {
   "t1": 2.943,
   "t2": 8.75,
   "t3": 15.495,
   "t4": 23.698
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why is the sum equal to n?"
   ],
   [
    5.43,
    "Each column is free, or has a pivot."
   ],
   [
    8.75,
    "What if the matrix is square, and the kernel is only zero?"
   ],
   [
    13.021,
    "Then the map is bijective."
   ],
   [
    15.495,
    "A basis of the row space: take the reduced rows."
   ],
   [
    19.466,
    "A basis of the column space: take the original columns."
   ],
   [
    23.698,
    "For a parameter, reduce without dividing by it, and then study where each pivot is zero."
   ]
  ]
 },
 "wrap": {
  "dur": 15.12,
  "marks": {
   "w1": 2.161,
   "w2": 6.406,
   "w3": 8.216,
   "w4": 11.693
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The rank is the number of pivots, for rows and for columns."
   ],
   [
    6.406,
    "The kernel and the rank add up to n."
   ],
   [
    8.216,
    "Equal ranks mean that the system is consistent."
   ],
   [
    11.693,
    "The number of parameters is n minus the rank."
   ]
  ]
 },
 "final1": {
  "dur": 4.656,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on rank."
   ]
  ]
 },
 "finish": {
  "dur": 5.592,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter nine, and unit three, are complete."
   ]
  ]
 }
};
