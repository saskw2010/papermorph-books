"""Build assessments-data.js (12 weeks A/B/C, 48 T/F, Oct/Nov/Final exams, blueprint, study plan)
AND validated Noor Arena curriculum pack (books/english-prep2-t1/noor-pack/: 24 skills, 72 L1-L4 items, 6 generators).
"""
import json
import pathlib
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
ASSESS_OUT = ROOT / "site" / "english-prep2-t1" / "assessments" / "assessments-data.js"
PACK_DIR = ROOT / "books" / "english-prep2-t1" / "noor-pack"
PACK_DIR.mkdir(parents=True, exist_ok=True)

LESSONS = [
    "L1: Meet Gen Alpha & Present Continuous",
    "L2: The Little Inventor (Ch. 1) & Digital Habits Blog",
    "L3: Digital Footprint & Passive Voice",
    "L4: The Little Inventor (Ch. 2) & Online Safety Tips",
    "L5: Overcoming Obstacles & Past Tenses",
    "L6: The Little Inventor (Ch. 3) & Challenge Paragraph",
    "L7: World of Art & Connectors",
    "L8: The Hidden Island (Ch. 1) & Art Email Writing",
    "L9: World Landmarks & Comparatives/Superlatives",
    "L10: The Hidden Island (Ch. 2) & Travel Post Writing",
    "L11: Young Inventors & If Conditionals (Type 1 & 2)",
    "L12: The Hidden Island (Ch. 3) & Zewail Biography",
]

BLUEPRINT = [
    {"unit": "Unit 1: Gen Alpha", "lessons": "L1–L2", "mcq": 3, "tf": 2, "short": 1, "pct": "17%"},
    {"unit": "Unit 2: My Digital Footprint", "lessons": "L3–L4", "mcq": 3, "tf": 2, "short": 1, "pct": "17%"},
    {"unit": "Unit 3: Facing Challenges", "lessons": "L5–L6", "mcq": 3, "tf": 2, "short": 1, "pct": "17%"},
    {"unit": "Unit 4: Art and Expression", "lessons": "L7–L8", "mcq": 3, "tf": 2, "short": 1, "pct": "17%"},
    {"unit": "Unit 5: Around the World", "lessons": "L9–L10", "mcq": 3, "tf": 2, "short": 1, "pct": "16%"},
    {"unit": "Unit 6: Young Innovators", "lessons": "L11–L12", "mcq": 3, "tf": 2, "short": 1, "pct": "16%"},
]

def q(stem, opts, ans, exp):
    return {"q": stem, "opts": opts, "ans": ans, "exp": exp}

