import { Check, CheckSquare, Square, ArrowRight } from 'lucide-react';
import { CAREER_TRACKS, STAGE_LABELS } from '../data/careerTracks';
import type { MainTab, StudentProfile } from '../types/pathproof';
import { TrackVisual } from './TrackVisual';

interface RoadmapTabProps {
  profile: StudentProfile;
  onSelectCourse: (index: number) => void;
  onToggleSkill: (skillKey: string) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export function RoadmapTab({
  profile,
  onSelectCourse,
  onToggleSkill,
  onNavigateTab,
}: RoadmapTabProps) {
  const track = CAREER_TRACKS[profile.interest];
  const selectedCourse = track.courses[profile.selectedCourseIdx] ?? track.courses[0];
  const stageInfo = STAGE_LABELS[profile.level];

  const completedSkillCount = selectedCourse.skills.filter(
    (skill) => profile.checkedSkills[`${track.id}:${selectedCourse.name}:${skill}`],
  ).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
              <span>{track.label}</span>
              <span aria-hidden="true">·</span>
              <span>Age {profile.age}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.board}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{profile.score || 0}% score</span>
              <span aria-hidden="true">·</span>
              <span>{stageInfo.label}</span>
            </div>

            <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Recommended path for {profile.name}
            </h1>

            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Based on your {profile.board} background,{' '}
              <span className="font-mono tabular-nums font-medium text-slate-900">
                {profile.score || 0}%
              </span>{' '}
              academic score, and quiz readiness of{' '}
              <span className="font-mono tabular-nums font-medium text-slate-900">
                {profile.quizScore}/{track.quiz.length}
              </span>
              , we mapped out your strongest {track.label} courses and skill milestones.
            </p>

            {profile.dream && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500">Your stated goal</p>
                <p className="mt-1 text-sm font-medium text-slate-900">“{profile.dream}”</p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              Want real human validation before committing?
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('Proofs')}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Read Mentor Proofs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        <div className="lg:col-span-5">
          <TrackVisual
            src={track.imagePath}
            alt={track.imageAlt}
            title={track.shortLabel}
            subtitle={track.tagline}
            className="aspect-[4/3] lg:h-full w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">Choose Your Course</h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Select a course below to inspect its long-term career scope and skill plan.
          </p>

          <div className="mt-4 space-y-3">
            {track.courses.map((course, index) => {
              const isSelected = index === profile.selectedCourseIdx;
              return (
                <button
                  key={course.name}
                  type="button"
                  onClick={() => onSelectCourse(index)}
                  className={`w-full text-left min-h-[44px] p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{course.name}</p>
                      <p className="mt-1 text-xs text-slate-600">
                        Eligibility: {course.eligibility}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Selected</span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold text-indigo-700">Selected Course Scope</p>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-slate-900">
              {selectedCourse.name}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              {selectedCourse.future}
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Skills You Need to Improve</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Check off skills you have already started practicing.
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums font-medium text-slate-700 shrink-0">
                {completedSkillCount}/{selectedCourse.skills.length} ready
              </span>
            </div>

            <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
              {selectedCourse.skills.map((skill) => {
                const skillKey = `${track.id}:${selectedCourse.name}:${skill}`;
                const checked = Boolean(profile.checkedSkills[skillKey]);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onToggleSkill(skillKey)}
                    className="w-full min-h-[44px] py-2.5 px-1 flex items-center justify-between gap-3 text-left hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm text-slate-800">
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                      <span className={checked ? 'font-medium text-slate-900' : ''}>{skill}</span>
                    </span>
                    <span className="text-xs text-slate-500 shrink-0">
                      {checked ? 'In progress' : 'To learn'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Recommended Next Steps</h3>
            <ol className="mt-3 space-y-2.5">
              {selectedCourse.milestones.map((milestone, index) => (
                <li key={milestone} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="font-mono tabular-nums text-xs font-semibold text-indigo-700 mt-0.5 shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{milestone}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}
