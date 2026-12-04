import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { CAREER_TRACKS } from '../data/careerTracks';
import type { ExpertMentor, StudentProfile } from '../types/pathproof';

interface ProofsTabProps {
  profile: StudentProfile;
  onAskExpert: (expert: ExpertMentor, questionText: string) => void;
}

export function ProofsTab({ profile, onAskExpert }: ProofsTabProps) {
  const track = CAREER_TRACKS[profile.interest];
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent, expert: ExpertMentor) => {
    e.preventDefault();
    const text = (drafts[expert.id] || '').trim();
    if (!text) return;
    onAskExpert(expert, text);
    setDrafts((prev) => ({ ...prev, [expert.id]: '' }));
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
        <div className="text-xs font-medium text-slate-500">
          {track.label} · {track.experts.length} verified{' '}
          {track.experts.length === 1 ? 'mentor' : 'mentors'}
        </div>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Real Proof &amp; Human Mentors
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Do not rely only on generic advice. Read real journeys from professionals who studied
          the exact courses you are considering—and ask them your questions directly below.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {track.experts.map((expert) => {
          const thread = profile.expertThreads[expert.id] || [];
          const initials = expert.name
            .split(' ')
            .filter((part) => !part.endsWith('.'))
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

          return (
            <article
              key={expert.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-slate-900 truncate">{expert.name}</h2>
                    <p className="text-xs sm:text-sm text-slate-500 truncate">{expert.role}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-slate-500">Verified outcome</p>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {expert.achievement}
                  </p>
                </div>

                <blockquote className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 leading-relaxed">
                  “{expert.opinion}”
                </blockquote>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-3">
                  <MessageSquare className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                  <span>Direct Mentor Q&amp;A</span>
                </div>

                {thread.length > 0 && (
                  <div className="space-y-2.5 mb-4">
                    {thread.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-3 rounded-xl text-sm leading-relaxed ${
                          msg.sender === 'student'
                            ? 'bg-indigo-50/70 text-slate-900 border border-indigo-100'
                            : 'bg-slate-50 text-slate-800 border border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 mb-1">
                          <span>{msg.sender === 'student' ? profile.name : expert.name}</span>
                          <span className="font-normal text-slate-400">{msg.timestamp}</span>
                        </div>
                        <p>{msg.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={(e) => handleSubmit(e, expert)} className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor={`ask_${expert.id}`} className="sr-only">
                    Ask {expert.name} a question
                  </label>
                  <input
                    id={`ask_${expert.id}`}
                    type="text"
                    value={drafts[expert.id] || ''}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [expert.id]: e.target.value }))
                    }
                    placeholder={
                      thread.length > 0 ? 'Ask a follow-up question…' : 'Ask your doubt…'
                    }
                    className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ask Mentor</span>
                  </button>
                </form>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
