import type { Project, Site } from '../types/portfolio'

export const site: Site = {
  domain: 'https://www.shreya-bhat.me',
  resume: '/resume/Shreya_Mohan_Bhat_Resume.pdf',
  portrait: null,
  certificate: {
    title: 'MERN Stack Development',
    institution: 'ANNAM.AI & Vicharanashala Lab, IIT Ropar',
    dates: 'May – July 2026',
    description: 'I completed a 2.5-month virtual, part-time MERN stack internship under Dr. Sudarshan Iyengar.',
    url: 'https://drive.google.com/file/d/1UVYOBru6X6A4lUHzTcBioFqEmsJ18_P3/view?usp=sharing',
  },
}

export const person = {
  name: 'Shreya Mohan Bhat',
  roles: ['Full-Stack Developer', 'AI/ML Engineer', 'Research Enthusiast'],
  location: 'Bengaluru, Karnataka, India',
  email: 'shreyab232@gmail.com',
  github: 'https://github.com/shreyabhat75',
  linkedin: 'https://www.linkedin.com/in/shreya-mohan-bhat',
  introduction: 'I build intelligent, practical and user-centric digital experiences by combining full-stack engineering, artificial intelligence and a curiosity for solving real-world problems.',
}

export const education = [
  { name: 'RV Institute of Technology and Management', degree: 'B.E. in Information Science and Engineering', dates: '2023–2027', result: '8.76/10' },
  { name: 'SDM PU College', degree: 'Class XII', dates: '2023', result: '93.33%' },
  { name: 'Shri Bharati School', degree: 'Class X', dates: '2021', result: '93.44%' },
]

export const metrics = [
  [education[0].result, 'Academic CGPA', 'RVITM'],
  ['69', 'Automated backend tests', 'Voice Prescription Writer'],
  ['100+', 'Students coordinated', 'IIT Ropar · SPOC'],
  ['₹2L+', 'Funds raised', 'U&I Trust'],
]

