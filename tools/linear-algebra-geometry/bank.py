"""Question templates of the book. Every template computes its own answer, so each form is correct by construction.

A template is a function of a random source; it returns (stem, right option, wrong options, explanation).
Six templates per chapter: the first three belong to skill 1, the last three to skill 2.
Markup in the texts: $...$ is mathematics, {m|1,2;3,4} is a matrix, {m|1,2;3,4|1} has a bar before column 1.
"""
from fractions import Fraction as Q
from itertools import product
from math import gcd

MINUS = '−'


def N(x):
    x = Q(x)
    s = str(x.numerator) if x.denominator == 1 else f'{x.numerator}/{x.denominator}'
    return s.replace('-', MINUS)


def V(v): return '(' + ', '.join(N(x) for x in v) + ')'
def MAT(rows, bar=None): return '{m|' + ';'.join(','.join(x if isinstance(x, str) else N(x) for x in r) for r in rows) + (f'|{bar}' if bar is not None else '') + '}'
def COL(v): return MAT([[x] for x in v])


def lin(cs, names='xyz'):
    """3, -1 -> 3x − y"""
    out = ''
    for c, n in zip(cs, names):
        if c == 0: continue
        a = abs(c)
        out += (f' {MINUS} ' if c < 0 else ' + ') if out else (MINUS if c < 0 else '')
        out += ('' if a == 1 else N(a)) + n
    return out or '0'


def add(a, b): return f'{N(a)} {MINUS if b < 0 else "+"} {N(abs(b))}'
def cplx(a, b):
    a, b = Q(a), Q(b)
    if b == 0: return N(a)
    i = 'i' if abs(b) == 1 else N(abs(b)) + 'i'
    return (MINUS if b < 0 else '') + i if a == 0 else f'{N(a)} {MINUS if b < 0 else "+"} {i}'


def mul(A, B): return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]
def app(A, v): return [sum(a * b for a, b in zip(r, v)) for r in A]
def T(A): return [list(r) for r in zip(*A)]


def det(A):
    if len(A) == 1: return A[0][0]
    return sum((-1) ** j * A[0][j] * det([r[:j] + r[j + 1:] for r in A[1:]]) for j in range(len(A)))


def inv2(A):
    d = Q(det(A))
    return [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]


def rank(A):
    A, r = [[Q(x) for x in row] for row in A], 0
    for c in range(len(A[0])):
        p = next((i for i in range(r, len(A)) if A[i][c]), None)
        if p is None: continue
        A[r], A[p] = A[p], A[r]
        for i in range(r + 1, len(A)):
            k = A[i][c] / A[r][c]
            A[i] = [x - k * y for x, y in zip(A[i], A[r])]
        r += 1
        if r == len(A): break
    return r


class Again(Exception):
    """these random numbers do not make a good question"""


def need(ok):
    if not ok: raise Again


def nz(r, a, b):
    while True:
        x = r.randint(a, b)
        if x: return x


def nums(right, *cands):
    """numeric wrong options: first the typical mistakes, then neighbours"""
    return [N(c) for c in cands] + [N(right + d) for d in (1, -1, 2, -2, 3)]


