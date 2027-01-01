"""Generate the interactive animated industrial safety chapter (ch01)
and dual Arabic narration JSONs (ar Salma / ar-m Hamed) for textile-safety-demo.
"""
import json
import pathlib
import re
import subprocess
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE = ROOT / "site" / "textile-safety-demo"
CONTENT = ROOT / "content" / "textile-safety-demo"


def js(val):
    return json.dumps(val, ensure_ascii=False)


TITLE = "السلامة المهنية وحماية العامل أثناء تشغيل ماكينات الغزل والنسيج"
SUBTITLE = "الوحدة التجريبية · تدريب عملي لمصانع العزل والغزل والنسيج"
LAB_TAG = "🧪 مختبر محاكاة السلامة"

VOCAB = [
    ("معدات الوقاية (\u2066PPE\u2069)", "وقاية شخصية", "واقيات السمع (≥ \u206685 dB\u2069)، كمامة \u2066N95\u2069، نظارة، حذاء أمان، وملابس محكمة بلا أطراف سائبة."),
    ("نقاط الانحشار (\u2066Nip Points\u2069)", "خطر ميكانيكي", "منطقة التقاء درافيل أو تروس أو سيور متقابلة تسحب اليد أو الملابس خلال أجزاء من الثانية."),
    ("العزل والقفل (\u2066LOTO\u2069)", "إجراء صيانة", "فصل مصدر الطاقة وقفله بقفل شخصي ووضع بطاقة تحذير قبل فتح أي غطاء أو صيانة الماكينة."),
    ("الحاجز الواقي و\u2066E-Stop\u2069", "حماية هندسية", "شبكة أو غطاء يمنع الوصول للأجزاء الدوّارة، وزر فطري أحمر يوقف الماكينة فوراً عند الطوارئ."),
    ("تغبّر الرئة وحرائق الوبر", "مخاطر بيئية", "استنشاق غبار القطن يسبّب تهيّج وضيق تنفس مزمن، وتراكم الوبر مع شرارة كهربائية يشعل حريقاً سريعاً."),
]

LAWS = [
    ("فحص ما قبل التشغيل", "أول دقيقتين قبل الضغط على تشغيل", "تأكّد من ثبات الحواجز الواقية، سلامة زر \u2066E-Stop\u2069، خلوّ الماكينة من الأدوات، وارتداء \u2066PPE\u2069 كاملة."),
    ("المحظورات القاتلة أثناء الدوران", "ممنوع تماماً والماكينة تعمل", "يُحظر إدخال اليد أو إزالة خيط متشابك أو التنظيف بالهواء المضغوط أو ارتداء خواتم وملابس فضفاضة."),
    ("خطوات \u2066LOTO\u2069 الخمس", "إيقاف ← فصل ← قفل ← تحقّق ← صيانة", "أبلغ الزملاء، أوقف التشغيل، افصل الكهرباء/الهواء، ثبّت قفلك وبطاقتك، وتحقق من صفر الطاقة."),
]

EXAMPLES = [
    ("تشابك خيط أثناء الدوران", "أوقف الماكينة أولاً واضغط \u2066E-Stop\u2069 عند الخطر.", "لا تسحب الخيط بيدك أبداً بينما الدرافيل دوّارة؛ انتظر التوقف الكامل ثم عالج العطل."),
    ("تنظيف الوبر والغبار", "استخدم الشفط الصناعي مع كمامة \u2066N95\u2069.", "الهواء المضغوط يطير الوبر نحو العيون والرئتين ويرفع خطر الشرارة والحريق داخل المصنع."),
    ("حريق وبر أو لوحة كهربائية", "طفاية \u2066CO₂\u2069 أو البودرة الجافة فقط.", "يُمنع استخدام الماء مع الحرائق الكهربائية منعاً باتاً لتفادي خطر الصعق الكهربائي."),
]

SKILL_CARDS = [
    ("انضباط الملابس", "بلا أطراف سائبة", "اربط الشعر الطويل، اخلع الخواتم والساعات، وأحكم إغلاق أكمام الأفرول قبل الاقتراب من النول."),
    ("السمع والتنفس", "ضوضاء ≥ \u206685 dB\u2069", "التعرّض اليومي للضوضاء العالية يضعف السمع تدريجياً، وغبار القطن يتطلب كمامة \u2066N95\u2069."),
    ("الاستجابة للطوارئ", "اعرف مكان \u2066E-Stop\u2069", "احفظ موقع أقرب زر إيقاف طارئ وطفاية \u2066CO₂\u2069 ومخرج الطوارئ في خط الإنتاج."),
]

COMPARISON = {
    "title": "مقارنة بين التصرف الخاطئ القاتل والتصرف الآمن داخل صالة الإنتاج",
    "headers": ["الموقف", "التصرف الخاطئ (خطر شديد)", "التصرف الآمن (قاعدة المصنع)"],
    "rows": [
        ["تشابك خيط أو قماش", "سحبه باليد أثناء دوران الدرافيل", "إيقاف الماكينة تماماً وعزلها قبل التدخل"],
        ["تراكم وبر القطن", "نفخه بالهواء المضغوط في الهواء", "الشفط الصناعي مع كمامة \u2066N95\u2069"],
        ["صيانة تروس النول", "الاكتفاء بزر الإيقاف العادي فقط", "تطبيق خطوات \u2066LOTO\u2069 الخمس وقفل القاطع"],
        ["حريق وبر كهربائي", "سكب الماء على اللوحة أو الماكينة", "فصل الكهرباء وطفاية \u2066CO₂\u2069 أو البودرة"],
    ],
}

