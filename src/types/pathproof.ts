export type InterestId = 'mpc' | 'technology' | 'medicine' | 'sports';

export type StageLevel = 'beginner' | 'developer' | 'advanced';

export type SchoolBoard =
  | 'SSC'
  | 'CBSE'
  | 'ICSE'
  | 'Intermediate / College';

export type MainTab = 'Roadmap' | 'Proofs' | 'Internships' | 'Profile';

export interface QuizQuestion {
  q: string;
  options: string[];
  ans: number;
}

export interface CourseOption {
  name: string;
  eligibility: string;
  future: string;
  skills: string[];
  milestones: string[];
}

export interface ExpertMentor {
  id: string;
  name: string;
  role: string;
  achievement: string;
  opinion: string;
  sampleReply: string;
  followUpReplies: {
    keywords: string[];
    reply: string;
  }[];
}

export interface InternshipItem {
  id: string;
  title: string;
  company: string;
  mode: string;
  level: 'beginner' | 'developer';
  summary: string;
}

export interface TrackData {
  id: InterestId;
  label: string;
  shortLabel: string;
  tagline: string;
  imagePath: string;
  imageAlt: string;
  quiz: QuizQuestion[];
  courses: CourseOption[];
  experts: ExpertMentor[];
  internships: InternshipItem[];
}

export interface SubmittedProject {
  id: string;
  title: string;
  skills: string;
  submittedAt: string;
}

export interface MentorMessage {
  id: string;
  sender: 'student' | 'mentor';
  text: string;
  timestamp: string;
}

export interface StudentProfile {
  name: string;
  age: number | '';
  board: SchoolBoard;
  score: number | '';
  interest: InterestId;
  level: StageLevel;
  dream: string;
  quizScore: number;
  quizCompleted: boolean;
  selectedCourseIdx: number;
  checkedSkills: Record<string, boolean>;
  appliedInternships: string[];
  submittedProjects: SubmittedProject[];
  expertThreads: Record<string, MentorMessage[]>;
}
