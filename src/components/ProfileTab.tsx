import { useState } from 'react';
import { RefreshCw, Trash2, Check } from 'lucide-react';
import { CAREER_TRACKS, STAGE_LABELS } from '../data/careerTracks';
import type { StudentProfile } from '../types/pathproof';

interface ProfileTabProps {
  profile: StudentProfile;
  onRetakeOnboarding: () => void;
  onResetAll: () => void;
}

export function ProfileTab({
  profile,
  onRetakeOnboarding,
  onResetAll,
}: ProfileTabProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const track = CAREER_TRACKS[profile.interest];
  const stageInfo = STAGE_LABELS[profile.level];
  const selectedCourse = track.courses[profile.selectedCourseIdx] ?? track.courses[0];

  const appliedInternshipObjects = track.internships.filter((item) =>
    profile.appliedInternships.includes(item.id),
  );

  const profileRows: { label: string; value: string; mono?: boolean }[] = [
    { label: 'Name', value: profile.name },
    { label: 'Age', value: String(profile.age), mono: true },
    { label: 'Board / Background', value: profile.board },
    { label: 'Recent Score', value: `${profile.score || 0}%`, mono: true },
    { label: 'Primary Track', value: track.label },
    { label: 'Selected Course', value: selectedCourse.name },
    { label: 'Current Stage', value: stageInfo.label },
    { label: 'Long-Term Goal', value: profile.dream || '—' },
    { label: 'Quiz Score', value: `${profile.quizScore} / ${track.quiz.length}`, mono: true },
    {
      label: 'Internships Applied',
      value: String(profile.appliedInternships.length),
      mono: true,
    },
    {
      label: 'Projects Submitted',
      value: String(profile.submittedProjects.length),
      mono: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Your Student Profile
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Saved locally in your browser so your progress stays intact.
            </p>
          </div>

          <button
            type="button"
            onClick={onRetakeOnboarding}
            className="min-h-[44px] px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Edit Interests / Retake Quiz</span>
          </button>
        </div>

        <dl className="divide-y divide-slate-100 mt-2">
          {profileRows.map((row) => (
            <div
              key={row.label}
              className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
            >
              <dt className="text-xs font-medium text-slate-500">{row.label}</dt>
              <dd
                className={`text-sm font-medium text-slate-900 ${
                  row.mono ? 'font-mono tabular-nums' : ''
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start Fresh</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-600">Clear all saved profile &amp; progress?</span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAll();
                }}
                className="min-h-[36px] px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer whitespace-nowrap"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      <aside className="lg:col-span-5 space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">Applied Internships</h2>
          {appliedInternshipObjects.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              You have not applied to any internships yet. Explore the Internships tab to apply.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {appliedInternshipObjects.map((item) => (
                <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">
                      {item.company} · {item.mode}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Applied</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">Submitted Project Ideas</h2>
          {profile.submittedProjects.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">
              No project ideas submitted yet. Share an idea under Internships to get mentor review.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {profile.submittedProjects.map((project) => (
                <li key={project.id} className="py-3">
                  <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {project.skills} · {project.submittedAt}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </aside>
    </div>
  );
}
