window.TIMINGS = {
 "intro": {
  "dur": 7.32,
  "marks": {
   "sub": 4.128
  },
  "cues": [
   [
    0.102,
    "Chapter two."
   ],
   [
    1.953,
    "How many solutions?"
   ],
   [
    4.128,
    "The pivots answer before you solve anything."
   ]
  ]
 },
 "three": {
  "dur": 27.96,
  "marks": {
   "one": 3.581,
   "none": 7.448,
   "many": 11.953,
   "never": 21.003
  },
  "cues": [
   [
    0.102,
    "Two lines in the plane can do only three things."
   ],
   [
    3.581,
    "They cross at one point: the system has one solution."
   ],
   [
    7.448,
    "They are parallel and different: no common point, so no solution."
   ],
   [
    11.953,
    "Or both equations draw the same line, and every point of it is a solution."
   ],
   [
    16.888,
    "This is true for every linear system, of any size."
   ],
   [
    21.003,
    "One solution, none, or infinitely many."
   ],
   [
    24.701,
    "Never exactly two, never seven."
   ]
  ]
 },
 "zero": {
  "dur": 30.912,
  "marks": {
   "s1": 6.562,
   "s2": 11.875,
   "s3": 14.596,
   "read": 20.482,
   "imp": 24.622
  },
  "cues": [
   [
    0.102,
    "How do we see that there is no solution, without a picture?"
   ],
   [
    4.258,
    "Reduce this matrix."
   ],
   [
    6.562,
    "Clear the first column."
   ],
   [
    8.789,
    "Row two, minus two times row one."
   ],
   [
    11.875,
    "Row three, minus row one."
   ],
   [
    14.596,
    "Then row three, minus row two."
   ],
   [
    17.513,
    "Read the last line as an equation."
   ],
   [
    20.482,
    "Zero x plus zero y plus zero z equals one."
   ],
   [
    24.622,
    "No numbers can do that."
   ],
   [
    27.057,
    "The system is inconsistent: it has no solution."
   ]
  ]
 },
 "test": {
  "dur": 25.944,
  "marks": {
   "good": 7.435,
   "bad": 13.724,
   "look": 22.539
  },
  "cues": [
   [
    0.102,
    "So the rule is simple."
   ],
   [
    2.487,
    "Reduce the complete matrix to echelon form, and look at the last column."
   ],
   [
    7.435,
    "If every pivot is to the left of the line, the system is consistent: it has at least one solution."
   ],
   [
    13.724,
    "If there is a pivot in the last column, to the right of the line, it is inconsistent."
   ],
   [
    19.102,
    "You do not need the values of the other entries."
   ],
   [
    22.539,
    "The places of the pivots tell the whole story."
   ]
  ]
 },
 "rank": {
  "dur": 34.176,
  "marks": {
   "def": 1.873,
   "bas": 10.378,
   "fre": 13.672,
   "inf": 20.221,
   "bound": 26.224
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
    8.333,
    "The rank is two."
   ],
   [
    10.378,
    "Every pivot gives one basic variable."
   ],
   [
    13.672,
    "The other variables are free: n minus r of them."
   ],
   [
    17.448,
    "Here, four minus two is two."
   ],
   [
    20.221,
    "We say that there are infinity to the two solutions: infinitely many, with two free choices."
   ],
   [
    26.224,
    "A pivot needs its own row and its own column."
   ],
   [
    29.714,
    "So the rank is never larger than m, and never larger than n."
   ]
  ]
 },
 "q1": {
  "dur": 7.224,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Look at the pivots."
   ],
   [
    3.945,
    "How many solutions does this system have?"
   ]
  ]
 },
 "sizes": {
  "dur": 32.664,
  "marks": {
   "less": 4.126,
   "same": 13.906,
   "more": 21.849,
   "rest": 25.82
  },
  "cues": [
   [
    0.102,
    "Compare the number of equations, m, with the number of variables, n."
   ],
   [
    4.126,
    "Fewer equations than variables: there are not enough pivots for every column."
   ],
   [
    9.036,
    "So there is always a free variable, and never exactly one solution."
   ],
   [
    13.906,
    "As many equations as variables: if the rank is n, there is a pivot on every step of the diagonal, and the solution is unique."
   ],
   [
    21.849,
    "More equations than variables: anything can happen."
   ],
   [
    25.82,
    "Extra equations may repeat the others, or contradict them."
   ],
   [
    30.156,
    "Only the pivots can say."
   ]
  ]
 },
 "param": {
  "dur": 35.784,
  "marks": {
   "sys": 3.164,
   "red": 14.505,
   "key": 17.591,
   "ne": 21.849,
   "eq": 29.688
  },
  "cues": [
   [
    0.102,
    "Sometimes a coefficient is a letter."
   ],
   [
    3.164,
    "This system depends on two parameters, k and h."
   ],
   [
    7.409,
    "Each choice gives a different system."
   ],
   [
    10.3,
    "When is it consistent, and how many solutions does it have?"
   ],
   [
    14.505,
    "Row two, minus two times row one."
   ],
   [
    17.591,
    "Now everything depends on this entry: six minus two k."
   ],
   [
    21.849,
    "If k is not three, it is a pivot."
   ],
   [
    25.078,
    "There are two pivots for two variables, so exactly one solution."
   ],
   [
    29.688,
    "If k is three, the entry is zero, and the last row reads: zero equals h minus two."
   ]
  ]
 },
 "tree": {
  "dur": 28.704,
  "marks": {
   "h2": 3.346,
   "hn": 11.901,
   "all": 17.318,
   "warn": 20.182
  },
  "cues": [
   [
    0.102,
    "Now finish the case k equals three."
   ],
   [
    3.346,
    "If h is two, the last row is zero equals zero."
   ],
   [
    7.305,
    "One pivot, two variables: infinity to the one solutions."
   ],
   [
    11.901,
    "If h is not two, it says zero equals something that is not zero: no solution."
   ],
   [
    17.318,
    "This tree is the complete answer."
   ],
   [
    20.182,
    "Notice the order of the questions."
   ],
   [
    22.969,
    "First ask when the pivot is zero."
   ],
   [
    25.938,
    "Only then may you divide by it."
   ]
  ]
 },
 "q2": {
  "dur": 6.456,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Reduce, and find the value of k for which there is no solution."
   ]
  ]
 },
 "homog": {
  "dur": 31.944,
  "marks": {
   "hom": 2.849,
   "zer": 9.583,
   "two": 15.169,
   "lin": 21.523,
   "rule": 26.315
  },
  "cues": [
   [
    0.102,
    "When all the constants are zero, the system is called homogeneous."
   ],
   [
    4.635,
    "It is always consistent, because putting zero everywhere always works."
   ],
   [
    9.583,
    "That is the zero solution."
   ],
   [
    12.135,
    "The real question is: are there others?"
   ],
   [
    15.169,
    "Here are two equations in three variables."
   ],
   [
    18.516,
    "Each one is a plane through the origin."
   ],
   [
    21.523,
    "They meet along a line: z is t, y is two t, x is t."
   ],
   [
    26.315,
    "There are non-zero solutions exactly when the rank is smaller than the number of variables."
   ]
  ]
 },
 "q3": {
  "dur": 5.136,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "Use the rank to count the free variables."
   ]
  ]
 },
 "lab": {
  "dur": 12.12,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Change k and h, and watch the two lines."
   ],
   [
    5.247,
    "Find the value of k that makes them parallel."
   ],
   [
    8.763,
    "Then choose h so that they become the same line."
   ]
  ]
 },
 "why_apply": {
  "dur": 33.312,
  "marks": {
   "t1": 3.06,
   "t2": 10.182,
   "t3": 19.206,
   "t4": 26.328
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why never exactly two solutions?"
   ],
   [
    6.029,
    "Because the whole line through two solutions is made of solutions."
   ],
   [
    10.182,
    "What if a row of zeros appears, the constant included?"
   ],
   [
    14.258,
    "It says zero equals zero."
   ],
   [
    17.031,
    "It changes nothing."
   ],
   [
    19.206,
    "Rank of A, or rank of the complete matrix?"
   ],
   [
    22.852,
    "If they are equal, the system is consistent."
   ],
   [
    26.328,
    "With a parameter, do not divide too early."
   ],
   [
    29.74,
    "First treat the value that makes the pivot zero."
   ]
  ]
 },
 "wrap": {
  "dur": 16.584,
  "marks": {
   "w1": 2.148,
   "w2": 5.612,
   "w3": 8.451,
   "w4": 12.474
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "A pivot in the last column means no solution."
   ],
   [
    5.612,
    "The rank is the number of pivots."
   ],
   [
    8.451,
    "A consistent system has n minus r free variables."
   ],
   [
    12.474,
    "A homogeneous system always has the zero solution."
   ]
  ]
 },
 "final1": {
  "dur": 6.72,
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
    "Look at the pivots first."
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
    "Chapter two is complete."
   ]
  ]
 }
};
