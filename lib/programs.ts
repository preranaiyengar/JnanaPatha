export type TechnologyProgram = {
  id: string
  title: string
  summary: string
  overview: string
  objectives: string[]
  skills: string[]
  practice: string
  project: string
}

export const technologyPrograms: TechnologyProgram[] = [
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    summary: 'Learn to read data with confidence — from raw tables to dashboards that answer real questions.',
    overview:
      'A practical introduction to collecting, cleaning, visualising and interpreting data. Learners work with realistic datasets and build the habit of asking sharper questions before reaching for a tool.',
    objectives: [
      'Organise and clean messy datasets',
      'Choose the right visual for a question',
      'Read trends, outliers and gaps critically',
      'Communicate findings clearly to an audience',
    ],
    skills: ['Spreadsheets', 'SQL basics', 'Dashboard building', 'Data visualisation', 'Data storytelling'],
    practice:
      'Each session pairs a short concept walkthrough with a guided exercise on a live dataset, followed by independent exploration and discussion.',
    project:
      'Learners build an analytics dashboard from raw data and present the decisions it could support.',
  },
  {
    id: 'python',
    title: 'Python Programming',
    summary: 'A structured path from the first line of code to writing small, genuinely useful programs.',
    overview:
      'Python is taught as a language for solving problems rather than a list of syntax to memorise. Learners write code in every session and are taught to read errors and debug their own work.',
    objectives: [
      'Understand core ideas — variables, loops, functions and files',
      'Break a problem into small, testable steps',
      'Read and debug code confidently',
      'Use libraries to work with real data',
    ],
    skills: ['Core Python', 'Problem solving', 'Debugging', 'Files and libraries', 'Notebook workflows'],
    practice:
      'Concepts are introduced through live coding, then applied immediately in short challenges that grow in difficulty.',
    project: 'A mini utility or data-handling script that solves a problem the learner cares about.',
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    summary: 'Understand how machines learn — and build your first working models with care and judgement.',
    overview:
      'An approachable grounding in machine learning ideas, workflows and responsible use. Learners explore how data shapes predictions and where models can go wrong.',
    objectives: [
      'Distinguish AI, machine learning and deep learning',
      'Prepare data for a simple model',
      'Train, test and evaluate basic models',
      'Discuss fairness, bias and limitations',
    ],
    skills: ['ML workflow', 'Regression and classification', 'Model evaluation', 'Responsible AI', 'Python ML libraries'],
    practice:
      'Every concept is paired with a small experiment on a shared dataset so learners can see the effect of their choices.',
    project: 'A classification or prediction model with a short write-up explaining how it was built and evaluated.',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI and AI Agents',
    summary: 'Learn how modern generative tools work, how to use them well, and how to build simple agents.',
    overview:
      'A grounded look at large language models, prompting, retrieval and tool-using agents — with an emphasis on judgement, verification and responsible use.',
    objectives: [
      'Understand what generative AI can and cannot do',
      'Write clear, effective prompts',
      'Design a simple task-based agent',
      'Verify outputs and use AI responsibly',
    ],
    skills: ['Prompt design', 'LLM application basics', 'Retrieval concepts', 'Agent workflows', 'Critical evaluation'],
    practice:
      'Learners experiment with real generative tools, compare outputs and document where reliability breaks down.',
    project: 'A small assistant or agent that completes a defined task and is tested against real prompts.',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    summary: 'Build usable, accessible websites from the first page through to a published project.',
    overview:
      'Learners move through structure, styling and interactivity to build something real — developing the habits that separate a working page from a dependable one.',
    objectives: [
      'Structure content with semantic HTML',
      'Style responsive layouts with modern CSS',
      'Add interactivity with JavaScript',
      'Test and publish a website',
    ],
    skills: ['HTML and CSS', 'Responsive design', 'JavaScript', 'Accessibility basics', 'Deployment workflow'],
    practice:
      'Each topic ends with a small build, and learners iterate on the same project as new skills are introduced.',
    project: 'A multi-page responsive website of the learner’s own design, reviewed and improved through feedback.',
  },
  {
    id: 'data-science',
    title: 'Data Science',
    summary: 'Bring statistics, programming and storytelling together to answer real questions.',
    overview:
      'A project-oriented exploration of the data science workflow: framing a question, collecting and preparing data, analysing it, and communicating what it means.',
    objectives: [
      'Frame a question that data can answer',
      'Prepare and explore a dataset',
      'Apply basic statistical reasoning',
      'Present findings with honest visualisations',
    ],
    skills: ['Data preparation', 'Exploratory analysis', 'Statistics foundations', 'Visualisation', 'Analytical storytelling'],
    practice: 'Sessions follow a short case study, a guided analysis and an independent extension.',
    project: 'An end-to-end analysis of a chosen dataset, from question to conclusion.',
  },
  {
    id: 'project-based-learning',
    title: 'Project-Based Learning',
    summary: 'A mentored studio where learners plan, build and present a project from start to finish.',
    overview:
      'Learners work on a self-chosen problem with regular mentoring, milestone reviews and a final presentation. The focus is on process, iteration and clear thinking.',
    objectives: [
      'Scope a project realistically',
      'Plan and track milestones',
      'Seek and act on feedback',
      'Present work clearly to an audience',
    ],
    skills: ['Project planning', 'Independent learning', 'Documentation', 'Presentation', 'Collaboration'],
    practice: 'Studio-style sessions with short check-ins, peer review and one-to-one guidance.',
    project: 'A complete, presented project with documentation and a demonstration.',
  },
]

