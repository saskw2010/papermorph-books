window.TIMINGS = {
 "intro": {
  "dur": 9.048,
  "marks": {
   "sub": 4.258
  },
  "cues": [
   [
    0.102,
    "Chapter thirteen."
   ],
   [
    2.122,
    "Using determinants."
   ],
   [
    4.258,
    "Areas, volumes, systems and rank, from one number."
   ]
  ]
 },
 "area": {
  "dur": 30.768,
  "marks": {
   "par": 2.63,
   "th": 5.013,
   "sl": 10.247,
   "re": 22.526,
   "tri": 26.042
  },
  "cues": [
   [
    0.102,
    "Take two vectors of the plane."
   ],
   [
    2.63,
    "They build a parallelogram."
   ],
   [
    5.013,
    "Its area is the absolute value of the determinant."
   ],
   [
    8.906,
    "Why?"
   ],
   [
    10.247,
    "Slide the top side along itself, until the figure is a rectangle."
   ],
   [
    15.065,
    "Sliding is adding a multiple of one vector to the other."
   ],
   [
    18.971,
    "So neither the area nor the determinant changes."
   ],
   [
    22.526,
    "For a rectangle, both are base times height."
   ],
   [
    26.042,
    "Cut the parallelogram in two: a triangle has half of this area."
   ]
  ]
 },
 "sign": {
  "dur": 22.536,
  "marks": {
   "pos": 1.784,
   "neg": 7.995,
   "sw": 10.664,
   "zero": 14.336
  },
  "cues": [
   [
    0.102,
    "And the sign?"
   ],
   [
    1.784,
    "If you turn from the first vector to the second one anticlockwise, the determinant is positive."
   ],
   [
    7.995,
    "Clockwise, it is negative."
   ],
   [
    10.664,
    "That is why swapping two columns changes the sign."
   ],
   [
    14.336,
    "And if the two vectors are on the same line, the figure is flat."
   ],
   [
    18.776,
    "The area is zero, and so is the determinant."
   ]
  ]
 },
 "volume": {
  "dur": 26.304,
  "marks": {
   "v": 4.675,
   "flat": 9.622,
   "tet": 15.404,
   "six": 20.234
  },
  "cues": [
   [
    0.102,
    "In space, three vectors build a box: a parallelepiped."
   ],
   [
    4.675,
    "Its volume is the absolute value of the determinant of the three columns."
   ],
   [
    9.622,
    "If the three vectors lie in one plane, the box is flat, and the determinant is zero."
   ],
   [
    15.404,
    "Inside the box there is a tetrahedron, with the same three edges."
   ],
   [
    20.234,
    "Six of them fill the box."
   ],
   [
    22.773,
    "So its volume is one sixth of the determinant."
   ]
  ]
 },
 "q1": {
  "dur": 4.44,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Find the area of the triangle."
   ]
  ]
 },
 "binet": {
  "dur": 31.704,
  "marks": {
   "a": 5.26,
   "b": 11.159,
   "ab": 16.406,
   "th": 20.729,
   "no": 27.122
  },
  "cues": [
   [
    0.102,
    "A matrix stretches areas."
   ],
   [
    2.721,
    "The determinant is the factor."
   ],
   [
    5.26,
    "B multiplies every area by its determinant."
   ],
   [
    8.893,
    "Here, by two."
   ],
   [
    11.159,
    "Then A multiplies by its determinant."
   ],
   [
    14.219,
    "Here, by three."
   ],
   [
    16.406,
    "Together: two times three."
   ],
   [
    19.18,
    "Six."
   ],
   [
    20.729,
    "So the determinant of a product is the product of the determinants."
   ],
   [
    24.896,
    "This is Binet's theorem."
   ],
   [
    27.122,
    "It is a wonderful rule, because sums do not behave like this at all."
   ]
  ]
 },
 "after": {
  "dur": 28.176,
  "marks": {
   "i": 2.617,
   "p": 11.25,
   "c": 15.807,
   "w": 20.846
  },
  "cues": [
   [
    0.102,
    "Three quick consequences."
   ],
   [
    2.617,
    "The inverse: determinant of A, times determinant of the inverse, is one."
   ],
   [
    8.164,
    "So the inverse has one over the determinant."
   ],
   [
    11.25,
    "Powers: the determinant of A cubed is the cube of the determinant."
   ],
   [
    15.807,
    "And A B and B A are different matrices, but they have the same determinant."
   ],
   [
    20.846,
    "Be careful with the number in front: two A is not a product of two numbers."
   ],
   [
    25.938,
    "It gives two to the n."
   ]
  ]
 },
 "q2": {
  "dur": 4.872,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the rules, one after the other."
   ]
  ]
 },
 "adj": {
  "dur": 30.48,
  "marks": {
   "c": 3.646,
   "t": 7.5,
   "d": 9.648,
   "two": 11.992,
   "why": 16.693
  },
  "cues": [
   [
    0.102,
    "Determinants also give a formula for the inverse."
   ],
   [
    3.646,
    "Compute all the cofactors, and put them in a table."
   ],
   [
    7.5,
    "Transpose the table."
   ],
   [
    9.648,
    "Divide by the determinant."
   ],
   [
    11.992,
    "For a two by two matrix, this is exactly the formula you know."
   ],
   [
    16.693,
    "Why does it work?"
   ],
   [
    18.581,
    "Row one of A times the first column of the result is an expansion of the determinant."
   ],
   [
    23.841,
    "Row one times another column is the expansion of a matrix with two equal rows, so it is zero."
   ]
  ]
 },
 "cramer": {
  "dur": 30.96,
  "marks": {
   "d": 3.945,
   "x": 8.698,
   "x2": 12.812,
   "y": 17.357,
   "y2": 21.458,
   "when": 26.003
  },
  "cues": [
   [
    0.102,
    "Cramer's rule gives the unknowns of a system directly."
   ],
   [
    3.945,
    "First, the determinant of A."
   ],
   [
    6.693,
    "Here, ten."
   ],
   [
    8.698,
    "For x, replace the first column by the constants."
   ],
   [
    12.812,
    "Twenty, divided by ten."
   ],
   [
    15.521,
    "x is two."
   ],
   [
    17.357,
    "For y, replace the second column by the constants."
   ],
   [
    21.458,
    "Thirty, divided by ten."
   ],
   [
    24.193,
    "y is three."
   ],
   [
    26.003,
    "The rule works only if A is square, and its determinant is not zero."
   ]
  ]
 },
 "q3": {
  "dur": 6.072,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Find only x."
   ],
   [
    3.945,
    "You do not need y."
   ]
  ]
 },
 "rank": {
  "dur": 33.408,
  "marks": {
   "sub": 5.091,
   "two": 11.484,
   "big": 18.529,
   "zero": 23.529,
   "good": 29.284
  },
  "cues": [
   [
    0.102,
    "Determinants find the rank too, even for matrices that are not square."
   ],
   [
    5.091,
    "Choose some rows, and the same number of columns."
   ],
   [
    8.789,
    "You get a small square matrix."
   ],
   [
    11.484,
    "If its determinant is not zero, the rank is at least its size."
   ],
   [
    16.107,
    "Here, at least two."
   ],
   [
    18.529,
    "Now add one more row and one more column, in all possible ways."
   ],
   [
    23.529,
    "If all these larger determinants are zero, stop."
   ],
   [
    27.331,
    "The rank is two."
   ],
   [
    29.284,
    "You only need to try the matrices that contain the first one."
   ]
  ]
 },
 "lab": {
  "dur": 7.752,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Move the two vectors."
   ],
   [
    3.919,
    "Find a figure with area six, then a flat one."
   ]
  ]
 },
 "why_apply": {
  "dur": 27.432,
  "marks": {
   "t1": 2.943,
   "t2": 9.245,
   "t3": 15.885,
   "t4": 21.354
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why is the determinant of the inverse one over the determinant?"
   ],
   [
    6.745,
    "Use Binet with the identity."
   ],
   [
    9.245,
    "What if the determinant is zero?"
   ],
   [
    11.797,
    "Then Cramer's rule says nothing: use row reduction."
   ],
   [
    15.885,
    "A parallelogram or a triangle?"
   ],
   [
    18.672,
    "The triangle has half the area."
   ],
   [
    21.354,
    "For the area of a triangle with any corners, subtract one corner from the others first."
   ]
  ]
 },
 "wrap": {
  "dur": 17.448,
  "marks": {
   "w1": 2.161,
   "w2": 6.289,
   "w3": 10.286,
   "w4": 13.333
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "The determinant measures area and volume, with a sign."
   ],
   [
    6.289,
    "The determinant of a product is the product of the determinants."
   ],
   [
    10.286,
    "Cramer: replace a column by b."
   ],
   [
    13.333,
    "The rank is the size of the largest minor that is not zero."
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
    "Six questions on using determinants."
   ]
  ]
 },
 "finish": {
  "dur": 5.856,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter thirteen, and unit four, are complete."
   ]
  ]
 }
};
