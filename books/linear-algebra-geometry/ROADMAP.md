# Linear Algebra and Geometry: chapter map

20 chapters in 6 units, in the order and under the headings of the course. L = lecture in the source notes.

| Unit | Ch. | Title | Source | State |
|---|---|---|---|---|
| 1 Linear systems | 01 | Linear systems and row reduction | L1 | done |
| | 02 | How many solutions? Consistency, rank and parameters | L2 | done |
| 2 Vectors in Rn | 03 | Vectors and parametric solutions | L3 | done |
| | 04 | Linear combinations and span | L4 | done |
| | 05 | Linear independence | L5, L6 | done |
| 3 Linear transformations | 06 | Matrix times vector | L7 | done |
| | 07 | The matrix of a map, kernel and image | L8, L9a | done |
| | 08 | Subspaces, bases and dimension | L9b | done |
| | 09 | Rank and the dimension theorem | L10, L11a | done |
| 4 The algebra of matrices | 10 | Matrix product and transpose | L11b, L12a | done |
| | 11 | The inverse matrix | L12b, L13 | done |
| | 12 | Determinants | L16 | done |
| | 13 | Using determinants | L17, L18 | done |
| 5 Spaces and coordinates | 14 | Vector spaces and change of basis | L15b, L19 | done |
| | 15 | Complex numbers | L20 | done |
| | 16 | Matrices of linear transformations | L21 | done |
| 6 Diagonalization | 17 | Eigenvalues and eigenvectors | L22 | done |
| | 18 | Diagonalization | L23, L24 | done |
| | 19 | The spectral theorem | L25, L26a | done |
| | 20 | Quadratic forms | L26b | done |

The midterm practice (L14, L15a) is the model of the mock midterm in `assessments/`, with new numbers.

## Revision tools
| Tool | Where | Made by |
|---|---|---|
| Question bank, exams, glossary, study plan | `site/…/assessments/` | `tools/linear-algebra-geometry/build_companions.py` from `bank.py` and `facts.py` |
| Cards | `site/…/stickers/` | the same script, from the study sheets of the chapters and `facts.py` |
| Noor Arena pack (status Draft until a teacher approves it) | `books/…/noor-pack/` | the same script |
| Mind maps | `site/…/mindmaps/` | `build_mindmaps.py` of noor-edu-studio, after the cards |

Checks: `e2e.py` and `look.py` for a chapter, `check_tools.py desktop|phone` for the cover and the revision tools.

## Each chapter
Hook → ideas in moving pictures → 3 quick checks → a lab → exam corner → summary → 6 practice questions → finish card, with two narrators and a printable summary (key M).

## Notes
- The source has no notes on lines and planes, the scalar product or Gram–Schmidt, although its midterm (exercise 3) and L25–L26 use them. Chapter 19 explains what it needs of the scalar product and Gram–Schmidt. Lines and planes are only used through systems and spans (mock midterm, exercise 3).
- Lecture 1 holds staff names, e-mail addresses and a class code. None of it goes into the book.
