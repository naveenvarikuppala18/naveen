import { useEffect, useRef, useState } from 'react';
import { Briefcase, Compass, UserCheck, User } from 'lucide-react';
import { InternshipsTab } from './components/InternshipsTab';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ProfileTab } from './components/ProfileTab';
import { ProofsTab } from './components/ProofsTab';
import { RoadmapTab } from './components/RoadmapTab';
import type { ExpertMentor, MainTab, StudentProfile } from './types/pathproof';

const STORAGE_KEY = 'pathproof_profile_v1';

const DEFAULT_PROFILE: StudentProfile = {
  name: '',
  age: '',
  board: 'SSC',
  score: 82,
  interest: 'mpc',
  level: 'beginner',
  dream: '',
  quizScore: 0,
  quizCompleted: false,
  selectedCourseIdx: 0,
  checkedSkills: {},
  appliedInternships: [],
  submittedProjects: [],
  expertThreads: {},
};

function loadSavedProfile(): StudentProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      checkedSkills: parsed.checkedSkills ?? {},
      appliedInternships: Array.isArray(parsed.appliedInternships) ? parsed.appliedInternships : [],
      submittedProjects: Array.isArray(parsed.submittedProjects) ? parsed.submittedProjects : [],
      expertThreads: parsed.expertThreads ?? {},
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

const NAV_ITEMS: { id: MainTab; label: string; icon: typeof Compass }[] = [
  { id: 'Roadmap', label: 'Roadmap', icon: Compass },
  { id: 'Proofs', label: 'Proofs', icon: UserCheck },
  { id: 'Internships', label: 'Internships', icon: Briefcase },
  { id: 'Profile', label: 'Profile', icon: User },
];

function resolveMentorReply(expert: ExpertMentor, questionText: string, priorCount: number): string {
  if (priorCount === 0) {
    return expert.sampleReply;
  }
  const lowered = questionText.toLowerCase();
  const matched = expert.followUpReplies.find((item) =>
    item.keywords.some((kw) => lowered.includes(kw)),
  );
  if (matched) {
    return matched.reply;
  }
  return `Thanks for following up! Stay consistent each week, document what you build or practice, and keep reviewing your core fundamentals—feel free to share specific projects or exam targets anytime.`;
}

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(loadSavedProfile);
  const [activeTab, setActiveTab] = useState<MainTab>('Roadmap');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [profile]);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const handleUpdateProfile = (patch: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const handleCompleteOnboarding = (quizScore: number) => {
    setProfile((prev) => ({
      ...prev,
      quizScore,
      quizCompleted: true,
      selectedCourseIdx: 0,
    }));
    setActiveTab('Roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCourse = (index: number) => {
    setProfile((prev) => ({ ...prev, selectedCourseIdx: index }));
  };

  const handleToggleSkill = (skillKey: string) => {
    setProfile((prev) => ({
      ...prev,
      checkedSkills: {
        ...prev.checkedSkills,
        [skillKey]: !prev.checkedSkills[skillKey],
      },
    }));
  };

  const handleAskExpert = (expert: ExpertMentor, questionText: string) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setProfile((prev) => {
      const existingThread = prev.expertThreads[expert.id] || [];
      const replyText = resolveMentorReply(expert, questionText, existingThread.length);
      return {
        ...prev,
        expertThreads: {
          ...prev.expertThreads,
          [expert.id]: [
            ...existingThread,
            {
              id: `q_${Date.now()}`,
              sender: 'student',
              text: questionText,
              timestamp: now,
            },
            {
              id: `a_${Date.now() + 1}`,
              sender: 'mentor',
              text: replyText,
              timestamp: now,
            },
          ],
        },
      };
    });
    showToast(`Question sent to ${expert.name}.`);
  };

  const handleApplyInternship = (internshipId: string) => {
    setProfile((prev) => {
      if (prev.appliedInternships.includes(internshipId)) return prev;
      return {
        ...prev,
        appliedInternships: [...prev.appliedInternships, internshipId],
      };
    });
    showToast('Application submitted inside PathProof.');
  };

  const handleSubmitProject = (title: string, skills: string) => {
    const dateLabel = new Date().toLocaleDateString([], { month: 'short', day: 'numeric' });
    setProfile((prev) => ({
      ...prev,
      submittedProjects: [
        {
          id: `proj_${Date.now()}`,
          title,
          skills,
          submittedAt: dateLabel,
        },
        ...prev.submittedProjects,
      ],
    }));
  };

  const handleRetakeOnboarding = () => {
    setProfile((prev) => ({ ...prev, quizCompleted: false }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setActiveTab('Roadmap');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    showToast('Profile cleared. Ready to start fresh.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchTab = (tab: MainTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (profile.quizCompleted) {
                handleSwitchTab('Roadmap');
              }
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            PathProof
          </a>

          {profile.quizCompleted ? (
            <>
              <nav
                aria-label="Primary"
                className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSwitchTab(item.id)}
                      className={`py-1 transition-colors border-b-2 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-indigo-700 border-indigo-600 font-semibold'
                          : 'text-slate-600 border-transparent hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={handleRetakeOnboarding}
                  className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Edit Setup
                </button>
              </div>
            </>
          ) : null}
        </div>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-slate-900 text-white text-xs sm:text-sm font-medium rounded-xl shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      <main className={`flex-1 ${profile.quizCompleted ? 'pb-20 md:pb-12' : 'pb-12'}`}>
        {!profile.quizCompleted ? (
          <OnboardingFlow
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onComplete={handleCompleteOnboarding}
            onNotify={showToast}
          />
        ) : (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            {activeTab === 'Roadmap' && (
              <RoadmapTab
                profile={profile}
                onSelectCourse={handleSelectCourse}
                onToggleSkill={handleToggleSkill}
                onNavigateTab={handleSwitchTab}
              />
            )}
            {activeTab === 'Proofs' && (
              <ProofsTab profile={profile} onAskExpert={handleAskExpert} />
            )}
            {activeTab === 'Internships' && (
              <InternshipsTab
                profile={profile}
                onApplyInternship={handleApplyInternship}
                onSubmitProject={handleSubmitProject}
                onNotify={showToast}
              />
            )}
            {activeTab === 'Profile' && (
              <ProfileTab
                profile={profile}
                onRetakeOnboarding={handleRetakeOnboarding}
                onResetAll={handleResetAll}
              />
            )}
          </div>
        )}
      </main>

      {profile.quizCompleted && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-15 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 items-center"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-indigo-700 font-semibold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