WHY = [
    ("لماذا تُعد نقاط الانحشار أخطر جزء في ماكينة النسيج؟", "لأن التقاء الدرافيل المتقابلة بسرعة عالية يسحب اليد أو الملابس بقوة خلال جزء من الثانية."),
    ("لماذا نستخدم قفل \u2066LOTO\u2069 ولا نكتفي بزر الإيقاف العادي؟", "لمنع أي عامل آخر من إعادة تشغيل الماكينة بالخطأ أثناء وجود الفني داخل منطقة التروس."),
    ("ماذا يحدث عند تنظيف الوبر بالهواء المضغوط؟", "ينتشر غبار القطن في الجو فيسبّب تغبّر الرئة وإصابات العين ويرفع احتمال اشتعال حريق خاطف."),
    ("لماذا يُمنع استخدام الماء في حرائق اللوحات الكهربائية؟", "لأن الماء موصّل للكهرباء فيعرّض العامل لخطر الصعق الكهربائي القاتل."),
]

LAB_ITEMS = [
    {
        "label": "تشابك خيط أثناء الدوران",
        "meta": "حالة طارئة — خطر سحب اليد داخل الدرافيل",
        "out": "اضغط \u2066E-Stop\u2069 فوراً، انتظر التوقف الكامل، ثم افتح الحاجز بعد عزل الطاقة.",
        "note": "ممنوع لمس الخيط أو إزالة الحاجز والماكينة تدور!",
        "mode": "estop",
    },
    {
        "label": "تراكم وبر القطن",
        "meta": "مخاطر تنفس وحريق — غبار قابل للاشتعال",
        "out": "ارتدِ كمامة \u2066N95\u2069 ونظف بالشفط الصناعي؛ لا تستخدم الهواء المضغوط أبداً.",
        "note": "احرص أن تكون طفاية \u2066CO₂\u2069 أو البودرة قريبة من الماكينة.",
        "mode": "lint",
    },
    {
        "label": "ضوضاء \u206692 dB\u2069",
        "meta": "تجاوز الحد الآمن للسمع (\u206685 dB\u2069)",
        "out": "ارتدِ واقيات السمع (سدادات أو غطاء أذن) طوال الوردية بلا استثناء.",
        "note": "المستوى \u206692 dB\u2069 يتجاوز الحد الآمن بمقدار \u20667 dB\u2069 ويتطلب حماية إلزامية.",
        "mode": "noise",
    },
    {
        "label": "صيانة تروس النول",
        "meta": "إصلاح ميكانيكي داخل منطقة التروس",
        "out": "طبّق خطوات \u2066LOTO\u2069 الخمس: إيقاف ← فصل ← قفل وبطاقة ← تحقّق صفر طاقة ← صيانة.",
        "note": "لا يملك مفتاح القفل إلا الفني الذي يعمل على الماكينة فقط.",
        "mode": "loto",
    },
]

CHECK = {
    "prompt": "أفضل طريقة لتنظيف وبر وغبار القطن المتراكم على ماكينة النسيج هي:",
    "opts": [
        "نفخه بمسدس الهواء المضغوط",
        "استخدام الشفط الصناعي مع كمامة \u2066N95\u2069",
        "ترك الوبر حتى يحترق تلقائياً",
        "سكب الماء على الماكينة وهي تعمل",
    ],
    "right": 1,
    "ok": "أحسنت! الشفط الصناعي مع كمامة \u2066N95\u2069 يحمي الرئتين والعينين ويمنع حرائق الوبر.",
    "bad": [
        "الهواء المضغوط يطير الغبار للرئتين ويرفع خطر الحريق.",
        None,
        "تراكم الوبر خطر حريق جسيم.",
        "الماء مع الكهرباء يسبّب صعقاً كهربائياً قاتلاً.",
    ],
}