export type AcademicProgram = {
  id: string
  title: string
  summary: string
  description: string
  focus: string[]
}

export const academicPrograms: AcademicProgram[] = [
  {
    id: 'kcet',
    title: 'KCET Preparation',
    summary: 'Concept-led preparation for the Karnataka CET, built around understanding rather than shortcuts.',
    description:
      'Sessions strengthen core concepts, connect them to the style of questions the exam asks, and build a calm, systematic approach to revision and time management.',
    focus: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'neet',
    title: 'NEET Preparation',
    summary: 'A concept-first foundation for NEET, with careful attention to Physics, Chemistry and Biology.',
    description:
      'Each topic is revisited from first principles and supported by practice sets, error analysis and regular assessment conversations with mentors.',
    focus: ['Physics', 'Chemistry', 'Biology'],
  },
  {
    id: 'physics',
    title: 'Physics',
    summary: 'Physics taught as a way of thinking — from mechanics to modern physics.',
    description:
      'Derivations are constructed rather than memorised. Numerical problem-solving and conceptual questions are treated as two sides of the same subject.',
    focus: ['Mechanics', 'Electromagnetism', 'Optics', 'Modern physics'],
  },
  {
    id: 'mathematics',
    title: 'Mathematics',
    summary: 'Problem-solving depth across algebra, calculus, coordinate geometry and beyond.',
    description:
      'Learners practise structured problem solving, learn to recognise standard patterns and build confidence when facing unfamiliar questions.',
    focus: ['Algebra', 'Calculus', 'Coordinate geometry', 'Vectors and 3D'],
  },
  {
    id: 'science-foundation',
    title: 'Science Foundation Learning',
    summary: 'A strong base for middle-school learners in science and mathematics.',
    description:
      'Hands-on, inquiry-led sessions that build curiosity, clear fundamentals and the study habits needed for higher classes.',
    focus: ['Physics', 'Chemistry', 'Biology', 'Mathematics'],
  },
]

export const academicApproach = [
  {
    title: 'Conceptual understanding',
    text: 'Every topic begins with the idea behind it — built from first principles, demonstrated clearly and revisited until it feels obvious.',
  },
  {
    title: 'Practice and problem-solving',
    text: 'Structured problem sets move from familiar to unfamiliar, so learners develop judgement rather than pattern-matching.',
  },
  {
    title: 'Examination preparation',
    text: 'Question styles, timing and revision cycles are practised deliberately, reducing anxiety and improving decision-making in the exam hall.',
  },
  {
    title: 'Mentoring and feedback',
    text: 'Regular conversations about progress, errors and study habits keep learning personal and keep small gaps from growing.',
  },
]
