window.TIMINGS = {
 "intro": {
  "dur": 6.984,
  "marks": {
   "sub": 4.323
  },
  "cues": [
   [
    0.102,
    "Chapter five."
   ],
   [
    2.044,
    "Linear independence."
   ],
   [
    4.323,
    "Which vectors do we really need?"
   ]
  ]
 },
 "waste": {
  "dur": 27.552,
  "marks": {
   "third": 6.589,
   "same": 12.018,
   "drop": 17.539,
   "q": 23.529
  },
  "cues": [
   [
    0.102,
    "Three arrows in the plane."
   ],
   [
    2.344,
    "With v one and v two, we already reach every point."
   ],
   [
    6.589,
    "Now add a third one."
   ],
   [
    8.828,
    "But it is exactly the sum of the first two."
   ],
   [
    12.018,
    "Any mix that uses it can be written without it."
   ],
   [
    15.326,
    "The span is the same."
   ],
   [
    17.539,
    "So the third vector is not needed."
   ],
   [
    20.234,
    "We say that the list is linearly dependent."
   ],
   [
    23.529,
    "How can we see this quickly, for any list of vectors?"
   ]
  ]
 },
 "def": {
  "dur": 30.36,
  "marks": {
   "d1": 2.305,
   "one": 9.531,
   "two": 13.073,
   "three": 16.745,
   "d2": 21.172
  },
  "cues": [
   [
    0.102,
    "Here is the definition."
   ],
   [
    2.305,
    "Vectors are linearly independent when none of them is in the span of the others."
   ],
   [
    7.318,
    "No vector is wasted."
   ],
   [
    9.531,
    "One vector is independent if it is not zero."
   ],
   [
    13.073,
    "Two vectors are independent if they are not parallel."
   ],
   [
    16.745,
    "Three vectors are independent if they do not lie in the same plane."
   ],
   [
    21.172,
    "And here is the version we use in computations."
   ],
   [
    24.688,
    "The only combination that gives zero is the one with all the coefficients equal to zero."
   ]
  ]
 },
 "test2": {
  "dur": 33.84,
  "marks": {
   "a": 3.021,
   "a1": 7.943,
   "a2": 13.659,
   "b": 21.432,
   "b1": 23.281,
   "b2": 27.5
  },
  "cues": [
   [
    0.102,
    "Try the definition on two pairs."
   ],
   [
    3.021,
    "First pair."
   ],
   [
    4.805,
    "We look for lambda and mu that give zero."
   ],
   [
    7.943,
    "The two rows say: lambda plus mu is zero, and lambda plus two mu is zero."
   ],
   [
    13.659,
    "Subtract: mu is zero, then lambda is zero."
   ],
   [
    17.812,
    "Nothing else works, so the pair is independent."
   ],
   [
    21.432,
    "Second pair."
   ],
   [
    23.281,
    "Two times the first, minus the second, gives zero."
   ],
   [
    27.5,
    "We found a relation with coefficients that are not zero."
   ],
   [
    31.341,
    "So this pair is dependent."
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
    "One of these pairs is linearly dependent."
   ],
   [
    5.026,
    "Which one?"
   ]
  ]
 },
 "pivots": {
  "dur": 36.744,
  "marks": {
   "col": 3.203,
   "red": 11.953,
   "red2": 19.089,
   "two": 21.758,
   "rule": 31.615
  },
  "cues": [
   [
    0.102,
    "For more vectors, use a matrix."
   ],
   [
    3.203,
    "Write the vectors as columns."
   ],
   [
    5.768,
    "The relation that gives zero is a homogeneous system, and the coefficients are its unknowns."
   ],
   [
    11.953,
    "Reduce it."
   ],
   [
    13.672,
    "Row two minus two times row one."
   ],
   [
    16.641,
    "Row three minus row one."
   ],
   [
    19.089,
    "Then row three minus row two."
   ],
   [
    21.758,
    "Two pivots, for three columns."
   ],
   [
    24.805,
    "So there is a free variable, and a relation that is not trivial."
   ],
   [
    29.284,
    "The vectors are dependent."
   ],
   [
    31.615,
    "The rule: k vectors are independent exactly when there are k pivots."
   ]
  ]
 },
 "many": {
  "dur": 23.496,
  "marks": {
   "mat": 4.648,
   "max": 8.047,
   "gen": 15.326,
   "room": 20.104
  },
  "cues": [
   [
    0.102,
    "Three vectors in the plane."
   ],
   [
    2.474,
    "Can they be independent?"
   ],
   [
    4.648,
    "The matrix has two rows and three columns."
   ],
   [
    8.047,
    "A row can hold only one pivot, so there are at most two pivots."
   ],
   [
    12.617,
    "One column is always without."
   ],
   [
    15.326,
    "In general: more than n vectors in R n are always dependent."
   ],
   [
    20.104,
    "There is not enough room for them to be independent."
   ]
  ]
 },
 "q2": {
  "dur": 5.976,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "How many vectors of R three can be independent, at most?"
   ]
  ]
 },
 "algo": {
  "dur": 33.48,
  "marks": {
   "col": 4.766,
   "red": 7.018,
   "red2": 11.849,
   "piv": 14.453,
   "back": 17.487,
   "keep": 22.891,
   "warn": 27.852
  },
  "cues": [
   [
    0.102,
    "We are given four vectors."
   ],
   [
    2.617,
    "Which ones should we keep?"
   ],
   [
    4.766,
    "Write them as columns."
   ],
   [
    7.018,
    "Reduce: row two minus row one, row three minus two times row one, and row three minus row two."
   ],
   [
    14.453,
    "The pivots are in columns one and three."
   ],
   [
    17.487,
    "Now go back to the original matrix, and take columns one and three from there."
   ],
   [
    22.891,
    "These two vectors are independent, and they have the same span as all four."
   ],
   [
    27.852,
    "Do not take the columns of the reduced matrix."
   ],
   [
    31.224,
    "They are different vectors."
   ]
  ]
 },
 "mantra": {
  "dur": 35.4,
  "marks": {
   "rel": 4.74,
   "two": 8.359,
   "four": 15.404,
   "chk": 21.706
  },
  "cues": [
   [
    0.102,
    "Why does this work?"
   ],
   [
    2.096,
    "Because row operations change the columns, but they do not change the relations between the columns."
   ],
   [
    8.359,
    "In the reduced matrix, the second column is two times the first."
   ],
   [
    13.099,
    "So it was in the original."
   ],
   [
    15.404,
    "The fourth column is the first, plus two times the third."
   ],
   [
    19.531,
    "Check it in the original."
   ],
   [
    21.706,
    "One plus two is three."
   ],
   [
    24.062,
    "One plus four is five."
   ],
   [
    26.536,
    "Two plus six is eight."
   ],
   [
    28.841,
    "It works."
   ],
   [
    30.508,
    "So the reduced matrix tells you how to write the vectors that you did not keep."
   ]
  ]
 },
 "q3": {
  "dur": 6.792,
  "marks": {},
  "cues": [
   [
    0.102,
    "Quick check."
   ],
   [
    1.823,
    "The matrix A has been reduced."
   ],
   [
    4.492,
    "Which vectors do you keep?"
   ]
  ]
 },
 "lab": {
  "dur": 9.36,
  "marks": {},
  "cues": [
   [
    0.102,
    "Your turn."
   ],
   [
    1.719,
    "Two vectors lie flat."
   ],
   [
    4.062,
    "Change the height of the third one."
   ],
   [
    6.615,
    "When are the three vectors dependent?"
   ]
  ]
 },
 "why_apply": {
  "dur": 32.088,
  "marks": {
   "t1": 2.943,
   "t2": 10.026,
   "t3": 18.333,
   "t4": 24.297
  },
  "cues": [
   [
    0.102,
    "Four ideas that examiners like."
   ],
   [
    2.943,
    "Why is a list with the zero vector always dependent?"
   ],
   [
    6.693,
    "One times zero is already a relation."
   ],
   [
    10.026,
    "What if no two vectors are parallel?"
   ],
   [
    12.812,
    "It is not enough."
   ],
   [
    14.831,
    "Three vectors in one plane are still dependent."
   ],
   [
    18.333,
    "Original columns, or reduced columns?"
   ],
   [
    21.602,
    "Always keep the original ones."
   ],
   [
    24.297,
    "To show that vectors are independent, count the pivots."
   ],
   [
    28.151,
    "To show that they are dependent, one relation is enough."
   ]
  ]
 },
 "wrap": {
  "dur": 17.184,
  "marks": {
   "w1": 2.161,
   "w2": 6.315,
   "w3": 10.052,
   "w4": 13.906
  },
  "cues": [
   [
    0.102,
    "Four things to keep."
   ],
   [
    2.161,
    "Independent means that no vector is in the span of the others."
   ],
   [
    6.315,
    "k vectors are independent when there are k pivots."
   ],
   [
    10.052,
    "More than n vectors in R n are always dependent."
   ],
   [
    13.906,
    "Keep the original columns where the pivots are."
   ]
  ]
 },
 "final1": {
  "dur": 5.04,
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
  "dur": 5.64,
  "marks": {},
  "cues": [
   [
    0.102,
    "Well done."
   ],
   [
    1.745,
    "Chapter five, and unit two, are complete."
   ]
  ]
 }
};
