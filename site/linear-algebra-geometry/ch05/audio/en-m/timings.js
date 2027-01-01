window.TIMINGS = {
 "intro": {
  "dur": 7.272,
  "marks": {
   "sub": 4.518
  },
  "cues": [
   [
    0.102,
    "Chapter five."
   ],
   [
    2.07,
    "Linear independence."
   ],
   [
    4.518,
    "Which vectors do we really need?"
   ]
  ]
 },
 "waste": {
  "dur": 28.248,
  "marks": {
   "third": 6.497,
   "same": 12.031,
   "drop": 17.969,
   "q": 24.388
  },
  "cues": [
   [
    0.102,
    "Three arrows in the plane."
   ],
   [
    2.5,
    "With v one and v two, we already reach every point."
   ],
   [
    6.497,
    "Now add a third one."
   ],
   [
    8.581,
    "But it is exactly the sum of the first two."
   ],
   [
    12.031,
    "Any mix that uses it can be written without it."
   ],
   [
    15.638,
    "The span is the same."
   ],
   [
    17.969,
    "So the third vector is not needed."
   ],
   [
    20.872,
    "We say that the list is linearly dependent."
   ],
   [
    24.388,
    "How can we see this quickly, for any list of vectors?"
   ]
  ]
 },
 "def": {
  "dur": 30.864,
  "marks": {
   "d1": 2.435,
   "one": 9.766,
   "two": 13.464,
   "three": 17.318,
   "d2": 21.706
  },
  "cues": [
   [
    0.102,
    "Here is the definition."
   ],
   [
    2.435,
    "Vectors are linearly independent when none of them is in the span of the others."
   ],
   [
    7.422,
    "No vector is wasted."
   ],
   [
    9.766,
    "One vector is independent if it is not zero."
   ],
   [
    13.464,
    "Two vectors are independent if they are not parallel."
   ],
   [
    17.318,
    "Three vectors are independent if they do not lie in the same plane."
   ],
   [
    21.706,
    "And here is the version we use in computations."
   ],
   [
    25.339,
    "The only combination that gives zero is the one with all the coefficients equal to zero."
   ]
  ]
 },
 "test2": {
  "dur": 33.24,
  "marks": {
   "a": 2.982,
   "a1": 8.047,
   "a2": 13.229,
   "b": 20.729,
   "b1": 22.708,
   "b2": 26.706
  },
  "cues": [
   [
    0.102,
    "Try the definition on two pairs."
   ],
   [
    2.982,
    "First pair."
   ],
   [
    4.909,
    "We look for lambda and mu that give zero."
   ],
   [
    8.047,
    "The two rows say: lambda plus mu is zero, and lambda plus two mu is zero."
   ],
   [
    13.229,
    "Subtract: mu is zero, then lambda is zero."
   ],
   [
    17.083,
    "Nothing else works, so the pair is independent."
   ],
   [
    20.729,
    "Second pair."
   ],
   [
    22.708,
    "Two times the first, minus the second, gives zero."
   ],
   [
    26.706,
    "We found a relation with coefficients that are not zero."
   ],
   [
    30.625,
    "So this pair is dependent."
   ]
  ]
 },
 "q1": {
  "dur": 6.864,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "One of these pairs is linearly dependent."
   ],
   [
    5.26,
    "Which one?"
   ]
  ]
 },
 "pivots": {
  "dur": 36.48,
  "marks": {
   "col": 3.164,
   "red": 11.81,
   "red2": 19.023,
   "two": 21.771,
   "rule": 31.667
  },
  "cues": [
   [
    0.102,
    "For more vectors, use a matrix."
   ],
   [
    3.164,
    "Write the vectors as columns."
   ],
   [
    5.729,
    "The relation that gives zero is a homogeneous system, and the coefficients are its unknowns."
   ],
   [
    11.81,
    "Reduce it."
   ],
   [
    13.62,
    "Row two minus two times row one."
   ],
   [
    16.497,
    "Row three minus row one."
   ],
   [
    19.023,
    "Then row three minus row two."
   ],
   [
    21.771,
    "Two pivots, for three columns."
   ],
   [
    24.622,
    "So there is a free variable, and a relation that is not trivial."
   ],
   [
    29.128,
    "The vectors are dependent."
   ],
   [
    31.667,
    "The rule: k vectors are independent exactly when there are k pivots."
   ]
  ]
 },
 "many": {
  "dur": 23.472,
  "marks": {
   "mat": 4.922,
   "max": 8.268,
   "gen": 15.352,
   "room": 19.818
  },
  "cues": [
   [
    0.102,
    "Three vectors in the plane."
   ],
   [
    2.526,
    "Can they be independent?"
   ],
   [
    4.922,
    "The matrix has two rows and three columns."
   ],
   [
    8.268,
    "A row can hold only one pivot, so there are at most two pivots."
   ],
   [
    12.682,
    "One column is always without."
   ],
   [
    15.352,
    "In general: more than n vectors in R n are always dependent."
   ],
   [
    19.818,
    "There is not enough room for them to be independent."
   ]
  ]
 },
 "q2": {
  "dur": 6.048,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.836,
    "How many vectors of R three can be independent, at most?"
   ]
  ]
 },
 "algo": {
  "dur": 32.28,
  "marks": {
   "col": 4.922,
   "red": 7.096,
   "red2": 10.938,
   "piv": 13.242,
   "back": 16.419,
   "keep": 21.315,
   "warn": 26.393
  },
  "cues": [
   [
    0.102,
    "We are given four vectors."
   ],
   [
    2.708,
    "Which ones should we keep?"
   ],
   [
    4.922,
    "Write them as columns."
   ],
   [
    7.096,
    "Reduce: row two minus row one, row three minus two times row one, and row three minus row two."
   ],
   [
    13.242,
    "The pivots are in columns one and three."
   ],
   [
    16.419,
    "Now go back to the original matrix, and take columns one and three from there."
   ],
   [
    21.315,
    "These two vectors are independent, and they have the same span as all four."
   ],
   [
    26.393,
    "Do not take the columns of the reduced matrix."
   ],
   [
    29.844,
    "They are different vectors."
   ]
  ]
 },
 "mantra": {
  "dur": 35.16,
  "marks": {
   "rel": 4.661,
   "two": 8.125,
   "four": 15.156,
   "chk": 21.536
  },
  "cues": [
   [
    0.102,
    "Why does this work?"
   ],
   [
    2.083,
    "Because row operations change the columns, but they do not change the relations between the columns."
   ],
   [
    8.125,
    "In the reduced matrix, the second column is two times the first."
   ],
   [
    12.63,
    "So it was in the original."
   ],
   [
    15.156,
    "The fourth column is the first, plus two times the third."
   ],
   [
    19.167,
    "Check it in the original."
   ],
   [
    21.536,
    "One plus two is three."
   ],
   [
    23.88,
    "One plus four is five."
   ],
   [
    26.302,
    "Two plus six is eight."
   ],
   [
    28.581,
    "It works."
   ],
   [
    30.312,
    "So the reduced matrix tells you how to write the vectors that you did not keep."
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
    1.836,
    "The matrix A has been reduced."
   ],
   [
    4.688,
    "Which vectors do you keep?"
   ]
  ]
 },
 "lab": {
  "dur": 9.528,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.771,
    "Two vectors lie flat."
   ],
   [
    4.01,
    "Change the height of the third one."
   ],
   [
    6.562,
    "When are the three vectors dependent?"
   ]
  ]
 },
 "why_apply": {
  "dur": 32.976,
  "marks": {
   "t1": 3.06,
   "t2": 10.234,
   "t3": 18.828,
   "t4": 24.961
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    3.06,
    "Why is a list with the zero vector always dependent?"
   ],
   [
    6.94,
    "One times zero is already a relation."
   ],
   [
    10.234,
    "What if no two vectors are parallel?"
   ],
   [
    13.294,
    "It is not enough."
   ],
   [
    15.312,
    "Three vectors in one plane are still dependent."
   ],
   [
    18.828,
    "Original columns, or reduced columns?"
   ],
   [
    22.214,
    "Always keep the original ones."
   ],
   [
    24.961,
    "To show that vectors are independent, count the pivots."
   ],
   [
    28.958,
    "To show that they are dependent, one relation is enough."
   ]
  ]
 },
 "wrap": {
  "dur": 17.616,
  "marks": {
   "w1": 2.148,
   "w2": 6.445,
   "w3": 10.273,
   "w4": 14.076
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.148,
    "Independent means that no vector is in the span of the others."
   ],
   [
    6.445,
    "k vectors are independent when there are k pivots."
   ],
   [
    10.273,
    "More than n vectors in R n are always dependent."
   ],
   [
    14.076,
    "Keep the original columns where the pivots are."
   ]
  ]
 },
 "final1": {
  "dur": 5.16,
  "marks": {},
  "cues": [
   [
    0.102,
    "Chapter practice."
   ],
   [
    2.214,
    "Six questions on independence."
   ]
  ]
 },
 "finish": {
  "dur": 5.664,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.849,
    "Chapter five, and unit two, are complete."
   ]
  ]
 }
};
