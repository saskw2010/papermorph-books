"""Build the data of the revision tools from the chapters, bank.py and facts.py.

    python tools/linear-algebra-geometry/build_companions.py

Writes site/…/assessments/assessments-data.js, site/…/stickers/stickers-data.js and books/…/noor-pack/*.json.
The same seed always gives the same questions. Mind maps come afterwards from build_mindmaps.py.
"""
import json, pathlib, random, re, subprocess
import bank, facts

ROOT = pathlib.Path(__file__).resolve().parents[2]
SLUG = 'linear-algebra-geometry'
SITE, PACK = ROOT / 'site' / SLUG, ROOT / 'books' / SLUG / 'noor-pack'
TITLE = 'Linear Algebra and Geometry'
LIVE = f'https://saskw2010.github.io/papermorph-books/{SLUG}/'
UNITS = [('Linear systems', [1, 2], '#60a5fa'), ('Vectors in ℝⁿ', [3, 4, 5], '#fb923c'), ('Linear transformations', [6, 7, 8, 9], '#34d399'),
         ('The algebra of matrices', [10, 11, 12, 13], '#f472b6'), ('Spaces and coordinates', [14, 15, 16], '#c084fc'), ('Diagonalization', [17, 18, 19, 20], '#fbbf24')]
UNIT = {c: u for u, (_, cs, _) in enumerate(UNITS, 1) for c in cs}

NODE = r"""
const fs = require('fs'), vm = require('vm'), out = {};
for (let n = 1; n <= 20; n++) {
  const c = 'ch' + String(n).padStart(2, '0'), h = fs.readFileSync(process.argv[1] + '/' + c + '/index.html', 'utf8');
  let study = null;
  const a = h.indexOf('BOOK_STUDY.register('), b = h.indexOf('\nconst ', a);
  const code = h.slice(a, h.indexOf('\n', h.lastIndexOf('});', b < 0 ? h.length : b)));
  const ch = vm.runInNewContext('(' + h.match(/const CHAPTER = (\{.*?\});/)[1] + ')');
  vm.runInNewContext(code, { CHAPTER: ch, BOOK_STUDY: { register: x => { study = x; } } });
  out[n] = { ...study, name: ch.title, minutes: ch.minutes, ids: [...h.matchAll(/^\s*\[?'([a-z_0-9]+)',/gm)].map(m => m[1]) };
}
process.stdout.write(JSON.stringify(out));
"""
CH = {int(k): v for k, v in json.loads(subprocess.check_output(['node', '-e', NODE, str(SITE)], text=True, encoding='utf-8')).items()}

used = set()


def make(ch, i, rnd):
    """question number i (0-5) of a chapter, new numbers, never the same question twice"""
    skill, level, topic, f = bank.B[ch][i]
    for _ in range(4000):
        try: q, a, wrong, exp = f(rnd)
        except bank.Again: continue
        w = [x for x in dict.fromkeys(wrong) if x != a][:3]
        key = q + '#' + '|'.join(sorted(w + [a]))
        if len(w) < 3 or key in used: continue
        used.add(key)
        return dict(q=q, right=a, wrong=w, exp=exp, topic=topic, level=level, skill=skill, ch=ch, i=i)
    raise SystemExit(f'no new question: chapter {ch}, template {i + 1}')


turn = 0


def balance(qs, rnd):
    """spread the right answers evenly over A, B, C, D, also from one set to the next"""
    global turn
    place = [(turn + k) % 4 for k in range(len(qs))]
    turn += len(qs)
    rnd.shuffle(place)
    out = []
    for q, p in zip(qs, place):
        w = q['wrong'][:]
        rnd.shuffle(w)
        opts = w[:p] + [q['right']] + w[p:]
        out.append({**{k: q[k] for k in ('q', 'exp', 'topic', 'level', 'ch', 'skill', 'i')}, 'opts': opts, 'ans': p})
    return out


slim = lambda qs, ch=False: [{k: q[k] for k in ('q', 'opts', 'ans', 'exp', 'topic', 'level') + (('ch',) if ch else ())} for q in qs]
forms = {}
for ch in range(1, 21):
    for f in 'ABC':
        rnd = random.Random(f'{ch}{f}')
        forms[ch, f] = balance([make(ch, i, rnd) for i in range(6)], rnd)