export const focus = [
  ['Intelligent systems', 'Machine learning, generative AI and retrieval-augmented generation.'],
  ['Software engineering', 'Full-stack applications designed for reliability and scale.'],
  ['Human impact', 'Making technology and education more accessible in my community.'],
]
export const skills = [
  { name: 'Languages', items: ['Java', 'Python', 'JavaScript', 'C'] },
  { name: 'Frontend & backend', items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs'] },
  { name: 'Databases', items: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB'] },
  { name: 'AI & machine learning', items: ['Machine Learning', 'Generative AI', 'RAG', 'LangGraph', 'FAISS', 'MediaPipe', 'Gemini', 'LSTM', 'Computer Vision'] },
  { name: 'Developer tools', items: ['Git', 'GitHub', 'Docker', 'Deepgram', 'Render'] },
  { name: 'Computer science', items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems', 'Computer Networks'] },
]

export const internship = {
  role: 'Developer & Social Media Intern',
  organization: 'Artintele',
  dates: 'September 2026 – Present',
  points: [
    'I built Voice Prescription Writer to turn physician dictation into structured prescriptions with real-time transcription and multilingual instruction extraction.',
    'I implemented physician review and PDF export, and kept patient records separate for each physician in PostgreSQL.',
    'I contributed to backend testing and deployment on Render.',
  ],
}

export const publication = {
  title: 'Advances in Spam Email Filtering: Integrating Deep Learning and Ensemble Methods',
  journal: 'Recent Trends in Information Technology and its Application',
  issue: 'Volume 9, Issue 2, 2026',
  doi: '10.5281/zenodo.18104803',
  description: 'This paper explores how deep learning and ensemble methods can work together to distinguish spam from legitimate email.',
}

export const conference = {
  name: 'National Conference on Digital Technology & Engineering',
  details: 'NCDTE 2026 · 4 December 2026 · RVITM, Bengaluru',
  presentations: [
    {
      title: 'Yana Shri: Design and Implementation of an Intelligent Carnatic Violin Learning and Practice Companion',
      label: 'Best Presentation Award',
      description: 'I presented the design of Yana Shri and received the Best Presentation Award for clarity of delivery, depth of content and effective communication.',
      url: 'https://drive.google.com/file/d/1nKWZD-Hw8kVLDOQ47YGvvMr8DcU9hJeg/view?usp=sharing',
    },
    {
      title: 'Integrating Wearable Data, Context-Injected LLM Coaching and Pose Estimation in a Personal Fitness Platform',
      label: 'Conference presentation',
      description: 'I authored and presented a paper on integrating wearable data, context-aware LLM coaching and pose estimation in a personal fitness platform.',
      url: 'https://drive.google.com/file/d/1zFWHG9TsU6Gy2Px6IBtOeHHL42Hht53T/view?usp=sharing',
    },
  ],
}

export const leadership = [
  { group: 'Community impact', roles: [
    ['Centre Leader & Volunteer', 'U&I Trust', 'I coordinated students and volunteers and raised over ₹2,00,000.'],
  ] },
  { group: 'Leadership', roles: [
    ['Content Head', 'Chaaya Club, RVITM', 'I hosted two podcasts and managed the club’s content strategy.'],
    ['Public Relations Head', 'Coders Club', 'My targeted outreach increased student engagement by 15%.'],
    ['Student Coordinator (SPOC)', 'IIT Ropar', 'I coordinated 100+ students and improved program performance by 30%.'],
  ] },
  { group: 'Event management', roles: [
    ['Event Head', 'AIKYAM 2026 National-Level IP Conclave', 'I coordinated more than 80 participating teams.'],
    ['Event Head', 'Protatva, RVITM', 'I managed event operations for 14 teams.'],
  ] },
]
export const achievements = [
  ['Best Presentation', 'Yana Shri', 'NCDTE 2026'],
  ['Top 10', 'Inceptrix 2025', 'Jain University, Bengaluru'],
  ['Final round', 'HackerRing', 'Selected for the final round'],
]

export const projects: Project[] = [
  {
    slug: 'voice-prescription-writer',
    name: 'Voice Prescription Writer',
    category: 'Healthcare · Generative AI · Full-stack',
    summary: 'An AI-powered clinical documentation platform that turns dictation into a prescription for the physician to review.',
    accent: 'teal',
    demo: 'https://voice-rx-frontend.onrender.com',
    repository: person.github + '/Voice-Prescription-Writer',
    technologies: ['React', 'FastAPI', 'Python', 'Deepgram', 'Gemini', 'PostgreSQL', 'Render'],
    overview: 'At Artintele, I worked on a question that sits between speech recognition and interface design. How can a doctor turn a spoken instruction into a document they can check, correct and sign off on?',
    problem: 'Manual prescription entry takes time. A spoken instruction can mix languages, abbreviations and drug names, while a written prescription needs separate, unambiguous fields.',
    solution: 'Stream the dictation, extract a structured draft and show the physician what needs attention before a PDF can be generated.',
    steps: [
      ['Capture', 'The React client sends small audio chunks over a WebSocket to FastAPI. Deepgram streams back interim text as the physician speaks.'],
      ['Extract', 'Gemini converts the transcript into prescription fields. A matching step compares names and aliases against a set of 42 essential medications.'],
      ['Review', 'The review screen presents the draft, including uncertain matches and incomplete fields. The physician can edit it and must confirm the result.'],
      ['Export', 'PostgreSQL stores patient records by physician. After confirmation, the system generates a PDF of the reviewed prescription.'],
    ],
    decisions: [
      ['Mixed-language instructions', 'A normalization step handles shorthand and instructions that switch between languages. When the wording is ambiguous, the review interface asks the physician to clarify.'],
      ['Human confirmation', 'A transcript can sound plausible even when it contains a mistake. Keeping the draft editable and requiring confirmation before export gives the physician control over the final document.'],
      ['Separate records', 'The application scopes patient records to the signed-in physician so that each doctor works with their own records.'],
    ],
    contributions: 'I built the transcription and multilingual extraction workflow, implemented medication recognition, physician review and PDF generation, and integrated PostgreSQL. I also worked on the Render deployment and backend tests.',
    testing: 'I validated backend functionality with 69 automated tests. These tests check software behavior. A physician still reviews every prescription before export.',
    highlight: '69 automated backend tests · 42 medications',
  },
  {
    slug: 'yana-shri',
    name: 'Yana Shri',
    category: 'EdTech · Audio intelligence · AI',
    summary: 'A Carnatic violin learning platform that listens to practice and gives personalized pitch feedback.',
    accent: 'amber',
    demo: 'https://yanashri.shreya-bhat.me/login',
    repository: person.github + '/Yana_Shri',
    screenshot: { base: 'yana-shri', alt: 'Yana Shri Carnatic violin learning platform login screen' },
    technologies: ['React', 'Flask', 'Python', 'FAISS', 'Gemini', 'YIN', 'DTW'],
    overview: 'My training in Hindustani music shaped the question behind Yana Shri. How can a Carnatic violin student practising alone tell whether a swara is in tune with their chosen reference pitch?',
    problem: 'Between lessons, students have to judge both pitch and timing on their own. A fixed reference pitch can give misleading feedback when two students tune their instruments differently.',
    solution: 'Calibrate the pitch to the player, identify swaras as they play and compare their performance with a reference. A separate assistant answers questions about music theory.',
    steps: [
      ['Listen', 'The learner records a phrase or uses live microphone input. The audio pipeline prepares short frames for pitch analysis.'],
      ['Estimate', 'The YIN algorithm looks for repeating patterns in the audio signal to estimate the fundamental frequency of a played note.'],
      ['Map', 'Calibration sets the player’s reference pitch. Comparing the detected frequency with that reference maps it to a swara, a note in the Carnatic scale.'],
      ['Compare', 'Dynamic Time Warping (DTW) aligns the played sequence with a reference before scoring it. The two performances can vary in tempo.'],
    ],
    decisions: [
      ['A personal reference', 'Using a calibrated tonic makes feedback relative to the learner’s instrument. A swara can correspond to different frequencies for different players.'],
      ['Room for tempo changes', 'Comparing two recordings at fixed time intervals can penalize a student for starting a little late. DTW matches corresponding parts of the phrase before evaluating the performance.'],
      ['Theory alongside practice', 'The retrieval-augmented chatbot searches lesson material for relevant passages. It can use Gemini to explain those passages and keeps lesson search available when generation is unavailable.'],
    ],
    contributions: 'I engineered real-time swara detection with YIN, personalized pitch calibration and DTW-based scoring. I also developed the RAG chatbot for music theory questions.',
    testing: 'The repository includes a Python test suite and tools for offline evaluation. The learner can try a phrase, inspect the detected swaras and compare the performance against a reference.',
    highlight: 'Best Presentation Award · NCDTE 2026',
  },
  {
    slug: 'fuelguard',
    name: 'FuelGuard',
    category: 'Fleet technology · Full-stack',
    summary: 'A fuel register for bus drivers and a reconciliation dashboard for the college fleet office.',
    accent: 'green',
    demo: 'https://fleetfuel-guard-web.onrender.com',
    repository: person.github + '/FuelGuard',
    screenshot: { base: 'fuelguard', alt: 'FleetFuel Guard public entry screen for the college fleet application' },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'SQLite', 'Render'],
    overview: 'FuelGuard brings together two sides of a college bus fleet’s fuel records. Drivers log a fill on their phones. Office staff compare the entry with a pump statement and supporting evidence.',
    problem: 'A handwritten register, fuel receipts and a pump statement can disagree. Office staff need to see where the records diverge and decide what needs follow-up.',
    solution: 'One React application offers a guided mobile entry flow for drivers and a desktop dashboard for office staff. The system flags discrepancies for human review.',
    steps: [
      ['Record', 'Drivers use a five-step flow in English or Kannada. They can save a draft offline and attach receipt and odometer photos.'],
      ['Store', 'A Node.js and Express API checks role permissions. PostgreSQL is the primary database, with SQLite available as a fallback.'],
      ['Reconcile', 'Rules compare entries with supporting evidence, including pump statement lines and GPS records. A discrepancy creates a flag while allowing the entry to be saved.'],
      ['Review', 'Office staff inspect the evidence and handle approvals. The audit history keeps a record of actions taken.'],
    ],
    decisions: [
      ['Discrepancies need context', 'A mismatch can come from a recording error. Flagging the record leaves the conclusion to a reviewer and keeps the original entry available.'],
      ['Repeatable imports', 'The import process can read the same CSV files again without creating duplicate records. That matters when the office receives overlapping exports.'],
      ['Two ways to run the app', 'A service layer lets the interface work with an in-memory demonstration or a persistent API. The server enforces permissions in API mode.'],
    ],
    testing: 'The repository includes smoke tests for reconciliation rules and API behavior. Its synthetic dataset covers eight buses, 112 register entries and 82 pump statement lines. These figures describe test inputs only.',
    highlight: 'Driver entry · Reconciliation · Human review',
  },
]

export const otherProjects = [
  {
    name: 'Smart Sign Language Translator',
    description: 'A real-time computer vision pipeline that recognizes seven gestures and translates them into text and speech using an LSTM classifier.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'LSTM'],
    repository: person.github + '/Smart-Sign-Language-Translator',
  },
  {
    name: 'FitAI',
    description: 'A fitness tracker with a Gemini assistant, Google Fit integration through OAuth 2.0 and exercise form analysis.',
    technologies: ['React', 'Node.js', 'MongoDB', 'FastAPI', 'MediaPipe'],
    repository: person.github + '/fitai-coach',
  },
]