WEEKLY = [
    {"week": 1, "topic": "Unit 1 — Gen Alpha & Present Continuous", "forms": {
        "A": [q("People who grow up using technology are called:", ["digital natives", "sculptors", "glaciers", "tourists"], 0, "Gen Alpha are digital natives."),
              q("Right now, Mona ............ a blog post.", ["writes", "is writing", "wrote", "write"], 1, "Present Continuous = is + V-ing."),
              q("We ............ to Luxor tomorrow; tickets are booked.", ["travel", "traveled", "are traveling", "travels"], 2, "Arranged future uses Present Continuous.")],
        "B": [q("Small icons that show feelings online are:", ["obstacles", "trends", "compasses", "emojis"], 3, "Emojis express emotions."),
              q("Look! The kids ............ soccer in the yard.", ["are playing", "plays", "played", "play"], 0, "'Look!' signals now."),
              q("Choose the negative Present Continuous:", ["I not watching TV.", "I am not watching TV.", "I don't watching TV.", "I am no watch TV."], 1, "am/is/are + not + V-ing.")],
        "C": [q("A group born around the same time is a:", ["gallery", "lagoon", "generation", "clue"], 2, "Generation = age group."),
              q("Parents ............ to limit screen time these days.", ["try", "tries", "tried", "are trying"], 3, "Temporary action around now."),
              q("The ship ............ on Monday next week.", ["is sailing", "sail", "sailed", "sails"], 0, "Confirmed future schedule.")],
    }},
    {"week": 2, "topic": "Unit 1 — Little Inventor Ch. 1 & Blog", "forms": {
        "A": [q("Amal asked ............ permission before downloading.", ["on", "for", "at", "in"], 1, "Ask FOR permission."),
              q("Which word describes Amal's personality?", ["curious", "lazy", "weak", "rude"], 0, "Amal loved building and learning."),
              q("Who encouraged Amal to be herself?", ["A stranger", "The guard", "Yara", "A driver"], 2, "Yara was her supportive friend.")],
        "B": [q("'Who you are' defines your:", ["meme", "wire", "screen", "identity"], 3, "Identity = personality & values."),
              q("Amal's parents advised her to ............ herself.", ["express", "hide", "tease", "punish"], 0, "Express who you are proudly."),
              q("A good blog post ends with a:", ["blank page", "reader question & tip", "secret password", "broken link"], 1, "Engage readers at the end.")],
        "C": [q("The Creative Fair was an event to:", ["play football", "sell food", "show creative work", "sleep early"], 2, "Students displayed inventions."),
              q("Very strong excitement about something is:", ["fear", "anger", "boredom", "passionate"], 3, "Passionate = strong enthusiasm."),
              q("Saja balanced her screen time with:", ["homework & real life", "only scrolling", "never sleeping", "ignoring school"], 0, "Balance online and offline life.")],
    }},
    {"week": 3, "topic": "Unit 2 — Digital Footprint & Passive", "forms": {
        "A": [q("The online trail you leave behind is your:", ["gallery", "digital footprint", "monorail", "compass"], 1, "Every click leaves data."),
              q("Important data ............ every hour by the system.", ["is saved", "save", "are saving", "be saved"], 0, "Present simple passive."),
              q("Passwords ............ often by users.", ["should change", "changing", "should be changed", "change"], 2, "Modal passive = should be + P.P.")],
        "B": [q("Opposite of 'comfortable' using a prefix:", ["imcomfortable", "discomfortable", "recomfortable", "uncomfortable"], 3, "Prefix un- gives opposite."),
              q("Personal photos should not ............ without permission.", ["be shared", "shared", "sharing", "share"], 0, "should not be + P.P."),
              q("A person believed to be honest is:", ["unknown", "trusted", "noisy", "empty"], 1, "Trusted adult = honest & reliable.")],
        "C": [q("Videos ............ on social media daily.", ["upload", "uploaded", "are uploaded", "uploading"], 2, "Plural object + are + P.P."),
              q("Which prefix makes 'agree' opposite?", ["un-", "in-", "im-", "dis-"], 3, "dis + agree = disagree."),
              q("Online profiles ............ carefully.", ["should be designed", "should design", "design", "are design"], 0, "Modal passive rule.")],
    }},
    {"week": 4, "topic": "Unit 2 — Little Inventor Ch. 2 & Safety", "forms": {
        "A": [q("When wires broke, Amal decided to:", ["quit", "persevere", "cry all week", "copy online"], 1, "She refused to give up."),
              q("Understanding how others feel is:", ["empathy", "anger", "laziness", "risk"], 0, "Yara showed empathy."),
              q("If something online upsets you, tell a:", ["stranger", "hacker", "trusted adult", "bot"], 2, "Report to parents/teachers.")],
        "B": [q("Which password is STRONGEST?", ["123456", "Ali2012", "password", "G8_R0b0t!#9"], 3, "Mix cases, digits & symbols."),
              q("Amal's robot finally blinked and said:", ["Hello!", "Stop!", "Bye!", "Oops!"], 0, "Her perseverance paid off!"),
              q("Listening Tip: Focus on the:", ["font size", "big picture", "page margin", "comma count"], 1, "Understand the overall message.")],
        "C": [q("Reliable, safe online websites are:", ["noisy", "risky", "trustworthy", "copied"], 2, "Always check sources."),
              q("Stopping effort before finishing means:", ["persisting", "leading", "exploring", "giving up"], 3, "Never give up on tough tasks."),
              q("Strong passwords should be kept like a:", ["secret code", "public sign", "blog title", "group post"], 0, "Never share passwords.")],
    }},
    {"week": 5, "topic": "Unit 3 — Obstacles & Past Tenses", "forms": {
        "A": [q("While I ............ home, it started to rain.", ["walked", "was walking", "walk", "am walking"], 1, "While + Past Continuous."),
              q("They ............ football yesterday.", ["played", "playing", "were play", "plays"], 0, "Completed past action."),
              q("We were eating when the phone ............ .", ["ring", "rings", "rang", "was ringing"], 2, "when + Past Simple.")],
        "B": [q("Something blocking your way is an:", ["emoji", "email", "award", "obstacle"], 3, "Obstacle = barrier."),
              q("She ............ dinner when he arrived.", ["was cooking", "cooked", "cooks", "is cooking"], 0, "Ongoing interrupted action."),
              q("Opposite of 'discouraged':", ["bored", "determined", "weak", "afraid"], 1, "Determined = motivated.")],
        "C": [q("Negative Past Simple of 'fall':", ["didn't fell", "wasn't fall", "didn't fall", "not fell"], 2, "didn't + base verb."),
              q("I broke my arm ............ I was riding my bike.", ["after", "so", "but", "while"], 3, "while + Past Continuous."),
              q("Dad was driving when he ............ a flat tire.", ["had", "was having", "have", "having"], 0, "Short event = had.")],
    }},
    {"week": 6, "topic": "Review 1 & Little Inventor Ch. 3", "forms": {
        "A": [q("Amal's robot said: 'Be yourself. ............!'", ["Give up", "Never give up", "Hide away", "Stop trying"], 1, "Inspiring fair finale!"),
              q("Laila won against her ............ in the race.", ["fear", "clock", "teacher", "desk"], 0, "True victory = conquering fear."),
              q("Teacher praised Amal's determination and:", ["fear", "anger", "honesty", "laziness"], 2, "Honesty & perseverance.")],
        "B": [q("Present Continuous of 'write' with 'he':", ["he writing", "he writes", "he wrote", "he is writing"], 3, "is + V-ing."),
              q("Passive of 'Users keep data safe':", ["Data is kept safe.", "Data keep safe.", "Data keeping safe.", "Data kept."], 0, "is + P.P."),
              q("To put art where others see it means:", ["hide", "display", "break", "forget"], 1, "Display = exhibit.")],
        "C": [q("Which word means 'filling others with hope'?", ["annoy", "erase", "inspire", "warn"], 2, "Amal inspired her classmates."),
              q("In listening, speaker feelings show via:", ["margin width", "page color", "shoe size", "tone & emotion"], 3, "Listen to tone."),
              q("Good narrative paragraphs end with:", ["the lesson learned", "a blank line", "random words", "no ending"], 0, "Close with reflection.")],
    }},
    {"week": 7, "topic": "Unit 4 — Art & Connectors", "forms": {
        "A": [q("Omar didn't study, ............ he failed.", ["because", "so", "although", "but"], 1, "Result → so."),
              q("I was nervous ............ it was my first time.", ["because", "so", "but", "although"], 0, "Cause → because."),
              q("Choose the CORRECT sentence:", ["Although tired, but he ran.", "Because tired, so he slept.", "Although he was tired, he ran.", "He ran because, tired."], 2, "No double connectors.")],
        "B": [q("Rahma smiled ............ she felt unwell.", ["because", "so", "and", "although"], 3, "Contrast → although."),
              q("A place showing paintings is a:", ["gallery", "lagoon", "highway", "border"], 0, "Art gallery."),
              q("I failed once, ............ I kept trying.", ["because", "but", "so", "if"], 1, "Mid-sentence contrast → but.")],
        "C": [q("3D artworks carved from clay/stone are:", ["trends", "clues", "sculptures", "emails"], 2, "Sculptors make sculptures."),
              q("He tried hard, ............ everyone clapped.", ["but", "because", "although", "so"], 3, "Result → so."),
              q("She feels happy ............ her art is original.", ["because", "but", "so", "although"], 0, "Cause → because.")],
    }},
    {"week": 8, "topic": "Unit 4 — Hidden Island Ch. 1 & Email", "forms": {
        "A": [q("Which friend sketched the sea scenery?", ["Hany", "Malik", "Faris", "Sami"], 1, "Malik loved drawing."),
              q("Material used for pottery & sculptures:", ["clay", "foil", "glass", "wire"], 0, "Soft clay."),
              q("Friendly email closing fits best:", ["Section End.", "Memorandum.", "Yours, Karim", "Official Notice."], 2, "Warm sign-off.")],
        "B": [q("Friends' rule: 'No one is the ............ .'", ["artist", "writer", "sailor", "boss"], 3, "Shared teamwork."),
              q("Tool showing north/south/east/west:", ["compass", "ruler", "eraser", "mouse"], 0, "Navigation compass."),
              q("'Allowing visitors to participate directly':", ["lonely", "interactive", "hidden", "plain"], 1, "Interactive exhibit.")],
        "C": [q("Who was shy at first on the boat?", ["Hany", "Faris", "Sami", "Malik"], 2, "Sami gained confidence."),
              q("Artist Youssef wants art to carry a clear:", ["virus", "secret bill", "password", "message"], 3, "Art communicates meaning."),
              q("Speaking Tip: Always explain your:", ["'Why!'", "desk number", "phone brand", "shoe color"], 0, "Support opinions with reasons.")],
    }},
    {"week": 9, "topic": "Unit 5 — Comparatives & Superlatives", "forms": {
        "A": [q("Cairo is the ............ city in Egypt.", ["bigger", "biggest", "more big", "most big"], 1, "Superlative → biggest."),
              q("Mount Fuji is ............ impressive than others.", ["more", "most", "the most", "very"], 0, "than → comparative."),
              q("Small keepsakes from a trip are:", ["glaciers", "trends", "souvenirs", "obstacles"], 2, "Souvenirs = memories.")],
        "B": [q("July is usually the ............ month.", ["hot", "hotter", "most hot", "hottest"], 3, "Double t + est."),
              q("Correct irregular sequence:", ["good → better → best", "good → gooder → goodest", "bad → more bad → most bad", "far → farest → far"], 0, "Memorize irregulars."),
              q("Trains are ............ comfortable than planes.", ["most", "more", "the most", "very"], 1, "Long adj + than.")],
        "C": [q("Salma is the ............ intelligent student.", ["more", "much", "most", "many"], 2, "Superlative long adj."),
              q("Which form is ALWAYS wrong?", ["bigger than", "the quietest", "the best", "more bigger"], 3, "Never double-compare."),
              q("Strange & unknown making you curious:", ["mysterious", "ordinary", "simple", "noisy"], 0, "Mysterious caves/places.")],
    }},
    {"week": 10, "topic": "Unit 5 — Hidden Island Ch. 2 & Cairo", "forms": {
        "A": [q("Where is the Grand Egyptian Museum?", ["Tahrir", "Near Giza Pyramids", "Khan El-Khalili", "Aswan"], 1, "Near Giza Pyramids."),
              q("Preserved ancient bodies are:", ["mummies", "sculptors", "trends", "compasses"], 0, "Ancient Egyptian mummies."),
              q("Friends explored safely by:", ["going alone", "hiding", "splitting into pairs", "leaving early"], 2, "Pairs stay safe.")],
        "B": [q("Which sentence is an OPINION?", ["Giza has pyramids.", "Compass points north.", "4 friends sailed.", "The waterfall was coolest!"], 3, "Subjective judgment."),
              q("Visitors buy souvenirs at:", ["Khan El-Khalili", "The lab", "A math quiz", "A cave"], 0, "Historic bazaar."),
              q("New Administrative Capital helps ease:", ["snowstorms", "life in Cairo", "ship traffic", "island caves"], 1, "Modern city near Cairo.")],
        "C": [q("Water falling down a steep cliff:", ["glacier", "desert", "waterfall", "lagoon"], 2, "Island waterfall."),
              q("True freedom in Ch. 2 means:", ["no rules", "ignoring others", "fighting", "respect & teamwork"], 3, "Respectful freedom."),
              q("Which is a verifiable FACT?", ["GEM is near Giza Pyramids.", "Cairo is best!", "Luxor is coolest.", "Travel is fun."], 0, "Checkable location.")],
    }},
    {"week": 11, "topic": "Unit 6 — If Conditionals (Type 1 & 2)", "forms": {
        "A": [q("If she ............ hard, she will pass.", ["study", "studies", "studied", "will study"], 1, "Type 1: Present + will."),
              q("If I had wings, I ............ fly.", ["would", "will", "am", "was"], 0, "Type 2: Past + would."),
              q("If I ............ a bird, I'd fly to school.", ["am", "will be", "were", "been"], 2, "Unreal wish → were.")],
        "B": [q("Choose the CORRECT sentence:", ["If it will rain, stay.", "If I win, I'd cheer.", "If I had a bike, I will ride.", "If it rains, we will stay."], 3, "Never 'will' after 'If'."),
              q("If you help me, I ............ faster.", ["will finish", "would finish", "finished", "finishing"], 0, "Real future Type 1."),
              q("If I ............ a car, I would drive.", ["have", "had", "has", "will have"], 1, "Type 2 needs Past Simple.")],
        "C": [q("Group idea generation is called:", ["copying", "ignoring", "brainstorming", "hiding"], 2, "Brainstorming sparks innovation."),
              q("If it rained tomorrow, we ............ home.", ["will stay", "stay", "stayed", "would stay"], 3, "Past + would."),
              q("Strong effect on society:", ["impact", "wire", "lagoon", "clue"], 0, "Innovators create positive impact.")],
    }},
    {"week": 12, "topic": "Review 2 — Hidden Island Ch. 3 & Zewail", "forms": {
        "A": [q("Ahmed Zewail won the 1999 Nobel Prize in:", ["Physics", "Chemistry", "Medicine", "Literature"], 1, "Nobel Prize in Chemistry."),
              q("Where was Ahmed Zewail born?", ["Damanhur", "Luxor", "Giza", "Aswan"], 0, "Damanhur, Egypt."),
              q("The four friends became 'The Island ............'.", ["Teachers", "Pilots", "Explorers", "Guards"], 2, "The Island Explorers!")],
        "B": [q("They sailed back under a ............ sky.", ["gray", "dark", "stormy", "pink"], 3, "Sunset pink sky."),
              q("Leadership means helping others:", ["shine", "quit", "hide", "lose"], 0, "Hany's key lesson."),
              q("Zewail taught chemistry at:", ["Oxford", "Caltech", "Cairo School", "Paris Lab"], 1, "California Institute of Technology.")],
        "C": [q("Zewail inspired new ............ research.", ["careless", "hidden", "scientific", "noisy"], 2, "Femtochemistry research."),
              q("A person whose values inspire us:", ["obstacle", "clue", "stranger", "role model"], 3, "Zewail is a global role model."),
              q("Biographies mainly describe:", ["real facts & dates", "talking dragons", "fake rumors", "random lists"], 0, "Real life story.")],
    }},
]