# one timed test for each unit: 12 questions spread over its chapters
tests = []
for u, (name, cs, _) in enumerate(UNITS, 1):
    rnd, n = random.Random(f'unit{u}'), 12 // len(cs)
    pick = {6: [0, 1, 2, 3, 4, 5], 4: [1, 2, 4, 5], 3: [1, 2, 5]}[n]
    tests.append({'title': f'Unit {u}: {name}', 'minutes': 25, 'questions': slim(balance([make(c, i, rnd) for c in cs for i in pick], rnd), True)})

# the final: 30 questions, two in the longer chapters and one in the others
rnd = random.Random('final')
COUNT = {c: 2 if c in (2, 5, 7, 9, 11, 12, 14, 17, 18, 20) else 1 for c in range(1, 21)}
final = slim(balance([make(c, i, rnd) for c in range(1, 21) for i in ([2, 5] if COUNT[c] == 2 else [rnd.choice([2, 5])])], rnd), True)

exams = []
for key in ('midterm', 'final'):
    e = facts.WRITTEN[key]
    exams.append({**{k: e[k] for k in ('title', 'minutes', 'covers', 'note')}, 'exercises': [
        {**x, 'parts': [{'q': q, 'steps': s} for q, s in x['parts']]} for x in e['exercises']]})

data = {
    'slug': SLUG, 'title': TITLE,
    'units': [{'unit': u, 'title': n, 'color': c, 'chapters': cs} for u, (n, cs, c) in enumerate(UNITS, 1)],
    'chapters': [{'n': c, 'unit': UNIT[c], 'title': CH[c]['name'], 'minutes': CH[c]['minutes'], 'skills': [s for s, _ in facts.SKILLS[c]],
                  'forms': {f: slim(forms[c, f]) for f in 'ABC'}} for c in range(1, 21)],
    'trueFalse': [{'ch': c, 'unit': UNIT[c], 'q': q, 'ans': bool(a), 'exp': e} for c in range(1, 21) for a, _, q, e in facts.TF[c]],
    'tests': tests,
    'final': {'title': 'Final exam (30 questions)', 'minutes': 75, 'questions': final},
    'midtermWritten': exams[0], 'finalWritten': exams[1],
    'glossary': [{'term': t[0], 'form': t[1], 'def': t[2], 'ch': c} for c in range(1, 21) for t in CH[c]['terms']],
}


def texts(x):
    if isinstance(x, str): yield x
    elif isinstance(x, dict):
        for k, v in x.items():
            if k not in ('color', 'slug'): yield from texts(v)
    elif isinstance(x, list):
        for v in x: yield from texts(v)


for s in texts(data):
    if s.count('$') % 2 or any('{' in x for x in s.split('$')[1::2]): raise SystemExit('markup: ' + s)
    if re.search(r'(?<![A-Za-z])-\d', s): raise SystemExit('hyphen instead of minus: ' + s)

(SITE / 'assessments').mkdir(exist_ok=True)
(SITE / 'assessments' / 'assessments-data.js').write_text('window.LA_ASSESS = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8', newline='\n')

# ---------- cards
cards = []


def card(c, kind, n, badge, **kw):
    cards.append({'id': f'ch{c:02d}-{kind}-{n}', 'unit': UNIT[c], 'chapter': c, 'chapterId': f'ch{c:02d}', 'chapterTitle': CH[c]['name'], 'type': kind, 'badge': badge, **{k: v for k, v in kw.items() if v}})


for c in range(1, 21):
    s = CH[c]
    for n, (a, b) in enumerate(facts.TRAPS[c], 1): card(c, 'trap', n, '⚠️ Exam trap', front=a, back=b)
    for n, (_, title, steps) in enumerate([o for o in facts.RECIPES.values() if o[0] == c], 1): card(c, 'recipe', n, '🧭 Recipe', front=title, steps=steps)
    for n, (a, b, d) in enumerate(s['laws'], 1): card(c, 'law', n, '📐 Rule', front=a, formula=b, back=d)
    for n, (a, b, d) in enumerate(s['terms'], 1): card(c, 'term', n, '🔤 Definition', front=a, formula=b, back=d)
    for n, x in enumerate(s['comparisons'], 1): card(c, 'compare', n, '⚖️ Comparison', front=x['title'], table={'headers': x['headers'], 'rows': x['rows']})
    for n, (a, b) in enumerate(s['whyList'], 1): card(c, 'why', n, '💡 Why', front=a, back=b)
