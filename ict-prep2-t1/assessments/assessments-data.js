// ICT Grade 8 (Term 1) Assessments, Official MOE Weeks 14-15 Items, True/False, Monthly & Final Exams, Blueprint & Study Plan
window.ICT_ASSESS = {
  lessons: [
    'L1: Intelligent Systems & Climate Change',
    'L2: Advanced Cyber Threats',
    'L3: Big Data (5 Vs & Types)',
    'L4: Big Data & Artificial Intelligence',
    'L5: Website Interface Design Principles (UX/UI)',
    'L6: Web Page Format (CSS)',
    'L7: My Digital Project for My School',
    'L8: Creating Your Website with AI',
  ],
  blueprint: [
    { unit: 'Unit 1: AI & Digital Data Protection', lessons: 'L1–L4', mcq: 6, tf: 4, short: 2, pct: '50%' },
    { unit: 'Unit 2: Website Design & AI Builders', lessons: 'L5–L8', mcq: 6, tf: 4, short: 2, pct: '50%' },
  ],
  weekly: [
    {
      week: 1, topic: 'Intelligent Systems & Climate Change',
      forms: {
        A: [
          { q: 'Which technology connects physical sensors online to exchange live data?', opts: ['CSS', 'IoT (Internet of Things)', 'Photoshop', 'HTML'], ans: 1, exp: 'IoT connects everyday devices and sensors to the internet.' },
          { q: 'Which pillar analyzes data and makes human-like decisions?', opts: ['AI', 'Manual switch', 'Paper file', 'Folder'], ans: 0, exp: 'Artificial Intelligence interprets data and decides actions.' },
          { q: 'Smart irrigation saves water mainly by using:', opts: ['Fixed 24-hour timers', 'Soil moisture sensors', 'No electricity', 'Manual hoses'], ans: 1, exp: 'Moisture sensors trigger watering only when crops need water.' },
        ],
        B: [
          { q: 'Combining IoT + AI + Robotics produces:', opts: ['Static pages', 'Interconnected intelligent systems', 'Paper archives', 'Plain emails'], ans: 1, exp: 'All three pillars collaborate autonomously.' },
          { q: 'How do smart grids fight climate change?', opts: ['Wasting coal power', 'Balancing solar & wind supply', 'Turning off meters', 'Ignoring demand'], ans: 1, exp: 'Smart grids optimize renewable energy distribution.' },
          { q: 'Drones protect forests primarily by:', opts: ['Early wildfire detection', 'Deleting GPS', 'Cutting solar cells', 'Slowing internet'], ans: 0, exp: 'Thermal drones catch heat spikes early.' },
        ],
        C: [
          { q: 'In a smart home, turning on AC at 2 PM automatically uses:', opts: ['Random guessing', 'AI learning daily patterns', 'Offline paper', 'Static CSS'], ans: 1, exp: 'AI learns your routine from IoT data.' },
          { q: 'Which pillar executes physical actions like moving or spraying?', opts: ['Robotics', 'Word processor', 'Browser tab', 'Spreadsheet'], ans: 0, exp: 'Robotics acts physically in the real world.' },
          { q: 'Which is NOT one of the three interconnected smart pillars?', opts: ['IoT', 'AI', 'Robotics', 'Paint'], ans: 3, exp: 'Paint is just a simple drawing app.' },
        ],
      },
    },
    {
      week: 2, topic: 'Advanced Cyber Threats',
      forms: {
        A: [
          { q: 'Malware that encrypts files and demands payment is:', opts: ['Firewall', 'Ransomware', 'Backup', 'CSS'], ans: 1, exp: 'Ransomware locks files and demands a ransom.' },
          { q: '"Hacking minds instead of hardware" defines:', opts: ['Social engineering', 'Smart irrigation', 'Responsive UI', 'Big Data'], ans: 0, exp: 'Social engineering manipulates human trust.' },
          { q: 'A network of hacked devices powering a DDoS attack is a:', opts: ['Router', 'Browser', 'Botnet', 'Sensor'], ans: 2, exp: 'Attackers remotely control botnets to flood servers.' },
        ],
        B: [
          { q: 'Fake emails pretending to be a bank asking for passwords are:', opts: ['Phishing', 'Encryption', 'Caching', 'Debugging'], ans: 0, exp: 'Phishing impersonates trusted organizations.' },
          { q: 'Best protection to recover files from ransomware safely:', opts: ['Pay ransom', 'Clean offline backups', 'Click more links', 'Disable antivirus'], ans: 1, exp: 'Offline backups restore data without paying.' },
          { q: 'Which defense blocks access even if a password is stolen?', opts: ['2FA (Two-Factor Auth)', 'Weak password', 'Public Wi-Fi', 'No updates'], ans: 0, exp: '2FA requires a second verification code.' },
        ],
        C: [
          { q: 'Flooding a website with millions of fake requests is called:', opts: ['DDoS attack', 'CSS formatting', 'Data cleaning', 'Pretexting'], ans: 0, exp: 'DDoS overwhelms servers using distributed traffic.' },
          { q: 'Luring victims with free prizes or infected USB drives is:', opts: ['Baiting', 'Caching', 'Styling', 'Backup'], ans: 0, exp: 'Baiting exploits curiosity and greed.' },
          { q: 'Inventing a fake IT-support story to extract codes is:', opts: ['Pretexting', 'Smart grid', 'External CSS', 'Robotics'], ans: 0, exp: 'Pretexting relies on a believable false scenario.' },
        ],
      },
    },
    {
      week: 3, topic: 'Big Data (5 Vs & Types)',
      forms: {
        A: [
          { q: 'Which tool struggles to process petabyte-scale Big Data?', opts: ['Cloud cluster', 'AI engine', 'Traditional Excel', 'Big Data pipeline'], ans: 2, exp: 'Excel handles small tables, not massive Big Data.' },
          { q: 'Which "V" measures trustworthiness and accuracy?', opts: ['Volume', 'Velocity', 'Veracity', 'Variety'], ans: 2, exp: 'Veracity checks reliability and truth.' },
          { q: 'YouTube videos and photos are examples of:', opts: ['Structured data', 'Unstructured data', 'Semi-structured', 'Hard copies'], ans: 1, exp: 'Raw media has no fixed row/column schema.' },
        ],
        B: [
          { q: 'Bank transactions in rows and columns are:', opts: ['Structured data', 'Unstructured data', 'Rumors', 'Malware'], ans: 0, exp: 'Structured data fits strict tabular schemas.' },
          { q: 'JSON files and emails with headers are:', opts: ['Unstructured', 'Semi-structured', 'Paper notes', 'Binary locks'], ans: 1, exp: 'They mix structured tags with free text.' },
          { q: 'Speed at which data is generated describes:', opts: ['Volume', 'Variety', 'Velocity', 'Veracity'], ans: 2, exp: 'Velocity refers to data speed.' },
        ],
        C: [
          { q: 'Mixing text, images, numbers, and videos describes:', opts: ['Variety', 'Volume', 'Backup', 'Phishing'], ans: 0, exp: 'Variety covers multiple formats.' },
          { q: 'Which Big Data source may be unreliable and needs checking?', opts: ['Social media posts', 'Audited bank ledger', 'Official census', 'Lab sensor'], ans: 0, exp: 'Social posts can contain rumors or fake news.' },
          { q: 'Extracting useful insights for decisions represents:', opts: ['Value', 'Volume', 'Latency', 'Virus'], ans: 0, exp: 'Value turns raw data into decisions.' },
        ],
      },
    },
    {
      week: 4, topic: 'Big Data & Artificial Intelligence',
      forms: {
        A: [
          { q: 'Which stage removes duplicates and errors before analysis?', opts: ['Collection', 'Data cleaning', 'Extraction', 'Printing'], ans: 1, exp: 'Always clean data before running AI analysis.' },
          { q: 'Exact order of Big Data processing stages:', opts: ['Analyze → Clean → Store', 'Collect → Store → Clean → Analyze → Extract', 'Delete → Print → Share', 'Extract → Store → Collect'], ans: 1, exp: 'That is the standard 5-stage pipeline.' },
          { q: 'Which system analyzes network traffic to spot cyber threats?', opts: ['Paint', 'Cybersecurity monitoring', 'Audio player', 'Slide theme'], ans: 1, exp: 'Big Data detects abnormal attack patterns.' },
        ],
        B: [
          { q: 'Where is massive collected Big Data stored?', opts: ['Sticky notes', 'Large servers & cloud databases', 'RAM cache only', 'Single floppy'], ans: 1, exp: 'Cloud systems scale for petabytes of data.' },
          { q: 'Online stores recommending products use:', opts: ['Big Data & AI', 'Manual paper lists', 'DDoS tools', 'Inline fonts'], ans: 0, exp: 'AI learns browsing and purchase patterns.' },
          { q: 'Final stage that produces actionable strategic insights:', opts: ['Collection', 'Information extraction', 'Duplication', 'Formatting'], ans: 1, exp: 'Extraction delivers value for decision-making.' },
        ],
        C: [
          { q: 'Training AI models to improve accuracy over time is:', opts: ['Machine Learning', 'Phishing', 'Baiting', 'Static HTML'], ans: 0, exp: 'ML improves as clean training data grows.' },
          { q: 'Using uncleaned dirty data causes AI predictions to be:', opts: ['More accurate', 'Inaccurate & misleading', '100% perfect', 'Encrypted'], ans: 1, exp: 'Poor input produces poor predictions.' },
          { q: 'First stage in the Big Data processing pipeline:', opts: ['Data collection', 'Extraction', 'Analysis', 'Cleaning'], ans: 0, exp: 'You must collect raw data first.' },
        ],
      },
    },
    {
      week: 5, topic: 'Website Interface Design (UX/UI)',
      forms: {
        A: [
          { q: 'How easy and enjoyable a website feels to use is:', opts: ['UX (User Experience)', 'DDoS', 'Botnet', 'CSS file'], ans: 0, exp: 'UX covers usability, flow, and satisfaction.' },
          { q: 'Colors, fonts, buttons, and visual layout describe:', opts: ['UI (User Interface)', 'Database backup', 'Antivirus', 'Data cleaning'], ans: 0, exp: 'UI focuses on visual presentation.' },
          { q: 'Using the same fonts and button style on every page is:', opts: ['Clutter', 'Consistency', 'Phishing', 'Latency'], ans: 1, exp: 'Consistency builds familiarity and trust.' },
        ],
        B: [
          { q: 'Bigger titles guiding the eye before body text show:', opts: ['Visual hierarchy', 'Ransomware', 'Inline tag', 'Unstructured data'], ans: 0, exp: 'Hierarchy organizes reading priority.' },
          { q: 'Dark text clearly readable on a light card demonstrates:', opts: ['Color contrast', 'Baiting', 'Botnet', 'Zero contrast'], ans: 0, exp: 'Good contrast protects readability.' },
          { q: 'Adapting smoothly to phones, tablets, and desktops is:', opts: ['Responsive design', 'Fixed printing', 'Offline mode', 'Malware'], ans: 0, exp: 'Responsive layouts fit every screen size.' },
        ],
        C: [
          { q: 'Organized websites are compared to neat libraries because:', opts: ['Users find what they need quickly', 'Books are hidden', 'Search is removed', 'Menus break'], ans: 0, exp: 'Clarity keeps visitors satisfied.' },
          { q: 'If a website is hard and confusing to use, visitors:', opts: ['Leave and may not return', 'Stay forever', 'Ignore readability', 'Buy extra servers'], ans: 0, exp: 'Poor UX drives users away.' },
          { q: 'Adding alt text for images supports:', opts: ['Accessibility', 'Ransomware', 'Traffic flood', 'Clutter'], ans: 0, exp: 'Alt text helps screen readers and all users.' },
        ],
      },
    },
    {
      week: 6, topic: 'Web Page Format (CSS)',
      forms: {
        A: [
          { q: 'Which organization created CSS?', opts: ['W3C', 'Adobe', 'Local ISP', 'Paint team'], ans: 0, exp: 'World Wide Web Consortium (W3C) created CSS.' },
          { q: 'Which CSS rule syntax is valid?', opts: ['h1 (color=red)', 'h1 { color: red; }', 'h1 { color; red: }', '<h1: red>'], ans: 1, exp: 'Use curly braces, colon, and semicolon.' },
          { q: 'Which method styles many HTML pages from one file?', opts: ['Inline CSS', 'Internal CSS', 'External CSS', 'Comment'], ans: 2, exp: 'External CSS links one .css file across all pages.' },
        ],
        B: [
          { q: 'Tag that links external style.css inside <head>:', opts: ['<link rel="stylesheet" href="style.css">', '<img src="style.css">', '<p>style.css</p>', '<font>css</font>'], ans: 0, exp: '<link rel="stylesheet"> connects CSS.' },
          { q: 'In `p { color: blue; }`, "color" is the:', opts: ['Selector', 'Property', 'Value', 'Tag'], ans: 1, exp: 'Property names the style attribute being set.' },
          { q: 'External CSS speeds up page loading because:', opts: ['Browsers cache the CSS file once', 'Images are removed', 'Text is hidden', 'JavaScript stops'], ans: 0, exp: 'Cached stylesheets avoid re-downloading.' },
        ],
        C: [
          { q: 'CSS placed in a <style> tag inside <head> is:', opts: ['Inline', 'Internal', 'External', 'Global JS'], ans: 1, exp: 'Internal CSS formats one single page.' },
          { q: 'CSS stands for:', opts: ['Cascading Style Sheets', 'Cyber Security System', 'Central Script Server', 'Creative Site Setup'], ans: 0, exp: 'Cascading Style Sheets.' },
          { q: 'Main benefit of separating CSS from HTML:', opts: ['Update design in one file without editing HTML structure', 'Delete page text', 'Block mobile screens', 'Add spam'], ans: 0, exp: 'HTML handles content; CSS handles design.' },
        ],
      },
    },
    {
      week: 7, topic: 'My Digital Project for My School',
      forms: {
        A: [
          { q: 'Root element holding all HTML content:', opts: ['<p>', '<html>', '<img>', '<br>'], ans: 1, exp: '<html> wraps the entire document.' },
          { q: 'Tag setting the text displayed on the browser tab bar:', opts: ['<footer>', '<title>', '<section>', '<img>'], ans: 1, exp: '<title> defines the browser tab title.' },
          { q: 'Shared CSS file inside the "project" folder:', opts: ['School.htm', 'Student.htm', 'Style.css', 'sc.jpg'], ans: 2, exp: 'Style.css formats both HTML pages.' },
        ],
        B: [
          { q: 'Where should <link rel="stylesheet" href="style.css"> live?', opts: ['Inside <head>', 'Inside <footer>', 'After </html>', 'Inside <img>'], ans: 0, exp: 'Stylesheet links always belong inside <head>.' },
          { q: 'Attribute naming the image file in <img>:', opts: ['href', 'src', 'color', 'align'], ans: 1, exp: '<img src="sc.jpg" ...>.' },
          { q: 'Semantic tag holding copyright © info at bottom:', opts: ['<header>', '<footer>', '<title>', '<head>'], ans: 1, exp: '<footer> holds closing copyright details.' },
        ],
        C: [
          { q: 'Does <head> content display directly inside the page body?', opts: ['No, it holds browser metadata', 'Yes, as a big red banner', 'Only on Fridays', 'Always in bold'], ans: 0, exp: '<head> stores metadata for the browser.' },
          { q: 'File storing the school data page:', opts: ['School.htm', 'Style.css', 'Music.mp3', 'Video.mp4'], ans: 0, exp: 'School.htm holds the school info HTML.' },
          { q: 'Div class used to wrap the page layout neatly:', opts: ['<div class="container">', '<img class="font">', '<br class="head">', '<p class="link">'], ans: 0, exp: 'container wraps header, sections, and footer.' },
        ],
      },
    },
    {
      week: 8, topic: 'AI Website Builders (MOE Weeks 14 & 15)',
      forms: {
        A: [
          { q: '[Week 14] AI tool used to build simple websites from text prompts:', opts: ['Paint', 'Word', 'Wegic.ai', 'PowerPoint'], ans: 2, exp: 'Wegic.ai turns text prompts into complete website designs.' },
          { q: '[Week 14] Text commands written to an AI tool to build a site are called:', opts: ['Prompt', 'Word', 'Key', 'Paragraph'], ans: 0, exp: 'A Prompt tells AI what to create or edit.' },
          { q: '[Week 15] Easy AI website platform that also works on mobile phones:', opts: ['Microsoft Word', 'Windows', 'Data sheet', 'Jimdo Dolphin'], ans: 3, exp: 'Jimdo Dolphin generates sites via AI and supports mobile devices.' },
        ],
        B: [
          { q: '[Week 15] Which is NOT contact information for a website?', opts: ['Email', 'Social media link', 'Phone number', 'Website designer\'s name'], ans: 3, exp: 'Designer name is credit, not contact information.' },
          { q: '[Week 15] What does the "About Us" page usually display?', opts: ['Pictures of club activities & mission', 'Password lists', 'Firewall logs', 'Error dumps'], ans: 0, exp: 'About Us highlights mission and activity photos.' },
          { q: '[Week 15] Can AI websites be edited after creation?', opts: ['No, locked forever', 'Yes, sections & colors can be updated anytime', 'Only in machine code', 'Never on mobile'], ans: 1, exp: 'AI tools let you add sections and refine designs anytime.' },
        ],
        C: [
          { q: '[Week 14] Do you need to be a programming expert to build with AI?', opts: ['Yes, 10 years coding', 'No, clear prompts suffice', 'Yes, assembly only', 'Yes, build a server'], ans: 1, exp: 'AI turns plain English prompts into layouts.' },
          { q: '[Week 15] Why choose colors and design early in planning?', opts: ['Unified visual identity & strong first impression', 'To slow the site', 'To remove About Us', 'To block phones'], ans: 0, exp: 'Early planning guarantees consistency.' },
          { q: '[Week 14] Good prompt example for a school club:', opts: ['"site"', '"Create a simple, attractive School Read Club website for 13-year-olds"', '"1234"', '"delete all"'], ans: 1, exp: 'Specific topic + audience + style creates the best output.' },
        ],
      },
    },
  ],
  trueFalse: [
    // Unit 1 (16)
    { unit: 1, q: 'IoT connects physical devices to the internet to exchange data.', ans: true, exp: 'Internet of Things links sensors and devices online.' },
    { unit: 1, q: 'IoT alone can think and make human-like decisions without AI.', ans: false, exp: 'AI is responsible for analysis and decision-making.' },
    { unit: 1, q: 'Smart irrigation waters crops only when soil moisture sensors detect dryness.', ans: true, exp: 'This avoids wasting water.' },
    { unit: 1, q: 'Robotics refers to purely software spreadsheets with no physical body.', ans: false, exp: 'Robotics covers physical programmable machines.' },
    { unit: 1, q: 'Ransomware encrypts your files and demands money to unlock them.', ans: true, exp: 'Always keep clean offline backups.' },
    { unit: 1, q: 'Social engineering targets human trust rather than hardware bugs.', ans: true, exp: 'It is called "hacking minds".' },
    { unit: 1, q: 'Paying a ransomware ransom guarantees safe recovery of all files.', ans: false, exp: 'Paying never guarantees decryption.' },
    { unit: 1, q: 'DDoS attacks flood servers using a network of infected devices called a botnet.', ans: true, exp: 'Distributed traffic overwhelms real users.' },
    { unit: 1, q: 'Traditional tools like Excel efficiently handle petabyte-scale Big Data.', ans: false, exp: 'Big Data exceeds traditional spreadsheet capacity.' },
    { unit: 1, q: 'Veracity measures how trustworthy and accurate Big Data is.', ans: true, exp: 'Essential when checking social media sources.' },
    { unit: 1, q: 'YouTube videos and photos are examples of Structured data.', ans: false, exp: 'They are Unstructured data.' },
    { unit: 1, q: 'JSON files and emails with headers are Semi-Structured data.', ans: true, exp: 'Fixed tags/headers plus free text.' },
    { unit: 1, q: 'Data cleaning should happen BEFORE data analysis.', ans: true, exp: 'Dirty data ruins AI predictions.' },
    { unit: 1, q: 'Social media data is always 100% verified and reliable.', ans: false, exp: 'It can include rumors or fake posts.' },
    { unit: 1, q: 'Cloud systems help store massive volumes of Big Data.', ans: true, exp: 'Cloud storage scales easily.' },
    { unit: 1, q: 'Information extraction is the FIRST stage of Big Data processing.', ans: false, exp: 'Collection is first; extraction is the final stage.' },
    // Unit 2 (16)
    { unit: 2, q: 'UX design focuses on how easy and enjoyable a website feels to use.', ans: true, exp: 'User Experience = flow and satisfaction.' },
    { unit: 2, q: 'Consistency means changing fonts and button styles randomly on every page.', ans: false, exp: 'Consistency keeps matching styles across pages.' },
    { unit: 2, q: 'High contrast between text and background improves readability.', ans: true, exp: 'Prevents eye strain.' },
    { unit: 2, q: 'If a website is hard to use, visitors may abandon it forever.', ans: true, exp: 'Good UX keeps users returning.' },
    { unit: 2, q: 'CSS was created by W3C to separate design from HTML content.', ans: true, exp: 'Solves repetitive <font> tags.' },
    { unit: 2, q: 'External CSS can format multiple HTML pages at once from one file.', ans: true, exp: 'Links via <link rel="stylesheet">.' },
    { unit: 2, q: 'Inline CSS is the best method for styling a 50-page website.', ans: false, exp: 'External CSS is best for multi-page sites.' },
    { unit: 2, q: 'Browsers cache an external CSS file to speed up page loading.', ans: true, exp: 'Downloaded once and reused.' },
    { unit: 2, q: 'The <title> tag appears inside the <footer> section.', ans: false, exp: '<title> belongs inside <head>.' },
    { unit: 2, q: 'In the school project, Style.css formats both School.htm and Student.htm.', ans: true, exp: 'Both pages share the same stylesheet.' },
    { unit: 2, q: '[Week 14] AI can understand simple prompts and turn them into professional designs.', ans: true, exp: 'Official Week 14 True statement.' },
    { unit: 2, q: '[Week 14] Creating a website with AI requires writing complex programming code.', ans: false, exp: 'Official Week 14 False statement.' },
    { unit: 2, q: '[Week 14] Wegic.ai is used to create a simple website using text commands.', ans: true, exp: 'Official Week 14 True statement.' },
    { unit: 2, q: '[Week 15] Choosing colors and design at the beginning is not very important.', ans: false, exp: 'Official Week 15 False statement — early planning matters!' },
    { unit: 2, q: '[Week 15] The "About Us" page displays pictures of the activities carried out.', ans: true, exp: 'Official Week 15 True statement.' },
    { unit: 2, q: '[Week 15] AI cannot make modifications to your website after creating it.', ans: false, exp: 'Official Week 15 False statement — AI edits anytime!' },
  ],
  monthly: [
    {
      title: 'Month 1 Exam — Unit 1 (AI, Cyber Security & Big Data)',
      minutes: 15,
      questions: [
        { q: 'Which pillar of smart systems connects sensors online?', opts: ['IoT', 'Robotics', 'CSS', 'Paint'], ans: 0, exp: 'IoT links physical devices online.' },
        { q: 'What attacks human trust rather than software bugs?', opts: ['Social engineering', 'Caching', 'Smart grid', 'HTML'], ans: 0, exp: 'Social engineering hacks minds.' },
        { q: 'Malware that encrypts files and demands ransom:', opts: ['Firewall', 'Ransomware', 'Backup', '2FA'], ans: 1, exp: 'Ransomware locks files for money.' },
        { q: 'Network of infected devices used in DDoS attacks:', opts: ['Botnet', 'Container', 'Stylesheet', 'Table'], ans: 0, exp: 'Botnets flood servers.' },
        { q: 'Which "V" stands for data trustworthiness?', opts: ['Volume', 'Velocity', 'Veracity', 'Variety'], ans: 2, exp: 'Veracity = accuracy and truth.' },
        { q: 'Emails with fixed headers and free body text are:', opts: ['Structured', 'Semi-structured', 'Paper', 'Binary'], ans: 1, exp: 'Semi-structured mixes tags and text.' },
        { q: 'Which stage removes duplicates BEFORE analysis?', opts: ['Collection', 'Cleaning', 'Extraction', 'Storage'], ans: 1, exp: 'Cleaning precedes analysis.' },
        { q: 'Final stage of Big Data processing:', opts: ['Information extraction', 'Collection', 'Duplication', 'Deletion'], ans: 0, exp: 'Extraction delivers strategic value.' },
      ],
    },
    {
      title: 'Month 2 Exam — Unit 2 (UX/UI, CSS, Project & AI Builders)',
      minutes: 15,
      questions: [
        { q: 'Making a website easy and pleasant to navigate is:', opts: ['UX', 'DDoS', 'Ransomware', 'Botnet'], ans: 0, exp: 'UX focuses on user satisfaction.' },
        { q: 'Matching colors, fonts, and buttons across pages is:', opts: ['Consistency', 'Clutter', 'Phishing', 'Latency'], ans: 0, exp: 'Consistency builds trust.' },
        { q: 'CSS was developed by:', opts: ['W3C', 'Bank', 'ISP', 'Paint'], ans: 0, exp: 'World Wide Web Consortium created CSS.' },
        { q: 'Correct CSS syntax:', opts: ['p (color=red)', 'p { color: red; }', 'p { color; red: }', '<p:red>'], ans: 1, exp: 'selector { property: value; }.' },
        { q: 'Best CSS method for multi-page sites:', opts: ['Inline', 'Internal', 'External', 'None'], ans: 2, exp: 'External CSS controls many pages.' },
        { q: 'Tag placing the page title on the browser tab:', opts: ['<footer>', '<title>', '<img>', '<br>'], ans: 1, exp: '<title> belongs inside <head>.' },
        { q: '[Week 14] Text command sent to AI website tool:', opts: ['Prompt', 'Key', 'Word', 'Cell'], ans: 0, exp: 'Prompts guide AI tools.' },
        { q: '[Week 15] Mobile-friendly AI website platform:', opts: ['Jimdo Dolphin', 'Word', 'Windows', 'Paint'], ans: 0, exp: 'Jimdo Dolphin builds sites via AI on mobile.' },
      ],
    },
  ],
  finalExam: [
    { q: 'Which three pillars form interconnected intelligent systems?', opts: ['IoT, AI & Robotics', 'Word, Excel & Paint', 'HTML, Font & Print', 'Paper, Pen & File'], ans: 0, exp: 'IoT connects, AI thinks, Robotics acts.' },
    { q: 'Smart irrigation prevents water waste using:', opts: ['Soil moisture sensors', 'Fixed timers only', 'No sensors', 'Manual buckets'], ans: 0, exp: 'Waters only when dry.' },
    { q: 'Fake bank email stealing passwords is called:', opts: ['Phishing', 'Caching', 'Backup', 'CSS'], ans: 0, exp: 'Phishing is a social engineering attack.' },
    { q: 'Best defense against ransomware data loss:', opts: ['Clean offline backups', 'Paying hackers', 'Opening spam', 'No antivirus'], ans: 0, exp: 'Offline backups restore files safely.' },
    { q: 'DDoS differs from DoS because traffic comes from:', opts: ['A distributed botnet of many devices', 'One mouse click', 'One paper form', 'A local CSS file'], ans: 0, exp: 'Botnets overwhelm servers.' },
    { q: 'Videos, images, and social posts are:', opts: ['Unstructured data', 'Structured tables', 'Manual ledgers', 'CSS rules'], ans: 0, exp: 'No fixed tabular schema.' },
    { q: 'The 5 Vs of Big Data include Volume, Velocity, Variety, Veracity, and:', opts: ['Value', 'Virus', 'Viewport', 'Vendor'], ans: 0, exp: 'Value drives smart decisions.' },
    { q: 'Correct order between Storage and Analysis:', opts: ['Data cleaning', 'Information extraction', 'Printing', 'Phishing'], ans: 0, exp: 'Store → Clean → Analyze.' },
    { q: 'Visual hierarchy guides the eye using:', opts: ['Larger titles & clear weight differences', 'Random tiny text', 'Zero contrast', 'Hidden menus'], ans: 0, exp: 'Hierarchy shows importance.' },
    { q: 'Strong contrast between text and background boosts:', opts: ['Readability', 'Malware', 'DDoS risk', 'Confusion'], ans: 0, exp: 'Easy to read for everyone.' },
    { q: 'Tag linking external style.css inside <head>:', opts: ['<link rel="stylesheet" href="style.css">', '<img src="style.css">', '<font>css</font>', '<p>css</p>'], ans: 0, exp: 'Standard external CSS link.' },
    { q: 'Shared CSS file in the school digital project folder:', opts: ['Style.css', 'School.htm', 'Student.htm', 'sc.jpg'], ans: 0, exp: 'Styles both HTML pages.' },
    { q: 'Semantic tag holding copyright at bottom of page:', opts: ['<footer>', '<title>', '<head>', '<link>'], ans: 0, exp: '<footer> holds closing copyright.' },
    { q: '[Week 14] AI tool creating sites from text prompts:', opts: ['Wegic.ai', 'Paint', 'Word', 'PowerPoint'], ans: 0, exp: 'Official Week 14 item.' },
    { q: '[Week 15] Mobile-ready AI website builder:', opts: ['Jimdo Dolphin', 'Microsoft Word', 'Windows', 'Data sheet'], ans: 0, exp: 'Official Week 15 item.' },
    { q: '[Week 15] NOT considered website contact information:', opts: ['Website designer\'s name', 'Email', 'Phone number', 'Social media link'], ans: 0, exp: 'Official Week 15 item.' },
  ],
};
