window.TIMINGS = {
 "intro": {
  "dur": 10.632,
  "marks": {
   "sub": 4.779
  },
  "cues": [
   [
    0.102,
    "Chapter one."
   ],
   [
    1.836,
    "Linear systems and row reduction."
   ],
   [
    4.779,
    "One simple routine that solves any system of linear equations, however large."
   ]
  ]
 },
 "cafe": {
  "dur": 40.776,
  "marks": {
   "r1": 4.115,
   "r2": 8.385,
   "e1": 17.773,
   "l1": 22.07,
   "e2": 24.857,
   "l2": 28.633,
   "hit": 35.026
  },
  "cues": [
   [
    0.102,
    "Two friends stop at a caf\u00e9."
   ],
   [
    2.656,
    "The first pays eight euros for two coffees and one cake."
   ],
   [
    6.849,
    "The second pays nine euros for one coffee and three cakes."
   ],
   [
    11.224,
    "What does each thing cost?"
   ],
   [
    13.581,
    "Call the price of a coffee x, and the price of a cake y."
   ],
   [
    17.773,
    "The first receipt says: two x plus y equals eight."
   ],
   [
    22.07,
    "On the plane, that is a line."
   ],
   [
    24.857,
    "The second says: x plus three y equals nine."
   ],
   [
    28.633,
    "Another line."
   ],
   [
    30.469,
    "A solution must satisfy both equations at once, so it sits where the lines cross."
   ],
   [
    36.536,
    "A coffee costs three euros, and a cake costs two."
   ]
  ]
 },
 "moves": {
  "dur": 30.192,
  "marks": {
   "eq": 8.893,
   "m1": 13.164,
   "m2": 15.469,
   "m3": 19.297,
   "undo": 23.294
  },
  "cues": [
   [
    0.102,
    "Solving a system means replacing it, step by step, with a simpler one that has exactly the same solutions."
   ],
   [
    7.539,
    "We say the two systems are equivalent."
   ],
   [
    10.547,
    "Three moves are always safe."
   ],
   [
    13.164,
    "Swap two equations."
   ],
   [
    15.469,
    "Multiply an equation by a number that is not zero."
   ],
   [
    19.297,
    "Add to one equation a multiple of another."
   ],
   [
    22.409,
    "Each move can be undone by a move of the same kind."
   ],
   [
    26.172,
    "That is why no solution is lost, and none is added."
   ]
  ]
 },
 "turn": {
  "dur": 34.056,
  "marks": {
   "go1": 7.005,
   "flat": 12.956,
   "go2": 21.966,
   "x3": 26.042
  },
  "cues": [
   [
    0.102,
    "Here is what the third move looks like."
   ],
   [
    2.93,
    "From the second equation, subtract half of the first."
   ],
   [
    7.005,
    "The second line turns, but it turns around the crossing point."
   ],
   [
    11.419,
    "When x has disappeared, the line is horizontal."
   ],
   [
    15.195,
    "It simply says: y equals two."
   ],
   [
    18.464,
    "Now subtract this new equation from the first."
   ],
   [
    21.966,
    "The first line turns too, until only x is left."
   ],
   [
    26.042,
    "Two x equals six, so x equals three."
   ],
   [
    29.779,
    "The lines moved."
   ],
   [
    31.719,
    "The solution never did."
   ]
  ]
 },
 "q1": {
  "dur": 6.192,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "One of these moves is not safe."
   ],
   [
    4.557,
    "Which one?"
   ]
  ]
 },
 "matrix": {
  "dur": 32.568,
  "marks": {
   "sys": 3.008,
   "drop": 8.906,
   "coef": 12.682,
   "aug": 15.195,
   "size": 20.82,
   "rows": 31.12
  },
  "cues": [
   [
    0.102,
    "Now a system with three equations."
   ],
   [
    3.008,
    "Look closely: the letters x, y and z only tell you which column you are in."
   ],
   [
    8.906,
    "So drop them, and keep each number in its place."
   ],
   [
    12.682,
    "The coefficients form a matrix, called A."
   ],
   [
    15.195,
    "Write the constants after a vertical line, and you get the complete matrix of the system."
   ],
   [
    20.82,
    "A matrix with m rows and n columns is called an m by n matrix."
   ],
   [
    25.833,
    "Rows first, always."
   ],
   [
    28.385,
    "From now on, moves on equations become moves on rows."
   ]
  ]
 },
 "reduce": {
  "dur": 35.256,
  "marks": {
   "p1": 4.635,
   "s1": 6.393,
   "s2": 12.083,
   "p2": 22.422,
   "s3": 24.727,
   "p3": 28.06,
   "stair": 33.411
  },
  "cues": [
   [
    0.102,
    "The plan is to make zeros under the first entry."
   ],
   [
    3.672,
    "That entry is our first pivot."
   ],
   [
    6.393,
    "Row two, minus two times row one."
   ],
   [
    9.831,
    "The two becomes zero."
   ],
   [
    12.083,
    "Row three, minus row one."
   ],
   [
    14.844,
    "The first column is clean."
   ],
   [
    17.331,
    "Now leave the first row alone, and repeat the same idea on the rows below it."
   ],
   [
    22.422,
    "Here is the second pivot."
   ],
   [
    24.727,
    "Row three, plus two times row two."
   ],
   [
    28.06,
    "The last row has its own pivot."
   ],
   [
    30.82,
    "Look at the shape."
   ],
   [
    32.656,
    "The numbers form a staircase."
   ]
  ]
 },
 "back": {
  "dur": 37.656,
  "marks": {
   "b1": 4.779,
   "b2": 10.938,
   "b3": 17.318,
   "chk": 23.542
  },
  "cues": [
   [
    0.102,
    "Turn the matrix back into equations, and read them from the bottom up."
   ],
   [
    4.779,
    "The last one says: minus z equals minus three."
   ],
   [
    8.88,
    "So z is three."
   ],
   [
    10.938,
    "The one above says: y minus z equals minus one."
   ],
   [
    15.221,
    "So y is two."
   ],
   [
    17.318,
    "And the first says: x plus y plus z equals six."
   ],
   [
    21.458,
    "So x is one."
   ],
   [
    23.542,
    "Always check in the original system."
   ],
   [
    26.419,
    "One plus two plus three is six."
   ],
   [
    29.492,
    "Two plus six plus three is eleven."
   ],
   [
    32.487,
    "And one minus two plus six is five."
   ],
   [
    35.716,
    "All three hold."
   ]
  ]
 },
 "echelon": {
  "dur": 34.008,
  "marks": {
   "ech": 3.594,
   "c1": 6.641,
   "c2": 9.779,
   "piv": 16.289,
   "c3": 20.221,
   "c4": 22.266
  },
  "cues": [
   [
    0.102,
    "The staircase shape has a name."
   ],
   [
    2.669,
    "A matrix is in echelon form when two things are true."
   ],
   [
    6.641,
    "Rows made only of zeros are at the bottom."
   ],
   [
    9.779,
    "And the first non-zero entry of every row is strictly to the right of the one above it."
   ],
   [
    15.169,
    "That entry is called the pivot of the row."
   ],
   [
    18.06,
    "We can ask for more."
   ],
   [
    20.221,
    "If every pivot is equal to one, and all the other entries in a pivot column are zero, above as well as below, then the matrix is in reduced echelon form."
   ],
   [
    30.247,
    "From there, you can read the solution at a glance."
   ]
  ]
 },
 "q2": {
  "dur": 7.704,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Only one of these four matrices is in reduced echelon form."
   ],
   [
    6.133,
    "Click it."
   ]
  ]
 },
 "recipe": {
  "dur": 35.736,
  "marks": {
   "g1": 7.435,
   "g2": 15.612,
   "g3": 20.495,
   "g4": 27.083
  },
  "cues": [
   [
    0.102,
    "Here is the whole method, called Gauss row reduction."
   ],
   [
    3.906,
    "We try it on a matrix that starts with a zero."
   ],
   [
    7.435,
    "Step one."
   ],
   [
    9.141,
    "Find the first column that is not all zeros, and swap rows to bring a non-zero entry to the top."
   ],
   [
    15.612,
    "Step two."
   ],
   [
    17.409,
    "Use that pivot to make zeros below it."
   ],
   [
    20.495,
    "Step three."
   ],
   [
    22.253,
    "Cover the pivot row, and repeat on the smaller matrix that remains."
   ],
   [
    27.083,
    "Step four."
   ],
   [
    28.906,
    "In echelon form, solve from the bottom up, or go on clearing above the pivots until the form is reduced."
   ]
  ]
 },
 "free": {
  "dur": 36.312,
  "marks": {
   "sys": 3.802,
   "piv": 6.901,
   "bas": 10.612,
   "fre": 15.43,
   "sol": 21.224,
   "line": 29.609
  },
  "cues": [
   [
    0.102,
    "What happens when there are fewer pivots than variables?"
   ],
   [
    3.802,
    "Take two equations in three unknowns."
   ],
   [
    6.901,
    "The pivots are in the columns of x and y."
   ],
   [
    10.078,
    "Those are the basic variables."
   ],
   [
    12.76,
    "The column of z has no pivot, so z is a free variable."
   ],
   [
    17.266,
    "We may choose its value, and we call that choice t."
   ],
   [
    21.224,
    "Then y equals one minus t, and x equals two plus three t."
   ],
   [
    26.432,
    "Every value of t gives one solution."
   ],
   [
    29.609,
    "Together, they draw a line in space."
   ],
   [
    32.826,
    "This system has infinitely many solutions."
   ]
  ]
 },
 "q3": {
  "dur": 4.584,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Do one row operation yourself."
   ]
  ]
 },
 "lab": {
  "dur": 11.16,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Move the slider to add k times the first equation to the second, and watch the second line."
   ],
   [
    7.8,
    "Which value of k makes x disappear?"
   ]
  ]
 },
 "why_apply": {
  "dur": 33.144,
  "marks": {
   "t1": 2.943,
   "t2": 11.55,
   "t3": 18.242,
   "t4": 26.042
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why must the multiplier be different from zero?"
   ],
   [
    6.25,
    "Because multiplying by zero erases an equation, and that cannot be undone."
   ],
   [
    11.55,
    "What if a row becomes all zeros?"
   ],
   [
    14.401,
    "Then that equation repeated what the others already said."
   ],
   [
    18.242,
    "Echelon form, or reduced echelon form?"
   ],
   [
    21.706,
    "Both solve the system, but only the reduced form is unique."
   ],
   [
    26.042,
    "And in which direction do you work?"
   ],
   [
    28.737,
    "Make zeros from left to right, then solve from bottom to top."
   ]
  ]
 },
 "wrap": {
  "dur": 22.656,
  "marks": {
   "w1": 2.161,
   "w2": 5.716,
   "w3": 8.958,
   "w4": 14.115
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "Row operations never change the solutions."
   ],
   [
    5.716,
    "The complete matrix holds the whole system."
   ],
   [
    8.958,
    "Pivots form a staircase, and their columns belong to the basic variables."
   ],
   [
    14.115,
    "Columns without a pivot belong to free variables."
   ],
   [
    17.76,
    "When solutions exist, each free variable is one free choice."
   ]
  ]
 },
 "final1": {
  "dur": 6.192,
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
    4.336,
    "Take your time."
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
    "You have finished chapter one."
   ]
  ]
 }
};