counts = {}
for x in cards: counts[x['type']] = counts.get(x['type'], 0) + 1
sdata = {'bookSlug': SLUG, 'bookTitle': TITLE, 'liveUrl': LIVE, 'total': len(cards), 'counts': counts,
         'units': [{'unit': u, 'title': n, 'color': c} for u, (n, _, c) in enumerate(UNITS, 1)],
         'chapters': [{'chapter': c, 'unit': UNIT[c], 'chapterId': f'ch{c:02d}', 'title': CH[c]['name']} for c in range(1, 21)], 'stickers': cards}
(SITE / 'stickers').mkdir(exist_ok=True)
(SITE / 'stickers' / 'stickers-data.js').write_text('window.STICKERS_DATA = ' + json.dumps(sdata, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8', newline='\n')


# ---------- Noor Arena pack (plain text: no markup there)
def plain(s):
    def m(k):
        p = k.group(1).split('|')
        rows, bar = [r.split(',') for r in p[0].split(';')], int(p[1]) if len(p) > 1 else None
        if len(rows[0]) == 1: return '(' + ', '.join(r[0].strip() for r in rows) + ')'
        return '[' + ' ; '.join(', '.join(r) if bar is None else ', '.join(r[:bar]) + ' | ' + ', '.join(r[bar:]) for r in rows) + ']'
    return re.sub(r'\s+', ' ', re.sub(r'\{m\|([^}]*)\}', m, s).replace('$', '')).strip()


sid = lambda c, k: f'LAG1-C{c:02d}-S{k}'
TIME = {'L1': 45, 'L2': 75, 'L3': 120, 'L4': 180}
tree = {'bookSlug': SLUG, 'subject': 'Linear Algebra and Geometry', 'grade': 'University, year 1', 'version': '1.0.0', 'units': [
    {'unitId': f'u{u:02d}', 'title': n, 'chapters': [{'chapterId': f'ch{c:02d}', 'title': CH[c]['name'], 'skills': [
        {'skillId': sid(c, k), 'title': t, 'chapterId': f'ch{c:02d}', 'beatId': b, 'difficultyRange': ['L1', 'L2', 'L3', 'L4']} for k, (t, b) in enumerate(facts.SKILLS[c], 1)]} for c in cs]}
    for u, (n, cs, _) in enumerate(UNITS, 1)]}
for c in range(1, 21):
    for _, b in facts.SKILLS[c]:
        if b not in CH[c]['ids']: raise SystemExit(f'ch{c:02d} has no scene {b}')
PACK.mkdir(parents=True, exist_ok=True)
dump = lambda name, x: (PACK / name).write_text(json.dumps(x, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
dump('skills-tree.json', tree)
for u, (n, cs, _) in enumerate(UNITS, 1):
    qs, per = [], {2: 7, 3: 5, 4: 4}[len(cs)]
    for c in cs:
        for k in (1, 2):
            a, _, st, ex = [x for x in facts.TF[c] if x[1] == k][0]
            qs.append(dict(skillId=sid(c, k), difficulty='L2', type='tf', timeLimitSec=40, status='Draft', stem=plain(st), answer=bool(a), remediation=plain(ex)))
            base = (k - 1) * 3
            for f, i in [('A', 2), ('B', 1), ('C', 0), ('B', 2), ('C', 1), ('A', 0)][:per - 1]:
                q = next(x for x in forms[c, f] if x['i'] == base + i)
                o = [plain(x) for x in q['opts']]
                if len(set(o)) != 4: raise SystemExit('equal options in plain text: ' + q['q'])
                stem = plain(q['q'])
                if ' ; ' in stem + ''.join(o): stem += ' (In a matrix, “;” starts a new row.)'
                item = dict(skillId=sid(c, k), difficulty=q['level'], type='mcq', timeLimitSec=TIME[q['level']], status='Draft', stem=stem, remediation=plain(q['exp']))
                if (f, i) == ('B', 2) and re.fullmatch(r'−?\d+', o[q['ans']]): item.update(type='fill', answer=o[q['ans']].replace('−', '-'))
                else: item.update(options=o, answerIndex=q['ans'])
                qs.append(item)
    dump(f'u{u:02d}.bank.json', {'questions': [{'id': f'lag1-u{u}-{j:03d}', **q} for j, q in enumerate(qs, 1)]})

R = lambda a, b: list(range(a, b + 1))
GEN = [
    ('free-variables', 2, 1, 'L2', 'A consistent linear system has {n} unknowns and {r} pivots. How many parameters do its solutions have?', {'n': R(6, 9), 'r': R(2, 5)}, 'n - r', 'parameters', 'Parameters = unknowns − pivots = {n} − {r}'),
    ('row-operation', 1, 1, 'L2', 'Row 1 is (1, {b}) and row 2 is ({k}, {d}). After R2 → R2 − {k} R1, what is the last entry of row 2?', {'b': R(2, 6), 'k': R(2, 5), 'd': R(1, 9)}, 'd - k * b', 'number', 'New entry = {d} − {k} × {b}'),
    ('combination-entry', 3, 1, 'L1', 'Let u = ({a}, {b}) and v = ({c}, {d}). What is the first entry of 2u + 3v?', {'a': R(1, 5), 'b': R(1, 5), 'c': R(1, 5), 'd': R(1, 5)}, '2 * a + 3 * c', 'number', 'First entries: 2 × {a} + 3 × {c}'),
    ('max-independent', 5, 2, 'L2', 'The {n} columns of a matrix with {m} rows are independent. What is the rank of the matrix?', {'n': R(2, 5), 'm': R(6, 9)}, 'n', 'pivots', 'Independent columns: a pivot in each of the {n} columns'),
    ('matrix-vector-entry', 6, 1, 'L1', 'A row of a matrix is ({a}, {b}, {c}) and x = ({p}, {q}, 1). What is this entry of the product?', {'a': R(1, 5), 'b': R(1, 5), 'c': R(1, 5), 'p': R(1, 4), 'q': R(2, 4)}, 'a * p + b * q + c', 'number', '{a} × {p} + {b} × {q} + {c} × 1'),
    ('kernel-dimension', 9, 1, 'L2', 'A linear map from a space of dimension {n} has an image of dimension {r}. What is the dimension of its kernel?', {'n': R(6, 10), 'r': R(2, 6)}, 'n - r', 'dimension', 'dim Ker = {n} − {r}'),
    ('det-two-by-two', 12, 1, 'L1', 'Find the determinant of the matrix with the rows ({a}, {b}) and ({c}, {d}).', {'a': R(2, 7), 'b': R(1, 5), 'c': R(1, 5), 'd': R(2, 7)}, 'a * d - b * c', 'number', 'ad − bc = {a} × {d} − {b} × {c}'),
    ('det-of-multiple', 12, 2, 'L3', 'A is a 3 × 3 matrix with determinant {d}. Find the determinant of {k}A.', {'d': R(2, 6), 'k': [2, 3, 4]}, 'k ** 3 * d', 'number', 'The factor comes out of each of the three rows: {k}³ × {d}'),
    ('grassmann', 14, 1, 'L2', 'dim U = {u}, dim V = {v} and dim(U ∩ V) = {i}. Find dim(U + V).', {'u': R(4, 7), 'v': R(3, 6), 'i': [1, 2, 3]}, 'u + v - i', 'dimension', '{u} + {v} − {i}'),
    ('matrix-space', 14, 1, 'L1', 'What is the dimension of the space of {m} × {n} matrices?', {'m': R(2, 6), 'n': R(2, 6)}, 'm * n', 'dimension', 'One number for each entry: {m} × {n}'),
    ('second-eigenvalue', 17, 2, 'L3', 'A 2 × 2 matrix has trace {t}, and one of its eigenvalues is {l}. Find its determinant.', {'t': R(5, 9), 'l': R(1, 4)}, 'l * (t - l)', 'number', 'The other eigenvalue is {t} − {l}. The determinant is the product of the two.'),
    ('canonical-sum', 20, 2, 'L3', 'φ = {a}x² + {d}xy + {a}y². What is the larger eigenvalue of its matrix?', {'a': R(3, 7), 'd': [2, 4, 6]}, 'a + d / 2', 'number', 'The eigenvalues are {a} ± {d}/2; take the larger one'),
]
dump('generators.json', {'generators': [dict(generatorId=f'gen-lag1-{g}', skillId=sid(c, k), difficulty=l, templateAr=t, variables=v, formula=f, unit=un, stepsAr=s) for g, c, k, l, t, v, f, un, s in GEN]})
print('questions', len(used), '| true/false', len(data['trueFalse']), '| glossary', len(data['glossary']), '| cards', len(cards), counts, '| final', len(final))