FINAL = [
    {"p": "المقصود بإجراء \u2066LOTO\u2069 قبل صيانة ماكينة النسيج:", "o": ["رفع سرعة الماكينة لاختبارها", "إزالة الحواجز الواقية نهائياً", "فصل الطاقة وقفلها ووضع بطاقة تحذير", "العمل بيد واحدة أثناء الدوران"], "r": 2, "fb": "إجراء \u2066LOTO\u2069 يعني العزل والقفل والوسم لمنع التشغيل العرضي."},
    {"p": "عند مستوى ضوضاء \u206685 dB\u2069 أو أعلى داخل صالة الغزل يجب ارتداء:", "o": ["واقيات السمع (سدادات/غطاء أذن)", "قفازات صوفية واسعة", "ساعة يد معدنية", "خاتم زواج فقط"], "r": 0, "fb": "واقيات السمع إلزامية عند وصول الضوضاء إلى \u206685 dB\u2069 فأكثر."},
    {"p": "لإطفاء حريق كهربائي أو وبر مشتعل داخل لوحة تشغيل نستخدم:", "o": ["دلو ماء بارد", "مروحة هواء قوية", "ورق وكرتون جاف", "طفاية \u2066CO₂\u2069 أو البودرة الجافة"], "r": 3, "fb": "الماء موصّل للكهرباء؛ نستخدم \u2066CO₂\u2069 أو البودرة الجافة."},
    {"p": "تُسمّى منطقة التقاء درافيل أو تروس متقابلة قد تسحب يد العامل:", "o": ["منطقة الراحة", "نقطة الانحشار والسحب (\u2066Nip Point\u2069)", "مخرج التهوية", "مسار الطوارئ"], "r": 1, "fb": "نقاط الانحشار من أخطر المخاطر الميكانيكية في ماكينات النسيج."},
    {"p": "إذا تشابك خيط أثناء دوران الماكينة بسرعة عالية، فإن التصرف الصحيح هو:", "o": ["سحبه بسرعة باليد العارية", "استخدام مفك معدني فوق الترس الدوّار", "إيقاف الماكينة تماماً (أو الضغط على \u2066E-Stop\u2069) أولاً", "تغطية الماكينة بقماش"], "r": 2, "fb": "يُمنع تماماً التدخل اليدوي أثناء دوران الأجزاء الميكانيكية."},
    {"p": "أيّ من العناصر الآتية يُعد خطأً قاتلاً أثناء تشغيل ماكينات النسيج؟", "o": ["ارتداء ملابس فضفاضة أو أكمام سائبة وخواتم", "إبقاء الحاجز الواقي مغلقاً", "فحص زر \u2066E-Stop\u2069 قبل التشغيل", "ارتداء كمامة \u2066N95\u2069 ضد غبار القطن"], "r": 0, "fb": "الملابس الفضفاضة والأطراف السائبة قد تنسحب داخل الدرافيل في لحظة."},
]

dist = Counter()
dist[CHECK["right"]] += 1
final_items_js = []
for qi, fq in enumerate(FINAL, start=1):
    dist[fq["r"]] += 1
    fbs = [None if j == fq["r"] else "تذكّر قاعدة السلامة وحاول مرة أخرى!" for j in range(4)]
    final_items_js.append(
        f"      {{\n"
        f"        id: 'p-ch01-f{qi}',\n"
        f"        prompt: [{js(fq['p'])}],\n"
        f"        build: choice({js([[o] for o in fq['o']])}, {fq['r']}, {js(fq['fb'])}, {js(fbs)}),\n"
        f"      }}"
    )

ch_dir = SITE / "ch01"
ch_dir.mkdir(parents=True, exist_ok=True)
nar_dir = CONTENT / "ch01"
nar_dir.mkdir(parents=True, exist_ok=True)

