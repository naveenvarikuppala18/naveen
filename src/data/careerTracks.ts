import type { InterestId, StageLevel, TrackData } from '../types/pathproof';

export const STAGE_LABELS: Record<StageLevel, { label: string; tierTitle: string; tierDescription: string }> = {
  beginner: {
    label: 'Beginner',
    tierTitle: 'Explorer Tier',
    tierDescription: 'Start with guided beginner internships, foundational skills, and mentor check-ins.',
  },
  developer: {
    label: 'Developer / Skilled',
    tierTitle: 'Builder Tier',
    tierDescription: 'You have foundational momentum and are ready for hands-on company internships.',
  },
  advanced: {
    label: 'Advanced',
    tierTitle: 'Creator Tier',
    tierDescription: 'Pitch and build real-world projects backed by industry mentors and partner teams.',
  },
};

export const CAREER_TRACKS: Record<InterestId, TrackData> = {
  mpc: {
    id: 'mpc',
    label: 'MPC / Engineering',
    shortLabel: 'MPC & Engineering',
    tagline: 'Maths, Physics, Chemistry, Hardware & AI Systems',
    imagePath: '/src/assets/images/track_mpc_engineering_1796375482491.jpg',
    imageAlt: 'Engineering student testing an electric vehicle battery module with an oscilloscope',
    quiz: [
      {
        q: 'If an object moves with constant velocity, what is its acceleration?',
        options: ['Zero', 'Increasing', '9.8 m/s²'],
        ans: 0,
      },
      {
        q: 'What is the derivative of x²?',
        options: ['x', '2x', 'x³/3'],
        ans: 1,
      },
      {
        q: 'Which entrance exam is primary for IITs/NITs in India?',
        options: ['NEET', 'JEE', 'CLAT'],
        ans: 1,
      },
    ],
    courses: [
      {
        name: 'B.Tech in Computer Science & AI',
        eligibility: 'Strong Maths & Logical Reasoning (MPC)',
        future:
          'Leads to Software Engineer, AI/ML Engineer, and Product Architect roles. High demand across startups and global tech firms over the next 10+ years.',
        skills: ['Python / C++', 'Data Structures', 'Problem Solving', 'Git & Projects'],
        milestones: [
          'Master one core programming language and solve 50+ logic problems',
          'Build and publish 2 working mini-projects on GitHub',
          'Prepare foundational Calculus, Linear Algebra, and JEE-level problem sets',
        ],
      },
      {
        name: 'B.Tech in Electronics / Robotics (ECE)',
        eligibility: 'Strong Physics & Circuit Concepts (MPC)',
        future:
          "Opens careers in Semiconductor design, EVs (Electric Vehicles), IoT, and Robotics—one of India's fastest growing hardware sectors.",
        skills: ['Embedded C', 'Circuit Design', 'Microcontrollers (ESP32/Arduino)', 'MATLAB'],
        milestones: [
          'Simulate basic DC and logic circuits before moving to breadboards',
          'Build one sensor-driven microcontroller project with Arduino or ESP32',
          'Strengthen Electromagnetism and Modern Physics fundamentals',
        ],
      },
    ],
    experts: [
      {
        id: 'exp_mpc1',
        name: 'Karthik Reddy',
        role: 'Software Engineer @ FinTech · Ex-SSC & MPC Student',
        achievement:
          'Scored 88% in SSC, took MPC, built 3 open-source apps during college and landed a ₹14 LPA role.',
        opinion:
          'Marks open the door, but building real mini-projects from Year 1 is what actually gets you hired. Start coding early even if you are from a small town.',
        sampleReply:
          'Great question! Focus on mastering just one language like Python or Java first, and build 2 small real-world projects.',
        followUpReplies: [
          {
            keywords: ['jee', 'exam', 'college', 'rank', 'marks'],
            reply:
              'Keep your board and entrance concepts solid so you have good college options, while spending 3–4 hours a week building small programs so you stay ahead.',
          },
          {
            keywords: ['python', 'java', 'c++', 'language', 'start', 'coding'],
            reply:
              'Start with Python if you want faster project building, or C++ if you enjoy competitive programming and core memory concepts. Pick one and stick with it for 90 days.',
          },
        ],
      },
      {
        id: 'exp_mpc2',
        name: 'Ananya Verma',
        role: 'EV Hardware Engineer · Ex-CBSE Student',
        achievement:
          'Led her college Formula EV team and now designs battery management systems.',
        opinion:
          "MPC isn't only about Computer Science. Hardware, chips, and clean energy have huge opportunities with far less crowd.",
        sampleReply:
          'Start with basic Arduino kits and circuit simulations on Tinkercad—companies love practical hands-on proof.',
        followUpReplies: [
          {
            keywords: ['hardware', 'ev', 'robotics', 'arduino', 'kit'],
            reply:
              'You do not need an expensive lab at first. Free circuit simulators plus a basic microcontroller starter kit are enough to build and document real hardware demos.',
          },
        ],
      },
    ],
    internships: [
      {
        id: 'int1',
        title: 'Junior CAD & Simulation Intern',
        company: 'VoltDrive EV Labs',
        mode: 'Remote · 6 Weeks',
        level: 'beginner',
        summary: 'Assist mechanical & EV engineers in modeling battery enclosures and running basic thermal checks.',
      },
      {
        id: 'int2',
        title: 'Embedded Systems Trainee',
        company: 'ChipNest',
        mode: 'Hybrid · 8 Weeks',
        level: 'developer',
        summary: 'Write microcontroller firmware tests in Embedded C and validate sensor telemetry logs.',
      },
    ],
  },
  technology: {
    id: 'technology',
    label: 'Technology & Software',
    shortLabel: 'Tech & Software',
    tagline: 'Full-Stack Engineering, Product Design & Data Systems',
    imagePath: '/src/assets/images/track_tech_software_1796375483522.jpg',
    imageAlt: 'Software developers discussing system architecture diagrams at a sunlit desk',
    quiz: [
      {
        q: 'Which language is widely used for web page structure?',
        options: ['HTML', 'SQL', 'C'],
        ans: 0,
      },
      {
        q: 'What does a loop do?',
        options: ['Stores data', 'Repeats instructions', 'Deletes files'],
        ans: 1,
      },
      {
        q: 'Git is mainly used for?',
        options: ['Version control', 'Video editing', 'Gaming'],
        ans: 0,
      },
    ],
    courses: [
      {
        name: 'B.Sc / B.Tech in Software Development',
        eligibility: 'Logical thinking, basic Maths',
        future: 'Software, web and app developer roles with strong remote and startup demand.',
        skills: ['JavaScript', 'Python', 'Git', 'APIs'],
        milestones: [
          'Ship a responsive multi-page web project with clean HTML, CSS, and JavaScript',
          'Learn Git branching, pull requests, and REST API integration',
          'Deploy a full-stack application with persistent data',
        ],
      },
      {
        name: 'Data Science & Analytics',
        eligibility: 'Maths & Statistics interest',
        future: 'Analyst and ML roles across finance, healthcare, retail, and climate tech.',
        skills: ['Python', 'SQL', 'Statistics', 'Visualization'],
        milestones: [
          'Write SQL queries to clean and aggregate real public datasets',
          'Build clear exploratory charts using Python notebooks',
          'Present one end-to-end case study explaining insights in plain language',
        ],
      },
    ],
    experts: [
      {
        id: 'exp_t1',
        name: 'Sneha Rao',
        role: 'Full-Stack Developer · Self-taught',
        achievement: 'Built a portfolio of 5 apps in college and joined a product startup.',
        opinion: 'Ship small projects publicly. A GitHub profile speaks louder than a certificate.',
        sampleReply: 'Pick one stack, build one real app that solves an everyday problem, then iterate based on user feedback.',
        followUpReplies: [
          {
            keywords: ['portfolio', 'github', 'project', 'resume'],
            reply:
              'Quality beats quantity—3 clean, deployed projects with clear READMEs and screenshots will stand out far more than 10 unfinished clones.',
          },
        ],
      },
    ],
    internships: [
      {
        id: 'int3',
        title: 'Web Development Intern',
        company: 'PixelForge',
        mode: 'Remote · 6 Weeks',
        level: 'beginner',
        summary: 'Collaborate with product designers to build responsive UI components and test accessibility.',
      },
      {
        id: 'int4',
        title: 'Backend API Intern',
        company: 'CloudLeaf',
        mode: 'Remote · 8 Weeks',
        level: 'developer',
        summary: 'Design REST endpoints, write validation tests, and optimize database queries.',
      },
    ],
  },
  medicine: {
    id: 'medicine',
    label: 'Medicine & Healthcare',
    shortLabel: 'Medicine & Health',
    tagline: 'Clinical Care, Diagnostics, Allied Health & Life Sciences',
    imagePath: '/src/assets/images/track_medicine_healthcare_1796375483830.jpg',
    imageAlt: 'Medical resident studying anatomy charts and clinical notes in a hospital library',
    quiz: [
      {
        q: 'Which exam is the main entrance for MBBS in India?',
        options: ['JEE', 'NEET', 'CAT'],
        ans: 1,
      },
      {
        q: 'Which organ pumps blood?',
        options: ['Liver', 'Heart', 'Lungs'],
        ans: 1,
      },
      {
        q: 'Which subject group is typical for medicine?',
        options: ['BiPC', 'MPC', 'MEC'],
        ans: 0,
      },
    ],
    courses: [
      {
        name: 'MBBS',
        eligibility: 'BiPC with strong NEET score',
        future: 'Doctor, specialist, surgeon, or clinical researcher with lifelong societal demand.',
        skills: ['Biology', 'NEET prep', 'Empathy', 'Discipline'],
        milestones: [
          'Master NCERT Biology line-by-line with spaced repetition notes',
          'Practice timed Organic & Inorganic Chemistry problem sets weekly',
          'Track weekly mock-test accuracy and error logs',
        ],
      },
      {
        name: 'B.Sc Nursing / Allied Health',
        eligibility: 'BiPC',
        future: 'Hospital leadership, critical care, diagnostics, and global community health careers.',
        skills: ['Anatomy basics', 'Patient care', 'Communication'],
        milestones: [
          'Build strong foundations in Human Anatomy & Physiology',
          'Volunteer at local health camps to observe clinical teamwork',
          'Learn clear, compassionate patient communication skills',
        ],
      },
    ],
    experts: [
      {
        id: 'exp_m1',
        name: 'Dr. Imran Khan',
        role: 'Resident Doctor · Ex-SSC Student',
        achievement: 'Cleared NEET in his second attempt from a small town.',
        opinion: 'Consistency beats intensity. Revise a little every day instead of burning out before exams.',
        sampleReply: 'Build NCERT Biology strong first, then practice timed mock tests and review every single mistake.',
        followUpReplies: [
          {
            keywords: ['neet', 'ncert', 'score', 'attempt', 'physics'],
            reply:
              'Treat NCERT Biology as non-negotiable, and for Physics focus on formula clarity and daily 30-question timed drills.',
          },
        ],
      },
    ],
    internships: [
      {
        id: 'int5',
        title: 'Health Awareness Volunteer',
        company: 'CareBridge Clinics',
        mode: 'On-site · 4 Weeks',
        level: 'beginner',
        summary: 'Support community preventive health drives, patient intake guidance, and educational materials.',
      },
    ],
  },
  sports: {
    id: 'sports',
    label: 'Sports & Athletics',
    shortLabel: 'Sports & Athletics',
    tagline: 'Competitive Coaching, Sports Science & Performance Analytics',
    imagePath: '/src/assets/images/track_sports_athletics_1796375484938.jpg',
    imageAlt: 'Athlete and coach reviewing sprint timing analytics beside an outdoor track',
    quiz: [
      {
        q: 'What is key to avoiding sports injuries?',
        options: ['Skipping warm-up', 'Proper warm-up', 'Training only once a week'],
        ans: 1,
      },
      {
        q: 'Which builds endurance most?',
        options: ['Sprints only', 'Aerobic training', 'Rest only'],
        ans: 1,
      },
      {
        q: 'Which is a career beyond playing?',
        options: ['Sports analyst', 'Chef only', 'None'],
        ans: 0,
      },
    ],
    courses: [
      {
        name: 'B.P.Ed / Sports Science',
        eligibility: 'Active athlete or fitness interest',
        future: 'High-performance coach, strength trainer, sports scientist, or match analyst roles.',
        skills: ['Fitness training', 'Nutrition basics', 'Video analysis'],
        milestones: [
          'Maintain a structured weekly training, sleep, and recovery log',
          'Study biomechanics basics and injury-prevention warm-up protocols',
          'Analyze match footage to identify measurable performance patterns',
        ],
      },
    ],
    experts: [
      {
        id: 'exp_s1',
        name: 'Rohit Yadav',
        role: 'District Coach · Ex-State Player',
        achievement: 'Played state-level cricket and now coaches young athletes across academies.',
        opinion: 'Talent needs structure. Track your training, recovery, and technique consistently.',
        sampleReply: 'Keep a weekly training log and seek structured feedback from a certified coach early.',
        followUpReplies: [
          {
            keywords: ['injury', 'fitness', 'cricket', 'coach', 'trial'],
            reply:
              'Never skip mobility warm-ups or recovery days. Document your match stats and fitness benchmarks before attending district or state trials.',
          },
        ],
      },
    ],
    internships: [
      {
        id: 'int6',
        title: 'Sports Analytics Intern',
        company: 'FieldMetrics',
        mode: 'Remote · 6 Weeks',
        level: 'developer',
        summary: 'Tag match video clips, organize athlete sprint/workload spreadsheets, and summarize trends.',
      },
    ],
  },
};

export const INTEREST_OPTIONS: TrackData[] = [
  CAREER_TRACKS.mpc,
  CAREER_TRACKS.technology,
  CAREER_TRACKS.medicine,
  CAREER_TRACKS.sports,
];
