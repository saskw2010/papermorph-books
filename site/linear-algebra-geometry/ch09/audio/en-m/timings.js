window.TIMINGS = {
 "intro": {
  "dur": 8.448,
  "marks": {
   "sub": 4.883
  },
  "cues": [
   [
    0.102,
    "Chapter nine."
   ],
   [
    1.979,
    "Rank, and the dimension theorem."
   ],
   [
    4.883,
    "One number that answers almost every question."
   ]
  ]
 },
 "spaces": {
  "dur": 25.896,
  "marks": {
   "c": 3.112,
   "r": 8.984,
   "where": 12.109,
   "q": 20.938
  },
  "cues": [
   [
    0.102,
    "A matrix hides two subspaces."
   ],
   [
    3.112,
    "The span of its columns is the column space."
   ],
   [
    6.458,
    "It is the image of the map."
   ],
   [
    8.984,
    "The span of its rows is the row space."
   ],
   [
    12.109,
    "They live in different worlds."
   ],
   [
    14.518,
    "With three rows and four columns, the columns are vectors of R three, and the rows are vectors of R four."
   ],
   [
    20.938,
    "How large are they?"
   ],
   [
    22.878,
    "That is the question of this chapter."
   ]
  ]
 },
 "same": {
  "dur": 32.856,
  "marks": {
   "row": 2.331,
   "col": 12.422,
   "th": 23.633,
   "rk": 27.292
  },
  "cues": [
   [
    0.102,
    "Reduce the matrix."
   ],
   [
    2.331,
    "Row operations only mix the rows."
   ],
   [
    5.43,
    "So the row space does not change, and the non zero rows are a basis of it."
   ],
   [
    10.469,
    "Here, two."
   ],
   [
    12.422,
    "The column space does change."
   ],
   [
    15.065,
    "But the relations between the columns stay, so the pivot columns of the original matrix are a basis."
   ],
   [
    21.562,
    "Again, two."
   ],
   [
    23.633,
    "Both dimensions are equal to the number of pivots."
   ],
   [
    27.292,
    "This number is the rank."
   ],
   [
    29.701,
    "It does not depend on how you reduce."
   ]
  ]
 },
 "q1": {
  "dur": 6.24,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Find the rank."
   ],
   [
    3.776,
    "You need only one step."
   ]
  ]
 },
 "theorem": {
  "dur": 30.432,
  "marks": {
   "piv": 2.904,
   "free": 8.919,
   "sum": 17.188,
   "th": 22.786
  },
  "cues": [
   [
    0.102,
    "Look at the columns one by one."
   ],
   [
    2.904,
    "Some have a pivot."
   ],
   [
    5.013,
    "Their number is the rank: the dimension of the image."
   ],
   [
    8.919,
    "The others are free."
   ],
   [
    11.016,
    "Each free variable gives one vector of the kernel, so their number is the dimension of the kernel."
   ],
   [
    17.188,
    "Every column is in one group or in the other."
   ],
   [
    20.534,
    "Together they make n."
   ],
   [
    22.786,
    "The dimension of the kernel, plus the rank, equals the number of columns."
   ],
   [
    27.76,
    "This is the dimension theorem."
   ]
  ]
 },
 "example": {
  "dur": 30.048,
  "marks": {
   "img": 3.958,
   "ker": 8.112,
   "sum": 19.987,
   "idea": 23.893
  },
  "cues": [
   [
    0.102,
    "Here is a map from space to space, with rank two."
   ],
   [
    3.958,
    "The image is a plane."
   ],
   [
    6.172,
    "Dimension two."
   ],
   [
    8.112,
    "The kernel is the set of points that go to zero."
   ],
   [
    11.641,
    "Solve the system: x is t, y is t, z is minus t."
   ],
   [
    16.198,
    "It is a line."
   ],
   [
    18.047,
    "Dimension one."
   ],
   [
    19.987,
    "One plus two is three: nothing is lost in the count."
   ],
   [
    23.893,
    "Space has three directions."
   ],
   [
    26.549,
    "This map crushes one of them, and keeps two."
   ]
  ]
 },
 "q2": {
  "dur": 4.416,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the dimension theorem."
   ]
  ]
 },
 "maps": {
  "dur": 28.92,
  "marks": {
   "i": 3.333,
   "s": 8.034,
   "b": 12.448,
   "sq": 17.383
  },
  "cues": [
   [
    0.102,
    "The rank decides everything about the map."
   ],
   [
    3.333,
    "Injective means a kernel of dimension zero."
   ],
   [
    6.771,
    "So the rank is n."
   ],
   [
    8.034,
    "Surjective means an image of dimension m."
   ],
   [
    11.315,
    "So the rank is m."
   ],
   [
    12.448,
    "Bijective means both, and this is possible only for a square matrix."
   ],
   [
    17.383,
    "And for square matrices there is a gift."
   ],
   [
    20.599,
    "If the kernel is only zero, the map is automatically surjective."
   ],
   [
    25.443,
    "You check one property, and you get the other."
   ]
  ]
 },
 "rc": {
  "dur": 28.968,
  "marks": {
   "ab": 3.659,
   "eq": 7.773,
   "ne": 13.893,
   "count": 20.026,
   "name": 25.924
  },
  "cues": [
   [
    0.102,
    "Now go back to systems, with this new language."
   ],
   [
    3.659,
    "Compare the rank of A with the rank of the augmented matrix."
   ],
   [
    7.773,
    "If they are equal, b adds nothing new: it is in the column space, and the system is consistent."
   ],
   [
    13.893,
    "If the second is larger by one, there is a pivot in the last column, and there is no solution."
   ],
   [
    20.026,
    "And when the system is consistent, the solutions depend on n minus rank of A parameters."
   ],
   [
    25.924,
    "This is the Rouch\u00e9\u2013Capelli theorem."
   ]
  ]
 },
 "param": {
  "dur": 32.976,
  "marks": {
   "sw": 4.258,
   "red": 8.529,
   "sum": 14.036,
   "fac": 16.81,
   "k1": 21.419,
   "k2": 25.169,
   "else": 29.974
  },
  "cues": [
   [
    0.102,
    "A typical exam question."
   ],
   [
    2.747,
    "Find the rank for every k."
   ],
   [
    4.258,
    "Swap rows one and three, so that the first pivot is simply one."
   ],
   [
    8.529,
    "Row two minus row one."
   ],
   [
    11.003,
    "Row three minus k times row one."
   ],
   [
    14.036,
    "Then add row two to row three."
   ],
   [
    16.81,
    "The last entry is minus, k minus one, times k plus two."
   ],
   [
    21.419,
    "When k is one, two rows vanish: rank one."
   ],
   [
    25.169,
    "When k is minus two, only the last one vanishes: rank two."
   ],
   [
    29.974,
    "For every other k, rank three."
   ]
  ]
 },
 "given": {
  "dur": 34.152,
  "marks": {
   "q": 4.701,
   "add": 12.409,
   "sub": 20.469,
   "a": 28.203,
   "rk": 30.443
  },
  "cues": [
   [
    0.102,
    "Sometimes the map is given on vectors that are not e one and e two."
   ],
   [
    4.701,
    "T of one, one is four, two, and T of one, minus one is two, zero."
   ],
   [
    10.3,
    "Find the matrix."
   ],
   [
    12.409,
    "Add the two lines."
   ],
   [
    14.557,
    "T of two e one is six, two."
   ],
   [
    17.5,
    "So T of e one is three, one."
   ],
   [
    20.469,
    "Subtract them."
   ],
   [
    22.422,
    "T of two e two is two, two."
   ],
   [
    25.221,
    "So T of e two is one, one."
   ],
   [
    28.203,
    "Now write the columns."
   ],
   [
    30.443,
    "The rank is two, so this map is bijective."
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
    1.836,
    "Three equations, five variables."
   ],
   [
    4.961,
    "Both ranks are equal to three."
   ]
  ]
 },
 "lab": {
  "dur": 9.12,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Change k, and watch the box built by the three columns."
   ],
   [
    5.833,
    "Find the two values where the rank drops."
   ]
  ]
 },
 "why_apply": {
  "dur": 29.568,
  "marks": {
   "t1": 3.06,
   "t2": 8.984,
   "t3": 15.872,
   "t4": 23.724
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why is the sum equal to n?"
   ],
   [
    5.742,
    "Each column is free, or has a pivot."
   ],
   [
    8.984,
    "What if the matrix is square, and the kernel is only zero?"
   ],
   [
    13.268,
    "Then the map is bijective."
   ],
   [
    15.872,
    "A basis of the row space: take the reduced rows."
   ],
   [
    19.635,
    "A basis of the column space: take the original columns."
   ],
   [
    23.724,
    "For a parameter, reduce without dividing by it, and then study where each pivot is zero."
   ]
  ]
 },
 "wrap": {
  "dur": 15.288,
  "marks": {
   "w1": 2.148,
   "w2": 6.367,
   "w3": 8.333,
   "w4": 11.784
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "The rank is the number of pivots, for rows and for columns."
   ],
   [
    6.367,
    "The kernel and the rank add up to n."
   ],
   [
    8.333,
    "Equal ranks mean that the system is consistent."
   ],
   [
    11.784,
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
  "dur": 5.544,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter nine, and unit three, are complete."
   ]
  ]
 }
};