html_text = f"""<!doctype html>
<html lang="ar" dir="rtl" data-book-slug="textile-safety-demo">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الدرس 1: {TITLE}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b1118'/%3E%3Ccircle cx='24' cy='32' r='11' fill='none' stroke='%2338bdf8' stroke-width='4' stroke-dasharray='6 3'/%3E%3Ccircle cx='40' cy='32' r='11' fill='none' stroke='%2334d399' stroke-width='4' stroke-dasharray='6 3'/%3E%3Ccircle cx='32' cy='32' r='4' fill='%23f59e0b'/%3E%3C/svg%3E">
<link rel="stylesheet" href="../lib/engine.css">
<link rel="expect" href="#bar" blocking="render">
</head>
<body>
<script src="../lib/voice-picker.js"></script>
<script src="../lib/engine.js"></script>
<script src="../lib/study-kit.js"></script>
<script src="../lib/student-card.js"></script>
<script src="../lib/noor-bridge.js"></script>
<script src="../videos/videos-data.js"></script>
<script src="../lib/video-dock.js"></script>
<script src="audio/ar/timings.js"></script>
<script>window.TIMINGS_AR = window.TIMINGS;</script>
<script src="audio/ar-m/timings.js"></script>
<script>window.TIMINGS_ARM = window.TIMINGS; window.TIMINGS = (window.VOICE_PICK && window.VOICE_PICK.lang === 'ar-m') ? window.TIMINGS_ARM : window.TIMINGS_AR;</script>
<script>
'use strict';
const CHAPTER = {{ number: 1, title: {js(TITLE)}, minutes: 9, language: 'ar', next: null }};
const IC = {{ main: '#f59e0b', acc: '#f59e0b', sec: '#34d399', sky: '#38bdf8', bad: '#f87171', panel: '#192635' }};

const is_t = (p, str, x, y, t0, {{ size = 28, fill = COL.chalk, anchor = 'middle', weight = 700, dur = 0.42 }} = {{}}) => {{
  const e = T(p, str, {{ x, y, size, fill, anchor, weight, o: 0 }});
  if (t0 !== null) show(e, t0, dur);
  return e;
}};
const is_card = (p, x, y, w, h, colr, t0, {{ fill = '#162230', rx = 20, sw = 2.6 }} = {{}}) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: colr, 'stroke-width': sw }}, g);
  if (t0 !== null) show(g, t0, 0.42);
  return g;
}};
const is_pill = (p, label, x, y, w, colr, t0, size = 19) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -19, width: w, height: 38, rx: 19, fill: colr, 'fill-opacity': 0.18, stroke: colr, 'stroke-width': 2 }}, g);
  T(g, label, {{ x: 0, y: 7, size, fill: colr, weight: 800, anchor: 'middle' }});
  if (t0 !== null) show(g, t0, 0.38);
  return g;
}};
const is_wrap = (s, n) => {{
  const w = String(s || '').split(' ');
  const out = []; let cur = '';
  for (const x of w) {{
    if ((cur + ' ' + x).trim().length <= n) cur = (cur + ' ' + x).trim();
    else {{ if (cur) out.push(cur); cur = x; }}
  }}
  if (cur) out.push(cur);
  return out;
}};
const is_box = (p, x, y, w, h, tag, head, body, colr, t0) => {{
  const g = is_card(p, x, y, w, h, colr, t0);
  const tw = Math.min(280, Math.max(120, tag.length * 12 + 34));
  mk('rect', {{ x: w / 2 - 20 - tw, y: -h / 2 + 16, width: tw, height: 30, rx: 15, fill: colr, 'fill-opacity': 0.2, stroke: colr, 'stroke-width': 1.6 }}, g);
  T(g, tag, {{ x: w / 2 - 20 - tw / 2, y: -h / 2 + 37, size: 16, fill: colr, weight: 800, anchor: 'middle' }});
  T(g, head, {{ x: w / 2 - 24, y: -h / 2 + 80, size: 23, fill: COL.chalk, weight: 800, anchor: 'end' }});
  const lines = is_wrap(body, Math.floor((w - 52) / 11));
  lines.slice(0, 2).forEach((ln, i) => T(g, ln, {{ x: w / 2 - 24, y: -h / 2 + 116 + i * 28, size: 19, fill: COL.dim, weight: 600, anchor: 'end' }}));
  return g;
}};

// رسم صناعي متحرك: درافيل وتروس متقابلة + نقطة انحشار + حاجز واقٍ + قفل LOTO + زر E-Stop
function drawIndustrialMachine(parent, cx, cy, opts) {{
  const {{ paused = false, guardClosed = true, showLoto = false, showEstop = true, badgeText = 'منطقة خطر: نقطة الانحشار', mode = 'run', beatDur = 0 }} = opts || {{}};
  const root = G(parent, {{ x: cx, y: cy }});

  // هيكل الماكينة الفولاذي (ارتفاع مريح بدون أي تداخل نصوص)
  mk('rect', {{ x: -350, y: -152, width: 700, height: 300, rx: 22, fill: '#101923', stroke: '#2e445c', 'stroke-width': 3 }}, root);
  // شريط تحذير صناعي سفلي
  mk('line', {{ x1: -328, y1: 132, x2: 328, y2: 132, stroke: '#f59e0b', 'stroke-width': 6, 'stroke-dasharray': '16 10' }}, root);

  // الدرفيل الأيسر (يدور مع عقارب الساعة)
  const gLeft = mk('g', {{ class: 'tex-spin-cw' + (paused || beatDur > 0 ? ' tex-spin-paused' : '') }}, root);
  mk('circle', {{ cx: -112, cy: 0, r: 68, fill: '#192635', stroke: '#38bdf8', 'stroke-width': 8, 'stroke-dasharray': '17 9' }}, gLeft);
  mk('circle', {{ cx: -112, cy: 0, r: 42, fill: '#0b1118', stroke: '#6f869c', 'stroke-width': 3 }}, gLeft);
  for (let a = 0; a < 4; a++) {{
    const ang = a * Math.PI / 2;
    mk('line', {{ x1: -112, y1: 0, x2: -112 + Math.cos(ang) * 40, y2: Math.sin(ang) * 40, stroke: '#38bdf8', 'stroke-width': 5, 'stroke-linecap': 'round' }}, gLeft);
  }}
  mk('circle', {{ cx: -112, cy: 0, r: 9, fill: '#f59e0b' }}, gLeft);

  // الدرفيل الأيمن (يدور عكس عقارب الساعة)
  const gRight = mk('g', {{ class: 'tex-spin-ccw' + (paused || beatDur > 0 ? ' tex-spin-paused' : '') }}, root);
  mk('circle', {{ cx: 32, cy: 0, r: 68, fill: '#192635', stroke: '#34d399', 'stroke-width': 8, 'stroke-dasharray': '17 9' }}, gRight);
  mk('circle', {{ cx: 32, cy: 0, r: 42, fill: '#0b1118', stroke: '#6f869c', 'stroke-width': 3 }}, gRight);
  for (let a = 0; a < 4; a++) {{
    const ang = a * Math.PI / 2;
    mk('line', {{ x1: 32, y1: 0, x2: 32 + Math.cos(ang) * 40, y2: Math.sin(ang) * 40, stroke: '#34d399', 'stroke-width': 5, 'stroke-linecap': 'round' }}, gRight);
  }}
  mk('circle', {{ cx: 32, cy: 0, r: 9, fill: '#f59e0b' }}, gRight);

  // نقطة الانحشار الوسطى المتوهجة
  const nipG = mk('g', {{ class: paused || beatDur > 0 ? '' : 'tex-nip-pulse' }}, root);
  const nipOuter = mk('circle', {{ cx: -40, cy: 0, r: 21, fill: '#f87171', 'fill-opacity': paused ? 0.14 : 0.34, stroke: '#f87171', 'stroke-width': 3 }}, nipG);
  mk('circle', {{ cx: -40, cy: 0, r: 8.5, fill: paused ? '#94a3b8' : '#f87171' }}, nipG);
  T(root, 'Nip Point', {{ x: -40, y: -82, size: 15, fill: '#fca5a5', anchor: 'middle', weight: 800 }});

  // تحريك حتمي متوافق مع تصدير الفيديو إطاراً بإطار (export.py)
  if (!paused && beatDur > 0) {{
    prog(u => {{
      const deg = u * Math.max(360, beatDur * 95);
      gLeft.setAttribute('transform', `rotate(${{deg}} -112 0)`);
      gRight.setAttribute('transform', `rotate(${{-deg}} 32 0)`);
      const pulse = 0.5 + 0.5 * Math.sin(u * beatDur * 5.2);
      nipOuter.setAttribute('r', (19 + pulse * 6).toFixed(2));
      nipOuter.setAttribute('fill-opacity', (0.18 + pulse * 0.36).toFixed(2));
    }}, 0, beatDur, lin);
  }}

  // الحاجز الواقي الأخضر (مغلق أو مفتوح حسب الحالة)
  if (guardClosed) {{
    mk('rect', {{ x: -195, y: -120, width: 310, height: 15, rx: 6, fill: '#34d399', 'fill-opacity': 0.88, stroke: '#a7f3d0', 'stroke-width': 2 }}, root);
    T(root, 'حاجز واقٍ مغلق ✓', {{ x: -40, y: -126, size: 14, fill: '#a7f3d0', anchor: 'middle', weight: 800 }});
  }} else {{
    mk('rect', {{ x: -195, y: -130, width: 310, height: 13, rx: 5, fill: '#f59e0b', 'fill-opacity': 0.8, transform: 'rotate(-8 -195 -130)' }}, root);
    T(root, 'حاجز مفتوح للصيانة', {{ x: -40, y: -136, size: 14, fill: '#fde68a', anchor: 'middle', weight: 800 }});
  }}

  // لوحة زر الإيقاف الطارئ E-Stop (يمين الماكينة)
  if (showEstop) {{
    mk('rect', {{ x: 175, y: -88, width: 136, height: 168, rx: 14, fill: '#192635', stroke: '#f59e0b', 'stroke-width': 2 }}, root);
    mk('circle', {{ cx: 243, cy: -20, r: 34, fill: '#f59e0b', opacity: 0.25 }}, root);
    mk('circle', {{ cx: 243, cy: -20, r: 26, fill: mode === 'estop' ? '#ef4444' : '#dc2626', stroke: '#fecaca', 'stroke-width': mode === 'estop' ? 4 : 2 }}, root);
    T(root, 'E-Stop', {{ x: 243, y: -14, size: 14, fill: '#fff', anchor: 'middle', weight: 900 }});
    T(root, mode === 'estop' ? 'مضغوط ✓' : 'إيقاف طارئ', {{ x: 243, y: 40, size: 15, fill: mode === 'estop' ? '#34d399' : '#fde68a', anchor: 'middle', weight: 800 }});
  }}

  // قفل LOTO إذا كانت الحالة صيانة
  if (showLoto) {{
    mk('path', {{ d: 'M -284 -20 V -45 A 22 22 0 0 1 -240 -45 V -20', fill: 'none', stroke: '#fde68a', 'stroke-width': 6 }}, root);
    mk('rect', {{ x: -296, y: -22, width: 68, height: 56, rx: 10, fill: '#f59e0b', stroke: '#fff', 'stroke-width': 2 }}, root);
    T(root, 'LOTO', {{ x: -262, y: 12, size: 16, fill: '#0b1118', anchor: 'middle', weight: 900 }});
    T(root, 'معزول ومقفول', {{ x: -262, y: 58, size: 14, fill: '#fde68a', anchor: 'middle', weight: 800 }});
  }} else if (mode === 'noise') {{
    mk('rect', {{ x: -316, y: -56, width: 98, height: 96, rx: 12, fill: '#192635', stroke: '#f87171', 'stroke-width': 2.5 }}, root);
    T(root, '92 dB', {{ x: -267, y: -10, size: 22, fill: '#fca5a5', anchor: 'middle', weight: 900 }});
    T(root, 'فوق الحد!', {{ x: -267, y: 20, size: 14, fill: '#fde68a', anchor: 'middle', weight: 800 }});
  }} else if (mode === 'lint') {{
    mk('rect', {{ x: -316, y: -56, width: 98, height: 96, rx: 12, fill: '#192635', stroke: '#38bdf8', 'stroke-width': 2.5 }}, root);
    T(root, 'N95', {{ x: -267, y: -10, size: 24, fill: '#bae6fd', anchor: 'middle', weight: 900 }});
    T(root, 'شفط وبر', {{ x: -267, y: 20, size: 14, fill: '#a7f3d0', anchor: 'middle', weight: 800 }});
  }} else {{
    mk('rect', {{ x: -316, y: -46, width: 98, height: 80, rx: 12, fill: '#192635', stroke: '#38bdf8', 'stroke-width': 2 }}, root);
    T(root, 'PPE', {{ x: -267, y: -6, size: 20, fill: '#bae6fd', anchor: 'middle', weight: 900 }});
    T(root, 'مطلوبة', {{ x: -267, y: 20, size: 14, fill: '#a7f3d0', anchor: 'middle', weight: 800 }});
  }}

  T(root, badgeText, {{ x: 0, y: 108, size: 17, fill: paused ? '#a7f3d0' : '#fca5a5', anchor: 'middle', weight: 800 }});
  return root;
}}

BOOK_STUDY.configure({{
  slug: 'textile-safety-demo',
  labTag: {js(LAB_TAG)},
  tabLabels: {{ terms: 'مخاطر ومصطلحات', laws: 'القواعد الذهبية', comparisons: 'مقارنة السلوك', why: 'لماذا وماذا يحدث' }},
}});

BOOK_STUDY.register({{
  title: {js("ملخص الوحدة: " + TITLE)},
  subtitle: {js(SUBTITLE)},
  terms: {js([[t[0], t[1], t[2]] for t in VOCAB])},
  laws: {js([[l[0], l[1], l[2]] for l in LAWS])},
  comparisons: {js([COMPARISON])},
  whyList: {js([[w[0], w[1]] for w in WHY])},
}});

const LAB_ITEMS = {js(LAB_ITEMS)};
const labState = {{ idx: 0, g: null }};
function renderLab(s) {{
  const g = labState.g;
  if (!g) return;
  g.replaceChildren();
  const it = LAB_ITEMS[s.idx] || LAB_ITEMS[0];
  const m = it.mode;
  drawIndustrialMachine(g, 800, 326, {{
    paused: m === 'estop' || m === 'loto',
    guardClosed: m !== 'loto',
    showLoto: m === 'loto',
    showEstop: true,
    mode: m,
    badgeText: m === 'loto' ? 'الحالة: طاقة معزولة ومقفولة — آمن للصيانة' : (m === 'estop' ? 'الحالة: تم إيقاف الماكينة طارئاً' : 'الحالة: الماكينة تعمل — التزم بالحاجز ومعدات الوقاية'),
  }});
  const card = is_card(g, 800, 526, 980, 62, m === 'estop' || m === 'loto' ? IC.sec : IC.main, null);
  T(card, it.note, {{ x: 0, y: 7, size: 20, fill: IC.sky, anchor: 'middle', weight: 700 }});
}}

const BEATS = [
  ['intro', 'مادة تجريبية: النسيج', (m) => {{
    const p = panel(0);
    is_pill(p, 'مادة تجريبية · تدريب السلامة المهنية', 800, 195, 390, IC.main, 0.1, 20);
    is_wrap({js(TITLE)}, 30).forEach((ln, i) => is_t(p, ln, 800, 300 + i * 64, 0.2, {{ size: 42, fill: COL.chalk, weight: 800 }}));
    is_t(p, 'مصانع العزل والغزل والنسيج', 800, 465, 0.35, {{ size: 28, fill: IC.acc }});
    is_t(p, 'منهج تفاعلي متحرك ومسموع بالصوتين لحماية العامل في صالة الإنتاج', 800, 532, m('sub'), {{ size: 22, fill: COL.dim, weight: 600 }});
  }}],

  ['hook', 'الفكرة المحورية: نقطة الانحشار', (m) => {{
    const p = panel(0);
    is_t(p, 'الأجزاء الدوّارة لا تمنحك ثانية للتراجع', 800, 92, 0.1, {{ size: 35, fill: IC.main, weight: 800 }});
    const hookDur = Math.max(1, (window.TIMINGS && TIMINGS.hook ? TIMINGS.hook.dur : 10));
    drawIndustrialMachine(p, 800, 336, {{
      paused: false,
      guardClosed: true,
      showLoto: false,
      showEstop: true,
      mode: 'run',
      beatDur: hookDur,
      badgeText: 'الدرافيل المتقابلة تصنع نقطة انحشار خطيرة جداً!',
    }});
    const pill = is_pill(p, 'القاعدة الذهبية: أوقف ← اعزل ← اقفل ← تحقّق', 800, 558, 580, IC.sec, m('hit'), 21);
    return pill;
  }}],

  ['vocab', 'المصطلحات ومخاطر المصنع', (m) => {{
    const p = panel(0);
    is_t(p, 'أهم مصطلحات ومخاطر ماكينات النسيج', 800, 82, 0.1, {{ size: 36, fill: IC.sky, weight: 800 }});
    const items = {js(VOCAB)};
    items.forEach((v, i) => {{
      const col = i < 3 ? 1170 : 430;
      const row = i < 3 ? (215 + i * 165) : (295 + (i - 3) * 165);
      is_box(p, col, row, 680, 140, v[1], v[0], v[2], i === 1 ? IC.bad : IC.main, m('v' + (i + 1)));
    }});
  }}],

  ['grammar', 'القواعد الذهبية للسلامة', (m) => {{
    const p = panel(0);
    is_t(p, 'القواعد الثلاث الذهبية أثناء التشغيل والصيانة', 800, 92, 0.1, {{ size: 35, fill: IC.acc, weight: 800 }});
    const laws = {js(LAWS)};
    laws.forEach((lw, i) => {{
      is_box(p, 800, 230 + i * 172, 1200, 148, 'القاعدة ' + (i + 1), lw[0] + ' ← ' + lw[1], lw[2], i === 1 ? IC.bad : (i === 2 ? IC.sec : IC.acc), m('r' + (i + 1)));
    }});
  }}],

  ['examples', 'مواقف واقعية من صالة الإنتاج', (m) => {{
    const p = panel(0);
    is_t(p, 'كيف تتصرّف في المواقف اليومية داخل المصنع؟', 800, 92, 0.1, {{ size: 35, fill: IC.main, weight: 800 }});
    const ex = {js(EXAMPLES)};
    ex.forEach((e, i) => {{
      is_box(p, 800, 232 + i * 172, 1200, 148, e[0], e[1], e[2], [IC.bad, IC.sky, IC.sec][i % 3], m('e' + (i + 1)));
    }});
  }}],

  ['check1', 'تحقّق سريع', () => {{
    const p = panel(0);
    is_t(p, 'تحقّق سريع — اختر الإجراء الآمن', 800, 170, 0.1, {{ size: 36, fill: IC.sky, weight: 800 }});
    const g = is_card(p, 800, 325, 1020, 160, IC.sky, 0.2);
    const pl = is_wrap({js(CHECK['prompt'])}, 44);
    pl.forEach((ln, i) => T(g, ln, {{ x: 0, y: (pl.length === 1 ? 10 : -14 + i * 42), size: 30, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
  }}, {{
    ask: done => quiz(BAND, [{{
      id: 'c-ch01-q1',
      prompt: [{js(CHECK['prompt'])}],
      build: choice({js([[o] for o in CHECK['opts']])}, {CHECK['right']}, {js(CHECK['ok'])}, {js(CHECK['bad'])}),
    }}], done, 'تحقّق سريع'),
  }}],

  ['skills', 'انضباط السلامة اليومي', (m) => {{
    const p = panel(0);
    is_t(p, 'ثلاث عادات يومية تحفظ سلامتك', 800, 96, 0.1, {{ size: 36, fill: IC.acc, weight: 800 }});
    const sc = {js(SKILL_CARDS)};
    sc.forEach((c, i) => {{
      const g = is_card(p, 1280 - i * 480, 375, 430, 320, [IC.main, IC.sky, IC.sec][i % 3], m('s' + (i + 1)));
      is_pill(g, c[0], 0, -108, 280, [IC.main, IC.sky, IC.sec][i % 3], null, 17);
      T(g, c[1], {{ x: 0, y: -32, size: 25, fill: COL.chalk, anchor: 'middle', weight: 800 }});
      is_wrap(c[2], 24).slice(0, 3).forEach((ln, li) => T(g, ln, {{ x: 0, y: 28 + li * 30, size: 20, fill: COL.dim, anchor: 'middle', weight: 600 }}));
    }});
  }}],

  ['lab', 'مختبر محاكاة السلامة المهنية', () => {{
    const p = panel(0);
    is_t(p, 'مختبر محاكاة السلامة — اختر السيناريو', 800, 74, 0.1, {{ size: 34, fill: IC.main, weight: 800 }});
    is_t(p, 'لاحظ كيف يتغيّر وضع الدرافيل والحاجز وزر الطوارئ وقفل العزل تلقائياً', 800, 114, 0.2, {{ size: 20, fill: COL.dim }});
    labState.g = G(p, {{}});
    labState.idx = 0;
    renderLab(labState);
  }}, {{
    ask: BOOK_STUDY.labAsk({{
      title: 'مختبر محاكاة السلامة',
      prompt: 'اختر موقفاً من صالة الإنتاج للتعرّف على الإجراء الآمن الصحيح.',
      initial: {{ idx: 0 }},
      controls: [
        {{ type: 'pills', key: 'idx', label: 'السيناريو:', options: LAB_ITEMS.map((it, i) => [i, it.label, IC.main]) }},
      ],
      readout: s => (LAB_ITEMS[s.idx] || LAB_ITEMS[0]).out,
      onChange: s => {{ labState.idx = s.idx; renderLab(s); }},
      onLock: () => {{ labState.g = null; }},
    }}),
  }}],

  ['why_apply', 'أسئلة سلامة حاسمة', (m) => {{
    const p = panel(0);
    is_t(p, 'لماذا تُفرض هذه القواعد داخل مصانع النسيج؟', 800, 86, 0.1, {{ size: 34, fill: IC.acc, weight: 800 }});
    const wh = {js(WHY)};
    wh.forEach((w, i) => {{
      const col = i % 2 === 0 ? 1170 : 430;
      const row = i < 2 ? 275 : 495;
      is_box(p, col, row, 690, 185, 'سؤال ' + (i + 1), w[0].slice(0, 42), w[1], i % 2 === 0 ? IC.sky : IC.acc, m('t' + (i + 1)));
    }});
  }}],

  ['final1', 'اختبار شهادة السلامة للدرس', () => {{
    const p = panel(0);
    is_t(p, 'اختبار السلامة المهنية — 6 أسئلة', 800, 180, 0.1, {{ size: 42, fill: IC.main, weight: 800 }});
    is_t(p, 'تأكّد من إتقان قواعد الحماية قبل تشغيل الماكينة', 800, 260, 0.2, {{ size: 28, fill: COL.dim }});
  }}, {{
    ask: done => quiz(BAND, [
{chr(44).join(chr(10) + x for x in final_items_js)}
    ], done, 'اختبار السلامة'),
  }}],

  ['finish', 'نهاية الوحدة التجريبية', () => {{ panel(0); }}, {{ ask: finishCard }}],
].map(([id, title, run, extra]) => ({{ id, title, run, ...extra }}));

if (window.VOICE_PICK) window.VOICE_PICK.apply(CHAPTER);
boot();
</script>
</body>
</html>
"""

