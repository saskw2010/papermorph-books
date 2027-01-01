window.TIMINGS = {
 "intro": {
  "dur": 10.632,
  "marks": {
   "sub": 5.052
  },
  "cues": [
   [
    0.102,
    "Chapter one."
   ],
   [
    1.953,
    "Linear systems and row reduction."
   ],
   [
    5.052,
    "One simple routine that solves any system of linear equations, however large."
   ]
  ]
 },
 "cafe": {
  "dur": 39.192,
  "marks": {
   "r1": 4.284,
   "r2": 8.385,
   "e1": 17.565,
   "l1": 21.615,
   "e2": 24.297,
   "l2": 27.917,
   "hit": 33.75
  },
  "cues": [
   [
    0.102,
    "Two friends stop at a caf\u00e9."
   ],
   [
    2.839,
    "The first pays eight euros for two coffees and one cake."
   ],
   [
    6.849,
    "The second pays nine euros for one coffee and three cakes."
   ],
   [
    11.016,
    "What does each thing cost?"
   ],
   [
    13.425,
    "Call the price of a coffee x, and the price of a cake y."
   ],
   [
    17.565,
    "The first receipt says: two x plus y equals eight."
   ],
   [
    21.615,
    "On the plane, that is a line."
   ],
   [
    24.297,
    "The second says: x plus three y equals nine."
   ],
   [
    27.917,
    "Another line."
   ],
   [
    29.688,
    "A solution must satisfy both equations at once, so it sits where the lines cross."
   ],
   [
    35.182,
    "A coffee costs three euros, and a cake costs two."
   ]
  ]
 },
 "moves": {
  "dur": 30.312,
  "marks": {
   "eq": 8.737,
   "m1": 12.982,
   "m2": 15.3,
   "m3": 19.245,
   "undo": 23.503
  },
  "cues": [
   [
    0.102,
    "Solving a system means replacing it, step by step, with a simpler one that has exactly the same solutions."
   ],
   [
    7.122,
    "We say the two systems are equivalent."
   ],
   [
    10.339,
    "Three moves are always safe."
   ],
   [
    12.982,
    "Swap two equations."
   ],
   [
    15.3,
    "Multiply an equation by a number that is not zero."
   ],
   [
    19.245,
    "Add to one equation a multiple of another."
   ],
   [
    22.552,
    "Each move can be undone by a move of the same kind."
   ],
   [
    26.497,
    "That is why no solution is lost, and none is added."
   ]
  ]
 },
 "turn": {
  "dur": 33.36,
  "marks": {
   "go1": 6.927,
   "flat": 12.5,
   "go2": 21.484,
   "x3": 25.404
  },
  "cues": [
   [
    0.102,
    "Here is what the third move looks like."
   ],
   [
    3.008,
    "From the second equation, subtract half of the first."
   ],
   [
    6.927,
    "The second line turns, but it turns around the crossing point."
   ],
   [
    11.055,
    "When x has disappeared, the line is horizontal."
   ],
   [
    14.844,
    "It simply says: y equals two."
   ],
   [
    18.008,
    "Now subtract this new equation from the first."
   ],
   [
    21.484,
    "The first line turns too, until only x is left."
   ],
   [
    25.404,
    "Two x equals six, so x equals three."
   ],
   [
    28.997,
    "The lines moved."
   ],
   [
    30.964,
    "The solution never did."
   ]
  ]
 },
 "q1": {
  "dur": 6.312,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "One of these moves is not safe."
   ],
   [
    4.701,
    "Which one?"
   ]
  ]
 },
 "matrix": {
  "dur": 31.176,
  "marks": {
   "sys": 3.06,
   "drop": 8.268,
   "coef": 11.875,
   "aug": 14.297,
   "size": 19.818,
   "rows": 29.805
  },
  "cues": [
   [
    0.102,
    "Now a system with three equations."
   ],
   [
    3.06,
    "Look closely: the letters x, y and z only tell you which column you are in."
   ],
   [
    8.268,
    "So drop them, and keep each number in its place."
   ],
   [
    11.875,
    "The coefficients form a matrix, called A."
   ],
   [
    14.297,
    "Write the constants after a vertical line, and you get the complete matrix of the system."
   ],
   [
    19.818,
    "A matrix with m rows and n columns is called an m by n matrix."
   ],
   [
    24.492,
    "Rows first, always."
   ],
   [
    27.044,
    "From now on, moves on equations become moves on rows."
   ]
  ]
 },
 "reduce": {
  "dur": 35.064,
  "marks": {
   "p1": 4.818,
   "s1": 6.51,
   "s2": 11.875,
   "p2": 22.083,
   "s3": 24.518,
   "p3": 27.669,
   "stair": 33.294
  },
  "cues": [
   [
    0.102,
    "The plan is to make zeros under the first entry."
   ],
   [
    3.776,
    "That entry is our first pivot."
   ],
   [
    6.51,
    "Row two, minus two times row one."
   ],
   [
    9.596,
    "The two becomes zero."
   ],
   [
    11.875,
    "Row three, minus row one."
   ],
   [
    14.596,
    "The first column is clean."
   ],
   [
    17.044,
    "Now leave the first row alone, and repeat the same idea on the rows below it."
   ],
   [
    22.083,
    "Here is the second pivot."
   ],
   [
    24.518,
    "Row three, plus two times row two."
   ],
   [
    27.669,
    "The last row has its own pivot."
   ],
   [
    30.443,
    "Look at the shape."
   ],
   [
    32.448,
    "The numbers form a staircase."
   ]
  ]
 },
 "back": {
  "dur": 37.44,
  "marks": {
   "b1": 4.818,
   "b2": 11.055,
   "b3": 17.148,
   "chk": 23.268
  },
  "cues": [
   [
    0.102,
    "Turn the matrix back into equations, and read them from the bottom up."
   ],
   [
    4.818,
    "The last one says: minus z equals minus three."
   ],
   [
    8.828,
    "So z is three."
   ],
   [
    11.055,
    "The one above says: y minus z equals minus one."
   ],
   [
    15.104,
    "So y is two."
   ],
   [
    17.148,
    "And the first says: x plus y plus z equals six."
   ],
   [
    21.146,
    "So x is one."
   ],
   [
    23.268,
    "Always check in the original system."
   ],
   [
    26.263,
    "One plus two plus three is six."
   ],
   [
    29.219,
    "Two plus six plus three is eleven."
   ],
   [
    32.266,
    "And one minus two plus six is five."
   ],
   [
    35.417,
    "All three hold."
   ]
  ]
 },
 "echelon": {
  "dur": 33.624,
  "marks": {
   "ech": 3.737,
   "c1": 6.654,
   "c2": 9.922,
   "piv": 16.458,
   "c3": 20.534,
   "c4": 22.526
  },
  "cues": [
   [
    0.102,
    "The staircase shape has a name."
   ],
   [
    2.8,
    "A matrix is in echelon form when two things are true."
   ],
   [
    6.654,
    "Rows made only of zeros are at the bottom."
   ],
   [
    9.922,
    "And the first non-zero entry of every row is strictly to the right of the one above it."
   ],
   [
    15.182,
    "That entry is called the pivot of the row."
   ],
   [
    18.346,
    "We can ask for more."
   ],
   [
    20.534,
    "If every pivot is equal to one, and all the other entries in a pivot column are zero, above as well as below, then the matrix is in reduced echelon form."
   ],
   [
    29.922,
    "From there, you can read the solution at a glance."
   ]
  ]
 },
 "q2": {
  "dur": 7.728,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Only one of these four matrices is in reduced echelon form."
   ],
   [
    6.146,
    "Click it."
   ]
  ]
 },
 "recipe": {
  "dur": 35.328,
  "marks": {
   "g1": 7.305,
   "g2": 15.234,
   "g3": 20.13,
   "g4": 26.68
  },
  "cues": [
   [
    0.102,
    "Here is the whole method, called Gauss row reduction."
   ],
   [
    3.789,
    "We try it on a matrix that starts with a zero."
   ],
   [
    7.305,
    "Step one."
   ],
   [
    9.089,
    "Find the first column that is not all zeros, and swap rows to bring a non-zero entry to the top."
   ],
   [
    15.234,
    "Step two."
   ],
   [
    16.992,
    "Use that pivot to make zeros below it."
   ],
   [
    20.13,
    "Step three."
   ],
   [
    21.992,
    "Cover the pivot row, and repeat on the smaller matrix that remains."
   ],
   [
    26.68,
    "Step four."
   ],
   [
    28.568,
    "In echelon form, solve from the bottom up, or go on clearing above the pivots until the form is reduced."
   ]
  ]
 },
 "free": {
  "dur": 35.448,
  "marks": {
   "sys": 3.906,
   "piv": 6.901,
   "bas": 10.794,
   "fre": 15.456,
   "sol": 21.042,
   "line": 28.893
  },
  "cues": [
   [
    0.102,
    "What happens when there are fewer pivots than variables?"
   ],
   [
    3.906,
    "Take two equations in three unknowns."
   ],
   [
    6.901,
    "The pivots are in the columns of x and y."
   ],
   [
    10.143,
    "Those are the basic variables."
   ],
   [
    12.904,
    "The column of z has no pivot, so z is a free variable."
   ],
   [
    17.214,
    "We may choose its value, and we call that choice t."
   ],
   [
    21.042,
    "Then y equals one minus t, and x equals two plus three t."
   ],
   [
    25.664,
    "Every value of t gives one solution."
   ],
   [
    28.893,
    "Together, they draw a line in space."
   ],
   [
    31.94,
    "This system has infinitely many solutions."
   ]
  ]
 },
 "q3": {
  "dur": 4.872,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Do one row operation yourself."
   ]
  ]
 },
 "lab": {
  "dur": 10.824,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Move the slider to add k times the first equation to the second, and watch the second line."
   ],
   [
    7.487,
    "Which value of k makes x disappear?"
   ]
  ]
 },
 "why_apply": {
  "dur": 33.672,
  "marks": {
   "t1": 3.06,
   "t2": 11.836,
   "t3": 18.62,
   "t4": 26.615
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why must the multiplier be different from zero?"
   ],
   [
    6.615,
    "Because multiplying by zero erases an equation, and that cannot be undone."
   ],
   [
    11.836,
    "What if a row becomes all zeros?"
   ],
   [
    14.648,
    "Then that equation repeated what the others already said."
   ],
   [
    18.62,
    "Echelon form, or reduced echelon form?"
   ],
   [
    22.214,
    "Both solve the system, but only the reduced form is unique."
   ],
   [
    26.615,
    "And in which direction do you work?"
   ],
   [
    29.297,
    "Make zeros from left to right, then solve from bottom to top."
   ]
  ]
 },
 "wrap": {
  "dur": 22.248,
  "marks": {
   "w1": 2.148,
   "w2": 5.56,
   "w3": 8.88,
   "w4": 13.893
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "Row operations never change the solutions."
   ],
   [
    5.56,
    "The complete matrix holds the whole system."
   ],
   [
    8.88,
    "Pivots form a staircase, and their columns belong to the basic variables."
   ],
   [
    13.893,
    "Columns without a pivot belong to free variables."
   ],
   [
    17.682,
    "When solutions exist, each free variable is one free choice."
   ]
  ]
 },
 "final1": {
  "dur": 6.12,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions."
   ],
   [
    4.297,
    "Take your time."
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
    1.849,
    "You have finished chapter one."
   ]
  ]
 }
};
