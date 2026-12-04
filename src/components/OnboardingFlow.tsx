import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAREER_TRACKS, INTEREST_OPTIONS, STAGE_LABELS } from '../data/careerTracks';
import type { InterestId, SchoolBoard, StageLevel, StudentProfile } from '../types/pathproof';
import { TrackVisual } from './TrackVisual';

interface OnboardingFlowProps {
  profile: StudentProfile;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
  onComplete: (quizScore: number) => void;
  onNotify: (message: string) => void;
}

const BOARD_OPTIONS: { value: SchoolBoard; label: string }[] = [
  { value: 'SSC', label: 'SSC (State Board)' },
  { value: 'CBSE', label: 'CBSE' },
  { value: 'ICSE', label: 'ICSE' },
  { value: 'Intermediate / College', label: 'Intermediate / Junior College' },
];

const STAGE_OPTIONS: { value: StageLevel; label: string }[] = [
  { value: 'beginner', label: 'Beginner (Exploring career & courses)' },
  { value: 'developer', label: 'Developer / Skilled (Ready for internships)' },
  { value: 'advanced', label: 'Advanced (Want to build real projects)' },
];

export function OnboardingFlow({
  profile,
  onUpdateProfile,
  onComplete,
  onNotify,
}: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const selectedTrack = CAREER_TRACKS[profile.interest];

  const handleGoToQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = profile.name.trim();
    const numericAge = Number(profile.age);
    const numericScore = profile.score === '' ? 0 : Number(profile.score);

    if (!trimmedName) {
      onNotify('Please enter your name.');
      return;
    }
    if (!numericAge || numericAge < 10 || numericAge > 30) {
      onNotify('Please enter a valid age between 10 and 30.');
      return;
    }
    if (numericScore < 0 || numericScore > 100) {
      onNotify('Please enter a valid score percentage between 0 and 100.');
      return;
    }

    onUpdateProfile({
      name: trimmedName,
      age: numericAge,
      score: numericScore,
      dream: profile.dream.trim(),
    });
    setAnswers({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    selectedTrack.quiz.forEach((question, index) => {
      if (answers[index] === question.ans) {
        score += 1;
      }
    });
    onComplete(score);
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>Step {step} of 2</span>
          <span aria-hidden="true">·</span>
          <span>{step === 1 ? 'Student Profile Setup' : `${selectedTrack.label} Readiness Check`}</span>
        </div>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {step === 1
            ? 'Discover careers backed by real human proof'
            : 'Quick knowledge & interest check'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          {step === 1
            ? 'We personalize your course roadmap, mentor insights, and internship track using your school board, scores, interests, and goals.'
            : `Answer ${selectedTrack.quiz.length} quick questions in ${selectedTrack.label} so we can tailor your starting readiness.`}
        </p>
      </div>

      {step === 1 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <form
            onSubmit={handleGoToQuiz}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="inpName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="inpName"
                    type="text"
                    value={profile.name}
                    onChange={(e) => onUpdateProfile({ name: e.target.value })}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="inpAge" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Age
                  </label>
                  <input
                    id="inpAge"
                    type="number"
                    min={10}
                    max={30}
                    value={profile.age}
                    onChange={(e) =>
                      onUpdateProfile({
                        age: e.target.value === '' ? '' : parseInt(e.target.value, 10),
                      })
                    }
                    placeholder="e.g., 16"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm tabular-nums bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inpBoard" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    School Board / Background
                  </label>
                  <select
                    id="inpBoard"
                    value={profile.board}
                    onChange={(e) => onUpdateProfile({ board: e.target.value as SchoolBoard })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  >
                    {BOARD_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inpScore" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Recent Score / Percentage (%)
                  </label>
                  <input
                    id="inpScore"
                    type="number"
                    min={35}
                    max={100}
                    value={profile.score}
                    onChange={(e) =>
                      onUpdateProfile({
                        score: e.target.value === '' ? '' : parseInt(e.target.value, 10),
                      })
                    }
                    placeholder="e.g., 84"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm tabular-nums bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inpInterest" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Primary Area of Interest
                </label>
                <select
                  id="inpInterest"
                  value={profile.interest}
                  onChange={(e) =>
                    onUpdateProfile({ interest: e.target.value as InterestId, selectedCourseIdx: 0 })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  {INTEREST_OPTIONS.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="inpLevel" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Current Stage
                </label>
                <select
                  id="inpLevel"
                  value={profile.level}
                  onChange={(e) => onUpdateProfile({ level: e.target.value as StageLevel })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                >
                  {STAGE_OPTIONS.map((stage) => (
                    <option key={stage.value} value={stage.value}>
                      {stage.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="inpDream" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Dream or Long-Term Goal
                </label>
                <input
                  id="inpDream"
                  type="text"
                  value={profile.dream}
                  onChange={(e) => onUpdateProfile({ dream: e.target.value })}
                  placeholder="e.g., Build AI products / Play national cricket / Become a surgeon"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                />
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100">
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold rounded-xl transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Next: Knowledge Check Quiz</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <TrackVisual
                src={selectedTrack.imagePath}
                alt={selectedTrack.imageAlt}
                title={selectedTrack.label}
                subtitle={selectedTrack.tagline}
                className="aspect-[4/3] w-full"
              />

              <div className="mt-5">
                <h2 className="text-sm font-semibold text-slate-900">
                  Included in {selectedTrack.shortLabel}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {STAGE_LABELS[profile.level].tierTitle} · {selectedTrack.courses.length} course{' '}
                  {selectedTrack.courses.length === 1 ? 'path' : 'paths'} · {selectedTrack.experts.length}{' '}
                  human {selectedTrack.experts.length === 1 ? 'mentor' : 'mentors'} ·{' '}
                  {selectedTrack.internships.length} active{' '}
                  {selectedTrack.internships.length === 1 ? 'internship' : 'internships'}
                </p>

                <ul className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                  {selectedTrack.courses.map((course) => (
                    <li key={course.name} className="py-3">
                      <p className="text-sm font-medium text-slate-900">{course.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{course.eligibility}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
              Verified career trajectories from professionals who started in SSC, CBSE, and state-level programs.
            </div>
          </aside>
        </div>
      ) : (
        <form
          onSubmit={handleSubmitQuiz}
          className="max-w-3xl bg-white border border-slate-200 rounded-2xl p-5 sm:p-7"
        >
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 text-xs text-slate-500">
            <span>Field: {selectedTrack.label}</span>
            <span className="font-mono tabular-nums">
              {answeredCount}/{selectedTrack.quiz.length} answered
            </span>
          </div>

          <div className="space-y-6">
            {selectedTrack.quiz.map((question, qIndex) => (
              <fieldset key={question.q} className="pb-6 border-b border-slate-100 last:border-b-0 last:pb-0">
                <legend className="text-sm sm:text-base font-semibold text-slate-900 mb-3">
                  {qIndex + 1}. {question.q}
                </legend>
                <div className="space-y-2">
                  {question.options.map((option, optIndex) => {
                    const isSelected = answers[qIndex] === optIndex;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-3 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 font-medium'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`quiz_q_${qIndex}`}
                          value={optIndex}
                          checked={isSelected}
                          onChange={() => setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }))}
                          className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-600"
                        />
                        <span className="flex-1">{option}</span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-6 mt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="sm:w-40 min-h-[48px] px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[48px] px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>See My Career Roadmap</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
