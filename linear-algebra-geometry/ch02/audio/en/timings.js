window.TIMINGS = {
 "intro": {
  "dur": 7.416,
  "marks": {
   "sub": 4.141
  },
  "cues": [
   [
    0.102,
    "Chapter two."
   ],
   [
    1.927,
    "How many solutions?"
   ],
   [
    4.141,
    "The pivots answer before you solve anything."
   ]
  ]
 },
 "three": {
  "dur": 29.016,
  "marks": {
   "one": 3.698,
   "none": 7.826,
   "many": 12.708,
   "never": 22.005
  },
  "cues": [
   [
    0.102,
    "Two lines in the plane can do only three things."
   ],
   [
    3.698,
    "They cross at one point: the system has one solution."
   ],
   [
    7.826,
    "They are parallel and different: no common point, so no solution."
   ],
   [
    12.708,
    "Or both equations draw the same line, and every point of it is a solution."
   ],
   [
    17.904,
    "This is true for every linear system, of any size."
   ],
   [
    22.005,
    "One solution, none, or infinitely many."
   ],
   [
    25.755,
    "Never exactly two, never seven."
   ]
  ]
 },
 "zero": {
  "dur": 31.08,
  "marks": {
   "s1": 6.276,
   "s2": 11.953,
   "s3": 14.714,
   "read": 20.638,
   "imp": 24.857
  },
  "cues": [
   [
    0.102,
    "How do we see that there is no solution, without a picture?"
   ],
   [
    4.01,
    "Reduce this matrix."
   ],
   [
    6.276,
    "Clear the first column."
   ],
   [
    8.516,
    "Row two, minus two times row one."
   ],
   [
    11.953,
    "Row three, minus row one."
   ],
   [
    14.714,
    "Then row three, minus row two."
   ],
   [
    17.773,
    "Read the last line as an equation."
   ],
   [
    20.638,
    "Zero x plus zero y plus zero z equals one."
   ],
   [
    24.857,
    "No numbers can do that."
   ],
   [
    27.201,
    "The system is inconsistent: it has no solution."
   ]
  ]
 },
 "test": {
  "dur": 26.064,
  "marks": {
   "good": 7.396,
   "bad": 13.971,
   "look": 22.812
  },
  "cues": [
   [
    0.102,
    "So the rule is simple."
   ],
   [
    2.318,
    "Reduce the complete matrix to echelon form, and look at the last column."
   ],
   [
    7.396,
    "If every pivot is to the left of the line, the system is consistent: it has at least one solution."
   ],
   [
    13.971,
    "If there is a pivot in the last column, to the right of the line, it is inconsistent."
   ],
   [
    19.492,
    "You do not need the values of the other entries."
   ],
   [
    22.812,
    "The places of the pivots tell the whole story."
   ]
  ]
 },
 "rank": {
  "dur": 35.016,
  "marks": {
   "def": 1.964,
   "bas": 10.651,
   "fre": 13.854,
   "inf": 20.859,
   "bound": 27.148
  },
  "cues": [
   [
    0.102,
    "The number of pivots has a name: the rank, written r."
   ],
   [
    4.18,
    "Here there are three rows, four variables, and two pivots."
   ],
   [
    8.698,
    "The rank is two."
   ],
   [
    10.651,
    "Every pivot gives one basic variable."
   ],
   [
    13.854,
    "The other variables are free: n minus r of them."
   ],
   [
    17.852,
    "Here, four minus two is two."
   ],
   [
    20.859,
    "We say that there are infinity to the two solutions: infinitely many, with two free choices."
   ],
   [
    27.148,
    "A pivot needs its own row and its own column."
   ],
   [
    30.599,
    "So the rank is never larger than m, and never larger than n."
   ]
  ]
 },
 "q1": {
  "dur": 7.008,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Look at the pivots."
   ],
   [
    3.841,
    "How many solutions does this system have?"
   ]
  ]
 },
 "sizes": {
  "dur": 33.84,
  "marks": {
   "less": 4.269,
   "same": 14.583,
   "more": 23.034,
   "rest": 26.953
  },
  "cues": [
   [
    0.102,
    "Compare the number of equations, m, with the number of variables, n."
   ],
   [
    4.269,
    "Fewer equations than variables: there are not enough pivots for every column."
   ],
   [
    9.648,
    "So there is always a free variable, and never exactly one solution."
   ],
   [
    14.583,
    "As many equations as variables: if the rank is n, there is a pivot on every step of the diagonal, and the solution is unique."
   ],
   [
    23.034,
    "More equations than variables: anything can happen."
   ],
   [
    26.953,
    "Extra equations may repeat the others, or contradict them."
   ],
   [
    31.341,
    "Only the pivots can say."
   ]
  ]
 },
 "param": {
  "dur": 37.32,
  "marks": {
   "sys": 2.982,
   "red": 14.401,
   "key": 17.839,
   "ne": 22.37,
   "eq": 30.469
  },
  "cues": [
   [
    0.102,
    "Sometimes a coefficient is a letter."
   ],
   [
    2.982,
    "This system depends on two parameters, k and h."
   ],
   [
    7.383,
    "Each choice gives a different system."
   ],
   [
    10.247,
    "When is it consistent, and how many solutions does it have?"
   ],
   [
    14.401,
    "Row two, minus two times row one."
   ],
   [
    17.839,
    "Now everything depends on this entry: six minus two k."
   ],
   [
    22.37,
    "If k is not three, it is a pivot."
   ],
   [
    25.547,
    "There are two pivots for two variables, so exactly one solution."
   ],
   [
    30.469,
    "If k is three, the entry is zero, and the last row reads: zero equals h minus two."
   ]
  ]
 },
 "tree": {
  "dur": 29.304,
  "marks": {
   "h2": 3.229,
   "hn": 12.305,
   "all": 18.32,
   "warn": 21.003
  },
  "cues": [
   [
    0.102,
    "Now finish the case k equals three."
   ],
   [
    3.229,
    "If h is two, the last row is zero equals zero."
   ],
   [
    7.487,
    "One pivot, two variables: infinity to the one solutions."
   ],
   [
    12.305,
    "If h is not two, it says zero equals something that is not zero: no solution."
   ],
   [
    18.32,
    "This tree is the complete answer."
   ],
   [
    21.003,
    "Notice the order of the questions."
   ],
   [
    23.724,
    "First ask when the pivot is zero."
   ],
   [
    26.576,
    "Only then may you divide by it."
   ]
  ]
 },
 "q2": {
  "dur": 6.6,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Reduce, and find the value of k for which there is no solution."
   ]
  ]
 },
 "homog": {
  "dur": 32.808,
  "marks": {
   "hom": 2.889,
   "zer": 9.805,
   "two": 15.469,
   "lin": 21.589,
   "rule": 27.109
  },
  "cues": [
   [
    0.102,
    "When all the constants are zero, the system is called homogeneous."
   ],
   [
    4.753,
    "It is always consistent, because putting zero everywhere always works."
   ],
   [
    9.805,
    "That is the zero solution."
   ],
   [
    12.279,
    "The real question is: are there others?"
   ],
   [
    15.469,
    "Here are two equations in three variables."
   ],
   [
    18.75,
    "Each one is a plane through the origin."
   ],
   [
    21.589,
    "They meet along a line: z is t, y is two t, x is t."
   ],
   [
    27.109,
    "There are non-zero solutions exactly when the rank is smaller than the number of variables."
   ]
  ]
 },
 "q3": {
  "dur": 4.992,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "Use the rank to count the free variables."
   ]
  ]
 },
 "lab": {
  "dur": 12.312,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Change k and h, and watch the two lines."
   ],
   [
    5.443,
    "Find the value of k that makes them parallel."
   ],
   [
    8.906,
    "Then choose h so that they become the same line."
   ]
  ]
 },
 "why_apply": {
  "dur": 32.784,
  "marks": {
   "t1": 2.943,
   "t2": 10.208,
   "t3": 18.828,
   "t4": 25.924
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why never exactly two solutions?"
   ],
   [
    5.951,
    "Because the whole line through two solutions is made of solutions."
   ],
   [
    10.208,
    "What if a row of zeros appears, the constant included?"
   ],
   [
    14.128,
    "It says zero equals zero."
   ],
   [
    16.745,
    "It changes nothing."
   ],
   [
    18.828,
    "Rank of A, or rank of the complete matrix?"
   ],
   [
    22.435,
    "If they are equal, the system is consistent."
   ],
   [
    25.924,
    "With a parameter, do not divide too early."
   ],
   [
    29.349,
    "First treat the value that makes the pivot zero."
   ]
  ]
 },
 "wrap": {
  "dur": 16.512,
  "marks": {
   "w1": 2.161,
   "w2": 5.716,
   "w3": 8.425,
   "w4": 12.578
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "A pivot in the last column means no solution."
   ],
   [
    5.716,
    "The rank is the number of pivots."
   ],
   [
    8.425,
    "A consistent system has n minus r free variables."
   ],
   [
    12.578,
    "A homogeneous system always has the zero solution."
   ]
  ]
 },
 "final1": {
  "dur": 6.648,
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
    "Look at the pivots first."
   ]
  ]
 },
 "finish": {
  "dur": 4.176,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter two is complete."
   ]
  ]
 }
};