def uni(r):
    """a 2 x 2 matrix of whole numbers with determinant 1"""
    a, b = r.choice([1, 2, 3]), r.choice([-2, -1, 1, 2, 3])
    c = r.choice([1, 2, -1])
    need((1 + b * c) % a == 0)
    return [[a, b], [c, (1 + b * c) // a]]


B = {}


def t(ch, skill, level, topic):
    def deco(f):
        B.setdefault(ch, []).append((skill, level, topic, f))
        return f
    return deco


# ---------- 1. Linear systems and row reduction
@t(1, 1, 'L1', 'Complete matrix')
def _(r):
    a, b, c, d = nz(r, 2, 5), -r.randint(1, 4), nz(r, 1, 4), nz(r, 2, 6)
    p, q = nz(r, -6, 6), nz(r, 2, 9)
    need(p != q and c != b and a != c)
    return (f'Which complete matrix belongs to the system ${lin([a, b])} = {N(p)}$, ${lin([c, d])} = {N(q)}$?',
            MAT([[a, b, p], [c, d, q]], 2), [MAT([[a, -b, p], [c, d, q]], 2), MAT([[a, c, p], [b, d, q]], 2), MAT([[a, b, q], [c, d, p]], 2)],
            'One row for each equation. The signs belong to the coefficients, and the last column holds the right-hand sides.')


@t(1, 1, 'L2', 'Row operations')
def _(r):
    R1, k = [1, nz(r, -3, 4), nz(r, -4, 5)], r.randint(2, 4)
    R2 = [k, nz(r, -5, 6), nz(r, -5, 6)]
    new = [y - k * x for x, y in zip(R1, R2)]
    return (f'Start with {MAT([R1, R2], 2)} and do $R₂ → R₂ {MINUS} {k}R₁$. What is the new second row?',
            V(new), [V([y + k * x for x, y in zip(R1, R2)]), V(new[:2] + [R2[2]]), V([-x for x in new]), V([x - k * y for x, y in zip(R1, R2)])],
            f'Take {k} times the first row away from the second row, entry by entry, also in the last column: {V(new)}.')


@t(1, 1, 'L3', 'Solving a system')
def _(r):
    x, y = nz(r, -4, 5), nz(r, -4, 5)
    a, b, c, d = 1, nz(r, -3, 3), nz(r, 2, 4), nz(r, -3, 4)
    need(a * d != b * c and abs(x) != abs(y))
    return (f'Solve the system ${lin([a, b])} = {N(a * x + b * y)}$, ${lin([c, d])} = {N(c * x + d * y)}$.',
            f'$x = {N(x)}, y = {N(y)}$', [f'$x = {N(y)}, y = {N(x)}$', f'$x = {N(-x)}, y = {N(y)}$', f'$x = {N(x)}, y = {N(-y)}$'],
            f'Use $R₂ → R₂ {MINUS} {c}R₁$: ${lin([0, d - b * c])} = {N(c * x + d * y - c * (a * x + b * y))}$, so $y = {N(y)}$, and then $x = {N(x)}$. Put the values back to check.')


@t(1, 2, 'L1', 'Pivots')
def _(r):
    k = r.choice([1, 2, 3])
    rows = [[nz(r, 1, 5), r.randint(-3, 4), nz(r, -3, 4), r.randint(-4, 5)]]
    if k > 1: rows.append([0, *([0, nz(r, 1, 5)] if r.random() < .5 and k == 2 else [nz(r, 1, 5), r.randint(-3, 4)]), nz(r, -4, 5)])
    if k > 2: rows.append([0, 0, 0, nz(r, 1, 5)] if r.random() < .5 else [0, 0, nz(r, 1, 5), r.randint(-4, 5)])
    while len(rows) < 3: rows.append([0, 0, 0, 0])
    return (f'How many pivots does this echelon matrix have? {MAT(rows)}', N(k), nums(k, 4, 0), 'A pivot is the first non-zero entry of a row. Count the rows that are not zero.')


@t(1, 2, 'L2', 'Creating a zero')
def _(r):
    a, m = r.randint(1, 4), nz(r, -5, 5)
    b = a * m
    need(a != 1 or abs(m) > 1)
    return (f'The pivot of row 1 is ${N(a)}$. Below it, in row 2, there is ${N(b)}$. For which $k$ does $R₂ → R₂ + kR₁$ create a zero?',
            f'$k = {N(-m)}$', [f'$k = {N(m)}$', f'$k = {N(-b)}$' if a > 1 else f'$k = {N(-m - 1)}$', f'$k = {N(Q(-1, m))}$' if abs(m) > 1 else f'$k = {N(-m + 2)}$', f'$k = {N(1 - m)}$'],
            f'We need ${N(b)} + {N(a)}k = 0$, so $k = {N(-m)}$.')


@t(1, 2, 'L3', 'Back-substitution')
def _(r):
    x, y, z = nz(r, -4, 5), nz(r, -3, 4), nz(r, -3, 3)
    b, c, e, g = nz(r, -3, 3), nz(r, -2, 3), nz(r, -3, 3), r.randint(2, 4)
    p, q, s = x + b * y + c * z, y + e * z, g * z
    return (f'The echelon form is {MAT([[1, b, c, p], [0, 1, e, q], [0, 0, g, s]], 3)}. Find $x$.', N(x),
            nums(x, p, p - b * q - c * z, -x), f'From the bottom: $z = {N(z)}$, then $y = {N(y)}$, then $x = {N(x)}$.')


# ---------- 2. How many solutions
@t(2, 1, 'L1', 'Number of solutions')
def _(r):
    kind = r.choice(['none', 'one', 'many'])
    a, b, c, d = nz(r, -4, 5), nz(r, -4, 5), nz(r, 2, 5), nz(r, -4, 6)
    M = {'none': [[1, a, b, d], [0, c, 1, 2], [0, 0, 0, c]], 'one': [[1, a, b, d], [0, c, 1, 2], [0, 0, c + 1, b]], 'many': [[1, a, b, d], [0, c, 1, 2], [0, 0, 0, 0]]}[kind]
    o = {'none': 'no solution', 'one': 'exactly one solution', 'many': 'infinitely many solutions'}
    e = {'none': f'The last row says $0 = {N(c)}$. This is impossible.', 'one': 'There is a pivot in every column of unknowns, and no impossible row.', 'many': 'No impossible row, and the third column has no pivot: one free variable.'}
    return f'How many solutions does this system have? {MAT(M, 3)}', o[kind], [o[k] for k in o if k != kind] + ['exactly two solutions'], e[kind]


@t(2, 1, 'L2', 'Free variables')
def _(r):
    n = r.randint(4, 8)
    k = r.randint(2, n - 1)
    return (f'A consistent system has {n} unknowns and {k} pivots. How many free variables are there?', N(n - k), nums(n - k, k, n, n + k),
            f'Each unknown is either a pivot variable or a free variable: ${n} {MINUS} {k} = {n - k}$.')


@t(2, 1, 'L3', 'Consistency with a parameter')
def _(r):
    a, b, c = nz(r, -3, 4), nz(r, -5, 6), r.randint(2, 4)
    need(abs(b) > 1)
    return (f'For which $k$ is the system ${lin([1, a])} = {N(b)}$, ${lin([c, c * a])} = k$ consistent?', f'only for $k = {N(c * b)}$',
            [f'only for $k = {N(b)}$', f'for every $k ≠ {N(c * b)}$', 'for every $k$', f'only for $k = {N(-c * b)}$'],
            f'The left-hand side of the second equation is {c} times the first one. So the right-hand side must be {c} times ${N(b)}$.')


@t(2, 2, 'L1', 'Rank')
def _(r):
    a, b = [nz(r, -3, 4) for _ in range(4)], [0, 0, nz(r, 1, 4), nz(r, -3, 4)]
    k = r.choice([1, 2, 3])
    rows = [a, b if k > 1 else [0] * 4, [0, 0, 0, nz(r, 1, 5)] if k > 2 else [0] * 4]
    return f'What is the rank of {MAT(rows)}?', N(k), nums(k, 4, 0), 'The matrix is in echelon form. The rank is the number of pivots, that is the number of non-zero rows.'


@t(2, 2, 'L2', 'Homogeneous systems')
def _(r):
    m = r.randint(2, 4)
    n = m + r.randint(1, 3)
    return (f'A homogeneous system has {m} equations and {n} unknowns. What is always true?', 'there is at least 1 free variable' if n - m == 1 else f'there are at least {n - m} free variables',
            ['it can have no solution', 'it has only the zero solution', f'there are exactly {m} free variables', f'there are at least {n} free variables'],
            f'There are at most {m} pivots, so at least ${n} {MINUS} {m} = {n - m}$ free. The zero solution always exists.')


@t(2, 2, 'L4', 'Discussing a parameter')
def _(r):
    s = r.randint(2, 7)
    return (f'For which $k$ does the system $x + ky = 1$, $kx + {s * s}y = {s}$ have infinitely many solutions?', f'$k = {s}$',
            [f'$k = {MINUS}{s}$', f'$k = {s}$ and $k = {MINUS}{s}$', f'$k ≠ ±{s}$'],
            f'The determinant ${s * s} {MINUS} k²$ is 0 for $k = ±{s}$. For $k = {s}$ the second equation is {s} times the first one. For $k = {MINUS}{s}$ the two equations contradict each other.')


# ---------- 3. Vectors and parametric solutions
@t(3, 1, 'L1', 'Computing with vectors')
def _(r):
    u, v, a, b = [nz(r, -3, 4) for _ in range(3)], [nz(r, -3, 4) for _ in range(3)], r.randint(2, 3), -r.randint(1, 3)
    w = [a * x + b * y for x, y in zip(u, v)]
    return (f'Let $u = {V(u)}$ and $v = {V(v)}$. Compute ${lin([a, b], ["u", "v"])}$.', V(w),
            [V([a * x - b * y for x, y in zip(u, v)]), V([a * x + y for x, y in zip(u, v)]), V([-x for x in w]), V([x + b * y for x, y in zip(u, v)])],
            'Multiply every entry by its number, then add entry by entry.')


@t(3, 1, 'L2', 'Testing a solution')
def _(r):
    a, b, c = nz(r, 1, 3), nz(r, -3, 3), nz(r, -3, 3)
    p = [nz(r, -3, 4) for _ in range(3)]
    d = a * p[0] + b * p[1] + c * p[2]
    wrong = []
    for dx in product((-2, -1, 0, 1, 2), repeat=3):
        q = [x + y for x, y in zip(p, dx)]
        if a * q[0] + b * q[1] + c * q[2] != d and all(q) and sum(map(abs, dx)) == 2: wrong.append(V(q))
    r.shuffle(wrong)
    return f'Which vector solves the equation ${lin([a, b, c])} = {N(d)}$?', V(p), wrong[:3], f'Put the numbers in: ${N(a * p[0])} + ({N(b * p[1])}) + ({N(c * p[2])}) = {N(d)}$.'


@t(3, 1, 'L3', 'Direction of a solution line')
def _(r):
    a, b, c, d = nz(r, -4, 4), nz(r, -5, 5), nz(r, -4, 4), nz(r, -5, 5)
    need(abs(a) != abs(c))
    return (f'The reduced system is ${lin([1, 0, a])} = {N(b)}$, ${lin([0, 1, c])} = {N(d)}$. The solutions are $p + t v$. Which vector is $v$?', V([-a, -c, 1]),
            [V([a, c, 1]), V([b, d, 0]), V([-a, -c, 0]), V([-c, -a, 1])], f'Put $z = t$. Then $x = {N(b)} {MINUS if a > 0 else "+"} {N(abs(a))}t$ and $y = {N(d)} {MINUS if c > 0 else "+"} {N(abs(c))}t$. The numbers in front of $t$ form $v$.')


@t(3, 2, 'L1', 'Number of parameters')
def _(r):
    n = r.randint(3, 8)
    return (f'One equation $a₁x₁ + … + aₙxₙ = b$ in ${n}$ unknowns, not all coefficients zero. How many parameters do the solutions have?', N(n - 1), nums(n - 1, n, 1),
            f'One pivot, so ${n} {MINUS} 1$ free variables. Each one is a parameter.')


@t(3, 2, 'L2', 'Points of a line')
def _(r):
    p, v, k = [nz(r, -3, 4) for _ in range(3)], [nz(r, -2, 3) for _ in range(3)], r.choice([2, 3, -1, -2])
    q = [x + k * y for x, y in zip(p, v)]
    off = [V([q[0] + 1, q[1], q[2]]), V([x + y for x, y in zip(q, [0, 1, 0])]), V([x - y for x, y in zip(q, [0, 0, 1])])]
    return (f'A line is $p + t v$ with $p = {V(p)}$ and $v = {V(v)}$. Which point is on the line?', V(q), off,
            f'For $t = {N(k)}$ we get {V(q)}. For the other points, no single $t$ gives all three coordinates.')


@t(3, 2, 'L3', 'Two solutions of the same system')
def _(r):
    p, q = [nz(r, -4, 5) for _ in range(3)], [nz(r, -4, 5) for _ in range(3)]
    d = [x - y for x, y in zip(p, q)]
    need(any(d) and d != p and d != q)
    return (f'Both $p = {V(p)}$ and $q = {V(q)}$ solve $Ax = b$, with $b ≠ 0$. Which vector surely solves $Ax = 0$?', V(d),
            [V([x + y for x, y in zip(p, q)]), V(p), V([2 * x for x in q])], f'$A(p {MINUS} q) = b {MINUS} b = 0$. The difference is {V(d)}.')


# ---------- 4. Linear combinations and span
@t(4, 1, 'L1', 'Multiples of one vector')
def _(r):
    u, k = [nz(r, -3, 4) for _ in range(3)], r.choice([-3, -2, 2, 3])
    need(len(set(map(abs, u))) > 1)
    w = [k * x for x in u]
    return (f'Which vector is in the span of $u = {V(u)}$?', V(w), [V([w[0], w[1], -w[2]]), V([x + k for x in u]), V([w[0], u[1], u[2]])],
            f'The span of one vector contains only its multiples: {V(w)} is ${N(k)}u$.')


@t(4, 1, 'L2', 'Finding the coefficients')
def _(r):
    u, v, a, b = [1, nz(r, -2, 3)], [nz(r, -2, 3), nz(r, -3, 3)], nz(r, -3, 4), nz(r, -3, 4)
    need(u[0] * v[1] != u[1] * v[0] and abs(a) != abs(b))
    w = [a * x + b * y for x, y in zip(u, v)]
    return (f'Write ${V(w)}$ as $c₁u + c₂v$ with $u = {V(u)}$ and $v = {V(v)}$. What is $(c₁, c₂)$?', V([a, b]), [V([b, a]), V([-a, b]), V([a, -b])],
            f'Solve the system with the columns $u$ and $v$: $c₁ = {N(a)}$ and $c₂ = {N(b)}$.')


@t(4, 1, 'L3', 'Is it in the span?')
def _(r):
    u, v = [1, nz(r, -2, 3), nz(r, -2, 3)], [0, 1, nz(r, -3, 3)]
    p, q = nz(r, -3, 4), nz(r, -3, 4)
    b = q - p * u[1]
    h = p * u[2] + b * v[2]
    need(b != 0)
    return (f'For which $h$ is ${V([p, q])[:-1]}, h)$ in the span of ${V(u)}$ and ${V(v)}$?', f'$h = {N(h)}$', [f'$h = {N(x)}$' for x in (-h if h else 7, h + 1, h - 2, p * u[2] + q * v[2])],
            f'The first two entries give $c₁ = {N(p)}$ and $c₂ = {N(b)}$. Then $h = {N(h)}$.')


@t(4, 2, 'L2', 'What does a span look like?')
def _(r):
    u = [nz(r, -2, 3) for _ in range(3)]
    line = r.random() < .5
    k = r.choice([-2, 2, 3])
    v = [k * x for x in u] if line else [nz(r, -3, 3) for _ in range(3)]
    if not line: need(rank([u, v]) == 2)
    return (f'What is the span of ${V(u)}$ and ${V(v)}$ in $ℝ³$?', 'a line through 0' if line else 'a plane through 0',
            ['a plane through 0' if line else 'a line through 0', 'all of $ℝ³$', 'only these two vectors'],
            'The second vector is a multiple of the first one. It adds nothing new.' if line else 'The two vectors are not multiples of each other, so they span a plane. Two vectors can never span $ℝ³$.')


@t(4, 2, 'L2', 'Spanning the whole space')
def _(r):
    m = r.randint(3, 7)
    n = m + r.randint(1, 3)
    return (f'The columns of a ${m} × {n}$ matrix span $ℝ{sup(m)}$. How many pivots does the matrix have?', N(m), nums(m, n, n - m),
            f'There must be a pivot in every row, so {m} pivots.')


@t(4, 2, 'L3', 'Spanning with a parameter')
def _(r):
    a, b, c = nz(r, 1, 3), nz(r, -3, 4), nz(r, -3, 4)
    k = Q(b * c, a)
    need(k.denominator == 1 and abs(k) > 1)
    return (f'The columns of {MAT([[a, b], [c, "k"]])} span $ℝ²$ …', f'for every $k ≠ {N(k)}$', [f'only for $k = {N(k)}$', 'for every $k$', f'for every $k ≠ {N(-k)}$'],
            f'The two columns are multiples of each other only when ${lin([a], ["k"])} = {N(b * c)}$.')


# ---------- 5. Linear independence
@t(5, 1, 'L1', 'Dependent pairs')
def _(r):
    u, k = [nz(r, -3, 4) for _ in range(3)], r.choice([-3, -2, 2, 3])
    dep = f'{V(u)} and {V([k * x for x in u])}'
    w = []
    while len(w) < 3:
        a, b = [nz(r, -3, 4) for _ in range(3)], [nz(r, -6, 6) for _ in range(3)]
        if rank([a, b]) == 2: w.append(f'{V(a)} and {V(b)}')
    return 'Which two vectors are linearly dependent?', dep, w, f'The second vector is ${N(k)}$ times the first one.'


@t(5, 1, 'L2', 'Too many vectors')
def _(r):
    n = r.randint(2, 6)
    p = n + r.randint(1, 3)
    return (f'You have {p} vectors in $ℝ{sup(n)}$. What is always true?', 'they are dependent', ['they are independent', f'they span $ℝ{sup(n)}$', f'they are a basis of $ℝ{sup(n)}$'],
            f'In $ℝ{sup(n)}$ there are at most {n} independent vectors, because a matrix with {n} rows has at most {n} pivots.')


@t(5, 1, 'L3', 'Dependence with a parameter')
def _(r):
    u, v = [1, nz(r, -2, 3), nz(r, -3, 3)], [0, 1, nz(r, -3, 3)]
    a, b = nz(r, -3, 3), nz(r, -3, 3)
    w = [a * x + b * y for x, y in zip(u, v)]
    return (f'For which $h$ are ${V(u)}$, ${V(v)}$ and ${V(w[:2])[:-1]}, h)$ dependent?', f'only for $h = {N(w[2])}$',
            [f'for every $h ≠ {N(w[2])}$', 'for every $h$', f'only for $h = {N(-w[2] if w[2] else 5)}$'],
            f'The third vector must be a combination of the first two. The first two entries give the coefficients ${N(a)}$ and ${N(b)}$, so $h = {N(w[2])}$.')


@t(5, 2, 'L2', 'Dependence relations')
def _(r):
    a, b = nz(r, -4, 4), nz(r, -4, 4)
    need(abs(a) != abs(b) and 1 not in (abs(a), abs(b)))
    rel = lambda *c: '$' + lin(c, ['v₁', 'v₂', 'v₃']) + ' = 0$'
    return f'We know that $v₃ = {lin([a, b], ["v₁", "v₂"])}$. Which relation is true?', rel(a, b, -1), [rel(a, b, 1), rel(b, a, -1), rel(a, -b, -1)], 'Bring everything to one side. The coefficients are not all zero, so the vectors are dependent.'


@t(5, 2, 'L2', 'Independence and rank')
def _(r):
    n = r.randint(2, 6)
    m = n + r.randint(1, 3)
    return (f'The {n} columns of a ${m} × {n}$ matrix $A$ are independent. What is the rank of $A$?', N(n), nums(n, m, m - n),
            'Independent columns mean a pivot in every column.')


@t(5, 2, 'L3', 'Two columns with a parameter')
def _(r):
    a, b, c = r.randint(1, 3), nz(r, -4, 4), nz(r, -4, 4)
    k = Q(b * c, a)
    need(k.denominator == 1 and abs(k) > 1)
    return (f'For which $k$ are the columns of {MAT([[a, b], [c, "k"]])} dependent?', f'$k = {N(k)}$', [f'$k = {N(x)}$' for x in (-k, b * c if a > 1 else k + 2, k + 1, k - 1)],
            f'The columns are dependent when ${lin([a], ["k"])} {MINUS} ({N(b * c)}) = 0$.')


# ---------- 6. Matrix times vector
@t(6, 1, 'L1', 'Matrix times vector')
def _(r):
    A, x = [[nz(r, -3, 4) for _ in range(3)] for _ in range(2)], [nz(r, -2, 3) for _ in range(3)]
    y = app(A, x)
    need(len(set(y)) == 2)
    return f'Compute {MAT(A)}{COL(x)}.', V(y), [V(y[::-1]), V([y[0], -y[1]]), V([y[0] + x[0], y[1]]), V([y[0], y[1] + 1])], f'Row times column: the first entry is ${N(y[0])}$ and the second is ${N(y[1])}$.'


@t(6, 1, 'L2', 'Between which spaces?')
def _(r):
    m, n = r.sample([2, 3, 4, 5, 6], 2)
    return (f'$A$ is a ${m} × {n}$ matrix and $T(x) = Ax$. Then $T$ goes …', f'from $ℝ{sup(n)}$ to $ℝ{sup(m)}$', [f'from $ℝ{sup(m)}$ to $ℝ{sup(n)}$', f'from $ℝ{sup(n)}$ to $ℝ{sup(n)}$', f'from $ℝ{sup(m)}$ to $ℝ{sup(m)}$'],
            f'$x$ needs one entry for each column ({n}), and $Ax$ has one entry for each row ({m}).')


@t(6, 1, 'L3', 'Using linearity')
def _(r):
    p, q, a, b = [nz(r, -3, 4) for _ in range(2)], [nz(r, -3, 4) for _ in range(2)], r.randint(2, 4), -r.randint(1, 3)
    w = [a * x + b * y for x, y in zip(p, q)]
    return (f'$T$ is linear, $T(u) = {V(p)}$ and $T(v) = {V(q)}$. Find $T({lin([a, b], ["u", "v"])})$.', V(w), [V([a * x - b * y for x, y in zip(p, q)]), V([x + y for x, y in zip(p, q)]), V([-x for x in w]), V([a * x + y for x, y in zip(p, q)])],
            f'$T$ keeps combinations: ${N(a)}T(u) {MINUS} {N(-b)}T(v)$.')


@t(6, 2, 'L2', 'Which map is linear?')
def _(r):
    a, b, c = r.randint(2, 5), nz(r, -3, 4), r.randint(2, 4)
    return ('Which formula defines a linear map?', f'$T(x, y) = ({lin([a, b])}, {lin([0, c])})$', [f'$T(x, y) = ({lin([1])} + {a}, {lin([0, c])})$', f'$T(x, y) = ({a}xy, {lin([b])})$', f'$T(x, y) = (x², {lin([a, c])})$'],
            'Each entry must be a sum of numbers times $x$ and $y$: no constant, no product, no square.')


@t(6, 2, 'L1', 'Multiples')
def _(r):
    p, k = [nz(r, -4, 5) for _ in range(3)], -r.randint(2, 4)
    return f'$T$ is linear and $T(v) = {V(p)}$. Find $T({N(k)}v)$.', V([k * x for x in p]), [V(p), V([-k * x for x in p]), V([x + k for x in p])], f'$T(λv) = λT(v)$, so multiply every entry by ${N(k)}$.'


@t(6, 2, 'L3', 'Finding x from its image')
def _(r):
    A, x = [[1, nz(r, -3, 3)], [nz(r, 2, 4), nz(r, -3, 4)]], [nz(r, -3, 4), nz(r, -3, 4)]
    need(det(A) != 0 and abs(x[0]) != abs(x[1]))
    return (f'Find $x$ with {MAT(A)}$x$ = {COL(app(A, x))}.', V(x), [V(x[::-1]), V([-x[0], x[1]]), V([x[0], -x[1]])], f'Solve the linear system, or multiply to check: $A{V(x)} = {V(app(A, x))}$.')


# ---------- 7. The matrix of T, kernel, injective and surjective
@t(7, 1, 'L1', 'Reading the matrix')
def _(r):
    a, b, c, d = [nz(r, -4, 5) for _ in range(4)]
    need(len({a, b, c, d}) == 4)
    return f'What is the matrix of $T(x, y) = ({lin([a, b])}, {lin([c, d])})$?', MAT([[a, b], [c, d]]), [MAT([[a, c], [b, d]]), MAT([[b, a], [d, c]]), MAT([[c, d], [a, b]])], 'The columns are $T(1, 0)$ and $T(0, 1)$. So each formula fills one row.'


@t(7, 1, 'L2', 'From the images of e₁ and e₂')
def _(r):
    p, q, x, y = [nz(r, -3, 4) for _ in range(2)], [nz(r, -3, 4) for _ in range(2)], r.randint(2, 3), nz(r, -3, 3)
    w = [x * s + y * u for s, u in zip(p, q)]
    need(x != y)
    return (f'$T(e₁) = {V(p)}$ and $T(e₂) = {V(q)}$. Find $T({x}, {N(y)})$.', V(w), [V([x * p[0] + y * p[1], x * q[0] + y * q[1]]), V([y * s + x * u for s, u in zip(p, q)]), V([x * p[0], y * q[1]]), V([-s for s in w])],
            f'$T({x}, {N(y)}) = {x}T(e₁) + ({N(y)})T(e₂)$.')


@t(7, 1, 'L3', 'Vectors of the kernel')
def _(r):
    a, b = nz(r, -3, 3), nz(r, -3, 3)
    A = [[1, 0, a], [0, 1, b]]
    k = r.choice([2, 3, -2])
    A = [A[0], [A[1][j] + k * A[0][j] for j in range(3)]]
    v = [-a, -b, 1]
    wrong = [w for w in ([a, b, 1], [-b, -a, 1], [-a, b, 1], [1, 1, -1], [a, -b, -1]) if any(app(A, w))]
    return f'Which vector is in the kernel of {MAT(A)}?', V(v), [V(w) for w in wrong], f'Solve $Ax = 0$: $x = {lin([-a], ["z"])}$ and $y = {lin([-b], ["z"])}$.'


@t(7, 2, 'L2', 'Injective, surjective')
def _(r):
    kind = r.choice(['inj', 'sur', 'both', 'none'])
    n = r.randint(2, 4)
    m, c, k = {'inj': (n + 1, n, n), 'sur': (n, n + 1, n), 'both': (n, n, n), 'none': (n + 1, n + 1, n)}[kind]
    o = {'inj': 'injective, not surjective', 'sur': 'surjective, not injective', 'both': 'injective and surjective', 'none': 'neither injective nor surjective'}
    return (f'$A$ is a ${m} × {c}$ matrix with rank {k}. The map $T(x) = Ax$ is …', o[kind], [o[x] for x in o if x != kind],
            f'Injective: a pivot in every column ({c}). Surjective: a pivot in every row ({m}). Here there are {k} pivots.')


@t(7, 2, 'L1', 'Geometric maps')
def _(r):
    o = {'the rotation by 90°, anticlockwise': [[0, -1], [1, 0]], 'the reflection in the $x$-axis': [[1, 0], [0, -1]], 'the reflection in the line $y = x$': [[0, 1], [1, 0]], 'the projection onto the $x$-axis': [[1, 0], [0, 0]], 'the rotation by 90°, clockwise': [[0, 1], [-1, 0]]}
    k = r.choice(list(o))
    rest = [x for x in o if x != k]
    r.shuffle(rest)
    return f'Which matrix belongs to {k}?', MAT(o[k]), [MAT(o[x]) for x in rest[:3]], f'Look at the images of $(1, 0)$ and $(0, 1)$: they are ${V([o[k][0][0], o[k][1][0]])}$ and ${V([o[k][0][1], o[k][1][1]])}$.'


@t(7, 2, 'L3', 'Injective with a parameter')
def _(r):
    a, b = nz(r, -4, 5), nz(r, -3, 4)
    k = a * b
    need(abs(k) > 1)
    return (f'For which $k$ is the map with matrix {MAT([[1, a], [b, "k"]])} not injective?', f'$k = {N(k)}$', [f'$k ≠ {N(k)}$', f'$k = {N(-k)}$', 'for no $k$'],
            f'The kernel is larger than {{0}} exactly when the columns are dependent: $k = {N(k)}$.'.replace('{0}', '0'))


# ---------- 8. Subspaces, bases and dimension
@t(8, 1, 'L2', 'Is it a subspace?')
def _(r):
    a, b, c, d = nz(r, 1, 4), nz(r, -4, 4), nz(r, -4, 4), r.randint(1, 5)
    return ('Which set is a subspace of $ℝ³$?', f'all $(x, y, z)$ with ${lin([a, b, c])} = 0$', [f'all $(x, y, z)$ with ${lin([a, b, c])} = {d}$', f'all $(x, y, z)$ with $x ≥ {d - 1}$', f'all $(x, y, z)$ with ${lin([a])}y = 0$'.replace(lin([a]) + 'y', ('' if a == 1 else N(a)) + 'xy')],
            'A subspace contains 0 and is closed under sums and multiples. A homogeneous linear equation always gives a subspace.')


@t(8, 1, 'L1', 'Dimension of a span')
def _(r):
    u, v = [1, nz(r, -2, 3), nz(r, -2, 3)], [0, 1, nz(r, -3, 3)]
    k = r.choice([1, 2, 3])
    w = {1: [[2 * x for x in u], [-x for x in u]], 2: [v, [x + y for x, y in zip(u, v)]], 3: [v, [0, 0, nz(r, 1, 4)]]}[k]
    return (f'What is the dimension of the span of ${V(u)}$, ${V(w[0])}$ and ${V(w[1])}$?', N(k), nums(k, 0, 4), 'Put the vectors in a matrix and count the pivots.')


@t(8, 1, 'L3', 'Coordinates in a basis')
def _(r):
    b1, b2, a, b = [1, nz(r, -2, 3)], [nz(r, -2, 2), nz(r, -3, 3)], nz(r, -3, 4), nz(r, -3, 4)
    need(b1[0] * b2[1] != b1[1] * b2[0] and abs(a) != abs(b))
    w = [a * x + b * y for x, y in zip(b1, b2)]
    need([a, b] != w)
    return f'Find the coordinates of ${V(w)}$ in the basis $b₁ = {V(b1)}$, $b₂ = {V(b2)}$.', V([a, b]), [V([b, a]), V(w), V([a, -b]), V([-a, b])], f'${V(w)} = {lin([a, b], ["b₁", "b₂"])}$.'


@t(8, 2, 'L2', 'Dimension of the kernel')
def _(r):
    n = r.randint(4, 8)
    k = r.randint(1, n - 1)
    m = r.randint(k, k + 3)
    return f'$A$ is a ${m} × {n}$ matrix with rank {k}. What is the dimension of its kernel?', N(n - k), nums(n - k, k, abs(m - k), n), f'Number of columns minus rank: ${n} {MINUS} {k} = {n - k}$.'


@t(8, 2, 'L2', 'A basis of the image')
def _(r):
    k = r.choice([2, 3])
    a, b, c = nz(r, 2, 4), nz(r, 1, 3), nz(r, -3, 3)
    E = [[1, a, c], [0, 0, b], [0, 0, 0]] if k == 3 else [[1, c, a], [0, b, a], [0, 0, 0]]
    p, q = nz(r, 1, 2), nz(r, 2, 3)
    A = [E[0], [x + p * y for x, y in zip(E[1], E[0])], [x + q * y for x, y in zip(E[1], E[0])]]
    return (f'{MAT(A)} has the echelon form {MAT(E)}. Which columns of the first matrix are a basis of its image?', f'columns 1 and {k}', [f'columns 1 and {5 - k}', 'columns 1, 2 and 3', 'columns 1 and ' + str(k) + ' of the echelon form'],
            f'The pivots are in columns 1 and {k}. Take these columns of the original matrix, not of the echelon form.')


@t(8, 2, 'L3', 'Dimension from equations')
def _(r):
    dep = r.random() < .5
    u = [1, nz(r, -2, 3), nz(r, -2, 3), nz(r, -2, 2)]
    k = r.choice([2, 3, -2])
    v = [k * x for x in u] if dep else [0, 1, nz(r, -3, 3), nz(r, -2, 3)]
    nm = ['x', 'y', 'z', 't']
    return (f'What is the dimension of the space of all $(x, y, z, t)$ with ${lin(u, nm)} = 0$ and ${lin(v, nm)} = 0$?', N(3 if dep else 2), ['2' if dep else '3', '1', '4'],
            'The second equation is a multiple of the first one: only one pivot, so 4 − 1 = 3.' if dep else 'Two independent equations: two pivots, so 4 − 2 = 2.')


# ---------- 9. Rank, dimension theorem, Rouché–Capelli
@t(9, 1, 'L1', 'Rank of a matrix')
def _(r):
    u, v = [1, nz(r, -2, 3), nz(r, -2, 3)], [nz(r, 1, 3), nz(r, -2, 3), nz(r, -3, 3)]
    need(rank([u, v]) == 2)
    k = r.choice([1, 2, 2, 3])
    rows = {1: [u, [2 * x for x in u], [-x for x in u]], 2: [u, v, [x + y for x, y in zip(u, v)]], 3: [u, v, [0, 0, nz(r, 1, 4)]]}[k]
    need(rank(rows) == k)
    return f'What is the rank of {MAT(rows)}?', N(k), nums(k, 0, 4), {1: 'Every row is a multiple of the first one.', 2: 'The third row is the sum of the other two, and the first two are independent.', 3: 'Reduce: there are three pivots.'}[k]


@t(9, 1, 'L2', 'The dimension theorem')
def _(r):
    n = r.randint(4, 9)
    m, k = r.randint(3, 7), r.randint(1, 3)
    need(n - k <= m)
    return f'$T: ℝ{sup(n)} → ℝ{sup(m)}$ is linear and its kernel has dimension {k}. What is the dimension of its image?', N(n - k), nums(n - k, abs(m - k), m, n), f'dim Ker + dim Im = {n}, the dimension of the domain. So ${n} {MINUS} {k} = {n - k}$.'


@t(9, 1, 'L3', 'Rouché–Capelli')
def _(r):
    n = r.randint(3, 6)
    k = r.randint(2, n)
    bad = r.random() < .3
    o = ['no solution', 'exactly one solution'] + [f'infinitely many, with {p} parameter{"s" * (p > 1)}' for p in (n - k, k, n - k + 1, 1, 2) if p > 0]
    right = o[0] if bad else o[1] if k == n else f'infinitely many, with {n - k} parameter{"s" * (n - k > 1)}'
    if bad: need(k < n)
    return (f'A system has {n} unknowns, $rk(A) = {k}$ and $rk(A|b) = {k + bad}$. How many solutions are there?', right, [x for x in dict.fromkeys(o) if x != right],
            'The two ranks are different, so the system is inconsistent.' if bad else f'The ranks are equal, so there are solutions. Parameters: ${n} {MINUS} {k} = {n - k}$.')


@t(9, 2, 'L2', 'The smallest kernel')
def _(r):
    m = r.randint(2, 5)
    n = m + r.randint(1, 4)
    return f'$T: ℝ{sup(n)} → ℝ{sup(m)}$ is linear. What is the smallest possible dimension of its kernel?', N(n - m), nums(n - m, 0, m, n), f'The image has dimension at most {m}, so the kernel has dimension at least ${n} {MINUS} {m}$.'


@t(9, 2, 'L3', 'Rank with a parameter')
def _(r):
    a, b, c = nz(r, -3, 4), nz(r, -3, 4), r.choice([-3, -2, 2, 3])
    need(abs(c * b) > 1)
    return (f'For which $k$ does {MAT([[1, a, b], [c, c * a, "k"]])} have rank 1?', f'$k = {N(c * b)}$', [f'$k = {N(-c * b)}$', f'$k ≠ {N(c * b)}$', 'for no $k$'], f'The second row must be ${N(c)}$ times the first row.')


@t(9, 2, 'L4', 'Incompatible systems')
def _(r):
    a, b, c = nz(r, -3, 4), nz(r, -4, 5), r.randint(2, 4)
    need(abs(c * b) > 1)
    return (f'For which $k$ is $rk(A|b) > rk(A)$, where $(A|b)$ = {MAT([[1, a, b], [c, c * a, "k"]], 2)}?', f'for every $k ≠ {N(c * b)}$', [f'only for $k = {N(c * b)}$', 'for every $k$', f'for every $k ≠ {N(-c * b)}$'],
            f'After $R₂ → R₂ {MINUS} {c}R₁$ the second row is $(0, 0 | k {MINUS if c * b > 0 else "+"} {N(abs(c * b))})$. It is impossible when the last entry is not 0.')


# ---------- 10. Product and transpose
@t(10, 1, 'L1', 'Size of a product')
def _(r):
    m, n, p = r.sample([2, 3, 4, 5, 6], 3)
    return f'$A$ is ${m} × {n}$ and $B$ is ${n} × {p}$. What is the size of $AB$?', f'${m} × {p}$', [f'${p} × {m}$', f'${n} × {n}$', 'the product does not exist'], f'The inner numbers agree ({n}). The outer numbers give the size.'


@t(10, 1, 'L2', 'One entry of a product')
def _(r):
    A, M = [[nz(r, -3, 4) for _ in range(3)] for _ in range(2)], [[nz(r, -3, 4) for _ in range(2)] for _ in range(3)]
    i, j = r.choice([(0, 1), (1, 0)])
    P = mul(A, M)
    need(len({x for row in P for x in row}) == 4)
    return f'Let $C$ = {MAT(A)}{MAT(M)}. Find the entry of $C$ in row {i + 1}, column {j + 1}.', N(P[i][j]), nums(P[i][j], P[j][i], P[i][i], P[j][j]), f'Row {i + 1} of the first matrix times column {j + 1} of the second one.'


@t(10, 1, 'L3', 'A full product')
def _(r):
    A, M = [[nz(r, -2, 3) for _ in range(2)] for _ in range(2)], [[nz(r, -2, 3) for _ in range(2)] for _ in range(2)]
    P = mul(A, M)
    return f'Compute {MAT(A)}{MAT(M)}.', MAT(P), [MAT(mul(M, A)), MAT([[a * b for a, b in zip(x, y)] for x, y in zip(A, M)]), MAT(T(P)), MAT([[P[0][0], -P[0][1]], P[1]])], 'Row times column, four times. The order matters, and entry by entry is not the product.'


@t(10, 2, 'L1', 'Transpose')
def _(r):
    A = [[nz(r, -5, 6) for _ in range(3)] for _ in range(2)]
    need(len({x for row in A for x in row}) == 6)
    return f'What is the transpose of {MAT(A)}?', MAT(T(A)), [MAT([A[1], A[0]]), MAT(T([x[::-1] for x in A])), MAT(T([A[1], A[0]]))], 'Rows become columns: the first row is now the first column.'


@t(10, 2, 'L2', 'Transpose of a product')
def _(r):
    a, b, c = r.choice([('A', 'B', 'C'), ('M', 'N', 'P'), ('B', 'C', 'A'), ('C', 'A', 'B'), ('P', 'M', 'N'), ('N', 'P', 'M')])
    return f'Which one is equal to $({a} {b} {c})ᵀ$?', f'${c}ᵀ {b}ᵀ {a}ᵀ$', [f'${a}ᵀ {b}ᵀ {c}ᵀ$', f'${c}ᵀ {a}ᵀ {b}ᵀ$', f'${a} {b} {c}$'], 'The transpose reverses the order of the factors.'


@t(10, 2, 'L3', 'Powers')
def _(r):
    k, n = nz(r, -4, 5), r.randint(3, 9)
    need(abs(k) > 1)
    return f'Let $A$ = {MAT([[1, k], [0, 1]])}. What is $A{sup(n)}$?', MAT([[1, n * k], [0, 1]]), [MAT([[1, k ** 3 if n == 3 else k * (n - 1)], [0, 1]]), MAT([[n, n * k], [0, n]]), MAT([[1, k + n], [0, 1]]), MAT([[1, -n * k], [0, 1]])], f'Each new factor adds ${N(k)}$ in the corner: ${n} · ({N(k)}) = {N(n * k)}$.'


# ---------- 11. The inverse
@t(11, 1, 'L1', 'Invertible or not?')
def _(r):
    a, b, k = nz(r, 1, 4), nz(r, -3, 4), r.choice([-2, 2, 3])
    bad, w = [[a, b], [k * a, k * b]], []
    while len(w) < 3:
        M = [[nz(r, -4, 5) for _ in range(2)] for _ in range(2)]
        if det(M): w.append(MAT(M))
    return 'Which matrix is not invertible?', MAT(bad), w, f'The second row is ${N(k)}$ times the first one, so the rank is 1.'


@t(11, 1, 'L2', 'Inverse of a 2 × 2 matrix')
def _(r):
    A = uni(r)
    need(len({abs(x) for row in A for x in row}) >= 3)
    a, b, c, d = A[0] + A[1]
    return f'Find the inverse of {MAT(A)}.', MAT([[d, -b], [-c, a]]), [MAT([[a, -b], [-c, d]]), MAT([[d, b], [c, a]]), MAT([[-d, b], [c, -a]]), MAT([[d, -c], [-b, a]])], 'The determinant is 1. Swap the diagonal, and change the signs of the other two entries.'


@t(11, 1, 'L3', 'Solving with the inverse')
def _(r):
    A, x = uni(r), [nz(r, -3, 4), nz(r, -3, 4)]
    need(abs(x[0]) != abs(x[1]))
    b = app(A, x)
    return f'{MAT(A)} has the inverse {MAT(inv2(A))}. Solve $Ax$ = {COL(b)}.', V(x), [V(x[::-1]), V(app(A, b)), V([x[0], -x[1]]), V([-x[0], x[1]])], f'$x = A⁻¹b = {V(x)}$.'


@t(11, 2, 'L2', 'Inverse of a product')
def _(r):
    a, b = r.choice([('A', 'B'), ('B', 'A'), ('M', 'N'), ('P', 'Q'), ('C', 'D'), ('N', 'M')])
    return f'${a}$ and ${b}$ are invertible. Which one is equal to $({a} {b})⁻¹$?', f'${b}⁻¹ {a}⁻¹$', [f'${a}⁻¹ {b}⁻¹$', f'${b} {a}$', f'${a}⁻¹ + {b}⁻¹$'], f'$({a} {b})({b}⁻¹ {a}⁻¹) = {a} {a}⁻¹ = I$. The order is reversed.'


@t(11, 2, 'L1', 'Invertible with a parameter')
def _(r):
    a, b, c = r.randint(1, 4), nz(r, -4, 5), nz(r, -4, 5)
    k = Q(b * c, a)
    need(k.denominator == 1 and abs(k) > 1)
    return f'For which $k$ is {MAT([[a, b], [c, "k"]])} invertible?', f'for every $k ≠ {N(k)}$', [f'only for $k = {N(k)}$', f'for every $k ≠ {N(-k)}$', 'for every $k$'], f'$ad {MINUS} bc = {lin([a], ["k"])} {MINUS if b * c > 0 else "+"} {N(abs(b * c))}$ must not be 0.'


@t(11, 2, 'L4', 'Matrix equations')
def _(r):
    A, X = uni(r), [[nz(r, -2, 3) for _ in range(2)] for _ in range(2)]
    M = mul(A, X)
    need(mul(M, inv2(A)) != X)
    return f'Find $X$ with {MAT(A)}$X$ = {MAT(M)}.', MAT(X), [MAT(mul(M, inv2(A))), MAT(mul(A, M)), MAT(T(X)), MAT([X[1], X[0]])], 'Multiply by $A⁻¹$ on the left: $X = A⁻¹B$. On the right you get a different matrix.'


# ---------- 12. Determinants
@t(12, 1, 'L1', 'A 2 × 2 determinant')
def _(r):
    a, b, c, d = [nz(r, -5, 6) for _ in range(4)]
    return f'Find the determinant of {MAT([[a, b], [c, d]])}.', N(a * d - b * c), nums(a * d - b * c, a * d + b * c, b * c - a * d, a * b - c * d), f'$ad {MINUS} bc = {N(a * d)} {MINUS} ({N(b * c)})$.'


@t(12, 1, 'L2', 'Triangular matrices')
def _(r):
    a, b, c = nz(r, -4, 5), nz(r, 2, 5), nz(r, -3, 4)
    M = [[a, nz(r, -5, 6), nz(r, -5, 6)], [0, b, nz(r, -5, 6)], [0, 0, c]]
    return f'Find the determinant of {MAT(M)}.', N(a * b * c), nums(a * b * c, a + b + c, -a * b * c, 0), f'Triangular: multiply the diagonal, ${N(a)} · {N(b)} · ({N(c)})$.'


@t(12, 1, 'L3', 'Expansion along a row with zeros')
def _(r):
    M = [[nz(r, -3, 4) for _ in range(3)] for _ in range(3)]
    i, j = r.randrange(3), r.randrange(3)
    for k in range(3):
        if k != j: M[i][k] = 0
    m = det([[x for q, x in enumerate(row) if q != j] for p, row in enumerate(M) if p != i])
    need(m != 0 and abs(M[i][j]) > 1)
    d, s = det(M), (-1) ** (i + j)
    return f'Find the determinant of {MAT(M)}.', N(d), nums(d, -d, m, M[i][j]), f'Expand along row {i + 1}: sign ${"+" if s > 0 else MINUS}$, entry ${N(M[i][j])}$, smaller determinant ${N(m)}$.'


@t(12, 2, 'L2', 'Row operations and the determinant')
def _(r):
    d, k = nz(r, 2, 7), r.randint(2, 5)
    return f'$det(A) = {d}$. Swap two rows, then multiply one row by {k}. What is the new determinant?', N(-k * d), nums(-k * d, k * d, d + k, -d), f'The swap changes the sign, and the factor comes out: ${MINUS}{k} · {d}$.'


@t(12, 2, 'L2', 'Multiplying the whole matrix')
def _(r):
    n, k, d = r.choice([2, 3, 4]), r.choice([2, 3, -1, -2]), nz(r, 2, 5)
    return f'$A$ is a ${n} × {n}$ matrix and $det(A) = {d}$. Find $det({N(k) if k != -1 else MINUS}A)$.', N(k ** n * d), nums(k ** n * d, k * d, n * k * d, -k ** n * d, d), f'The factor comes out once for each row: $({N(k)}){sup(n)} · {d}$.'


@t(12, 2, 'L3', 'A determinant with a parameter')
def _(r):
    a, b, c = nz(r, -3, 4), nz(r, -3, 4), r.randint(2, 4)
    k = a * b
    need(abs(k) > 1)
    return f'For which $k$ is the determinant of {MAT([[1, a, nz(r, -3, 4)], [b, "k", nz(r, -3, 4)], [0, 0, c]])} zero?', f'$k = {N(k)}$', [f'$k = {N(x)}$' for x in (-k, 0, k + c, a + b)], f'Expand along the last row: ${c}(k {MINUS} ({N(a * b)})) = 0$.'


# ---------- 13. Using determinants
@t(13, 1, 'L1', 'Binet')
def _(r):
    a, b = nz(r, 2, 6), -r.randint(2, 5)
    return f'$det(A) = {a}$ and $det(B) = {N(b)}$. Find $det(AB)$.', N(a * b), nums(a * b, a + b, -a * b, a - b), 'The determinant of a product is the product of the determinants.'


@t(13, 1, 'L2', 'Area of a triangle')
def _(r):
    p, q = [nz(r, 1, 6), r.randint(0, 4)], [r.randint(0, 4), nz(r, 1, 6)]
    d = abs(p[0] * q[1] - p[1] * q[0])
    need(d > 2)
    return f'Find the area of the triangle with corners $(0, 0)$, ${V(p)}$ and ${V(q)}$.', N(Q(d, 2)), [N(d), N(2 * d), N(Q(d, 2) + 1), N(Q(d, 3))], f'Half of the absolute value of the determinant: ½ · {d}.'


@t(13, 1, 'L3', 'Cramer’s rule')
def _(r):
    a, b, c, d, x, y = nz(r, 1, 4), nz(r, -3, 3), nz(r, -3, 4), nz(r, 1, 4), nz(r, -3, 4), nz(r, -3, 4)
    D = a * d - b * c
    need(abs(D) > 1 and x != y)
    p, q = a * x + b * y, c * x + d * y
    return f'The system ${lin([a, b])} = {N(p)}$, ${lin([c, d])} = {N(q)}$ has determinant ${N(D)}$. Find $x$ with Cramer’s rule.', N(x), nums(x, y, x * D, -x), f'Replace the first column by the right-hand side: ${N(p * d - b * q)} / {N(D)} = {N(x)}$.'


@t(13, 2, 'L2', 'Inverse and powers')
def _(r):
    d, k = r.choice([2, 3, -2, -3, 4, 5]), r.choice([2, 3])
    if r.random() < .5: return f'$det(A) = {N(d)}$. Find $det(A⁻¹)$.', N(Q(1, d)), [N(-d), N(d), N(Q(-1, d)), N(0)], '$det(A) · det(A⁻¹) = det(I) = 1$.'
    return f'$det(A) = {N(d)}$. Find $det(A{sup(k)})$.', N(d ** k), nums(d ** k, k * d, -d ** k, d), f'By Binet: $({N(d)}){sup(k)}$.'


@t(13, 2, 'L2', 'Volume of a box')
def _(r):
    a, b, c = r.randint(1, 4), r.randint(2, 4), r.randint(1, 4)
    u, v, w = [a, 0, 0], [nz(r, -3, 3), b, 0], [nz(r, -3, 3), nz(r, -3, 3), -c]
    d = a * b * c
    return f'Find the volume of the box built on ${V(u)}$, ${V(v)}$ and ${V(w)}$.', N(d), nums(d, -d, Q(d, 6), Q(d, 2)), f'The matrix is triangular, with determinant ${N(-d)}$. The volume is its absolute value.'


@t(13, 2, 'L3', 'Rank with minors')
def _(r):
    u, v = [1, nz(r, -2, 3), nz(r, -2, 3)], [nz(r, 2, 3), nz(r, -2, 3), nz(r, -3, 3)]
    need(u[0] * v[1] != u[1] * v[0])
    full = r.random() < .5
    w = [x + y for x, y in zip(u, v)]
    if full: w[2] += r.choice([1, -1, 2])
    m = u[0] * v[1] - u[1] * v[0]
    return f'In {MAT([u, v, w])} the top left 2 × 2 minor is ${N(m)}$, and the determinant is ${N(det([u, v, w]))}$. What is the rank?', '3' if full else '2', ['2' if full else '3', '1', '0'], 'The rank is the size of the largest non-zero minor.'


# ---------- 14. Vector spaces, Grassmann, change of basis
@t(14, 1, 'L1', 'Dimension of a space')
def _(r):
    k = r.choice(['p', 'm', 's'])
    if k == 'p':
        d = r.randint(2, 7)
        return f'What is the dimension of the space of polynomials of degree at most {d}?', N(d + 1), nums(d + 1, d, 2 * d), f'A basis is $1, x, …, x{sup(d)}$: that is ${d} + 1$ vectors.'
    if k == 'm':
        m, n = r.sample([2, 3, 4, 5], 2)
        return f'What is the dimension of the space of ${m} × {n}$ matrices?', N(m * n), nums(m * n, m + n, max(m, n)), f'One number for each entry: ${m} · {n}$.'
    n = r.choice([2, 3, 4])
    return f'What is the dimension of the space of symmetric ${n} × {n}$ matrices?', N(n * (n + 1) // 2), nums(n * (n + 1) // 2, n * n, n * (n - 1) // 2, n), f'The diagonal ({n}) and the entries above it ({n * (n - 1) // 2}) can be chosen. The rest is fixed.'


@t(14, 1, 'L2', 'The Grassmann formula')
def _(r):
    u, v = r.randint(3, 6), r.randint(2, 5)
    i = r.randint(1, min(u, v) - 1)
    return f'$dim(U) = {u}$, $dim(V) = {v}$ and $dim(U ∩ V) = {i}$. Find $dim(U + V)$.', N(u + v - i), nums(u + v - i, u + v, u + v + i, max(u, v)), f'${u} + {v} {MINUS} {i} = {u + v - i}$: the common part is counted once.'


@t(14, 1, 'L3', 'Subspaces that must meet')
def _(r):
    n = r.randint(4, 8)
    u, v = r.randint(n // 2 + 1, n - 1), r.randint(n // 2, n - 1)
    need(u + v > n)
    return f'$U$ and $V$ are subspaces of $ℝ{sup(n)}$ with dimensions {u} and {v}. What is the smallest possible dimension of $U ∩ V$?', N(u + v - n), nums(u + v - n, 0, min(u, v), abs(u - v)), f'$dim(U + V) ≤ {n}$, so $dim(U ∩ V) ≥ {u} + {v} {MINUS} {n}$.'


@t(14, 2, 'L1', 'Coordinates of a polynomial')
def _(r):
    a, b, c = nz(r, -5, 6), nz(r, -5, 6), nz(r, -5, 6)
    need(len({a, b, c}) == 3)
    p = lin([c, b, a], ['x²', 'x', ''])
    p = lin([c, b], ['x²', 'x']) + f' {MINUS if a < 0 else "+"} {N(abs(a))}'
    return f'Find the coordinates of $p = {p}$ in the basis $1, x, x²$.', V([a, b, c]), [V([c, b, a]), V([a, c, b]), V([b, a, c])], 'The order of the basis decides: first the constant, then $x$, then $x²$.'


@t(14, 2, 'L2', 'New coordinates')
def _(r):
    W, a, b = uni(r), nz(r, -3, 4), nz(r, -3, 4)
    need(abs(a) != abs(b))
    w1, w2 = [W[0][0], W[1][0]], [W[0][1], W[1][1]]
    v = app(W, [a, b])
    return f'Find the coordinates of ${V(v)}$ in the basis $w₁ = {V(w1)}$, $w₂ = {V(w2)}$.', V([a, b]), [V([b, a]), V(app(W, v)), V([a, -b]), V([-a, b])], f'${V(v)} = {lin([a, b], ["w₁", "w₂"])}$.'


@t(14, 2, 'L3', 'Matrix of the change of basis')
def _(r):
    W = uni(r)
    need(W != inv2(W) and W != T(W))
    w1, w2 = [W[0][0], W[1][0]], [W[0][1], W[1][1]]
    I = inv2(W)
    return f'The new basis is $w₁ = {V(w1)}$, $w₂ = {V(w2)}$. Which matrix turns usual coordinates into new coordinates?', MAT(I), [MAT(W), MAT(T(W)), MAT(T(I)), MAT([I[1], I[0]])], 'The matrix $W$ with columns $w₁, w₂$ turns new coordinates into usual ones. So we need its inverse.'


# ---------- 15. Complex numbers
@t(15, 1, 'L1', 'Product')
def _(r):
    a, b, c, d = nz(r, 1, 4), nz(r, -4, 4), nz(r, -3, 4), nz(r, -3, 4)
    x, y = a * c - b * d, a * d + b * c
    need(x and y)
    return f'Compute $({cplx(a, b)})({cplx(c, d)})$.', f'${cplx(x, y)}$', [f'${cplx(a * c + b * d, y)}$', f'${cplx(x, -y)}$', f'${cplx(a * c, b * d)}$'], f'Every term by every term, and $i² = {MINUS}1$.'


@t(15, 1, 'L2', 'Quotient')
def _(r):
    c, d, x, y = nz(r, 1, 3), nz(r, -3, 3), nz(r, -3, 4), nz(r, -3, 4)
    a, b = c * x - d * y, c * y + d * x
    need(a and b and abs(x) != abs(y))
    return f'Compute $({cplx(a, b)}) / ({cplx(c, d)})$.', f'${cplx(x, y)}$', [f'${cplx(x, -y)}$', f'${cplx(y, x)}$', f'${cplx(-x, y)}$'], f'Multiply above and below by the conjugate ${cplx(c, -d)}$. Below you get {c * c + d * d}.'


@t(15, 1, 'L3', 'De Moivre')
def _(r):
    n = r.choice([4, 6, 8, 10, 12, 14, 16])
    s = r.choice([1, -1])
    re, im = 1, 0
    for _ in range(n): re, im = re - im * s, re * s + im
    m = 2 ** (n // 2)
    o = [cplx(m, 0), cplx(-m, 0), cplx(0, m), cplx(0, -m)]
    return f'Compute $(1 {"+" if s > 0 else MINUS} i){sup(n)}$.', f'${cplx(re, im)}$', [f'${x}$' for x in o if x != cplx(re, im)], f'The modulus is $(√2){sup(n)} = {m}$, and the angle is ${n} · ({"" if s > 0 else MINUS}45°) = {N(s * 45 * n)}°$.'


@t(15, 2, 'L1', 'Modulus')
def _(r):
    a, b, c = r.choice([(3, 4, 5), (4, 3, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (12, 5, 13), (8, 6, 10), (9, 12, 15)])
    a, b = a * r.choice([1, -1]), b * r.choice([1, -1])
    return f'Find the modulus of ${cplx(a, b)}$.', N(c), nums(c, abs(a) + abs(b), a + b, c * c), f'$√({a * a} + {b * b}) = {c}$.'


@t(15, 2, 'L2', 'Quadratic equations')
def _(r):
    a, b = nz(r, -4, 4), r.randint(1, 5)
    need(abs(a) != b)
    o = lambda x, y: f'${N(x)} ± {"" if y == 1 else y}i$'
    eq = f'x² {MINUS if a > 0 else "+"} {2 * abs(a)}x + {a * a + b * b}'
    return f'Solve ${eq} = 0$ over $ℂ$.', o(a, b), [o(-a, b), o(a, 2 * b), 'there is no solution'], f'The number under the root is ${4 * a * a} {MINUS} {4 * (a * a + b * b)} = {N(-4 * b * b)}$, with the square roots $±{2 * b}i$.'


@t(15, 2, 'L3', 'Roots of order n')
def _(r):
    n, a = r.choice([3, 4, 5, 6, 8, 9, 10]), r.choice([2, 3, 1])
    return f'The solutions of $z{sup(n)} = {a ** n}$ are on a circle. What is its radius, and what is the angle between two neighbours?', f'radius {a}, angle {360 // n}°', [f'radius {a ** n if a > 1 else n}, angle {360 // n}°', f'radius {a}, angle {180 // n}°', f'radius {a}, angle {360 // (n - 1)}°'], f'The radius is the real root of order {n}. The {n} roots divide the full turn into {n} equal parts.'


# ---------- 16. Matrices of linear transformations
@t(16, 1, 'L1', 'Size of the matrix')
def _(r):
    a, b = r.sample([1, 2, 3, 4, 5], 2)
    return f'$T$ goes from the polynomials of degree at most {a} to the polynomials of degree at most {b}. What is the size of its matrix?', f'${b + 1} × {a + 1}$', [f'${a + 1} × {b + 1}$', f'${b} × {a}$', f'${a} × {b}$'], f'Columns: dim V = {a + 1}. Rows: dim W = {b + 1}.'


@t(16, 1, 'L2', 'A column of the matrix')
def _(r):
    k, n = r.choice([1, 2, 3]), r.choice([1, 2])
    a = r.randint(2, 6)
    # T(p) = a p' or T(p) = a x p', on degree <= 3
    c = [0] * 4
    c[k - 1 if n == 1 else k] = a * k
    w = [[0] * 4 for _ in range(3)]
    w[0][k if n == 1 else k - 1] = a * k; w[1][k - 1 if n == 1 else k] = a; w[2][k - 1 if n == 1 else k] = k if k != a else k + 1
    return f'On the polynomials of degree at most 3, $T(p) = {a}{"x" if n == 2 else ""}p′$. In the basis $1, x, x², x³$, what is the image of $x{sup(k) if k > 1 else ""}$, in coordinates?', V(c), [V(x) for x in w] + [V([0, 0, 0, 0])], f'$T(x{sup(k) if k > 1 else ""}) = {a * k}{["", "x", "x²", "x³"][k - 1 if n == 1 else k]}$.'


@t(16, 1, 'L3', 'The matrix in a new basis')
def _(r):
    W, A = uni(r), [[nz(r, -2, 3), r.randint(-2, 3)], [r.randint(-2, 3), nz(r, -2, 3)]]
    R, S = mul(inv2(W), mul(A, W)), mul(W, mul(A, inv2(W)))
    need(R != S and R != A)
    return f'$T$ has the matrix {MAT(A)}. The new basis is in the columns of $W$ = {MAT(W)}. What is the new matrix of $T$?', MAT(R), [MAT(S), MAT(mul(A, W)), MAT(T(R)), MAT(mul(inv2(W), A))], '$W⁻¹AW$: read it from the right. New coordinates to usual ones, then the map, then back.'


@t(16, 2, 'L2', 'From images to a matrix')
def _(r):
    a, b, c, d = [nz(r, -4, 5) for _ in range(4)]
    need(len({a, b, c, d}) == 4)
    nm = ['v₁', 'v₂']
    return f'$T(v₁) = {lin([a, c], nm)}$ and $T(v₂) = {lin([b, d], nm)}$. What is the matrix of $T$ in the basis $v₁, v₂$?', MAT([[a, b], [c, d]]), [MAT([[a, c], [b, d]]), MAT([[b, a], [d, c]]), MAT([[c, d], [a, b]])], 'The coordinates of $T(v₁)$ are the first column, and those of $T(v₂)$ the second one.'


@t(16, 2, 'L1', 'Similar matrices')
def _(r):
    A = [[nz(r, -3, 5), nz(r, -3, 4)], [nz(r, -3, 4), nz(r, -3, 5)]]
    d, s = det(A), A[0][0] + A[1][1]
    o = lambda x, y: f'det = ${N(x)}$, trace = ${N(y)}$'
    need(d != s and d)
    return f'$B$ is similar to {MAT(A)}. What are its determinant and its trace?', o(d, s), [o(s, d), o(-d, s), o(d, -s if s else 3), o(A[0][0] * A[1][1] + A[0][1] * A[1][0], s)], 'Similar matrices have the same determinant and the same trace.'


@t(16, 2, 'L3', 'Linearity again')
def _(r):
    p, q = [nz(r, -4, 5), nz(r, -4, 5)], [nz(r, -4, 5), nz(r, -4, 5)]
    d = [y - x for x, y in zip(p, q)]
    need(all(d))
    return f'$T$ is linear, $T(1, 0) = {V(p)}$ and $T(1, 1) = {V(q)}$. Find $T(0, 1)$.', V(d), [V([-x for x in d]), V([x + y for x, y in zip(p, q)]), V(q)], f'$(0, 1) = (1, 1) {MINUS} (1, 0)$, so take $T(1, 1) {MINUS} T(1, 0)$.'


# ---------- 17. Eigenvalues and eigenvectors
def eig2(r):
    """a 2 x 2 matrix with two different whole eigenvalues l, m and eigenvectors u, v"""
    W = uni(r)
    l, m = r.sample([-3, -2, -1, 1, 2, 3, 4, 5], 2)
    A = mul(W, mul([[l, 0], [0, m]], inv2(W)))
    need(all(abs(x) < 10 for row in A for x in row) and A[0][1] and A[1][0])
    return [[int(x) for x in row] for row in A], l, m, [W[0][0], W[1][0]], [W[0][1], W[1][1]]


def poly2(s, d): return f'λ²{"" if s == 0 else f" {MINUS if s > 0 else chr(43)} " + ("" if abs(s) == 1 else N(abs(s))) + "λ"}{"" if d == 0 else f" {MINUS if d < 0 else chr(43)} {N(abs(d))}"}'


@t(17, 1, 'L1', 'Testing an eigenvector')
def _(r):
    A, l, m, u, v = eig2(r)
    return f'{COL(u)} is an eigenvector of {MAT(A)}. What is its eigenvalue?', N(l), nums(l, m, -l, l + m), f'Multiply: the result is ${V([l * x for x in u])}$, that is ${N(l)}$ times the vector.'


@t(17, 1, 'L2', 'Characteristic polynomial')
def _(r):
    A, l, m, u, v = eig2(r)
    s, d = l + m, l * m
    need(s)
    return f'What is the characteristic polynomial of {MAT(A)}?', f'${poly2(s, d)}$', [f'${poly2(-s, d)}$', f'${poly2(s, -d)}$', f'${poly2(d, s)}$', f'${poly2(-s, -d)}$'], f'For 2 × 2: $λ² {MINUS} tr(A)λ + det(A)$, with trace ${N(s)}$ and determinant ${N(d)}$.'


@t(17, 1, 'L3', 'Finding an eigenvector')
def _(r):
    A, l, m, u, v = eig2(r)
    wrong = [w for w in ([u[1], u[0]], [u[0], -u[1]], v, [1, 1], [1, 0], [0, 1], [1, -1]) if any(w) and app(A, w) != [l * x for x in w]]
    return f'Which vector is an eigenvector of {MAT(A)} for $λ = {N(l)}$?', V(u), [V(w) for w in wrong], f'Solve $(A {MINUS} λI)v = 0$, or multiply to check: $Av = {V([l * x for x in u])}$.'


@t(17, 2, 'L1', 'Triangular matrices')
def _(r):
    a, b, c = r.sample([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3)
    p, q, s = [nz(r, -5, 7) for _ in range(3)]
    need({a, p, q} != {a, b, c} and {q, s, c} != {a, b, c})
    o = lambda *x: ', '.join(N(y) for y in x)
    return f'What are the eigenvalues of {MAT([[a, p, q], [0, b, s], [0, 0, c]])}?', o(a, b, c), [o(a, p, q), o(q, s, c), o(-a, -b, -c)], 'For a triangular matrix they are on the diagonal.'


@t(17, 2, 'L2', 'Eigenvalues of a 2 × 2 matrix')
def _(r):
    A, l, m, u, v = eig2(r)
    need(l + m and abs(l) != abs(m))
    o = lambda x, y: f'{N(min(x, y))} and {N(max(x, y))}'
    return f'Find the eigenvalues of {MAT(A)}.', o(l, m), [o(-l, -m), o(-l, m), o(l, -m), o(A[0][0], A[1][1])], f'${poly2(l + m, l * m)} = 0$ has the roots ${N(l)}$ and ${N(m)}$.'


@t(17, 2, 'L3', 'Trace and determinant')
def _(r):
    l, m = r.sample([-4, -3, -2, 2, 3, 4, 5, 6], 2)
    need(l + m)
    return f'A 2 × 2 matrix has trace ${N(l + m)}$, and one eigenvalue is ${N(l)}$. Find its determinant.', N(l * m), nums(l * m, l * (l + m), m, -l * m), f'The other eigenvalue is ${N(l + m)} {MINUS} ({N(l)}) = {N(m)}$. The determinant is their product.'


# ---------- 18. Diagonalization
@t(18, 1, 'L1', 'Matching C and D')
def _(r):
    a, b = r.sample([-4, -3, -2, -1, 2, 3, 4, 5, 6, 7], 2)
    return f'$Av₁ = {N(a)}v₁$, $Av₂ = {N(b)}v₂$ and $C = (v₁ v₂)$. What is $C⁻¹AC$?', MAT([[a, 0], [0, b]]), [MAT([[b, 0], [0, a]]), MAT([[0, a], [b, 0]]), MAT([[a, b], [0, 0]])], 'The eigenvalues are on the diagonal, in the same order as the columns of $C$.'


@t(18, 1, 'L2', 'Geometric multiplicity')
def _(r):
    n = r.randint(3, 7)
    k, l = r.randint(1, n - 1), nz(r, -4, 5)
    return f'$A$ is ${n} × {n}$ and $rk(A {MINUS if l > 0 else "+"} {"" if abs(l) == 1 else abs(l)}I) = {k}$. What is the geometric multiplicity of $λ = {N(l)}$?', N(n - k), nums(n - k, k, n, 1), f'It is the dimension of the eigenspace: ${n} {MINUS} {k} = {n - k}$.'


@t(18, 1, 'L3', 'Spot the matrix that fails')
def _(r):
    a, b, c = nz(r, -3, 4), nz(r, 1, 4), nz(r, 1, 4)
    d = a + r.choice([1, 2, -1])
    return 'Which matrix is not diagonalizable over $ℝ$?', MAT([[a, b], [0, a]]), [MAT([[a, 0], [0, a]]), MAT([[a, b], [0, d]]), MAT([[a, c], [c, d]])], f'${N(a)}$ is a double root, but $A {MINUS} λI$ has rank 1, so there is only one independent eigenvector.'


@t(18, 2, 'L1', 'Eigenvalues of a power')
def _(r):
    a, b = r.sample([-3, -2, -1, 2, 3, 4], 2)
    k = r.choice([2, 3])
    need(abs(a) != abs(b))
    o = lambda x, y: f'{N(x)} and {N(y)}'
    return f'$A$ has the eigenvalues ${N(a)}$ and ${N(b)}$. What are the eigenvalues of $A{sup(k)}$?', o(a ** k, b ** k), [o(k * a, k * b), o(a, b), o(-a ** k, -b ** k), o(a + k, b + k)], f'$A{sup(k)}v = λ{sup(k)}v$: take the power of each eigenvalue.'


@t(18, 2, 'L2', 'Trace of a power')
def _(r):
    a, b = r.sample([-2, -1, 1, 2, 3], 2)
    k = r.choice([2, 3, 4])
    s = a ** k + b ** k
    need(s != (a + b) ** k)
    return f'$A$ is similar to {MAT([[a, 0], [0, b]])}. Find the trace of $A{sup(k)}$.', N(s), nums(s, (a + b) ** k, k * (a + b), (a * b) ** k), f'$A{sup(k)}$ is similar to the diagonal matrix with ${N(a ** k)}$ and ${N(b ** k)}$.'


@t(18, 2, 'L4', 'Diagonalizable with a parameter')
def _(r):
    c, b = nz(r, -4, 5), nz(r, 1, 4)
    if r.random() < .5: return f'For which $k$ is {MAT([["k", b], [0, c]])} diagonalizable?', f'for every $k ≠ {N(c)}$', [f'only for $k = {N(c)}$', 'for every $k$', 'for no $k$'], f'If $k ≠ {N(c)}$ the eigenvalues are different. If $k = {N(c)}$ the double eigenvalue has only one independent eigenvector.'
    return f'For which $k$ is {MAT([[c, "k"], [0, c]])} diagonalizable?', 'only for $k = 0$', ['for every $k$', 'for every $k ≠ 0$', 'for no $k$'], f'${N(c)}$ is a double eigenvalue. We need $rk(A {MINUS} λI) = 0$, so $k = 0$.'


# ---------- 19. The spectral theorem
@t(19, 1, 'L1', 'Scalar product')
def _(r):
    u, v = [nz(r, -4, 5) for _ in range(3)], [nz(r, -4, 5) for _ in range(3)]
    p = [x * y for x, y in zip(u, v)]
    return f'Compute ${V(u)} · {V(v)}$.', N(sum(p)), nums(sum(p), sum(map(abs, p)), -sum(p), p[0] + p[1] - p[2]), f'Entry by entry, then add: ${N(p[0])} + ({N(p[1])}) + ({N(p[2])})$.'


@t(19, 1, 'L2', 'Orthogonal vectors')
def _(r):
    a, b, c, d, e = nz(r, -4, 5), nz(r, -3, 4), nz(r, -4, 5), nz(r, -3, 4), nz(r, 1, 3)
    k = Q(-(a * c + b * d), e)
    need(k.denominator == 1 and k)
    return f'For which $k$ are ${V([a, b])[:-1]}, k)$ and ${V([c, d, e])}$ orthogonal?', f'$k = {N(k)}$', [f'$k = {N(x)}$' for x in (-k, k + 1, a * c + b * d + 3, k - 2)], f'The scalar product is ${N(a * c + b * d)} + {"" if e == 1 else e}k$. It must be 0.'


@t(19, 1, 'L3', 'One step of Gram–Schmidt')
def _(r):
    u, k = r.choice([[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, -1, 0], [1, 1, 1], [1, -1, 1], [1, 0, -1]]), nz(r, -3, 3)
    w = [nz(r, -4, 5) for _ in range(3)]
    n = sum(x * x for x in u)
    need(sum(x * y for x, y in zip(u, w)) == k * n)
    z = [y - k * x for x, y in zip(u, w)]
    need(any(z))
    return f'Let $u = {V(u)}$ and $w = {V(w)}$. Subtract from $w$ its projection onto $u$.', V(z), [V([y + k * x for x, y in zip(u, w)]), V([k * x for x in u]), V([y - k * n * x for x, y in zip(u, w)])], f'$w · u = {k * n}$'.replace('-', MINUS) + f' and $u · u = {n}$, so subtract ${N(k)}u$.'


@t(19, 2, 'L1', 'Who has an orthonormal basis of eigenvectors?')
def _(r):
    a, b, c, d = nz(r, -4, 5), nz(r, 1, 5), nz(r, -4, 5), nz(r, 1, 4)
    return 'Which matrix has an orthonormal basis of eigenvectors?', MAT([[a, b], [b, c]]), [MAT([[a, b], [-b, c]]), MAT([[a, b + d], [b, c]]), MAT([[a, d], [0, c]])], 'By the spectral theorem: exactly the symmetric matrices.'


@t(19, 2, 'L2', 'The second eigenvector')
def _(r):
    a, b = nz(r, 1, 5), nz(r, -5, 5)
    need(a != abs(b))
    l, m = r.sample([1, 2, 3, 4, 5, 6], 2)
    return f'A symmetric 2 × 2 matrix has the eigenvalues {l} and {m}. ${V([a, b])}$ belongs to {l}. Which vector belongs to {m}?', V([-b, a]), [V([b, a]), V([a, -b]), V([-a, -b])], f'It must be orthogonal: ${V([a, b])} · {V([-b, a])} = 0$.'


@t(19, 2, 'L3', 'Symmetric with a parameter')
def _(r):
    k, a, b = nz(r, -4, 5), r.randint(2, 4), r.randint(1, 3)
    need(a != b)
    c = (a - b) * k
    tx = lambda q, s: lin([q], ['k']) + (f' {MINUS if s < 0 else "+"} {N(abs(s))}' if s else '')
    return f'For which $k$ does {MAT([[nz(r, 1, 5), tx(a, 0)], [tx(b, c), nz(r, -4, 5)]])} have an orthonormal basis of eigenvectors?', f'$k = {N(k)}$', [f'$k = {N(-k)}$', f'$k ≠ {N(k)}$', 'for every $k$'], f'The matrix must be symmetric: ${tx(a, 0)} = {tx(b, c)}$.'


# ---------- 20. Quadratic forms
def form2(a, b, c):
    s = lin([a], ['x²']) if a else ''
    for q, n in ((2 * b, 'xy'), (c, 'y²')):
        if q: s += (f' {MINUS if q < 0 else "+"} ' if s else MINUS if q < 0 else '') + ('' if abs(q) == 1 else N(abs(q))) + n
    return s


@t(20, 1, 'L1', 'The matrix of a form')
def _(r):
    a, b, c = nz(r, -4, 5), nz(r, -4, 5), nz(r, -4, 5)
    need(a != c)
    return f'Which matrix belongs to $φ = {form2(a, b, c)}$?', MAT([[a, b], [b, c]]), [MAT([[a, 2 * b], [2 * b, c]]), MAT([[a, 2 * b], [0, c]]), MAT([[c, b], [b, a]])], f'The squares go on the diagonal. The mixed coefficient ${N(2 * b)}$ is shared: ${N(b)}$ on each side.'


SIGN = ['positive definite', 'positive semidefinite', 'negative definite', 'negative semidefinite', 'indefinite']


def signof(ls): return SIGN[4] if min(ls) < 0 < max(ls) else SIGN[0] if min(ls) > 0 else SIGN[2] if max(ls) < 0 else SIGN[1] if max(ls) > 0 else SIGN[3]


@t(20, 1, 'L2', 'Sign from the eigenvalues')
def _(r):
    k = r.choice(range(5))
    a, b, c = r.randint(1, 5), r.randint(1, 5), r.randint(1, 5)
    ls = [[a, b, c], [a, 0, c], [-a, -b, -c], [-a, 0, -c], [a, -b, c]][k]
    o = [x for x in SIGN if x != SIGN[k]]
    r.shuffle(o)
    return f'The matrix of a quadratic form has the eigenvalues ${N(ls[0])}$, ${N(ls[1])}$ and ${N(ls[2])}$. The form is …', SIGN[k], o, ['All are positive.', 'None is negative, and 0 is there.', 'All are negative.', 'None is positive, and 0 is there.', 'There are positive and negative ones.'][k]


@t(20, 1, 'L3', 'Sign of a 2 × 2 form')
def _(r):
    a, b, c = nz(r, -5, 6), nz(r, -4, 4), nz(r, -5, 6)
    d, s = a * c - b * b, a + c
    k = SIGN[4] if d < 0 else SIGN[1 if s > 0 else 3] if d == 0 else SIGN[0 if s > 0 else 2]
    o = [x for x in SIGN if x != k]
    r.shuffle(o)
    return f'What is the sign of $φ = {form2(a, b, c)}$?', k, o, f'The determinant is ${N(d)}$ and the trace is ${N(s)}$. ' + ('Negative determinant: one positive and one negative eigenvalue.' if d < 0 else 'Determinant 0: one eigenvalue is 0, and the other has the sign of the trace.' if d == 0 else 'Positive determinant: both eigenvalues have the sign of the trace.')


@t(20, 2, 'L2', 'Canonical form')
def _(r):
    a, b = nz(r, -3, 5), nz(r, 1, 4)
    l, m = a + b, a - b
    need(l and m and abs(l) != abs(m))
    o = lambda x, y: f'${form2(x, 0, y).replace("x", "X").replace("y", "Y")}$'
    return f'What is the canonical form of $φ = {form2(a, b, a)}$?', o(l, m), [o(a, a), o(-l, -m), o(a + 2 * b, a - 2 * b) if (a + 2 * b) and (a - 2 * b) else o(l + 1, m), o(l, -m)], f'The matrix is {MAT([[a, b], [b, a]])}, with the eigenvalues ${N(l)}$ and ${N(m)}$.'


@t(20, 2, 'L1', 'Counting sign changes')
def _(r):
    ls = [nz(r, -4, 5) for _ in range(3)]
    e1, e2, e3 = sum(ls), ls[0] * ls[1] + ls[0] * ls[2] + ls[1] * ls[2], ls[0] * ls[1] * ls[2]
    need(e1 and e2 and len(set(ls)) == 3)
    k = sum(x > 0 for x in ls)
    p = f'{MINUS}λ³'
    for q, n in ((e1, 'λ²'), (-e2, 'λ'), (e3, '')): p += f' {MINUS if q < 0 else "+"} ' + ('' if abs(q) == 1 and n else N(abs(q))) + n
    sg = ', '.join('+' if x > 0 else MINUS for x in (-1, e1, -e2, e3))
    return f'A symmetric matrix has $p(λ) = {p}$. How many eigenvalues are positive?', N(k), [N(x) for x in range(4) if x != k], f'Signs: {sg}. The number of changes is {k}.'


@t(20, 2, 'L4', 'Positive definite with a parameter')
def _(r):
    s, a = r.randint(2, 7), r.choice([1, 1, 4])
    lim = Q(s) * (2 if a == 4 else 1)
    return f'For which $k$ is $φ = {lin([a], ["x²"])} + 2kxy + {s * s}y²$ positive definite?', f'${N(-lim)} < k < {N(lim)}$', [f'$k > {N(lim)}$', f'$k < {N(lim)}$', f'$k ≠ ±{N(lim)}$'], f'We need ${a * s * s} {MINUS} k² > 0$. The trace is positive.'


def sup(n): return str(n).translate(str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹'))