(ch_dir / "index.html").write_text(html_text, encoding="utf-8")


def clean_tts(s):
    return (
        str(s)
        .replace("\u2066", "").replace("\u2069", "")
        .replace("CO₂", "ثاني أكسيد الكربون")
        .replace("dB", "ديسيبل")
        .replace("N95", "إن خمسة وتسعين")
        .replace("PPE", "معدات الوقاية الشخصية")
        .replace("LOTO", "لوتو، أي العزل والقفل والوسم")
        .replace("E-Stop", "زر الإيقاف الطارئ")
        .replace("Nip Points", "نقاط الانحشار")
        .replace("Nip Point", "نقطة الانحشار")
        .replace("≥", "أكبر من أو يساوي ")
        .replace("←", " ثم ")
        .replace("(", "، ").replace(")", "، ")
        .replace("/", " أو ")
    )


v_texts = " ".join(f"[[v{i+1}]]{clean_tts(v[0])}: {clean_tts(v[2])}" for i, v in enumerate(VOCAB))
r_texts = " ".join(f"[[r{i+1}]]القاعدة {i+1}: {clean_tts(lw[0])}. {clean_tts(lw[2])}" for i, lw in enumerate(LAWS))
e_texts = " ".join(f"[[e{i+1}]]{clean_tts(e[0])}. {clean_tts(e[1])} {clean_tts(e[2])}" for i, e in enumerate(EXAMPLES))
s_texts = " ".join(f"[[s{i+1}]]{clean_tts(c[1])}. {clean_tts(c[2])}" for i, c in enumerate(SKILL_CARDS))
t_texts = " ".join(f"[[t{i+1}]]{clean_tts(w[0])} {clean_tts(w[1])}" for i, w in enumerate(WHY))

