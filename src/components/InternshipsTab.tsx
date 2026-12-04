import { useState } from 'react';
import { Check, ArrowUpRight, FolderGit2, Clock } from 'lucide-react';
import { CAREER_TRACKS, STAGE_LABELS } from '../data/careerTracks';
import type { StudentProfile } from '../types/pathproof';

interface InternshipsTabProps {
  profile: StudentProfile;
  onApplyInternship: (internshipId: string) => void;
  onSubmitProject: (title: string, skills: string) => void;
  onNotify: (message: string) => void;
}

type LevelFilter = 'all' | 'beginner' | 'developer';

export function InternshipsTab({
  profile,
  onApplyInternship,
  onSubmitProject,
  onNotify,
}: InternshipsTabProps) {
  const track = CAREER_TRACKS[profile.interest];
  const stageInfo = STAGE_LABELS[profile.level];

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [projTitle, setProjTitle] = useState('');
  const [projSkills, setProjSkills] = useState('');

  const filteredInternships = track.internships.filter((item) =>
    levelFilter === 'all' ? true : item.level === levelFilter,
  );

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = projTitle.trim();
    const trimmedSkills = projSkills.trim();
    if (!trimmedTitle) {
      onNotify('Please enter a project title.');
      return;
    }
    onSubmitProject(trimmedTitle, trimmedSkills || 'General track skills');
    setProjTitle('');
    setProjSkills('');
    onNotify('Project idea submitted for mentor & company review.');
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
        <div className="text-xs font-medium text-slate-500">
          {stageInfo.label} stage · {track.label}
        </div>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {stageInfo.tierTitle}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
          {stageInfo.tierDescription}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Company Internships
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Partner companies offer starter projects and internships directly inside PathProof.
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'beginner', label: 'Beginner' },
                  { id: 'developer', label: 'Developer' },
                ] as { id: LevelFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLevelFilter(tab.id)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    levelFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredInternships.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No {levelFilter} internships listed in {track.shortLabel} right now.
              </p>
              <button
                type="button"
                onClick={() => setLevelFilter('all')}
                className="mt-3 min-h-[44px] px-4 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl cursor-pointer whitespace-nowrap"
              >
                Show all internships
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredInternships.map((internship) => {
                const isApplied = profile.appliedInternships.includes(internship.id);
                return (
                  <div
                    key={internship.id}
                    className="py-4 first:pt-4 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-500">
                        {internship.company} · {internship.mode} ·{' '}
                        {internship.level === 'beginner' ? 'Beginner friendly' : 'Skilled track'}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-slate-900">
                        {internship.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {internship.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isApplied}
                      onClick={() => onApplyInternship(internship.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                        isApplied
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Applied</span>
                        </>
                      ) : (
                        <>
                          <span>Apply Now</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Build Real Projects With Us
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Already skilled or advanced? Submit your project idea to join a mentor-backed build track.
          </p>

          <form onSubmit={handleProjectSubmit} className="mt-4 space-y-3.5">
            <div>
              <label htmlFor="projTitle" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Project Title / Idea
              </label>
              <input
                id="projTitle"
                type="text"
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="e.g., Smart Attendance App or Fitness Tracker"
                className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
              />
            </div>

            <div>
              <label htmlFor="projSkills" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Skills You Have Built
              </label>
              <input
                id="projSkills"
                type="text"
                value={projSkills}
                onChange={(e) => setProjSkills(e.target.value)}
                placeholder="e.g., Python, React, IoT, Video Analysis"
                className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Submit for Mentor &amp; Company Review
            </button>
          </form>

          {profile.submittedProjects.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-3">
                <FolderGit2 className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>Your Submitted Projects</span>
              </div>
              <div className="space-y-2.5">
                {profile.submittedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 shrink-0">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>In Review</span>
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">Skills: {project.skills}</p>
                    <p className="mt-1 text-xs text-slate-400">Submitted {project.submittedAt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