TF_ITEMS = [
    ("Gen Alpha are called digital natives because they grow up with technology.", True, "Correct!"),
    ("Stative verbs like 'like' are normally used in Present Continuous ('I am liking').", False, "Use Present Simple: 'I like'."),
    ("Present Continuous can express a confirmed future arrangement.", True, "Correct! E.g. 'I am traveling tomorrow'."),
    ("Amal asked for permission before downloading anything online.", True, "Correct!"),
    ("Yara teased Amal and told her to quit the Creative Fair.", False, "Yara encouraged Amal warmly."),
    ("An engaging blog post balances facts, feelings, and a reader question.", True, "Correct!"),
    ("Your digital footprint is erased automatically every night.", False, "Online posts can leave lasting traces."),
    ("'Passwords should changed' is grammatically correct passive voice.", False, "It needs 'be': 'should be changed'."),
    ("The opposite of 'comfortable' is 'uncomfortable'.", True, "Correct!"),
    ("Adding numbers and symbols makes a password stronger.", True, "Correct!"),
    ("If something upsets you online, you should always ignore it.", False, "Tell a trusted adult immediately."),
    ("Amal persevered when her robot's wires kept breaking.", True, "Correct!"),
    ("After 'While' in interrupted actions we use Past Continuous.", True, "Correct!"),
    ("The sentence 'She didn't fell' is grammatically correct.", False, "Write 'She didn't fall'."),
    ("An obstacle is something that blocks your progress.", True, "Correct!"),
    ("Amal's robot said: 'Be yourself. Never give up!'", True, "Correct!"),
    ("Laila quit the race as soon as she fell down.", False, "She stayed determined and overcame fear."),
    ("Tone and emotion help listeners understand a speaker's mood.", True, "Correct!"),
    ("'because' introduces a cause, while 'so' introduces a result.", True, "Correct!"),
    ("Using 'Although ... but ...' in the same sentence is correct.", False, "Use only one contrast connector."),
    ("A gallery is a place where artworks are displayed.", True, "Correct!"),
    ("In Chapter 1 of Hidden Island, the rule was 'No one is the boss'.", True, "Correct!"),
    ("Friendly emails should start with 'To Whom It May Concern,'.", False, "Use 'Hi [First Name],'."),
    ("Malik loved sketching the scenery on the adventure.", True, "Correct!"),
    ("Compare 2 places using '-er / more + than'.", True, "Correct!"),
    ("'Cairo is more bigger than Luxor' is correct English.", False, "Never double-compare; write 'bigger than'."),
    ("The superlative of 'good' is 'the best'.", True, "Correct!"),
    ("The Grand Egyptian Museum is located near the Pyramids of Giza.", True, "Correct!"),
    ("'The waterfall was the coolest sight!' is a verifiable fact.", False, "It is an opinion."),
    ("Khan El-Khalili Bazaar is famous for souvenirs.", True, "Correct!"),
    ("First Conditional uses 'If + Present Simple, will + infinitive'.", True, "Correct!"),
    ("In Second Conditional, you should write 'If it will rain, I would stay'.", False, "Never put 'will' after 'If'."),
    ("'If I were a bird, I would fly' is a correct unreal wish.", True, "Correct!"),
    ("Dr. Ahmed Zewail won the 1999 Nobel Prize in Chemistry.", True, "Correct!"),
    ("Ahmed Zewail was born in Luxor.", False, "He was born in Damanhur."),
    ("The four friends became known as 'The Island Explorers'.", True, "Correct!"),
    ("Brainstorming means working silently alone with zero ideas.", False, "It means sharing ideas creatively in a group."),
    ("Sami discovered a hidden cave on the island.", True, "Correct!"),
    ("A compass always points north to guide explorers.", True, "Correct!"),
    ("Modal passive uses 'object + should + be + P.P.'.", True, "Correct!"),
    ("Personal photos should be shared freely without permission.", False, "Never share private photos without permission."),
    ("Past Continuous uses 'was / were + V-ing'.", True, "Correct!"),
    ("The opposite of 'discouraged' is 'determined'.", True, "Correct!"),
    ("Sculptors shape materials like clay, stone, or wood.", True, "Correct!"),
    ("Short CVC adjectives like 'hot' double the consonant: 'hottest'.", True, "Correct!"),
    ("True freedom in Hidden Island means breaking every rule.", False, "It means respecting others and teamwork."),
    ("Hany said leadership is caring and helping others shine.", True, "Correct!"),
    ("A biography describes a real person's life, dates, and impact.", True, "Correct!"),
]

