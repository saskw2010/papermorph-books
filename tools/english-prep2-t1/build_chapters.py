"""Generate all 12 interactive chapters (ch01..ch12) and dual narration JSONs
for Grade 8 Term 1 English (english-prep2-t1) following Papermorph + Noor Edu Studio v1.3.0.

Outputs:
  - site/english-prep2-t1/ch01..ch12/index.html
  - content/english-prep2-t1/ch01..ch12/narration.en.json   (en-US-JennyNeural)
  - content/english-prep2-t1/ch01..ch12/narration.en-m.json (en-US-GuyNeural)
"""
import json
import pathlib
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE = ROOT / "site" / "english-prep2-t1"
CONTENT = ROOT / "content" / "english-prep2-t1"

# Every lesson has:
#   num, unit, unit_title, color, title, subtitle, lab_tag,
#   intro_sub, hook_title, hook_eq, hook_result,
#   vocab (5 tuples: word, ar, def),
#   grammar_title, laws (2-3 tuples: name, formula, note),
#   examples (3 tuples: tag, sent, note),
#   skill_title, skill_cards (3 tuples: badge, head, body),
#   comparison (dict: title, headers, rows),
#   why (4 tuples: q, a),
#   lab (dict: title, desc, pills, default_idx, readouts, reset_note),
#   check (prompt, opts, right, fb_ok, fb_bad),
#   final (list of 6 dicts: prompt, opts, right, fb_ok)

