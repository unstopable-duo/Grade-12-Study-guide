import { BookOpen, Terminal, Shield, Award, Flame, Calculator, TrendingUp, DollarSign, GraduationCap, ChevronRight } from "lucide-react";
import { THEORY_TOPICS, DELPHI_TOPICS, ACCOUNTING_THEORY_TOPICS, ACCOUNTING_PRACTICAL_TOPICS, getRank, Subject, GameMode } from "../types";

interface OnboardingProps {
  score: number;
  streak: number;
  activeSubject: Subject;
  onChangeSubject: (subject: Subject) => void;
  onSelectMode: (mode: GameMode) => void;
}

export default function Onboarding({
  score,
  streak,
  activeSubject,
  onChangeSubject,
  onSelectMode,
}: OnboardingProps) {
  const currentRank = getRank(score);
  const isAccounting = activeSubject === "ACCOUNTING";

  const theoryTopics = isAccounting ? ACCOUNTING_THEORY_TOPICS : THEORY_TOPICS;
  const practicalTopics = isAccounting ? ACCOUNTING_PRACTICAL_TOPICS : DELPHI_TOPICS;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      {/* Welcome Banner */}
      <div className="text-center mb-8 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4 font-display">
          Master the Syllabus. <br />
          <span className="text-slate-400 italic font-medium">Without the Boredom.</span>
        </h1>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Welcome, traveler. I am your dual-mode interactive mentor. Whether you seek to explain complex grade 12 CAPS theory or audit/debug practical challenges, choose your subject and enter the arena.
        </p>
      </div>

      {/* SUBJECT SWITCHER TAB */}
      <div className="flex bg-slate-200/50 p-1.5 rounded-2xl border border-slate-200 mb-12 shadow-sm w-full max-w-md">
        <button
          onClick={() => onChangeSubject("IT")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
            !isAccounting
              ? "bg-slate-950 text-white shadow-md"
              : "bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"
          }`}
        >
          <Terminal className="w-4 h-4" />
          IT (Delphi)
        </button>
        <button
          onClick={() => onChangeSubject("ACCOUNTING")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
            isAccounting
              ? "bg-slate-950 text-white shadow-md"
              : "bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"
          }`}
        >
          <Calculator className="w-4 h-4" />
          Accounting
        </button>
      </div>

      {/* MATRIC EXAM STUDY CENTRE BANNER */}
      <div className="w-full max-w-5xl mb-10 bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute left-12 bottom-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl -z-10" />
        
        <div className="flex items-start gap-4 flex-1">
          <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-2xl shrink-0 mt-1">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black tracking-widest rounded-full uppercase font-mono">
                MATRIC FOCUS
              </span>
              <span className="text-slate-400 font-mono text-xs">CAPS National Curriculum Statement</span>
            </div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white mt-2 font-display">
              Interactive Exam Cram & Examiner Traps
            </h2>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-2xl leading-relaxed">
              Ace your final NSC exams. Review common examiner trick questions, study bulletproof subject cheatsheets, and self-assess your matric readiness on core syllabus modules.
            </p>
          </div>
        </div>

        <button
          onClick={() => onSelectMode("STUDY_CENTRE")}
          className="px-6 py-4 bg-white hover:bg-slate-100 text-slate-950 font-black font-mono text-xs uppercase tracking-widest rounded-2xl transition-all shadow-md hover:shadow-lg flex items-center gap-2 shrink-0 cursor-pointer text-center justify-center border border-slate-200"
        >
          Open Study Centre
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Selection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-5xl mb-12">
        {/* FEYNMAN ARENA */}
        <div
          id="feynman-card"
          className="group relative bg-white border-2 border-slate-200 rounded-2xl hover:border-orange-500/40 transition-all duration-300 card-shadow flex flex-col justify-between pt-6"
        >
          {/* Floating label */}
          <div className="absolute top-0 left-0 bg-orange-500 text-white px-4 py-1.5 font-black text-[10px] rounded-br-xl rounded-tl-xl shadow-md font-mono tracking-wider">
            MODE 01
          </div>

          <div className="p-6 md:p-8 flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl border border-orange-100">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-900 font-display">Socratic Tutor</h2>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-black tracking-wide rounded font-mono uppercase">
                    THEORY
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-400">Master concepts via micro-puzzles</span>
              </div>
            </div>

            <p className="text-slate-600 text-sm mb-6 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              Learn by doing. Master complex {isAccounting ? "Accounting" : "IT"} concepts through bite-sized, interactive puzzles and Socratic feedback. No memorization, just <strong className="text-orange-600 font-bold">first-principles understanding</strong>.
            </p>

            <div className="space-y-3 mb-6 flex-1">
              <h3 className="text-xs font-bold text-orange-600/80 font-mono tracking-wider uppercase">
                LESSON TOPICS:
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {theoryTopics.slice(0, 5).map((topic) => (
                  <div
                    key={topic.id}
                    className="flex items-center gap-2.5 text-xs text-slate-700 bg-slate-50/55 p-2.5 rounded-xl border border-slate-100"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-800">{topic.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="p-6 md:p-8 bg-slate-50/80 border-t border-slate-100 rounded-b-xl">
            <button
              id="enter-tutor-btn"
              onClick={() => onSelectMode("FEYNMAN")}
              className="w-full py-4 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold tracking-widest transition-all shadow-md hover:shadow-lg cursor-pointer text-center text-xs uppercase flex items-center justify-center gap-2 font-mono"
            >
              <span className="bg-orange-500 text-white font-mono text-[10px] px-2 py-0.5 rounded mr-1">Press 1</span>
              START SOCRATIC TUTOR
            </button>
          </div>
        </div>

        {/* PRACTICAL / CODE TOURNAMENT */}
        <div
          id="code-tournament-card"
          className="group relative bg-white border-2 border-slate-200 rounded-2xl hover:border-blue-500/40 transition-all duration-300 card-shadow flex flex-col justify-between pt-6"
        >
          {/* Floating label */}
          <div className="absolute top-0 left-0 bg-blue-600 text-white px-4 py-1.5 font-black text-[10px] rounded-br-xl rounded-tl-xl shadow-md font-mono tracking-wider">
            MODE 02
          </div>

          <div className="p-6 md:p-8 flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
                {isAccounting ? (
                  <TrendingUp className="w-6 h-6" />
                ) : (
                  <Terminal className="w-6 h-6" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-900 font-display">
                    {isAccounting ? "Audit the Books" : "Code Tournament"}
                  </h2>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-black tracking-wide rounded font-mono uppercase">
                    PRACTICAL
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-400">
                  {isAccounting ? "Solve audit puzzles" : "Defeat Syntax-Bot & claim bounties"}
                </span>
              </div>
            </div>

            <p className="text-slate-600 text-sm mb-6 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
              {isAccounting ? (
                <span>
                  Confront <strong className="text-slate-900 font-semibold">"Audit-Bot"</strong>. It presents buggy financial statements (Trial Balances, Income Statements, or Cash Flow leaks). Identify the errors and claim bounties!
                </span>
              ) : (
                <span>
                  Confront <strong className="text-slate-900 font-semibold">"Syntax-Bot"</strong>, an automated code compiler. It deploys buggy Delphi scripts. Fix the compilation stream and secure point bounties!
                </span>
              )}
            </p>

            <div className="space-y-3 mb-6 flex-1">
              <h3 className="text-xs font-bold text-blue-600/80 font-mono tracking-wider uppercase">
                {isAccounting ? "AUDITING PUZZLES:" : "CORE DELPHI WORKFLOWS:"}
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {practicalTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="flex items-center gap-2.5 text-xs text-slate-700 bg-slate-50/55 p-2.5 rounded-xl border border-slate-100"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-800">{topic.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-400 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2 text-blue-600 font-mono text-[10px]">
                <span className="font-bold">⚙️ AUDIT SPECS:</span>
                <span className="bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded text-blue-500">
                  {isAccounting ? "Grade 12 CAPS standards (GAAP/IFRS)" : "Delphi Pascal standard :=, 1-indexed strings"}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-slate-50/80 border-t border-slate-100 rounded-b-xl">
            <button
              id="enter-tournament-btn"
              onClick={() => onSelectMode("CODE_TOURNAMENT")}
              className="w-full py-4 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold tracking-widest transition-all shadow-md hover:shadow-lg cursor-pointer text-center text-xs uppercase flex items-center justify-center gap-2 font-mono"
            >
              <span className="bg-blue-600 text-white font-mono text-[10px] px-2 py-0.5 rounded mr-1">Press 2</span>
              {isAccounting ? "Start Auditing" : "Start Tournament"}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Player Card */}
      <div className="w-full max-w-xl bg-white border-2 border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-indigo-55px/10 bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm">
            <Shield className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">ACTIVE STUDENT STATUS</h4>
            <div className="text-base font-bold text-slate-800 mt-0.5 flex items-center gap-1.5">
              <span className="font-display font-bold text-slate-850">{currentRank}</span>
              <span className="text-slate-350">•</span>
              <span className="text-xs text-indigo-600 font-mono font-bold">{score} Total XP</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-150">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="text-xs font-bold text-slate-700 font-mono">Streak: 🔥 {streak}</span>
        </div>
      </div>
    </div>
  );
}