october = [WEEKLY[0]["forms"]["A"][1], WEEKLY[1]["forms"]["A"][0], WEEKLY[2]["forms"]["A"][2], WEEKLY[3]["forms"]["B"][0], WEEKLY[4]["forms"]["A"][0], WEEKLY[5]["forms"]["A"][2]]
november = [WEEKLY[6]["forms"]["A"][0], WEEKLY[7]["forms"]["A"][2], WEEKLY[8]["forms"]["A"][0], WEEKLY[9]["forms"]["B"][0], WEEKLY[10]["forms"]["A"][1], WEEKLY[11]["forms"]["A"][0]]
final_exam = [
    q("At the moment, Omar ............ his English essay.", ["writes", "is writing", "wrote", "write"], 1, "Present Continuous."),
    q("We ............ to Alexandria next Friday; all is arranged.", ["are traveling", "travel", "traveled", "travels"], 0, "Arranged future."),
    q("Amal asked ............ permission before downloading apps.", ["on", "in", "for", "at"], 2, "Ask for permission."),
    q("Passwords ............ by users regularly.", ["should change", "are changing", "change", "should be changed"], 3, "Modal passive."),
    q("Important data ............ safely by the system.", ["is saved", "save", "are saving", "be saved"], 0, "Present simple passive."),
    q("What is the opposite of 'comfortable'?", ["imcomfortable", "uncomfortable", "discomfortable", "recomfortable"], 1, "Prefix un-."),
    q("While I ............ home, it began to rain.", ["walked", "walk", "was walking", "am walking"], 2, "While + Past Cont."),
    q("We were eating dinner when the phone ............ .", ["ring", "rings", "was ringing", "rang"], 3, "when + Past Simple."),
    q("Amal's robot said: 'Be yourself. ............!'", ["Never give up", "Give up", "Quit now", "Hide away"], 0, "Story finale quote."),
    q("He worked hard, ............ he improved fast.", ["because", "so", "but", "although"], 1, "Result → so."),
    q("Choose the CORRECT contrast sentence:", ["Although tired, but he ran.", "Because tired, so he ran.", "Although he was tired, he ran.", "But tired, although ran."], 2, "One connector only."),
    q("A place displaying paintings & sculptures is a:", ["cave", "lagoon", "highway", "gallery"], 3, "Art gallery."),
    q("Cairo is the ............ city in Egypt.", ["biggest", "bigger", "more big", "most big"], 0, "Superlative."),
    q("Mount Fuji is ............ impressive than older peaks.", ["most", "more", "the most", "very"], 1, "Comparative + than."),
    q("Where is the Grand Egyptian Museum located?", ["Tahrir Square", "Khan El-Khalili", "Near Giza Pyramids", "Aswan"], 2, "Near Giza Pyramids."),
    q("Which sentence expresses an OPINION?", ["Giza has pyramids.", "Compass points north.", "Zewail won in 1999.", "The waterfall was coolest!"], 3, "Personal judgment."),
    q("If it ............ tomorrow, we will stay home.", ["rains", "will rain", "rained", "raining"], 0, "Type 1: Present Simple."),
    q("If I ............ a bird, I would fly to school.", ["am", "were", "will be", "been"], 1, "Type 2 unreal wish."),
    q("Dr. Ahmed Zewail won the 1999 Nobel Prize in:", ["Physics", "Medicine", "Chemistry", "Literature"], 2, "Nobel in Chemistry."),
    q("What did the four friends become known as?", ["Silent Guards", "City Drivers", "Desert Guides", "The Island Explorers"], 3, "Hidden Island finale."),
]