LESSONS = [
    {
        "num": 1, "unit": 1, "unit_title": "Unit 1: Gen Alpha", "color": "#34d399",
        "title": "Meet Gen Alpha & Present Continuous",
        "subtitle": "Unit 1 · Lesson 1 — Vocabulary, Grammar & Live Lab",
        "lab_tag": "🧪 Present Continuous Lab",
        "intro_sub": "Digital natives, screen balance, and talking about actions now & arranged plans",
        "hook_title": "Born into a Digital World (2010–Mid-2020s)",
        "hook_eq": "Gen Alpha = Digital Natives  +  Smart Tech Daily",
        "hook_result": "Learning apps before learning to read!",
        "vocab": [
            ("generation", "جيل", "A group of people born around the same time."),
            ("digital natives", "أبناء العصر الرقمي", "People who grow up using technology like computers and phones."),
            ("trends", "اتجاهات رائجة", "Popular new developments in digital content or social behavior."),
            ("emojis", "رموز تعبيرية", "Small digital icons used to express ideas or emotions online."),
            ("balance", "توازن", "A situation where online time and real-life activities are equal."),
        ],
        "grammar_title": "Present Continuous Tense",
        "laws": [
            ("Affirmative Form", "Subject + am / is / are + V-ing", "I am studying · She is reading · They are playing."),
            ("Negative & Question", "am/is/are + not + V-ing  |  Am/Is/Are + S + V-ing?", "I am not watching TV now. / Are you coding?"),
            ("3 Core Uses", "Now · Temporary · Arranged Future", "Time words: now, at the moment, today, tomorrow, next week."),
        ],
        "examples": [
            ("RIGHT NOW", "He is writing his posts in English now.", "Action happening at the moment of speaking."),
            ("TEMPORARY", "Parents are trying to limit screen time.", "Happening around now, not forever."),
            ("FUTURE PLAN", "I am traveling to Luxor tomorrow at 9 p.m.", "Fixed arrangement with a future time."),
        ],
        "skill_title": "Reading Focus: Gen Alpha Habits",
        "skill_cards": [
            ("MEMES & VIDEOS", "Creative Expression", "Gen Alpha shares memes, emojis, and short videos to show hobbies."),
            ("MAIN IDEA TIP", "Read Fast for Clues", "Check title, headings, and first/last sentences of each paragraph."),
            ("HEALTHY LIMIT", "Online + Real Life", "Balance digital skills with sports, family time, and real friends."),
        ],
        "comparison": {
            "title": "Present Simple vs. Present Continuous",
            "headers": ["Tense", "Use", "Example"],
            "rows": [
                ["Present Simple", "Daily habits & facts", "Gen Alpha usually explores trends online."],
                ["Present Continuous", "Now or arranged future", "They are studying online safety right now."],
            ],
        },
        "why": [
            ("Why is Gen Alpha called 'digital natives'?", "Because they learn to use phones and apps before they can even read."),
            ("When does Present Continuous show the future?", "When the plan is already arranged and confirmed with a time expression."),
            ("How do you find the main idea fast?", "Focus on the title, headings, and the opening and closing sentences."),
            ("Why avoid 'I am liking'?", "Stative verbs like 'like, know, believe' are not used in continuous form."),
        ],
        "lab": {
            "title": "Present Continuous & Plan Builder",
            "desc": "Choose a context to see the exact verb form and time marker.",
            "items": [
                ("Right Now", "Subject: He + write", "He is writing his blog post right now.", "Use: Happening at this exact moment."),
                ("Temporary", "Subject: They + do", "They are doing a safety project this week.", "Use: Temporary action around now."),
                ("Arranged Future", "Subject: The ship + sail", "The ship is sailing on Monday next week.", "Use: Fixed future arrangement."),
                ("Negative", "Subject: I + watch", "I am not watching TV at the moment.", "Use: Negative (am + not + V-ing)."),
            ],
        },
        "check": {
            "prompt": "Look! Many children ............ in the library right now.",
            "opts": ["reads", "are reading", "is reading", "read"],
            "right": 1,
            "ok": "Correct! 'Children' is plural and 'Look!' signals an action happening now.",
            "bad": ["'reads' is singular present simple.", None, "'is' is for singular subjects.", "'read' omits 'are + V-ing'."],
        },
        "final": [
            {"p": "What does 'digital natives' mean?", "o": ["People who grow up with technology", "People who never use phones", "People born before 1950", "Tourists visiting Cairo"], "r": 0, "fb": "Digital natives grow up using computers, internet, and smartphones."},
            {"p": "At the moment, Sara ............ her homework online.", "o": ["do", "does", "is doing", "did"], "r": 2, "fb": "'At the moment' signals Present Continuous: is + V-ing."},
            {"p": "We ............ to Alexandria next Friday. Everything is booked.", "o": ["travel", "are traveling", "traveled", "travels"], "r": 1, "fb": "Arranged future plans use Present Continuous with a future time expression."},
            {"p": "Small digital icons used to express emotions are called ............ .", "o": ["balances", "generations", "screens", "emojis"], "r": 3, "fb": "Emojis visually express feelings in online chats."},
            {"p": "Choose the correct negative sentence:", "o": ["I am not watching TV now.", "I not watching TV now.", "I don't watching TV now.", "I am no watch TV now."], "r": 0, "fb": "Negative Present Continuous = am/is/are + not + V-ing."},
            {"p": "The ship ............ on Monday next week. It is arranged.", "o": ["sail", "sailed", "is sailing", "sailing"], "r": 2, "fb": "Confirmed timetable/arrangement uses 'is sailing'."},
        ],
    },
    {
        "num": 2, "unit": 1, "unit_title": "Unit 1: Gen Alpha", "color": "#34d399",
        "title": "The Little Inventor (Ch. 1) & Digital Habits Blog",
        "subtitle": "Unit 1 · Lesson 2 — Story Time, Interview & Writing",
        "lab_tag": "🧪 Digital Balance Lab",
        "intro_sub": "Meet Amal at the Creative Fair, Saja's digital habits, and writing a great blog post",
        "hook_title": "The Little Inventor — Chapter 1: The Creative Fair",
        "hook_eq": "Curiosity  +  Identity  +  Safe Digital Tools",
        "hook_result": "Never be afraid to express who you are!",
        "vocab": [
            ("identity", "هوية", "This is who you are — your values and personality."),
            ("passionate", "شغوف", "Having very strong feelings or excitement about something."),
            ("permission", "إذن", "Being allowed to do something (ask before downloading!)."),
            ("curious", "فضولي", "Wanting to know, explore, or learn something new."),
            ("special", "مميز", "Different from others in a positive and wonderful way."),
        ],
        "grammar_title": "Digital Habits Blog Structure",
        "laws": [
            ("Blog Opening", "Catchy Title + Friendly Hook", "Greet readers and introduce your daily digital routine."),
            ("Body Paragraphs", "Use Present Simple + Continuous", "Habits (I usually spend 2 hrs) + Current plan (I'm learning coding)."),
            ("Safe Closing", "Balance Tip + Reader Question", "Ask readers how they balance screen time and hobbies."),
        ],
        "examples": [
            ("PARENT ADVICE", "Your identity is what makes you special.", "Key quote from Amal's parents in Chapter 1."),
            ("SAJA'S HABIT", "I spend 5–6 hours including homework & research.", "From the interview 'Finding Balance'."),
            ("ONLINE RULE", "Amal asked for permission before downloading.", "Safe online behavior protects devices and data."),
        ],
        "skill_title": "Story Highlights: Amal & Yara",
        "skill_cards": [
            ("AMAL", "Curious Young Builder", "Her room was full of old toys, wires, and little machines."),
            ("YARA", "Supportive Friend", "Yara encouraged Amal to be herself and join the Creative Fair."),
            ("CONFLICT", "Being Called 'Strange'", "Some children annoyed her, but her parents protected her confidence."),
        ],
        "comparison": {
            "title": "Healthy vs. Unhealthy Digital Habits",
            "headers": ["Habit", "Healthy Choice", "Risky Choice"],
            "rows": [
                ["Downloads", "Ask parents for permission", "Click unknown links immediately"],
                ["Screen Time", "Mix homework, rest & sports", "Scroll memes for 8+ hours non-stop"],
            ],
        },
        "why": [
            ("Why did Amal ask for permission online?", "To stay safe from viruses and make sure apps are appropriate."),
            ("Why did children call Amal 'strange'?", "Because she loved building machines from wires and old toys."),
            ("What makes a blog post engaging?", "A clear title, personal examples, short paragraphs, and a closing question."),
            ("How did Yara help Amal?", "She encouraged her to express herself proudly at the fair."),
        ],
        "lab": {
            "title": "Daily Digital Balance Checker",
            "desc": "Pick a student schedule to check whether screen time is balanced.",
            "items": [
                ("Balanced Day", "2h Study + 1h Fun + 2h Sports", "Score: 95% Balanced ✅ — Great mix of tech and real life!", "Tip: Keep taking eye breaks every 30 min."),
                ("Study-Heavy", "4h Online Class + 1h Sleep Break", "Score: 70% Moderate ⚠️ — Add outdoor movement.", "Tip: Stretch and walk between online lessons."),
                ("Over-Scrolling", "6h Memes + 0h Exercise", "Score: 25% Unbalanced ❌ — Too much passive scrolling!", "Tip: Limit social apps and schedule offline hobbies."),
                ("Safe Builder", "2h Coding + Ask Permission", "Score: 100% Smart Creator 🌟 — Creative & safe online!", "Tip: Always verify sources before downloading."),
            ],
        },
        "check": {
            "prompt": "Amal asked ............ permission before downloading anything online.",
            "opts": ["on", "in", "at", "for"],
            "right": 3,
            "ok": "Correct! The fixed collocation is 'ask for permission'.",
            "bad": ["'ask on' is incorrect.", "'ask in' is incorrect.", "'ask at' is incorrect.", None],
        },
        "final": [
            {"p": "Which word best describes Amal in Chapter 1?", "o": ["lazy", "curious", "weak", "careless"], "r": 1, "fb": "Amal loved building things and learning how machines work."},
            {"p": "Amal's parents advised her to ............ herself.", "o": ["hide", "tease", "punish", "express"], "r": 3, "fb": "They said: 'Never be afraid to express who you are.'"},
            {"p": "Which word means 'who you are'?", "o": ["identity", "meme", "fair", "wire"], "r": 0, "fb": "Identity means your unique personality and values."},
            {"p": "Who encouraged Amal to be herself?", "o": ["A stranger", "The shopkeeper", "Yara", "A robot"], "r": 2, "fb": "Her friend Yara supported and encouraged her."},
            {"p": "What was the 'Creative Fair'?", "o": ["A sports match", "An event to show creative work", "A music concert", "A math exam"], "r": 1, "fb": "Each child presented a creative project at the fair."},
            {"p": "In Saja's interview, memes and emojis can be ............ .", "o": ["always illegal", "only for teachers", "impossible to share", "funny and creative"], "r": 3, "fb": "Saja explained they help express feelings in a fun, creative way."},
        ],
    },
    {
        "num": 3, "unit": 2, "unit_title": "Unit 2: My Digital Footprint", "color": "#38bdf8",
        "title": "Digital Footprint & Passive Voice",
        "subtitle": "Unit 2 · Lesson 1 — Prefixes, Vocabulary & Passive Grammar",
        "lab_tag": "🧪 Active ↔ Passive Lab",
        "intro_sub": "Every click leaves a trace — master Present Simple Passive & Modal Passive",
        "hook_title": "What Is Your Digital Footprint?",
        "hook_eq": "Posts  +  Likes  +  Comments  +  Searches",
        "hook_result": "= Your permanent online trail (footprint)!",
        "vocab": [
            ("footprint", "بصمة رقمية", "The trail of data you leave behind every time you go online."),
            ("privacy", "خصوصية", "Keeping your personal information safe from strangers."),
            ("secure", "آمن", "Protected against danger, theft, or cyber threats."),
            ("private", "خاص", "Personal and not meant to be shared with everyone."),
            ("trusted", "موثوق", "Someone or something believed to be honest and safe."),
        ],
        "grammar_title": "Present Simple & Modal Passive",
        "laws": [
            ("Present Simple Passive", "Object + am / is / are + P.P.", "People share photos → Photos are shared online."),
            ("Modal Passive", "Object + should / must / can + be + P.P.", "You should protect passwords → Passwords should be protected."),
            ("Negative Passive", "am/is/are + not + P.P. | should not be + P.P.", "Personal photos should not be shared without permission."),
        ],
        "examples": [
            ("ACTIVE → PASSIVE", "A digital trail is created by people.", "Focus shifts from 'people' to 'digital trail'."),
            ("SYSTEM RULE", "Important data is saved by the system.", "Singular 'data' takes 'is saved' here."),
            ("SAFETY ADVICE", "Online profiles should be designed carefully.", "Modal 'should' + 'be' + past participle."),
        ],
        "skill_title": "Word Building: Negative Prefixes",
        "skill_cards": [
            ("UN-", "Opposite Meaning", "un + safe = unsafe · un + comfortable = uncomfortable."),
            ("IN- / IM-", "Opposite Meaning", "in + secure = insecure · im + possible = impossible."),
            ("DIS-", "Opposite Meaning", "dis + agree = disagree · dis + appear = disappear."),
        ],
        "comparison": {
            "title": "Active Voice vs. Passive Voice",
            "headers": ["Form", "Formula", "Example"],
            "rows": [
                ["Active", "Subject + Verb + Object", "Users change passwords often."],
                ["Passive", "Object + is/are/modal be + P.P.", "Passwords should be changed often by users."],
            ],
        },
        "why": [
            ("Why do we use the passive voice?", "When the action or object is more important than who does it."),
            ("Why can't we write 'should changed'?", "After a modal verb in passive, you must add 'be' + P.P. ('should be changed')."),
            ("What does a 'digital footprint' include?", "Every post, comment, photo, search, and account setting online."),
            ("What prefix makes 'comfortable' opposite?", "'un-' → uncomfortable (something that feels unsafe online)."),
        ],
        "lab": {
            "title": "Active ↔ Passive Transformer",
            "desc": "Select a sentence to transform it step by step into Passive Voice.",
            "items": [
                ("Videos Upload", "Active: People upload videos online.", "Passive: Videos are uploaded online (by people).", "Rule: Object + are + P.P. (Present Simple Passive)."),
                ("Privacy Tip", "Active: You should protect your privacy.", "Passive: Your privacy should be protected.", "Rule: Object + should + be + P.P. (Modal Passive)."),
                ("No Sharing", "Active: Don't share photos without permission.", "Passive: Personal photos should not be shared.", "Rule: should + not + be + P.P."),
                ("Strong Passwords", "Active: We use strong passwords.", "Passive: Strong passwords are used to protect data.", "Rule: Plural object 'passwords' takes 'are + used'."),
            ],
        },
        "check": {
            "prompt": "Personal photos ............ without permission.",
            "opts": ["have not shared", "should not share", "should not be shared", "not shared"],
            "right": 2,
            "ok": "Correct! Modal passive negative is 'should not be + past participle'.",
            "bad": ["Wrong tense/voice.", "Missing 'be' makes it active.", None, "Missing auxiliary verb."],
        },
        "final": [
            {"p": "Passwords ............ by users often.", "o": ["should be changed", "should change", "are changing", "change"], "r": 0, "fb": "Passive after 'should' requires 'be + P.P.' (should be changed)."},
            {"p": "Important data ............ by the system every hour.", "o": ["save", "are saving", "be saved", "is saved"], "r": 3, "fb": "Present simple passive with singular 'data' → is saved."},
            {"p": "Online profiles ............ carefully.", "o": ["should design", "should be designed", "are design", "designed"], "r": 1, "fb": "Use modal passive: should + be + P.P."},
            {"p": "Which word means 'believed to be honest and safe'?", "o": ["clue", "trace", "trusted", "update"], "r": 2, "fb": "A trusted adult or website is honest and reliable."},
            {"p": "What is the opposite of 'comfortable' using a prefix?", "o": ["uncomfortable", "imcomfortable", "discomfortable", "recomfortable"], "r": 0, "fb": "The prefix 'un-' forms the antonym 'uncomfortable'."},
            {"p": "A word that means 'personal and not shared with everyone' is ............ .", "o": ["public", "noisy", "empty", "private"], "r": 3, "fb": "Private information must stay protected from strangers."},
        ],
    },
    {
        "num": 4, "unit": 2, "unit_title": "Unit 2: My Digital Footprint", "color": "#38bdf8",
        "title": "The Little Inventor (Ch. 2) & Online Safety Tips",
        "subtitle": "Unit 2 · Lesson 2 — Story Time, Listening & Safety Writing",
        "lab_tag": "🧪 Password & Privacy Lab",
        "intro_sub": "Amal perseveres to fix her talking robot while staying safe & honest online",
        "hook_title": "The Little Inventor — Chapter 2: Never Stop Trying",
        "hook_eq": "Persevere  +  Empathy  +  Trustworthy Sources",
        "hook_result": "The robot blinked its eyes and said, 'Hello!'",
        "vocab": [
            ("persevere", "يثابر", "To keep trying hard even when things feel very difficult."),
            ("empathy", "تعاطف", "Understanding and caring about how another person feels."),
            ("trustworthy", "جدير بالثقة", "Reliable and safe — you can depend on it honestly."),
            ("giving up", "الاستسلام", "Stopping your effort before finishing a task."),
            ("experience", "خبرة", "Knowledge or skill gained by doing and learning."),
        ],
        "grammar_title": "Writing Clear Online Safety Tips",
        "laws": [
            ("Use Imperatives", "Keep / Check / Tell / Never share", "Direct action verbs make safety tips easy to remember."),
            ("Use Modal Advice", "should / shouldn't + inf  |  Passive", "Passwords should be kept secret like a secret code."),
            ("Ask a Trusted Adult", "Report uncomfortable content", "Never ignore risky messages — tell a parent or teacher."),
        ],
        "examples": [
            ("SAFE HABIT", "A strong password is like a secret code.", "Combine letters, numbers, and symbols."),
            ("HONEST RESEARCH", "Amal never copied others' work without permission.", "Respecting digital copyright and honesty."),
            ("YARA'S EMPATHY", "'It's okay to make mistakes. You can do it!'", "Kind words help friends stay confident."),
        ],
        "skill_title": "Listening Tip: Focus on the Big Picture",
        "skill_cards": [
            ("BIG PICTURE", "Catch the Main Message", "Don't stop on one unknown word — follow the overall meaning."),
            ("THINK FIRST", "Before You Post", "Ask: Is it kind, respectful, and safe for my future?"),
            ("PRIVACY SETTINGS", "Control Who Sees You", "Limit posts to trusted friends and update settings regularly."),
        ],
        "comparison": {
            "title": "Weak vs. Strong Passwords",
            "headers": ["Type", "Example", "Safety Level"],
            "rows": [
                ["Weak Password", "123456 or your name", "Easy to guess — risky!"],
                ["Strong Password", "R@b0t#2025!Mix", "Letters + numbers + symbols — safe!"],
            ],
        },
        "why": [
            ("Why shouldn't you ignore uncomfortable messages?", "You should tell a trusted adult so they can keep you safe."),
            ("Why did Amal check online sources carefully?", "To learn from safe, trustworthy sites and avoid copying."),
            ("What helped Amal finish her robot?", "Her perseverance and Yara's empathy and ideas."),
            ("Why keep privacy settings updated?", "Apps change features often, so checking keeps personal data safe."),
        ],
        "lab": {
            "title": "Online Safety Shield Tester",
            "desc": "Test different passwords & habits to inspect the safety rating.",
            "items": [
                ("Password: 123456", "Numbers only · Common", "Strength: WEAK ❌ (20%) — Hacked in under 1 second!", "Fix: Mix uppercase, lowercase, numbers & symbols."),
                ("Password: Ali2012", "Name + Birth Year", "Strength: LOW ⚠️ (45%) — Personal clues are guessable!", "Fix: Avoid names, birthdays, or school names."),
                ("Strong Code", "G8_R0b0t!Safe#9", "Strength: STRONG ✅ (95%) — Long & unpredictable!", "Keep it private — never share it in chats."),
                ("Privacy Check", "Private + Trusted Adult", "Shield: PROTECTED 🌟 (100%) — Full online safety!", "Always think carefully before posting photos."),
            ],
        },
        "check": {
            "prompt": "If something online makes you feel uncomfortable, you should ............ .",
            "opts": ["tell a trusted adult", "ignore it silently", "share your password", "post it publicly"],
            "right": 0,
            "ok": "Correct! Always report uncomfortable online events to a trusted adult.",
            "bad": [None, "Ignoring risks can make problems worse.", "Never share passwords!", "Do not spread unsafe content."],
        },
        "final": [
            {"p": "In Chapter 2, what did Amal do when the wires kept breaking?", "o": ["She quit immediately", "She blamed Yara", "She persevered and fixed them", "She bought a toy"], "r": 2, "fb": "Amal decided not to give up and repaired the robot step by step."},
            {"p": "Which value did Yara show when Amal felt frustrated?", "o": ["Anger", "Empathy", "Jealousy", "Laziness"], "r": 1, "fb": "Yara understood Amal's feelings and cheered her on."},
            {"p": "A strong password is like a ............ .", "o": ["public poster", "blog comment", "open door", "secret code"], "r": 3, "fb": "Passwords must be secret, unique, and hard to guess."},
            {"p": "What happened on the night before the Creative Fair?", "o": ["The robot blinked and said Hello!", "The robot broke forever", "The fair was canceled", "Yara left town"], "r": 0, "fb": "Amal's hard work succeeded — the robot came to life!"},
            {"p": "Listening Tip: Focus on the ............ instead of every single word.", "o": ["spelling rules", "big picture", "font color", "page number"], "r": 1, "fb": "Grasping the overall message keeps listening comprehension smooth."},
            {"p": "Amal checked her sources online to make sure they were ............ .", "o": ["copied", "noisy", "trustworthy", "secret"], "r": 2, "fb": "Checking sources prevents misinformation and protects honesty."},
        ],
    },
    {
        "num": 5, "unit": 3, "unit_title": "Unit 3: Facing Challenges", "color": "#fbbf24",
        "title": "Overcoming Obstacles & Past Tenses",
        "subtitle": "Unit 3 · Lesson 1 — Vocabulary & Past Simple vs. Past Continuous",
        "lab_tag": "🧪 Past Tenses Timeline Lab",
        "intro_sub": "Master Past Simple vs. Past Continuous and tell stories about real challenges",
        "hook_title": "Two Actions in the Past — Long vs. Short",
        "hook_eq": "While + was/were + V-ing   |   when + Past Simple (V2)",
        "hook_result": "The short action interrupts the long action!",
        "vocab": [
            ("challenge", "تحدٍ", "A difficult task or situation that tests your strength."),
            ("discouraged", "مُحبط", "Feeling sad or losing confidence after a problem."),
            ("determination", "إصرار / عزيمة", "Firm decision to keep working until you succeed."),
            ("obstacle", "عقبة", "Something that blocks your way or slows progress."),
            ("courage", "شجاعة", "The ability to face fear or difficulty bravely."),
        ],
        "grammar_title": "Past Simple & Past Continuous",
        "laws": [
            ("Past Simple (Short/Finished)", "Subject + V2  |  didn't + inf", "She fell during the race. / They played football yesterday."),
            ("Past Continuous (In Progress)", "Subject + was / were + V-ing", "I was reading a story at 10:00 yesterday."),
            ("Interrupted Action Rule", "While/As + Past Cont., Past Simple", "While she was running, she fell down. / We were eating when the phone rang."),
        ],
        "examples": [
            ("AT A SPECIFIC TIME", "I was reading a story at 10:00 yesterday.", "Action in progress at a stated past clock time."),
            ("INTERRUPTION (WHILE)", "As I was walking to school, it began to rain.", "Long action (was walking) interrupted by (began)."),
            ("INTERRUPTION (WHEN)", "My dad was driving when he had a flat tire.", "Clause after 'when' takes Past Simple (had)."),
        ],
        "skill_title": "Speaking & Real-World Connections",
        "skill_cards": [
            ("TRAFFIC & STRESS", "Modern City Challenges", "Traffic jams cause stress; projects like the monorail ease travel."),
            ("THINK-PAIR-SHARE", "Share Your Challenge", "Ask: What happened? How did you feel? What helped you stay strong?"),
            ("GROWTH MINDSET", "Mistakes Teach Us", "Treat obstacles as training steps, never as dead ends."),
        ],
        "comparison": {
            "title": "When vs. While / As",
            "headers": ["Connector", "Follows Immediately", "Example"],
            "rows": [
                ["While / As", "Past Continuous (was/were + V-ing)", "While I was studying, the lights went out."],
                ["When", "Past Simple (V2)", "I was studying when the lights went out."],
            ],
        },
        "why": [
            ("Why use 'was walking' in 'While I was walking, I saw him'?", "Walking was the longer background action already in progress."),
            ("What goes right after 'when' in interrupted actions?", "Usually the shorter Past Simple verb (came, rang, fell, began)."),
            ("How do you form Past Simple negative?", "Use 'didn't + base verb' (e.g., didn't fall, NOT didn't fell)."),
            ("What emotion is the opposite of 'discouraged'?", "Inspired, motivated, or determined!"),
        ],
        "lab": {
            "title": "Past Simple vs. Continuous Timeline",
            "desc": "Tap each scenario to see which verb is long (Continuous) and which is short (Simple).",
            "items": [
                ("Rain on Walk", "Long: was walking | Short: began", "As I was walking to school, it began to rain.", "Long ongoing action interrupted by sudden rain."),
                ("Phone Call", "Long: were eating | Short: rang", "We were eating dinner when the phone rang.", "'when' introduces the short Past Simple verb 'rang'."),
                ("Class Interruption", "Long: were working | Short: came", "The students were working quietly when the teacher came in.", "Always pair plural 'students' with 'were + V-ing'."),
                ("Finished Past", "Simple only: played", "They played football yesterday afternoon.", "No interruption — just a completed past event."),
            ],
        },
        "check": {
            "prompt": "While I ............ to school, I saw my friend.",
            "opts": ["walk", "walked", "was walking", "am walking"],
            "right": 2,
            "ok": "Correct! 'While' introduces the ongoing Past Continuous action: was walking.",
            "bad": ["Present simple doesn't match 'saw'.", "Past simple is for the short interruption.", None, "Present continuous doesn't match past 'saw'."],
        },
        "final": [
            {"p": "She ............ dinner when the phone rang.", "o": ["cooked", "cooks", "is cooking", "was cooking"], "r": 3, "fb": "The longer action interrupted by 'when + rang' is Past Continuous."},
            {"p": "I broke my arm while I ............ my bike.", "o": ["was riding", "ride", "rode", "am riding"], "r": 0, "fb": "After 'while', use was/were + V-ing."},
            {"p": "Zein ............ a movie last night.", "o": ["was watch", "watched", "watching", "watches"], "r": 1, "fb": "A simple completed event 'last night' uses Past Simple."},
            {"p": "Which word means 'something that blocks your way'?", "o": ["courage", "gallery", "obstacle", "souvenir"], "r": 2, "fb": "An obstacle is a barrier you work to overcome."},
            {"p": "My dad was driving to work when he ............ a flat tire.", "o": ["was having", "have", "having", "had"], "r": 3, "fb": "The interrupting short event after 'when' takes Past Simple ('had')."},
            {"p": "What is the opposite of 'discouraged'?", "o": ["determined", "bored", "tired", "weak"], "r": 0, "fb": "Determined means strong-willed and motivated to succeed."},
        ],
    },
    {
        "num": 6, "unit": 3, "unit_title": "Unit 3: Facing Challenges", "color": "#fbbf24",
        "title": "The Little Inventor (Ch. 3) & Challenge Paragraph",
        "subtitle": "Unit 3 · Lesson 2 — Story Finale, Laila's Race & Writing",
        "lab_tag": "🧪 Challenge Paragraph Lab",
        "intro_sub": "Amal shines at the Creative Fair, Laila overcomes fear, and structuring a strong paragraph",
        "hook_title": "The Little Inventor — Chapter 3: Inspiring Success",
        "hook_eq": "Creativity  +  Determination  +  Honesty",
        "hook_result": "'Be yourself. Never give up!'",
        "vocab": [
            ("creativity", "إبداع", "Using imagination to produce original and useful ideas."),
            ("display", "يعرض", "To put something where people can easily see and admire it."),
            ("inspire", "يُلهم", "To fill others with motivation, hope, or great ideas."),
            ("honest", "صادق / أمين", "Telling the truth and acting fairly without cheating."),
            ("proud", "فخور", "Feeling happy and satisfied after honest hard work."),
        ],
        "grammar_title": "Writing a Challenge Paragraph",
        "laws": [
            ("Topic Sentence", "Name the challenge clearly", "Ex: Last term, I faced a big challenge before my science fair."),
            ("Supporting Details", "Past Simple + Past Continuous", "Explain what happened, how you felt, and what steps you took."),
            ("Lesson Learned", "Closing Reflection", "End with pride and what the challenge taught you about determination."),
        ],
        "examples": [
            ("ROBOT'S MESSAGE", "'Be yourself. Never give up!'", "Amal's robot inspired the whole hall at the fair."),
            ("LAILA'S RACE", "She won against her fear — not just the clock.", "True victory means overcoming self-doubt."),
            ("LISTENING TIP", "Listen to tone & emotion!", "How a speaker sounds reveals their real feelings."),
        ],
        "skill_title": "Listening & Character Arc",
        "skill_cards": [
            ("TRUE PRIDE", "More Than a Prize", "Amal felt proud for honest expression and empathy — not just winning."),
            ("CLASSMATES", "From Laughing to Admiring", "Everyone clapped once they saw her determination and creativity."),
            ("LAILA'S LESSON", "Determined Attitude", "Even when Laila fell during the race, she stayed determined."),
        ],
        "comparison": {
            "title": "Parts of a Strong Narrative Paragraph",
            "headers": ["Part", "Goal", "Starter Phrase"],
            "rows": [
                ["Beginning", "Introduce challenge", "One day, I had to face..."],
                ["Middle", "Action & struggle", "While I was trying..., I felt..."],
                ["Ending", "Victory & lesson", "Finally, I learned that..."],
            ],
        },
        "why": [
            ("Why did Amal feel proud at the fair?", "Because she expressed herself honestly, used tech responsibly, and helped others."),
            ("Why pay attention to tone in listening?", "Tone and emotion tell you how the speaker feels beyond the literal words."),
            ("How did the teacher praise Amal?", "By praising her determination, honesty, and hard work without giving up."),
            ("Why is Laila described as 'determined'?", "She trained hard and did not quit even after falling."),
        ],
        "lab": {
            "title": "Challenge Paragraph Builder",
            "desc": "Step through the 4 building blocks of an A+ challenge paragraph.",
            "items": [
                ("1. Topic", "Introduce the Challenge", "Last month, giving a presentation in English scared me.", "Tip: Hook the reader in one clear sentence."),
                ("2. Struggle", "Show Emotion (Past Cont.)", "While I was practicing at home, I felt very nervous.", "Tip: Combine Past Continuous + feelings."),
                ("3. Action", "Show Determination", "I wrote cue cards, practiced aloud, and asked my friend for help.", "Tip: Use strong Past Simple action verbs."),
                ("4. Lesson", "Reflect & Inspire", "Finally, I spoke proudly and learned courage grows with practice.", "Tip: End with the lesson you gained."),
            ],
        },
        "check": {
            "prompt": "After the race, Laila felt proud because she ............ .",
            "opts": ["lost the race", "won against her fear", "forgot to train", "gave up early"],
            "right": 1,
            "ok": "Correct! Her real victory was conquering her fear.",
            "bad": ["Losing wasn't the reason.", None, "She actually trained hard.", "She never gave up."],
        },
        "final": [
            {"p": "What did Amal's robot say at the Creative Fair?", "o": ["Be yourself. Never give up!", "Go home right now!", "Follow everyone else!", "Stop building machines!"], "r": 0, "fb": "Its inspiring message made the whole room clap."},
            {"p": "Which word best describes Laila's attitude in the race?", "o": ["lazy", "careless", "determined", "negative"], "r": 2, "fb": "Determined means staying strong and refusing to quit."},
            {"p": "Which word means 'to put work where others can see it'?", "o": ["hide", "display", "break", "annoy"], "r": 1, "fb": "All children displayed their projects at the fair."},
            {"p": "To feel a speaker's mood in listening, notice their ............ .", "o": ["desk color", "shoe size", "page margin", "tone and emotion"], "r": 3, "fb": "Tone reveals excitement, worry, pride, or sadness."},
            {"p": "Which quality did the teacher praise in Amal?", "o": ["Honesty & determination", "Rudeness", "Impatience", "Fear"], "r": 0, "fb": "The teacher highlighted Amal's determination and honesty."},
            {"p": "How did Amal change her classmates' minds?", "o": ["By shouting loudly", "By copying online", "Through creativity & hard work", "By quitting"], "r": 2, "fb": "They admired her effort and creative talking robot."},
        ],
    },
    {
        "num": 7, "unit": 4, "unit_title": "Unit 4: Art and Expression", "color": "#f472b6",
        "title": "World of Art & Connectors",
        "subtitle": "Unit 4 · Lesson 1 — Art Vocabulary & Cause/Result/Contrast Connectors",
        "lab_tag": "🧪 Connector Logic Lab",
        "intro_sub": "Connect your ideas smoothly using because, so, but, and although",
        "hook_title": "Connectors Glue Ideas Together Clearly",
        "hook_eq": "because (Cause)  ·  so (Result)  ·  but / although (Contrast)",
        "hook_result": "Clear logic = natural, fluent English!",
        "vocab": [
            ("sculptures", "منحوتات", "3D artworks carved or shaped from stone, wood, or clay."),
            ("gallery", "معرض فني", "A place where paintings and artworks are displayed."),
            ("imagination", "خيال", "The creative ability to form new ideas and pictures in your mind."),
            ("valuable", "قيّم / ثمين", "Worth a lot of money, meaning, or cultural importance."),
            ("original", "أصلي / مبتكر", "New, creative, and not copied from someone else."),
        ],
        "grammar_title": "Cause, Result & Contrast Connectors",
        "laws": [
            ("Cause → because", "Result + because + Reason", "I didn't give up because I believed in myself."),
            ("Result → so", "Reason + , so + Result", "I worked hard, so I improved my skills."),
            ("Contrast → but / although", "Although + Clause, Clause  |  Clause, but + Clause", "Although I was tired, I kept trying. / I was tired, but I kept trying."),
        ],
        "examples": [
            ("CAUSE", "I was nervous because it was my first time on stage.", "'because' directly introduces the reason."),
            ("RESULT", "He showed great effort, so the teacher was proud.", "'so' introduces the outcome."),
            ("CONTRAST", "She got high marks although the exam was difficult.", "Unexpected contrast between two facts."),
        ],
        "skill_title": "Art Appreciation & Key Words",
        "skill_cards": [
            ("SCULPTOR", "Shaping Materials", "Artists use clay, stone, and metal to express feelings."),
            ("SYMBOL", "Hidden Meaning", "Great art promotes culture and recognition worldwide."),
            ("EXAM TRAP", "Never 'Although ... but'", "Use EITHER 'Although' OR 'but' — never both in one sentence!"),
        ],
        "comparison": {
            "title": "Connector Quick Reference",
            "headers": ["Connector", "Relationship", "Pattern"],
            "rows": [
                ["because", "Cause / Reason", "Effect + because + Cause"],
                ["so", "Result / Effect", "Cause + , so + Effect"],
                ["but / although", "Contrast", "Idea A + , but + Idea B  /  Although A, B"],
            ],
        },
        "why": [
            ("Why can't we write 'Although it rained, but we went out'?", "In English, one contrast connector is enough — drop 'but'."),
            ("What's the difference between 'because' and 'so'?", "'because' introduces the reason; 'so' introduces the result."),
            ("How can you tell 'but' from 'although'?", "'but' joins two independent clauses in the middle; 'although' can start the sentence."),
            ("Why do museums value original artworks?", "They carry unique human creativity, history, and cultural identity."),
        ],
        "lab": {
            "title": "Connector Logic Matcher",
            "desc": "Pick a sentence pair to test which connector matches the logic.",
            "items": [
                ("Hungry → Sandwich", "I was hungry ... I made a sandwich.", "I was hungry, so I made a sandwich.", "Logic: RESULT (hunger caused the action)."),
                ("Sick → School", "Basem felt sick ... he went to school.", "Although Basem felt sick, he went to school.", "Logic: CONTRAST (unexpected result)."),
                ("Home ← Unwell", "Rodayna stayed home ... she was unwell.", "Rodayna stayed home because she was unwell.", "Logic: CAUSE (reason comes after 'because')."),
                ("Tired → Kept Going", "I was tired ... I kept trying.", "I was tired, but I kept trying.", "Logic: CONTRAST in mid-sentence ('but')."),
            ],
        },
        "check": {
            "prompt": "Omar didn't study, ............ he failed the test.",
            "opts": ["because", "so", "but", "although"],
            "right": 1,
            "ok": "Correct! Failing is the result of not studying, so use 'so'.",
            "bad": ["'because' introduces a cause, not a result.", None, "'but' shows contrast.", "'although' shows contrast."],
        },
        "final": [
            {"p": "I felt tired, ............ I went to bed early.", "o": ["because", "but", "although", "so"], "r": 3, "fb": "Going to bed early is the logical result → so."},
            {"p": "Rahma was smiling ............ she wasn't feeling well.", "o": ["although", "and", "so", "because"], "r": 0, "fb": "Smiling while unwell is a contrast → although."},
            {"p": "I failed my first test, ............ I didn't give up.", "o": ["because", "so", "but", "if"], "r": 2, "fb": "Continuing after failing shows contrast → but."},
            {"p": "I was nervous ............ it was my first time on stage.", "o": ["so", "because", "but", "although"], "r": 1, "fb": "Being on stage first time is the cause → because."},
            {"p": "Choose the grammatically CORRECT sentence:", "o": ["Although he was tired, but he worked.", "Because he was tired, so he slept.", "Although he was tired, he worked.", "He worked because, he was tired."], "r": 2, "fb": "Never double 'although + but' or 'because + so'."},
            {"p": "A place where paintings and sculptures are shown is a ............ .", "o": ["gallery", "monorail", "compass", "lagoon"], "r": 0, "fb": "An art gallery exhibits paintings, sculptures, and crafts."},
        ],
    },
    {
        "num": 8, "unit": 4, "unit_title": "Unit 4: Art and Expression", "color": "#f472b6",
        "title": "The Hidden Island (Ch. 1) & Art Email Writing",
        "subtitle": "Unit 4 · Lesson 2 — Story Time, Artist Interview & Friendly Email",
        "lab_tag": "🧪 Friendly Email Lab",
        "intro_sub": "Set sail with Hany, Faris, Malik & Sami — and write a crisp email about art",
        "hook_title": "The Adventure of the Hidden Island — Chapter 1",
        "hook_eq": "Old Map  +  Compass  +  Teamwork ('No one is the boss')",
        "hook_result": "Different talents, one connected crew!",
        "vocab": [
            ("explore", "يستكشف", "To travel around an area to discover and learn about it."),
            ("compass", "بوصلة", "A tool with a magnetic needle that shows direction (N/S/E/W)."),
            ("appreciate", "يُقدّر", "To recognize and enjoy the value or beauty of something."),
            ("interactive", "تفاعلي", "Allowing people to take part or respond directly."),
            ("clay", "طين / صلصال", "A natural soft material shaped for pottery and sculptures."),
        ],
        "grammar_title": "Anatomy of a Friendly Email",
        "laws": [
            ("Header", "To · From · Subject", "Keep Subject short and clear (e.g., My Favorite Kind of Art)."),
            ("Greeting + Opening", "Hi [Name], How are you?", "Warm opening explaining why you are writing."),
            ("Body + Sign-off", "Describe art + Your opinion + Yours, [Name]", "Use adjectives (colorful, incredible) and connectors."),
        ],
        "examples": [
            ("TEAM RULE", "'No one is the boss. We listen to everyone's ideas.'", "Shared leadership from Chapter 1."),
            ("ARTIST YOUSSEF", "'Every artwork should have a clear, strong message.'", "Interview from Lesson 2 'Exploring Art'."),
            ("SPEAKING TIP", "Always explain your 'Why!'", "Use descriptive adjectives when talking about paintings."),
        ],
        "skill_title": "Meet the Four Explorers",
        "skill_cards": [
            ("HANY & FARIS", "Bravest & Respectful", "Hany loved adventure; Faris reminded everyone to respect nature."),
            ("MALIK", "The Artist", "Malik brought notebooks to sketch the beautiful sea scenery."),
            ("SAMI", "Shy Yet Valued", "Sami felt free to share his ideas for the very first time."),
        ],
        "comparison": {
            "title": "Friendly Email vs. Formal Report",
            "headers": ["Feature", "Friendly Email", "Formal Report"],
            "rows": [
                ["Greeting", "Hi / Dear [First Name],", "Dear Sir/Madam,"],
                ["Tone", "Warm, personal, contractions OK", "Strict, objective, no contractions"],
            ],
        },
        "why": [
            ("Why did the friends bring notebooks and a compass?", "The compass guided direction; notebooks helped Malik sketch discoveries."),
            ("What made their teamwork succeed?", "They listened to everyone equally, helping even shy Sami speak up."),
            ("Why use descriptive adjectives in art emails?", "They help the reader 'see' the colors, mood, and story of the artwork."),
            ("What does Youssef plan for his next exhibit?", "Interactive pieces that let visitors engage directly with the art."),
        ],
        "lab": {
            "title": "Friendly Email Anatomy Builder",
            "desc": "Inspect each part of a winning email about your favorite art.",
            "items": [
                ("1. Subject", "Header Line", "Subject: Why I Love Sculpture Art!", "Tip: Short, exciting, tells the topic immediately."),
                ("2. Opening", "Greeting + Reason", "Hi Omar, I hope you're great! I want to tell you about pottery.", "Tip: Warm greeting + clear purpose."),
                ("3. Body", "Adjectives + Connectors", "I love clay art because it's colorful, interactive, and relaxing.", "Tip: Explain your 'why' using connectors!"),
                ("4. Closing", "Question + Sign-off", "What art do you enjoy? Write back soon! Yours, Karim", "Tip: Friendly closing line + your name."),
            ],
        },
        "check": {
            "prompt": "A material used for making pottery and sculptures is ............ .",
            "opts": ["clay", "plastic wrap", "paper clip", "glass jar"],
            "right": 0,
            "ok": "Correct! Clay is shaped and baked to create pottery and sculptures.",
            "bad": [None, "Plastic wrap is for food.", "Not a sculpting material.", "Not the soft material described."],
        },
        "final": [
            {"p": "Which friend loved sketching the scenery on the boat?", "o": ["Hany", "Faris", "Malik", "Youssef"], "r": 2, "fb": "Malik brought notebooks to draw everything they discovered."},
            {"p": "What was the friends' golden rule on the trip?", "o": ["Hany makes all rules", "No one is the boss", "Never talk to Sami", "Throw away the map"], "r": 1, "fb": "They worked together and listened to every idea."},
            {"p": "Which word means 'allowing people to take part directly'?", "o": ["silent", "interactive", "hidden", "lonely"], "r": 1, "fb": "Interactive exhibits invite visitors to touch or respond."},
            {"p": "In a friendly email, which closing fits best?", "o": ["To Whom It May Concern,", "End of Memo.", "Section 4 Complete.", "Write back soon! Yours, ..."], "r": 3, "fb": "Friendly emails end warmly with your first name."},
            {"p": "Which tool helped the explorers find direction at sea?", "o": ["compass", "brush", "keyboard", "ruler"], "r": 0, "fb": "A compass always points toward magnetic north."},
            {"p": "Why did shy Sami enjoy the trip?", "o": ["He stayed home", "He had the fastest phone", "He felt free to share ideas", "He worked alone"], "r": 2, "fb": "Respecting everyone's thoughts gave Sami confidence."},
        ],
    },
    {
        "num": 9, "unit": 5, "unit_title": "Unit 5: Around the World", "color": "#a78bfa",
        "title": "World Landmarks & Comparatives/Superlatives",
        "subtitle": "Unit 5 · Lesson 1 — Travel Vocabulary & Adjective Comparison",
        "lab_tag": "🧪 Comparatives Ranker Lab",
        "intro_sub": "Explore continents, cultures & landmarks while mastering -er/more and -est/most",
        "hook_title": "Comparing 2 Things vs. Ranking 3 or More",
        "hook_eq": "2 things: -er / more + than   |   3+: the + -est / most",
        "hook_result": "Always keep 'than' for 2 and 'the' for 3+!",
        "vocab": [
            ("landmark", "مَعلم سياحي", "A famous building or natural place easy to recognize."),
            ("tradition", "تقليد / عادة", "A belief or custom passed down across generations."),
            ("destinations", "وجهات سفر", "Places that travelers plan to visit on a trip."),
            ("souvenirs", "تذكارات", "Small items bought to remember a special place or trip."),
            ("mysterious", "غامض", "Strange or unknown in a way that makes you curious."),
        ],
        "grammar_title": "Comparative & Superlative Adjectives",
        "laws": [
            ("Short Adjectives (1 syllable)", "adj + er + than  |  the + adj + est", "smaller than · bigger than · the hottest · the quietest."),
            ("Long Adjectives (2+ syllables)", "more + adj + than  |  the most + adj", "more impressive than · the most organized place."),
            ("Irregular Adjectives", "good→better→best | bad→worse→worst | far→farther→farthest", "Never say 'more good' or 'most bad'!"),
        ],
        "examples": [
            ("SHORT COMPARE", "Cairo's neighbor town is quieter than Cairo.", "Compare 2 places → quieter than."),
            ("SUPERLATIVE", "July is usually the hottest month in Egypt.", "1 out of 12 months → double 't' + est."),
            ("LONG SUPERLATIVE", "Tokyo is one of the most organized cities.", "Long adjective → the most organized."),
        ],
        "skill_title": "Spelling & Exam Trap Check",
        "skill_cards": [
            ("CVC DOUBLING", "hot → hotter → hottest", "Big → bigger → biggest (double the final consonant)."),
            ("ENDING IN -Y", "happy → happier → happiest", "Change final 'y' to 'i' before adding -er / -est."),
            ("NO DOUBLE FORM", "Never 'more bigger'!", "Pick EITHER -er OR more — never combine both."),
        ],
        "comparison": {
            "title": "Comparative vs. Superlative",
            "headers": ["Type", "How Many", "Example"],
            "rows": [
                ["Comparative", "Compare 2 things", "Traveling by train is more comfortable than flying."],
                ["Superlative", "Compare 3 or more", "That was the most expensive meal I've ever had!"],
            ],
        },
        "why": [
            ("Why write 'the hottest' with two t's?", "Short vowel + single consonant (h-o-t) doubles the final letter."),
            ("Why NOT 'more impressive' with 'the'?", "With 'than' comparing two mountains, use 'more impressive than'."),
            ("What's wrong with 'Salma is more intelligent girl in the class'?", "Comparing against the whole class needs superlative: 'the most intelligent'."),
            ("What are souvenirs?", "Small keepsakes tourists buy (e.g., at Khan El-Khalili Bazaar)."),
        ],
        "lab": {
            "title": "Adjective Comparison Ranker",
            "desc": "Switch adjectives to verify spelling, comparative, and superlative forms.",
            "items": [
                ("Short: big", "2 cities | 3+ cities", "Comparative: bigger than  |  Superlative: the biggest", "Rule: CVC doubling (b-i-g → bb)."),
                ("Long: interesting", "2 museums | 3+ museums", "Comparative: more interesting than  |  Superlative: the most interesting", "Rule: 4 syllables → use more / the most."),
                ("Y-ending: happy", "2 days | 3+ days", "Comparative: happier than  |  Superlative: the happiest", "Rule: Change -y to -i + er/est."),
                ("Irregular: good", "2 trips | 3+ trips", "Comparative: better than  |  Superlative: the best", "Rule: Irregular — memorize! Never 'gooder'."),
            ],
        },
        "check": {
            "prompt": "Mount Fuji is ............ impressive than any mountain I've visited before.",
            "opts": ["most", "the most", "more", "very"],
            "right": 2,
            "ok": "Correct! 'than' compares two things, so use 'more impressive'.",
            "bad": ["Missing 'than' rule mismatch.", "'the most' is superlative (no 'than').", None, "'very' cannot precede 'than'."],
        },
        "final": [
            {"p": "Cairo is the ............ city in Egypt.", "o": ["biggest", "bigger", "more big", "most big"], "r": 0, "fb": "'the' + comparing all cities → superlative 'biggest'."},
            {"p": "July is usually the ............ month of the year in Egypt.", "o": ["hot", "hotter", "hottest", "most hot"], "r": 2, "fb": "Short CVC adjective in superlative → hottest."},
            {"p": "Traveling by train is ............ than flying.", "o": ["comfortable", "more comfortable", "the most comfortable", "comfortablest"], "r": 1, "fb": "Long adjective with 'than' → more comfortable."},
            {"p": "Small items people buy to remember a trip are called ............ .", "o": ["glaciers", "continents", "ceremonies", "souvenirs"], "r": 3, "fb": "Souvenirs remind you of places you visited."},
            {"p": "Salma is the ............ intelligent girl in the class.", "o": ["most", "more", "much", "many"], "r": 0, "fb": "Superlative of long adjective → the most intelligent."},
            {"p": "Choose the CORRECT irregular sequence:", "o": ["good → gooder → goodest", "bad → more bad → most bad", "good → better → best", "far → farest → more far"], "r": 2, "fb": "Good → better → best is the correct irregular pattern."},
        ],
    },
    {
        "num": 10, "unit": 5, "unit_title": "Unit 5: Around the World", "color": "#a78bfa",
        "title": "The Hidden Island (Ch. 2) & Travel Post Writing",
        "subtitle": "Unit 5 · Lesson 2 — Story Time, Tour of Cairo & Fact vs. Opinion",
        "lab_tag": "🧪 Fact vs. Opinion Lab",
        "intro_sub": "Explore the Hidden Island, tour Cairo's top landmarks, and tell facts from opinions",
        "hook_title": "The Hidden Island — Chapter 2: Freedom and Friendship",
        "hook_eq": "True Freedom  =  Respecting Others  +  Working Together",
        "hook_result": "Explore safely in pairs — never leave a friend behind!",
        "vocab": [
            ("waterfall", "شلال", "Water falling steeply down from a high rock or cliff."),
            ("treasure", "كنز", "A collection of valuable things like gold, silver, or jewels."),
            ("mummies", "مومياوات", "Dead bodies preserved for a long time in ancient Egypt."),
            ("split", "ينقسم", "To divide into smaller groups or pairs."),
            ("shiny", "لامع", "Bright and reflecting light cleanly."),
        ],
        "grammar_title": "Facts vs. Opinions & Travel Posts",
        "laws": [
            ("Fact (Provable)", "Dates, places, measurements", "Ex: The Grand Egyptian Museum is near the Pyramids of Giza."),
            ("Opinion (Personal View)", "I think / awesome / unforgettable", "Ex: Cairo is the most awesome city in the world!"),
            ("Travel Social Post", "Hook + Landmark Facts + Opinion + Hashtag", "Short, vivid lines with travel adjectives."),
        ],
        "examples": [
            ("GEM LOCATION", "The Grand Egyptian Museum is near the Pyramids of Giza.", "Verifiable geographic fact."),
            ("KHAN EL-KHALILI", "Visitors buy souvenirs at Khan El-Khalili Bazaar.", "Classic cultural landmark in Old Cairo."),
            ("NEW CAPITAL", "A modern city built to help with life in Cairo.", "From Lesson 2 'A Tour around Cairo'."),
        ],
        "skill_title": "Chapter 2 Discoveries & Teamwork",
        "skill_cards": [
            ("DISCOVERIES", "Island Wonders", "Strange plants, colorful birds, mysterious caves, shiny stones & a waterfall!"),
            ("SAFETY FIRST", "Splitting into Pairs", "Hany suggested staying close and safe while exploring."),
            ("TRUE MEANING", "Freedom ≠ Anything", "Freedom means respecting rules, listening, and caring for friends."),
        ],
        "comparison": {
            "title": "Fact vs. Opinion",
            "headers": ["Type", "Signal Clues", "Example"],
            "rows": [
                ["Fact", "Checkable, numbers, locations", "The Pyramids are located in Giza."],
                ["Opinion", "amazing, favorite, I believe", "The Sphinx looks like the coolest statue!"],
            ],
        },
        "why": [
            ("Why did Hany split the friends into pairs?", "So everyone could explore faster while staying close and safe."),
            ("What did Sami discover?", "A hidden cave — proving every member adds real value."),
            ("Why separate facts from opinions when reading?", "Facts prove truth; opinions show the author's personal feelings."),
            ("Why listen for numbers and names on a tour?", "Tour guides state key dates, ages, and landmark names directly."),
        ],
        "lab": {
            "title": "Fact vs. Opinion Classifier",
            "desc": "Inspect each statement to see whether it is a verifiable Fact or an Opinion.",
            "items": [
                ("GEM Location", "The Grand Egyptian Museum is near Giza Pyramids.", "Classification: FACT ✅", "Reason: Can be verified directly on a map."),
                ("Best Meal", "That was the most amazing koshari ever!", "Classification: OPINION 💭", "Reason: 'most amazing' expresses personal taste."),
                ("Bazaar Role", "Khan El-Khalili is a bazaar where visitors buy souvenirs.", "Classification: FACT ✅", "Reason: Describes a real, checkable function."),
                ("Unforgettable Trip", "I think visiting Luxor is unforgettable.", "Classification: OPINION 💭", "Reason: Uses 'I think' + subjective adjective."),
            ],
        },
        "check": {
            "prompt": "Where is the Grand Egyptian Museum located?",
            "opts": ["In Khan El-Khalili Bazaar", "In Tahrir Square", "In the New Administrative Capital", "Near the Pyramids of Giza"],
            "right": 3,
            "ok": "Correct! The GEM sits right near the famous Pyramids of Giza.",
            "bad": ["That's the historic souvenir bazaar.", "That's the older Egyptian Museum.", "The New Capital is a separate modern city.", None],
        },
        "final": [
            {"p": "What can visitors do at Khan El-Khalili Bazaar?", "o": ["Buy souvenirs", "See ancient mummies", "Ride the monorail", "Climb Mount Fuji"], "r": 0, "fb": "Khan El-Khalili is famous for traditional crafts and souvenirs."},
            {"p": "In Chapter 2, how did the friends explore safely?", "o": ["Each went alone", "They stayed on the boat", "They split into pairs", "They left at night"], "r": 2, "fb": "Hany suggested splitting into pairs and staying close."},
            {"p": "What is the New Administrative Capital?", "o": ["An ancient cave", "A modern city to help with life in Cairo", "A hidden island", "A desert bazaar"], "r": 1, "fb": "It was built as a modern hub to ease pressure on Cairo."},
            {"p": "Which sentence is an OPINION?", "o": ["Egypt has many pyramids.", "A compass shows north.", "The trip had 4 friends.", "The waterfall was the coolest sight!"], "r": 3, "fb": "'Coolest' reflects personal judgment, not a measurable fact."},
            {"p": "Dead bodies preserved in ancient Egypt are called ............ .", "o": ["mummies", "glaciers", "trends", "sculptors"], "r": 0, "fb": "Ancient Egyptian mummies are preserved in museums."},
            {"p": "True freedom in Chapter 2 means ............ .", "o": ["breaking every rule", "ignoring others", "respecting & working together", "doing anything alone"], "r": 2, "fb": "The friends learned freedom goes hand in hand with respect."},
        ],
    },
    {
        "num": 11, "unit": 6, "unit_title": "Unit 6: Young Innovators", "color": "#fb923c",
        "title": "Young Inventors & If Conditionals (Type 1 & 2)",
        "subtitle": "Unit 6 · Lesson 1 — Innovation Vocabulary & First/Second Conditionals",
        "lab_tag": "🧪 If Conditional Switchboard",
        "intro_sub": "Master Real Future (Type 1) vs. Imaginary Situations (Type 2) with clarity",
        "hook_title": "Real Possibility vs. Imagination",
        "hook_eq": "Type 1: If + Present, will + inf  |  Type 2: If + Past, would + inf",
        "hook_result": "NEVER put 'will' or 'would' inside the 'If' clause!",
        "vocab": [
            ("brainstorm", "عصف ذهني", "To think of many creative ideas together as a group."),
            ("innovators", "مبتكرون", "People who create new methods, ideas, or useful inventions."),
            ("impact", "تأثير", "A strong effect or change on people, society, or the world."),
            ("teamwork", "عمل جماعي", "Working together cooperatively to achieve a shared goal."),
            ("leadership", "قيادة", "Guiding and caring for a group so everyone succeeds."),
        ],
        "grammar_title": "First & Second Conditionals",
        "laws": [
            ("First Conditional (Type 1)", "If + Present Simple, will + infinitive", "Real/possible future: If it rains, we will stay home."),
            ("Second Conditional (Type 2)", "If + Past Simple, would + infinitive", "Unreal/imaginary: If I had wings, I would fly."),
            ("Special Rule: 'If I were'", "Use 'were' for all subjects in Type 2", "If I were a bird, I would fly to school!"),
        ],
        "examples": [
            ("TYPE 1 — REAL", "If I finish my homework, I will play video games.", "Very possible later today!"),
            ("TYPE 2 — IMAGINARY", "If I had a plane, I would fly around the world.", "Imaginary wish right now."),
            ("COMMON FIX", "If it rains tomorrow (NOT 'will rain')...", "Never put 'will' after 'If'!"),
        ],
        "skill_title": "Turning Ideas Into Reality",
        "skill_cards": [
            ("STEP 1: BRAINSTORM", "Collect Bold Ideas", "No idea is too small at the brainstorming stage."),
            ("STEP 2: VERSION", "Build & Test Prototypes", "Complex inventions improve through multiple versions."),
            ("STEP 3: TEAMWORK", "Respect & Appreciation", "Great innovators listen, appreciate peers, and share credit."),
        ],
        "comparison": {
            "title": "First vs. Second Conditional",
            "headers": ["Type", "Meaning", "Structure"],
            "rows": [
                ["Type 1", "Real / possible future", "If + Present Simple, will + inf"],
                ["Type 2", "Unreal / imaginary", "If + Past Simple (were), would + inf"],
            ],
        },
        "why": [
            ("Why is 'If it will rain, we stay' wrong?", "The 'If' clause NEVER takes 'will' — write 'If it rains, we will stay'."),
            ("Why do we say 'If I were a bird' instead of 'was'?", "In formal Second Conditional English, 'were' is preferred for imaginary wishes."),
            ("When do you choose Type 2 over Type 1?", "When the condition is impossible, unlikely, or purely imaginary."),
            ("Why must Type 2 pair Past Simple with 'would'?", "'If + Past' and 'will' mix two types — always match Past → would!"),
        ],
        "lab": {
            "title": "If Conditional Switchboard",
            "desc": "Toggle between Real (Type 1) and Imaginary (Type 2) sentences to check verb harmony.",
            "items": [
                ("Type 1: Study", "If you study (Present)...", "If you study, you will pass the test.", "Real possibility → Present Simple + will + inf."),
                ("Type 1: Rain", "Fix: 'If it will rain...'", "If it rains tomorrow, we will cancel the picnic.", "Trap fixed: NO 'will' inside the If clause!"),
                ("Type 2: Wings", "If I have/had wings...", "If I had a plane, I would fly around the world.", "Imaginary → Past Simple + would + inf."),
                ("Type 2: Bird", "If I (be) a bird...", "If I were a bird, I would fly to school.", "Rule: Use 'were' for impossible Type 2 wishes."),
            ],
        },
        "check": {
            "prompt": "If I ............ a car, I would drive to school.",
            "opts": ["have", "had", "has", "will have"],
            "right": 1,
            "ok": "Correct! 'would drive' signals Type 2, so the If-clause needs Past Simple ('had').",
            "bad": ["Present 'have' pairs with 'will', not 'would'.", None, "Present singular mismatch.", "Never put 'will' after 'If'."],
        },
        "final": [
            {"p": "If she ............ hard, she will pass the exam.", "o": ["study", "studied", "studies", "will study"], "r": 2, "fb": "Type 1 singular 'she' takes Present Simple 'studies'."},
            {"p": "If it rained tomorrow, we ............ at home.", "o": ["would stay", "will stay", "stay", "stayed"], "r": 0, "fb": "Past 'rained' in Type 2 pairs with 'would stay'."},
            {"p": "If I ............ a bird, I would fly to school.", "o": ["am", "will be", "been", "were"], "r": 3, "fb": "Unreal Type 2 wish uses 'were'."},
            {"p": "If you help me, I ............ faster.", "o": ["would finish", "will finish", "finished", "finishing"], "r": 1, "fb": "Real Type 1: Present 'help' → 'will finish'."},
            {"p": "Find the CORRECT sentence:", "o": ["If I had a bike, I will ride it.", "If it will snow, we stay home.", "If I won the race, I would cheer.", "If he wins, he would celebrate."], "r": 2, "fb": "Type 2 pairs Past Simple ('won') with 'would cheer'."},
            {"p": "Thinking of many creative ideas together as a group is called ............ .", "o": ["brainstorming", "copying", "ignoring", "sleeping"], "r": 0, "fb": "Brainstorming sparks innovative teamwork ideas."},
        ],
    },
    {
        "num": 12, "unit": 6, "unit_title": "Unit 6: Young Innovators", "color": "#fb923c",
        "title": "The Hidden Island (Ch. 3) & Zewail Biography",
        "subtitle": "Unit 6 · Lesson 2 — Story Finale, Ahmed Zewail & Biography Writing",
        "lab_tag": "🧪 Biography Timeline Lab",
        "intro_sub": "Celebrate the Island Explorers' leadership and learn from Dr. Ahmed Zewail's inspiring life",
        "hook_title": "From Damanhur to the Nobel Prize (1999)",
        "hook_eq": "Curiosity  +  Hard Work  +  Scientific Research  =  Global Impact",
        "hook_result": "Dr. Ahmed Zewail inspired millions of young scientists!",
        "vocab": [
            ("scientific", "علمي", "Based on experiments, facts, and careful research."),
            ("success", "نجاح", "Achieving a goal through hard work and determination."),
            ("friendship", "صداقة", "A caring, trusting bond between good friends."),
            ("shine", "يتألق / يلمع", "To do wonderfully well and show your true talent."),
            ("role model", "قدوة حسنة", "A person whose life and values inspire others to follow."),
        ],
        "grammar_title": "Writing an Inventor's Biography",
        "laws": [
            ("1. Birth & Early Life", "Born in... / Studied at...", "Use Past Simple dates and places (Damanhur, Alexandria Univ.)."),
            ("2. Major Achievement", "Discovery / Nobel Prize / Impact", "State the breakthrough and why it changed the world."),
            ("3. Legacy & Advice", "He/She always believed in...", "Close with the lesson young innovators learn today."),
        ],
        "examples": [
            ("AHMED ZEWAIL", "Born in Damanhur; studied at Alexandria University.", "Later became professor at Caltech in California."),
            ("NOBEL PRIZE", "Won the 1999 Nobel Prize in Chemistry!", "For pioneering femtochemistry (ultra-fast reactions)."),
            ("ISLAND FINALE", "'Leadership is caring and helping others shine.'", "The four friends became 'The Island Explorers'."),
        ],
        "skill_title": "Story Finale: The Island Explorers",
        "skill_cards": [
            ("UNDER PINK SKY", "Stronger Friendship", "As the sun set, the friends sailed home closer than ever."),
            ("TRUE LEADERSHIP", "Helping Others Shine", "Hany learned real leaders care for everyone in the team."),
            ("LEGACY", "Inspiring the Village", "Their kindness and curiosity inspired other children back home."),
        ],
        "comparison": {
            "title": "Biography vs. Story",
            "headers": ["Feature", "Biography (Zewail)", "Fiction Story (Hidden Island)"],
            "rows": [
                ["Truth", "Real person, verified dates & facts", "Imaginary characters & adventures"],
                ["Key Tense", "Past Simple + Present for legacy", "Past Simple + Past Continuous + dialogue"],
            ],
        },
        "why": [
            ("Why is Dr. Ahmed Zewail a global role model?", "Hard work took him from Egypt to the 1999 Nobel Prize in Chemistry."),
            ("Where did Zewail earn his first university degree?", "At Alexandria University, before moving to California (Caltech)."),
            ("What lesson did Hany share about leadership?", "True leadership means caring for others and helping them shine."),
            ("Why include dates & impact in a biography?", "Chronological facts make the inventor's journey clear and inspiring."),
        ],
        "lab": {
            "title": "Dr. Ahmed Zewail Biography Timeline",
            "desc": "Follow the 4 milestones of a Nobel Prize-winning biography.",
            "items": [
                ("1. Early Life", "Damanhur, Egypt", "Born in Damanhur — curious student who loved science.", "Biography part: Birthplace & early passion."),
                ("2. University", "Alexandria University", "Studied chemistry first at Alexandria University.", "Biography part: Education & foundation."),
                ("3. Research", "Caltech (USA)", "Became professor of chemistry at California Institute of Technology.", "Biography part: Career & global research."),
                ("4. Nobel Prize", "1999 — Chemistry", "Won the 1999 Nobel Prize in Chemistry — inspired young scientists!", "Biography part: Major achievement & legacy."),
            ],
        },
        "check": {
            "prompt": "The Nobel Prize Dr. Ahmed Zewail received in 1999 was in ............ .",
            "opts": ["Physics", "Medicine", "Chemistry", "Literature"],
            "right": 2,
            "ok": "Correct! Dr. Ahmed Zewail won the 1999 Nobel Prize in Chemistry.",
            "bad": ["Not Physics.", "Not Medicine.", None, "Not Literature."],
        },
        "final": [
            {"p": "Where was Dr. Ahmed Zewail born?", "o": ["Cairo", "Damanhur", "Luxor", "Giza"], "r": 1, "fb": "He was born in Damanhur, Egypt."},
            {"p": "Zewail became a professor of chemistry at ............ .", "o": ["Oxford University", "Harvard University", "California Institute of Technology", "Alexandria School"], "r": 2, "fb": "He taught and conducted Nobel-winning research at Caltech."},
            {"p": "What did the four friends become known as?", "o": ["The Island Explorers", "The Bridge Builders", "The Desert Pilots", "The Silent Teachers"], "r": 0, "fb": "They returned home celebrated as 'The Island Explorers'."},
            {"p": "They sailed back home under the ............ sky.", "o": ["stormy", "gray", "pitch-black", "pink"], "r": 3, "fb": "At sunset, they sailed home together under the pink sky."},
            {"p": "According to Hany, leadership is about helping others ............ .", "o": ["disappear", "shine", "hide", "quit"], "r": 1, "fb": "True leaders care for teammates and help everyone succeed."},
            {"p": "Zewail's discovery opened the door for new ............ research.", "o": ["scientific", "imaginary", "careless", "hidden"], "r": 0, "fb": "His work transformed modern scientific chemistry research."},
        ],
    },
]