beats_nar = {
    "intro": "مادة تجريبية: النسيج. السلامة المهنية وحماية العامل أثناء تشغيل ماكينات الغزل والنسيج في مصانع العزل والنسيج. [[sub]]درس تفاعلي متحرك ومسموع لحماية العامل داخل صالة الإنتاج.",
    "hook": "الأجزاء الدوّارة داخل ماكينات الغزل والنسيج لا تمنحك ثانية للتراجع. التقاء الدرافيل المتقابلة يصنع نقطة انحشار خطيرة تسحب اليد أو الملابس خلال أجزاء من الثانية. [[hit]]القاعدة الذهبية: أوقف الماكينة، اعزل الطاقة، اقفلها بقفلك، ثم تحقّق قبل أي تدخل.",
    "vocab": f"لنتعرّف على أهم المصطلحات ومخاطر الماكينات داخل المصنع. {v_texts}",
    "grammar": f"والآن مع القواعد الثلاث الذهبية للسلامة المهنية أثناء التشغيل والصيانة. {r_texts}",
    "examples": f"إليك ثلاثة مواقف واقعية من صالة الإنتاج وكيف تتصرّف فيها بأمان. {e_texts}",
    "check1": "تحقق سريع. ما أفضل طريقة لتنظيف وبر وغبار القطن المتراكم على ماكينة النسيج؟",
    "skills": f"ثلاث عادات يومية تحفظ سلامتك في كل وردية. {s_texts}",
    "lab": "دورك الآن داخل مختبر محاكاة السلامة المهنية. اختر أي سيناريو من صالة الإنتاج لتشاهد تغيّر وضع الدرافيل والحاجز الواقي وزر الإيقاف الطارئ وقفل العزل.",
    "why_apply": f"لماذا تُفرض هذه القواعد الصارمة داخل مصانع النسيج؟ {t_texts}",
    "final1": "حان وقت اختبار السلامة المهنية المكوّن من ستة أسئلة. اقرأ كل موقف بعناية واختر الإجراء الآمن.",
    "finish": "أحسنت! أتممت الوحدة التجريبية للسلامة المهنية في مصانع الغزل والنسيج. سلامتك أولاً دائماً في كل وردية!",
}

(nar_dir / "narration.ar.json").write_text(
    json.dumps({"voice": "ar-EG-SalmaNeural", "rate": "-4%", "beats": beats_nar}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
(nar_dir / "narration.ar-m.json").write_text(
    json.dumps({"voice": "ar-SA-HamedNeural", "rate": "-4%", "beats": beats_nar}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

# Verify inline JS syntax with node --check
scripts = re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>", html_text, flags=re.S)
combined = "\n;\n".join(s for s in scripts if s.strip())
tmp_js = ROOT / "tools" / "textile-safety-demo" / "_check_ch01.js"
tmp_js.write_text(combined, encoding="utf-8")
res = subprocess.run(["node", "--check", str(tmp_js)], capture_output=True, text=True)
tmp_js.unlink(missing_ok=True)
if res.returncode != 0:
    raise SystemExit(f"NODE_CHECK_FAILED:\n{res.stderr}")

print(f"BUILT_TEXTILE_CH01_OK | BEATS: {len(beats_nar)} | MCQ_DIST: {dict(sorted(dist.items()))} | NODE_CHECK: OK")