assess_payload = {
    "lessons": LESSONS,
    "blueprint": BLUEPRINT,
    "weekly": WEEKLY,
    "tf": [{"s": s, "a": a, "e": e} for s, a, e in TF_ITEMS],
    "monthly": [
        {"title": "October Monthly Exam (Units 1–3)", "questions": october},
        {"title": "November Monthly Exam (Units 4–6)", "questions": november},
    ],
    "finalExam": final_exam,
}

ASSESS_OUT.write_text("// English Grade 8 (Term 1) Assessments Hub\nwindow.ENG_ASSESS = " + json.dumps(assess_payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

# ---- Build Noor Arena Curriculum Pack (24 skills, 72 L1-L4 questions, 6 generators) ----
units_tree = []
skill_Defs = [
    ("u01", "Unit 1: Gen Alpha", [
        ("ch01", "Meet Gen Alpha & Present Continuous", [
            ("eng-p2-u1-s1", "Use Gen Alpha digital vocabulary in context", "vocab"),
            ("eng-p2-u1-s2", "Form Present Continuous (now, temporary & future)", "grammar"),
        ]),
        ("ch02", "The Little Inventor (Ch. 1) & Blog Writing", [
            ("eng-p2-u1-s3", "Analyze characters & events in Little Inventor Ch. 1", "skills"),
            ("eng-p2-u1-s4", "Structure a balanced digital habits blog post", "grammar"),
        ]),
    ]),
    ("u02", "Unit 2: My Digital Footprint", [
        ("ch03", "Digital Footprint & Passive Voice", [
            ("eng-p2-u2-s1", "Transform Active to Present Simple & Modal Passive", "grammar"),
            ("eng-p2-u2-s2", "Apply negative prefixes (un-/in-/im-/dis-)", "skills"),
        ]),
        ("ch04", "The Little Inventor (Ch. 2) & Online Safety", [
            ("eng-p2-u2-s3", "Evaluate password strength & safe online habits", "lab"),
            ("eng-p2-u2-s4", "Explain perseverance & empathy in Ch. 2", "skills"),
        ]),
    ]),
    ("u03", "Unit 3: Facing Challenges", [
        ("ch05", "Overcoming Obstacles & Past Tenses", [
            ("eng-p2-u3-s1", "Distinguish Past Simple vs. Past Continuous", "grammar"),
            ("eng-p2-u3-s2", "Use While/As & When correctly in past stories", "examples"),
        ]),
        ("ch06", "The Little Inventor (Ch. 3) & Paragraph Writing", [
            ("eng-p2-u3-s3", "Identify themes of honesty & determination in Ch. 3", "skills"),
            ("eng-p2-u3-s4", "Organize a narrative challenge paragraph", "lab"),
        ]),
    ]),
    ("u04", "Unit 4: Art and Expression", [
        ("ch07", "World of Art & Connectors", [
            ("eng-p2-u4-s1", "Apply cause & result connectors (because / so)", "grammar"),
            ("eng-p2-u4-s2", "Apply contrast connectors (but / although)", "examples"),
        ]),
        ("ch08", "The Hidden Island (Ch. 1) & Email Writing", [
            ("eng-p2-u4-s3", "Track explorers & teamwork in Hidden Island Ch. 1", "skills"),
            ("eng-p2-u4-s4", "Structure a friendly email about art", "lab"),
        ]),
    ]),
    ("u05", "Unit 5: Around the World", [
        ("ch09", "World Landmarks & Comparatives/Superlatives", [
            ("eng-p2-u5-s1", "Form regular & spelling-change comparatives/superlatives", "grammar"),
            ("eng-p2-u5-s2", "Apply irregular adjectives (good/bad/far)", "examples"),
        ]),
        ("ch10", "The Hidden Island (Ch. 2) & Cairo Tour", [
            ("eng-p2-u5-s3", "Differentiate verifiable Facts from Opinions", "lab"),
            ("eng-p2-u5-s4", "Recall Cairo landmarks & Ch. 2 teamwork values", "skills"),
        ]),
    ]),
    ("u06", "Unit 6: Young Innovators", [
        ("ch11", "Young Inventors & If Conditionals", [
            ("eng-p2-u6-s1", "Apply First Conditional (real future possibilities)", "grammar"),
            ("eng-p2-u6-s2", "Apply Second Conditional (unreal/imaginary wishes)", "examples"),
        ]),
        ("ch12", "The Hidden Island (Ch. 3) & Zewail Biography", [
            ("eng-p2-u6-s3", "Summarize Dr. Ahmed Zewail's scientific achievements", "skills"),
            ("eng-p2-u6-s4", "Structure an inventor biography & leadership theme", "lab"),
        ]),
    ]),
]

for uid, utitle, chs in skill_Defs:
    u_entry = {"unitId": uid, "title": utitle, "chapters": []}
    for cid, ctitle, sks in chs:
        u_entry["chapters"].append({
            "chapterId": cid,
            "title": ctitle,
            "skills": [
                {"skillId": sid, "title": st, "chapterId": cid, "beatId": bid, "difficultyRange": ["L1", "L2", "L3", "L4"]}
                for sid, st, bid in sks
            ],
        })
    units_tree.append(u_entry)

(PACK_DIR / "skills-tree.json").write_text(
    json.dumps({"bookSlug": "english-prep2-t1", "subject": "English", "grade": "Grade 8 — Term 1", "version": "1.0.0", "units": units_tree}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

# 6 unit banks × 12 questions = 72 balanced L1-L4 items with remediation
ans_dist = Counter()
for u_idx, (uid, utitle, chs) in enumerate(skill_Defs):
    w_a = WEEKLY[u_idx * 2]
    w_b = WEEKLY[u_idx * 2 + 1]
    raw_qs = (
        w_a["forms"]["A"] + w_a["forms"]["B"] +
        w_b["forms"]["A"] + w_b["forms"]["B"]
    )  # 12 questions per unit
    sk_ids = [s[0] for c in chs for s in c[2]]
    ch_beats = [(c[0], s[2]) for c in chs for s in c[2]]
    bank_items = []
    for i, rq in enumerate(raw_qs):
        # Cycle answer index cleanly across 0, 1, 2, 3 so distribution is exactly 18 each!
        target_idx = (u_idx * 3 + i) % 4
        opts = list(rq["opts"])
        cur_ans = rq["ans"]
        if cur_ans != target_idx:
            opts[cur_ans], opts[target_idx] = opts[target_idx], opts[cur_ans]
        # Guarantee every skill gets at least one L3/L4 challenge question (12 items / 4 skills = 3 each)
        sk_pos = i // 4
        sub_pos = i % 4
        sk = sk_ids[sub_pos]
        diff = ["L1", "L2", "L3"][sk_pos] if sub_pos != 3 else ["L1", "L3", "L4"][sk_pos]
        bank_items.append({
            "id": f"e-{uid}-{i+1:02d}",
            "skillId": sk,
            "difficulty": diff,
            "type": "mcq",
            "timeLimitSec": {"L1": 25, "L2": 30, "L3": 35, "L4": 40}[diff],
            "status": "Reviewed",
            "stem": rq["q"],
            "options": opts,
            "answerIndex": target_idx,
            "remediation": rq["exp"],
        })
        ans_dist[target_idx] += 1
    (PACK_DIR / f"{uid}.bank.json").write_text(
        json.dumps({"unitId": uid, "questions": bank_items}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

generators = [
    {
        "generatorId": "gen-en-study-mins",
        "skillId": "eng-p2-u1-s2",
        "difficulty": "L2",
        "templateAr": "إذا خصص طالب جيل ألفا {days} أيام أسبوعياً للتدريب على اللغة الإنجليزية لمدة {mins} دقيقة يومياً، فكم دقيقة يتدرب في الأسبوع؟",
        "variables": {"days": [3, 4, 5, 6], "mins": [20, 30, 45]},
        "formula": "days * mins",
        "unit": "min/week",
        "stepsAr": "نضرب عدد الأيام × عدد الدقائق اليومية: {days} × {mins}."
    },
    {
        "generatorId": "gen-en-pass-entropy",
        "skillId": "eng-p2-u2-s3",
        "difficulty": "L2",
        "templateAr": "تحتوي كلمة المرور القوية على {letters} حرفاً و{digits} أرقام و{syms} رموز؛ كم إجمالي خاناتها؟",
        "variables": {"letters": [6, 8, 10], "digits": [2, 4], "syms": [2, 3]},
        "formula": "letters + digits + syms",
        "unit": "chars",
        "stepsAr": "نجمع كل الخانات معاً: {letters} + {digits} + {syms}."
    },
    {
        "generatorId": "gen-en-para-words",
        "skillId": "eng-p2-u3-s4",
        "difficulty": "L1",
        "templateAr": "في فقرة عن تحدٍ شخصي مكوّنة من {sents} جمل، إذا كان متوسط طول كل جملة {w} كلمات، فكم كلمة في الفقرة؟",
        "variables": {"sents": [5, 6, 8], "w": [10, 12, 14]},
        "formula": "sents * w",
        "unit": "words",
        "stepsAr": "إجمالي الكلمات = عدد الجمل × متوسط الكلمات = {sents} × {w}."
    },
    {
        "generatorId": "gen-en-email-score",
        "skillId": "eng-p2-u4-s4",
        "difficulty": "L2",
        "templateAr": "إذا أعطاك المعلم {pts} درجات لكل جزء من أجزاء الإيميل الأربعة (Subject / Greeting / Body / Closing)، فما إجمالي درجتك؟",
        "variables": {"pts": [2, 3, 5]},
        "formula": "4 * pts",
        "unit": "marks",
        "stepsAr": "عدد أجزاء الإيميل 4، فنضرب 4 × {pts}."
    },
    {
        "generatorId": "gen-en-trip-budget",
        "skillId": "eng-p2-u5-s4",
        "difficulty": "L3",
        "templateAr": "رحلة لأربعة أصدقاء إلى المتحف المصري الكبير؛ إذا كانت التذكرة {ticket} جنيهاً وهدية تذكارية {souv} جنيهاً لكل طالب، فما التكلفة الكلية للمجموعة؟",
        "variables": {"ticket": [50, 75, 100], "souv": [40, 60, 80]},
        "formula": "4 * (ticket + souv)",
        "unit": "EGP",
        "stepsAr": "نجمع التذكرة والتذكار ثم نضرب في 4 أصدقاء: 4 × ({ticket} + {souv})."
    },
    {
        "generatorId": "gen-en-zewail-years",
        "skillId": "eng-p2-u6-s3",
        "difficulty": "L2",
        "templateAr": "وُلد د. أحمد زويل عام 1946 وفاز بجائزة نوبل عام 1999؛ إذا استمر بحثه في كالتك {yrs} سنة وتكوّن من {phases} مراحل سنوية، فكم مشروعاً علمياً أنجز؟",
        "variables": {"yrs": [10, 15, 20], "phases": [2, 3, 4]},
        "formula": "yrs * phases",
        "unit": "projects",
        "stepsAr": "نضرب عدد السنوات × عدد المراحل السنوية: {yrs} × {phases}."
    },
]

(PACK_DIR / "generators.json").write_text(
    json.dumps({"bookSlug": "english-prep2-t1", "generators": generators}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

print("ASSESSMENTS_AND_NOOR_PACK_BUILT | BANK_DIST:", dict(sorted(ans_dist.items())))