# Verify balanced answer distribution across all 84 MCQs (12 checks + 72 finals)
dist = Counter()
for les in LESSONS:
    dist[les["check"]["right"]] += 1
    for q in les["final"]:
        dist[q["r"]] += 1
print("MCQ_ANSWER_DISTRIBUTION:", dict(sorted(dist.items())))

def js(val):
    return json.dumps(val, ensure_ascii=False)

for idx, les in enumerate(LESSONS):
    ch_id = f"ch{les['num']:02d}"
    next_link = f"'../ch{les['num']+1:02d}/'" if les["num"] < 12 else "null"
    col = les["color"]
    ch_dir = SITE / ch_id
    ch_dir.mkdir(parents=True, exist_ok=True)
    nar_dir = CONTENT / ch_id
    nar_dir.mkdir(parents=True, exist_ok=True)

    # Check cards HTML/JS data
    q_chk = les["check"]
    chk_opts = [[o] for o in q_chk["opts"]]
    final_items_js = []
    for qi, fq in enumerate(les["final"], start=1):
        fbs = [None if j == fq["r"] else "Review the lesson rule and try again!" for j in range(4)]
        final_items_js.append(
            f"      {{\n"
            f"        id: 'p-{ch_id}-f{qi}',\n"
            f"        prompt: [{js(fq['p'])}],\n"
            f"        build: choice({js([[o] for o in fq['o']])}, {fq['r']}, {js(fq['fb'])}, {js(fbs)}),\n"
            f"      }}"
        )

    lab_items_js = js([
        {"label": it[0], "meta": it[1], "out": it[2], "note": it[3]}
        for it in les["lab"]["items"]
    ])

    study_terms_js = js([[t[0], t[1], t[2]] for t in les["vocab"]])
    study_laws_js = js([[l[0], l[1], l[2]] for l in les["laws"]])
    study_comp_js = js([les["comparison"]])
    study_why_js = js([[w[0], w[1]] for w in les["why"]])

    # Build HTML
    html_text = f"""<!doctype html>
<html lang="en" dir="ltr" data-book-slug="english-prep2-t1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lesson {les['num']}: {les['title']}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a1412'/%3E%3Cpath d='M16 18h14c6 0 10 4 10 10v20H24c-4 0-8-3-8-8V18z' fill='none' stroke='%2334d399' stroke-width='4'/%3E%3Cpath d='M48 18H34c-4 0-6 3-6 7v23h12c4 0 8-3 8-8V18z' fill='none' stroke='%23fbbf24' stroke-width='4'/%3E%3C/svg%3E">
<link rel="stylesheet" href="../lib/engine.css">
<link rel="expect" href="#bar" blocking="render">
</head>
<body>
<script src="../lib/voice-picker.js"></script>
<script src="../lib/engine.js"></script>
<script src="../lib/study-kit.js"></script>
<script src="../lib/student-card.js"></script>
<script src="../lib/noor-bridge.js"></script>
<script src="audio/en/timings.js"></script>
<script>window.TIMINGS_EN = window.TIMINGS;</script>
<script src="audio/en-m/timings.js"></script>
<script>window.TIMINGS_ENM = window.TIMINGS; window.TIMINGS = (window.VOICE_PICK && window.VOICE_PICK.lang === 'en-m') ? window.TIMINGS_ENM : window.TIMINGS_EN;</script>
<script>
'use strict';
const CHAPTER = {{ number: {les['num']}, title: {js(les['title'])}, minutes: 9, language: 'en', next: {next_link} }};
const EC = {{ main: {js(col)}, acc: '#fbbf24', sec: '#38bdf8', pink: '#f472b6', vio: '#a78bfa', bad: '#fb7185' }};

const et = (p, str, x, y, t0, {{ size = 28, fill = COL.chalk, anchor = 'middle', weight = 700, dur = 0.42 }} = {{}}) => {{
  const e = T(p, str, {{ x, y, size, fill, anchor, weight, o: 0 }});
  if (t0 !== null) show(e, t0, dur);
  return e;
}};
const en_card = (p, x, y, w, h, colr, t0, {{ fill = '#132622', rx = 20, sw = 2.6 }} = {{}}) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: colr, 'stroke-width': sw }}, g);
  if (t0 !== null) show(g, t0, 0.42);
  return g;
}};
const epill = (p, label, x, y, w, colr, t0, size = 19) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -19, width: w, height: 38, rx: 19, fill: colr, 'fill-opacity': 0.18, stroke: colr, 'stroke-width': 2 }}, g);
  T(g, label, {{ x: 0, y: 7, size, fill: colr, weight: 800, anchor: 'middle' }});
  if (t0 !== null) show(g, t0, 0.38);
  return g;
}};
const ewrap = (s, n) => {{
  const w = String(s || '').split(' ');
  const out = []; let cur = '';
  for (const x of w) {{
    if ((cur + ' ' + x).trim().length <= n) cur = (cur + ' ' + x).trim();
    else {{ if (cur) out.push(cur); cur = x; }}
  }}
  if (cur) out.push(cur);
  return out;
}};
const ebox = (p, x, y, w, h, tag, head, body, colr, t0) => {{
  const g = en_card(p, x, y, w, h, colr, t0);
  const tw = Math.min(260, Math.max(130, tag.length * 11 + 36));
  mk('rect', {{ x: -w / 2 + 20, y: -h / 2 + 16, width: tw, height: 30, rx: 15, fill: colr, 'fill-opacity': 0.2, stroke: colr, 'stroke-width': 1.6 }}, g);
  T(g, tag, {{ x: -w / 2 + 20 + tw / 2, y: -h / 2 + 37, size: 16, fill: colr, weight: 800, anchor: 'middle' }});
  T(g, head, {{ x: -w / 2 + 24, y: -h / 2 + 80, size: 24, fill: COL.chalk, weight: 800, anchor: 'start' }});
  const lines = ewrap(body, Math.floor((w - 52) / 10.5));
  lines.slice(0, 2).forEach((ln, i) => T(g, ln, {{ x: -w / 2 + 24, y: -h / 2 + 114 + i * 26, size: 19, fill: COL.dim, weight: 600, anchor: 'start' }}));
  return g;
}};

BOOK_STUDY.configure({{
  slug: 'english-prep2-t1',
  labTag: {js(les['lab_tag'])},
  tabLabels: {{ terms: 'Vocabulary', laws: 'Grammar Rules', comparisons: 'Compare', why: 'Exam Tips' }},
}});

BOOK_STUDY.register({{
  title: {js(f"Lesson {les['num']} Summary: {les['title']}")},
  subtitle: {js(les['subtitle'])},
  terms: {study_terms_js},
  laws: {study_laws_js},
  comparisons: {study_comp_js},
  whyList: {study_why_js},
}});

const LAB_ITEMS = {lab_items_js};
const labState = {{ idx: 0, g: null }};
function renderLab(s) {{
  const g = labState.g;
  if (!g) return;
  g.replaceChildren();
  const it = LAB_ITEMS[s.idx] || LAB_ITEMS[0];
  const box = en_card(g, 800, 350, 1200, 330, EC.main, null);
  epill(box, it.label, 0, -110, 300, EC.main, null, 20);
  T(box, it.meta, {{ x: 0, y: -42, size: 26, fill: EC.acc, anchor: 'middle', weight: 700 }});
  const lines = ewrap(it.out, 58);
  lines.slice(0, 2).forEach((ln, i) => T(box, ln, {{ x: 0, y: 24 + i * 40, size: 32, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
  T(box, it.note, {{ x: 0, y: 120, size: 21, fill: EC.sec, anchor: 'middle', weight: 600 }});
}}

const BEATS = [
  ['intro', {js(les['title'])}, (m) => {{
    const p = panel(0);
    epill(p, {js(f"Unit {les['unit']} · Lesson {les['num']}")}, 800, 215, 290, EC.main, 0.1, 20);
    const tl = ewrap({js(les['title'])}, 32);
    tl.forEach((ln, i) => et(p, ln, 800, 315 + i * 64, 0.2, {{ size: 50, fill: COL.chalk, weight: 800 }}));
    et(p, {js(les['grammar_title'])}, 800, 465, 0.35, {{ size: 28, fill: EC.acc }});
    et(p, {js(les['intro_sub'])}, 800, 535, m('sub'), {{ size: 24, fill: COL.dim, weight: 600 }});
  }}],

  ['hook', 'Big Idea', (m) => {{
    const p = panel(0);
    et(p, {js(les['hook_title'])}, 800, 120, 0.1, {{ size: 38, fill: EC.main, weight: 800 }});
    const g = en_card(p, 800, 360, 1180, 280, EC.main, 0.2);
    T(g, {js(les['hook_eq'])}, {{ x: 0, y: -38, size: 32, fill: COL.chalk, anchor: 'middle', weight: 800 }});
    show(T(g, {js(les['hook_result'])}, {{ x: 0, y: 54, size: 36, fill: EC.acc, anchor: 'middle', weight: 800, o: 0 }}), m('hit'), 0.5);
    epill(p, 'Read  ·  Understand  ·  Apply', 800, 595, 420, EC.sec, m('hit') + 0.25, 21);
  }}],

  ['vocab', 'Key Vocabulary', (m) => {{
    const p = panel(0);
    et(p, 'Key Vocabulary (EN / AR)', 800, 82, 0.1, {{ size: 36, fill: EC.sec, weight: 800 }});
    const items = {js(les['vocab'])};
    items.forEach((v, i) => {{
      const col = i < 3 ? 430 : 1170;
      const row = i < 3 ? (215 + i * 165) : (295 + (i - 3) * 165);
      ebox(p, col, row, 680, 140, v[1], v[0], v[2], EC.main, m('v' + (i + 1)));
    }});
  }}],

  ['grammar', 'Language in Use', (m) => {{
    const p = panel(0);
    et(p, {js(les['grammar_title'])}, 800, 92, 0.1, {{ size: 38, fill: EC.acc, weight: 800 }});
    const laws = {js(les['laws'])};
    laws.forEach((lw, i) => {{
      ebox(p, 800, 230 + i * 172, 1180, 148, 'RULE ' + (i + 1), lw[0] + '  →  ' + lw[1], lw[2], i === 1 ? EC.sec : EC.acc, m('r' + (i + 1)));
    }});
  }}],

  ['examples', 'Worked Examples', (m) => {{
    const p = panel(0);
    et(p, 'Examples in Context', 800, 92, 0.1, {{ size: 38, fill: EC.main, weight: 800 }});
    const ex = {js(les['examples'])};
    ex.forEach((e, i) => {{
      ebox(p, 800, 232 + i * 172, 1180, 148, e[0], e[1], e[2], [EC.main, EC.sec, EC.acc][i % 3], m('e' + (i + 1)));
    }});
  }}],

  ['check1', 'Quick Check', () => {{
    const p = panel(0);
    et(p, 'Quick Check — Choose the Best Answer', 800, 170, 0.1, {{ size: 38, fill: EC.sec, weight: 800 }});
    const g = en_card(p, 800, 325, 960, 160, EC.sec, 0.2);
    const pl = ewrap({js(q_chk['prompt'])}, 46);
    pl.forEach((ln, i) => T(g, ln, {{ x: 0, y: (pl.length === 1 ? 10 : -14 + i * 42), size: 32, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
  }}, {{
    ask: done => quiz(BAND, [{{
      id: 'c-{ch_id}-q1',
      prompt: [{js(q_chk['prompt'])}],
      build: choice({js(chk_opts)}, {q_chk['right']}, {js(q_chk['ok'])}, {js(q_chk['bad'])}),
    }}], done, 'Quick Check'),
  }}],

  ['skills', 'Story & Skills', (m) => {{
    const p = panel(0);
    et(p, {js(les['skill_title'])}, 800, 96, 0.1, {{ size: 36, fill: EC.pink, weight: 800 }});
    const sc = {js(les['skill_cards'])};
    sc.forEach((c, i) => {{
      const g = en_card(p, 320 + i * 480, 375, 430, 320, [EC.main, EC.sec, EC.acc][i % 3], m('s' + (i + 1)));
      epill(g, c[0], 0, -108, 280, [EC.main, EC.sec, EC.acc][i % 3], null, 17);
      T(g, c[1], {{ x: 0, y: -32, size: 26, fill: COL.chalk, anchor: 'middle', weight: 800 }});
      ewrap(c[2], 28).slice(0, 3).forEach((ln, li) => T(g, ln, {{ x: 0, y: 28 + li * 30, size: 20, fill: COL.dim, anchor: 'middle', weight: 600 }}));
    }});
  }}],

  ['lab', {js(les['lab']['title'])}, () => {{
    const p = panel(0);
    et(p, {js(les['lab']['title'])}, 800, 86, 0.1, {{ size: 36, fill: EC.main, weight: 800 }});
    et(p, {js(les['lab']['desc'])}, 800, 132, 0.2, {{ size: 22, fill: COL.dim }});
    labState.g = G(p, {{}});
    labState.idx = 0;
    renderLab(labState);
  }}, {{
    ask: BOOK_STUDY.labAsk({{
      title: {js(les['lab']['title'])},
      prompt: {js(les['lab']['desc'])},
      initial: {{ idx: 0 }},
      controls: [
        {{ type: 'pills', key: 'idx', label: 'Case:', options: LAB_ITEMS.map((it, i) => [i, it.label, EC.main]) }},
      ],
      readout: s => (LAB_ITEMS[s.idx] || LAB_ITEMS[0]).out,
      onChange: s => {{ labState.idx = s.idx; renderLab(s); }},
      onLock: () => {{ labState.g = null; }},
    }}),
  }}],

  ['why_apply', 'Exam Tips', (m) => {{
    const p = panel(0);
    et(p, 'Key Exam Tips & Common Traps', 800, 86, 0.1, {{ size: 36, fill: EC.acc, weight: 800 }});
    const wh = {js(les['why'])};
    wh.forEach((w, i) => {{
      const col = i % 2 === 0 ? 430 : 1170;
      const row = i < 2 ? 275 : 495;
      ebox(p, col, row, 690, 185, 'TIP ' + (i + 1), w[0].slice(0, 44), w[1], i % 2 === 0 ? EC.sec : EC.acc, m('t' + (i + 1)));
    }});
  }}],

  ['final1', 'Lesson Practice Quiz', () => {{
    const p = panel(0);
    et(p, {js(f"Final Practice — Lesson {les['num']}")}, 800, 180, 0.1, {{ size: 42, fill: EC.main, weight: 800 }});
    et(p, '6 Balanced Questions · Shuffled Options', 800, 260, 0.2, {{ size: 28, fill: COL.dim }});
  }}, {{
    ask: done => quiz(BAND, [
{chr(44).join(chr(10) + x for x in final_items_js)}
    ], done, 'Practice Quiz'),
  }}],

  ['finish', 'Lesson Complete', () => {{ panel(0); }}, {{ ask: finishCard }}],
].map(([id, title, run, extra]) => ({{ id, title, run, ...extra }}));

if (window.VOICE_PICK) window.VOICE_PICK.apply(CHAPTER);
boot();
</script>
</body>
</html>
"""
    (ch_dir / "index.html").write_text(html_text, encoding="utf-8")

    # Build dual narration JSONs (identical beat IDs & markers!)
    v_texts = " ".join(f"[[v{i+1}]]{v[0]} means {v[2]}" for i, v in enumerate(les["vocab"]))
    r_texts = " ".join(f"[[r{i+1}]]Rule {i+1}: {lw[0]}. {lw[1]}. {lw[2]}" for i, lw in enumerate(les["laws"]))
    e_texts = " ".join(f"[[e{i+1}]]{e[1]} {e[2]}" for i, e in enumerate(les["examples"]))
    s_texts = " ".join(f"[[s{i+1}]]{c[1]}. {c[2]}" for i, c in enumerate(les["skill_cards"]))
    t_texts = " ".join(f"[[t{i+1}]]{w[0]} {w[1]}" for i, w in enumerate(les["why"]))

    beats_nar = {
        "intro": f"Unit {les['unit']}, Lesson {les['num']}. {les['title']}. [[sub]]{les['intro_sub']}.",
        "hook": f"{les['hook_title']}. {les['hook_eq']}. [[hit]]{les['hook_result']}",
        "vocab": f"Let us learn the five key words for this lesson. {v_texts}",
        "grammar": f"Now let us look at {les['grammar_title']}. {r_texts}",
        "examples": f"Here are three clear examples in context. {e_texts}",
        "check1": f"Quick check! {q_chk['prompt'].replace('............', 'blank')}",
        "skills": f"{les['skill_title']}. {s_texts}",
        "lab": f"Your turn inside the {les['lab']['title']}. {les['lab']['desc']}",
        "why_apply": f"Keep these four exam tips in mind. {t_texts}",
        "final1": f"Time for your six-question practice quiz on {les['title']}. Read every option carefully!",
        "finish": f"Awesome work! You completed Lesson {les['num']}: {les['title']}. [[next]]" + (
            f"Continue to Lesson {les['num']+1}." if les["num"] < 12 else "Congratulations on finishing all six units of Grade Eight Term One English!"
        ),
    }

    (nar_dir / "narration.en.json").write_text(
        json.dumps({"voice": "en-US-JennyNeural", "rate": "-2%", "beats": beats_nar}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (nar_dir / "narration.en-m.json").write_text(
        json.dumps({"voice": "en-US-GuyNeural", "rate": "-2%", "beats": beats_nar}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

print("GENERATED_12_ENGLISH_CHAPTERS_AND_24_NARRATION_FILES")
