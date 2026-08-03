import { useState, useEffect } from "react";
import { 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Zap, 
  FileText, 
  Calendar as CalendarIcon,
  Sparkles
} from "lucide-react";
import { Subject } from "../types";
import { 
  IT_SYLLABUS_TOPICS, 
  ACCOUNTING_SYLLABUS_TOPICS, 
  IT_CHEATSHEET, 
  ACCOUNTING_CHEATSHEET,
  SyllabusTopic
} from "../data/studyMaterials";
import ExamCalendar from "./ExamCalendar";

interface StudyCentreProps {
  subject: Subject;
  onClose?: () => void;
}

export default function StudyCentre({ subject, onClose }: StudyCentreProps) {
  const isIT = subject === "IT";
  const topics = isIT ? IT_SYLLABUS_TOPICS : ACCOUNTING_SYLLABUS_TOPICS;
  const cheatsheets = isIT ? IT_CHEATSHEET : ACCOUNTING_CHEATSHEET;

  const [activeMode, setActiveMode] = useState<"syllabus" | "cheatsheet" | "calendar">("syllabus");
  const [activeTab, setActiveTab] = useState<"all" | "theory" | "practical">("all");
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0]?.id || "");
  const [revealAnswer, setRevealAnswer] = useState<boolean>(false);
  const [unlockedModules, setUnlockedModules] = useState<Record<string, number>>({});
  const [quizFeedback, setQuizFeedback] = useState<Record<string, string>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [confidenceState, setConfidenceState] = useState<Record<string, "weak" | "growing" | "ready">>(() => {
    const saved = localStorage.getItem(`matric_confidence_${subject}`);
    return saved ? JSON.parse(saved) : {};
  });

  const filteredTopics = topics.filter(
    (t) => activeTab === "all" || t.category === activeTab
  );

  const selectedTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  useEffect(() => {
    // Reset selection and answer reveal when subject or tab changes
    if (filteredTopics.length > 0) {
      setSelectedTopicId(filteredTopics[0].id);
    }
    setRevealAnswer(false);
  }, [subject, activeTab]);

  const updateConfidence = (topicId: string, level: "weak" | "growing" | "ready") => {
    const updated = { ...confidenceState, [topicId]: level };
    setConfidenceState(updated);
    localStorage.setItem(`matric_confidence_${subject}`, JSON.stringify(updated));
  };

  // Calculate readiness percentage
  const totalInSubject = topics.length;
  const readyCount = topics.filter((t) => confidenceState[t.id] === "ready").length;
  const growingCount = topics.filter((t) => confidenceState[t.id] === "growing").length;
  const readinessPercent = Math.round(((readyCount + growingCount * 0.5) / totalInSubject) * 100) || 0;

  return (
    <div className="bg-slate-50/95 border-2 border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-w-6xl w-full mx-auto my-6 animate-fade-in font-sans">
      
      {/* HEADER BAR */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl text-white ${isIT ? "bg-orange-500" : "bg-blue-600"}`}>
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                isIT ? "bg-orange-500/10 text-orange-700 border border-orange-200" : "bg-blue-500/10 text-blue-700 border border-blue-200"
              }`}>
                {subject} NSC Syllabus
              </span>
              <span className="text-[11px] text-slate-400 font-mono">Aligned to CAPS National Statement</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 font-display tracking-tight mt-1">
              Matric Exam Cram Study Centre
            </h2>
          </div>
        </div>

        {/* Action button */}
        {onClose && (
          <button
            onClick={onClose}
            className="self-start sm:self-auto py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold font-mono text-xs uppercase tracking-wider transition-all cursor-pointer text-center"
          >
            Close Study Centre
          </button>
        )}
      </div>

      {/* CORE NAVIGATION MODES */}
      <div className="bg-white border-b border-slate-200 px-6 py-2 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveMode("syllabus")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase font-mono tracking-wider cursor-pointer transition-all ${
            activeMode === "syllabus"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Award className="w-4 h-4" />
          Syllabus Core & Quiz
        </button>

        <button
          onClick={() => setActiveMode("cheatsheet")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase font-mono tracking-wider cursor-pointer transition-all ${
            activeMode === "cheatsheet"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          Comprehensive Notes & Cheatsheets
        </button>

        <button
          onClick={() => setActiveMode("calendar")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase font-mono tracking-wider cursor-pointer transition-all ${
            activeMode === "calendar"
              ? "bg-slate-900 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <CalendarIcon className="w-4 h-4" />
          Exam Planner & Calendar
        </button>
      </div>

      {/* RENDER ACTIVE MODE */}
      <div className="flex-1 p-6">
        
        {/* MODE 1: SYLLABUS CORE & QUIZZES */}
        {activeMode === "syllabus" && (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Left selector */}
            <div className="w-full md:w-80 bg-white border border-slate-200 rounded-2xl p-5 shrink-0">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">
                    Subject Readiness:
                  </span>
                  <span className={`text-xs font-black font-mono ${readinessPercent > 70 ? "text-green-600" : "text-yellow-600"}`}>
                    {readinessPercent}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${isIT ? "bg-orange-500" : "bg-blue-600"}`}
                    style={{ width: `${readinessPercent}%` }}
                  />
                </div>
              </div>

              {/* Filtering */}
              <div className="flex gap-1 bg-slate-100 p-1 rounded-lg mb-4 text-[10px] font-bold font-mono uppercase">
                {["all", "theory", "practical"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`flex-1 py-1 rounded-md text-center cursor-pointer transition-all ${
                      activeTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <span className="text-[9px] font-black text-slate-400 tracking-wider uppercase font-mono block mb-2">
                CAPS Modules
              </span>
              <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
                {filteredTopics.map((t) => {
                  const conf = confidenceState[t.id] || "weak";
                  const isSelected = selectedTopicId === t.id;

                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTopicId(t.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all text-xs flex items-start gap-2 cursor-pointer ${
                        isSelected
                          ? isIT
                            ? "bg-orange-50/60 border-orange-200 text-orange-950 font-bold"
                            : "bg-blue-50/60 border-blue-200 text-blue-950 font-bold"
                          : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                        conf === "ready" ? "bg-green-500" : conf === "growing" ? "bg-yellow-500" : "bg-slate-300"
                      }`} />
                      <div className="truncate flex-1">
                        <p className="truncate font-sans font-semibold">{t.title}</p>
                        <span className="text-[8px] font-mono font-black uppercase text-slate-400 tracking-wider">
                          {t.category}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right card details */}
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl p-6 h-[450px] md:h-[600px] overflow-y-auto flex flex-col">
              {selectedTopic ? (
                <div className="space-y-5 flex-1">
                  <div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest font-mono uppercase ${
                      selectedTopic.category === "theory" 
                        ? "bg-purple-100 text-purple-700 border border-purple-200" 
                        : "bg-cyan-100 text-cyan-700 border border-cyan-200"
                    }`}>
                      {selectedTopic.category} core
                    </span>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1.5 font-display">
                      {selectedTopic.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* CAPS Focus */}
                    {selectedTopic.capsFocus && (
                      <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl flex gap-3">
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">
                            Syllabus Requirement:
                          </h4>
                          <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                            {selectedTopic.capsFocus}
                          </p>
                        </div>
                      </div>
                    )}

                    {selectedTopic.modules ? (
                      <div className="space-y-6 mt-4">
                        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-4">
                          <h3 className="text-sm font-black uppercase tracking-widest text-slate-800 font-mono">Learning Roadmap</h3>
                        </div>
                        {getExtendedModules(selectedTopic.modules).map((mod, idx) => {
                          

  const currentUnlocked = unlockedModules[selectedTopic.id] || 0;
                          const isLocked = idx > currentUnlocked;
                          const isCompleted = idx < currentUnlocked;

                          return (
                            <div key={mod.id} className={`border rounded-xl overflow-hidden shadow-sm transition-all ${isLocked ? "border-slate-200 bg-slate-50 opacity-50 grayscale" : "border-slate-200 bg-white"}`}>
                              <div className={`px-4 py-3 flex items-center justify-between ${isLocked ? "bg-slate-300 text-slate-500" : isCompleted ? "bg-emerald-900 text-emerald-50" : "bg-slate-900 text-white"}`}>
                                <span className="font-mono text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
                                  {isLocked ? <ShieldCheck className="w-3.5 h-3.5" /> : isCompleted ? <CheckCircle className="w-3.5 h-3.5" /> : null}
                                  {mod.name}
                                </span>
                                <span className="opacity-70 text-xs font-mono">Step {idx + 1}</span>
                              </div>
                              
                              {!isLocked && (
                                <div className="p-5 space-y-4">
                                  <div>
                                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono mb-1">The Concept</h4>
                                    <p className="text-xs text-slate-700 leading-relaxed font-medium">{mod.concept}</p>
                                  </div>
                                  {mod.capsNote && (
                                    <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg">
                                      <h4 className="text-[9px] font-black text-blue-800 uppercase tracking-widest font-mono mb-1">CAPS Alignment Note</h4>
                                      <p className="text-xs text-blue-800 leading-relaxed">{mod.capsNote}</p>
                                    </div>
                                  )}
                                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg font-mono text-xs text-slate-800">
                                    <span className="block text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Interactive Example</span>
                                    {mod.interactiveExample}
                                  </div>
                                  
                                  {/* Quick Quiz */}
                                  <div className={`border-t pt-4 mt-2 ${isCompleted ? "border-emerald-100" : "border-slate-100"}`}>
                                    <h4 className={`text-[9px] font-black uppercase tracking-widest font-mono mb-2 flex items-center gap-1 ${isCompleted ? "text-emerald-600" : "text-indigo-500"}`}>
                                      <Zap className="w-3 h-3" /> Quick Quiz
                                    </h4>
                                    <p className="text-xs text-slate-800 font-bold mb-3">{mod.quizQuestion}</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                      {mod.quizOptions.map((opt, oIdx) => (
                                        <button 
                                          key={oIdx}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedOptions(prev => ({ ...prev, [mod.id]: opt }));
                                            if (opt === mod.quizAnswer) {
                                              if (idx === currentUnlocked) {
                                                setUnlockedModules(prev => ({
                                                  ...prev,
                                                  [selectedTopic.id]: idx + 1
                                                }));
                                              }
                                              setQuizFeedback(prev => ({ ...prev, [mod.id]: "Correct! You mastered this module." }));
                                            } else {
                                              setQuizFeedback(prev => ({ ...prev, [mod.id]: "Incorrect. Try again!" }));
                                            }
                                          }}
                                          className={`text-left px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                                            isCompleted && opt === mod.quizAnswer 
                                              ? "bg-emerald-50 border-emerald-300 text-emerald-800 ring-1 ring-emerald-300"
                                              : selectedOptions[mod.id] === opt
                                                ? "bg-slate-100 border-slate-400 text-slate-800 ring-1 ring-slate-400"
                                                : "border-slate-200 hover:bg-indigo-50 hover:border-indigo-200"
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      ))}
                                    </div>
                                    {quizFeedback[mod.id] && (
                                      <div className={`mt-3 text-[10px] font-bold px-3 py-2 rounded ${quizFeedback[mod.id].includes('Correct') ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                                        {quizFeedback[mod.id]}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <>
                        {/* Examiner's Trap */}
                        {selectedTopic.trap && (
                          <div className="bg-red-50/50 border border-red-100 p-4 rounded-xl flex gap-3">
                            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                            <div>
                              <h4 className="text-[10px] font-black text-red-800 uppercase tracking-widest font-mono">
                                Examiners' Favorite Trap:
                              </h4>
                              <p className="text-xs text-red-800 mt-1 leading-relaxed font-semibold">
                                {selectedTopic.trap}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Strategy Tip */}
                        {selectedTopic.tip && (
                          <div className="bg-amber-50/40 border border-amber-100 p-4 rounded-xl flex gap-3">
                            <Zap className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <div>
                              <h4 className="text-[10px] font-black text-amber-800 uppercase tracking-widest font-mono">
                                Bulletproof Exam Strategy:
                              </h4>
                              <p className="text-xs text-amber-800 mt-1 leading-relaxed font-semibold">
                                {selectedTopic.tip}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Question Quiz */}
                        {selectedTopic.examQuestion && (
                          <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <div className="bg-slate-900 text-white px-4 py-2 flex items-center justify-between font-mono text-[9px] font-black tracking-wider uppercase">
                              <span>🎯 Practice Matric Past Paper Question</span>
                              <span>Multi-Cognitive Level</span>
                            </div>
                            <div className="p-4 bg-slate-50/50">
                              <p className="text-slate-800 font-bold text-xs leading-relaxed">
                                {selectedTopic.examQuestion}
                              </p>

                              <div className="mt-4">
                                {revealAnswer ? (
                                  <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 animate-slide-up">
                                    <div className="flex items-center gap-1.5 text-emerald-800 font-mono text-[9px] font-black uppercase tracking-wider mb-1">
                                      <CheckCircle className="w-3.5 h-3.5" />
                                      Official Model Answer
                                    </div>
                                    <p className="text-xs text-emerald-800 font-mono whitespace-pre-wrap leading-relaxed">
                                      {selectedTopic.examAnswer}
                                    </p>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setRevealAnswer(true)}
                                    className="flex items-center gap-2 py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold font-mono text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                                  >
                                    Reveal Model Answer
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Confidence adjustor */}
                  <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono block mb-2">
                        YOUR EXAM COGNITIVE CONFIDENCE
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => updateConfidence(selectedTopic.id, "weak")}
                          className={`px-3 py-1.5 rounded-xl border text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer ${
                            (confidenceState[selectedTopic.id] || "weak") === "weak"
                              ? "bg-red-50 border-red-200 text-red-700 shadow-sm font-extrabold"
                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                          }`}
                        >
                          🔴 Need Help
                        </button>
                        <button
                          type="button"
                          onClick={() => updateConfidence(selectedTopic.id, "growing")}
                          className={`px-3 py-1.5 rounded-xl border text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer ${
                            confidenceState[selectedTopic.id] === "growing"
                              ? "bg-yellow-50 border-yellow-200 text-yellow-700 shadow-sm font-extrabold"
                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                          }`}
                        >
                          🟡 Reviewing
                        </button>
                        <button
                          type="button"
                          onClick={() => updateConfidence(selectedTopic.id, "ready")}
                          className={`px-3 py-1.5 rounded-xl border text-[10px] font-black font-mono uppercase tracking-wider transition-all cursor-pointer ${
                            confidenceState[selectedTopic.id] === "ready"
                              ? "bg-green-50 border-green-200 text-green-700 shadow-sm font-extrabold"
                              : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                          }`}
                        >
                          🟢 Matric Ready
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center flex-1 text-slate-400 py-12">
                  <HelpCircle className="w-12 h-12 mb-2 stroke-1" />
                  <p className="text-sm font-mono">Select a syllabus module to launch review.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODE 2: COMPREHENSIVE TEXTBOOK NOTES & CHEATSHEETS */}
        {activeMode === "cheatsheet" && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <h3 className="font-extrabold text-slate-800 font-display text-sm tracking-tight">
                  Syllabus Master Cheatsheets: {subject}
                </h3>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed max-w-3xl mb-6">
                Detailed capsule summaries of major IT processes (Delphi syntax structures, text files, SQL databases) and Accounting practices (depreciation methods, year-end adjustments, GAAP principles, cash flow statement outflows). Study these to make sure you have complete conceptual coverage.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cheatsheets.map((sheet, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:shadow-md transition-all bg-slate-50/30">
                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-900 text-sm tracking-tight border-b border-slate-100 pb-2 flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${isIT ? "bg-orange-500" : "bg-blue-600"}`} />
                        {sheet.title}
                      </h4>
                      <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                        {sheet.content}
                      </p>

                      <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4 leading-relaxed font-medium">
                        {sheet.bulletPoints.map((bp, bIndex) => (
                          <li key={bIndex}>{bp}</li>
                        ))}
                      </ul>
                    </div>

                    {sheet.codeBlock && (
                      <div className="mt-4">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono block mb-1">
                          {sheet.language === "pascal" ? "Delphi Pascal Snippet" : "Visual Formula Reference"}
                        </span>
                        <pre className="p-3.5 bg-slate-900 text-white rounded-xl text-[11px] font-mono leading-relaxed overflow-x-auto border border-slate-850 shadow-inner">
                          <code>{sheet.codeBlock}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: EXAM PLANNER & INTERACTIVE CALENDAR */}
        {activeMode === "calendar" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="font-extrabold text-slate-800 font-display text-sm tracking-tight flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-indigo-600" />
                Matric Final Exam Scheduler & Study Planner
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed max-w-3xl mt-1">
                Schedule trial exams, final national exams, and weekly progress assessments. Create customized study topics to tackle. Tracking your milestones prevents information overload and keeps your streak high!
              </p>
            </div>

            <ExamCalendar />
          </div>
        )}

      </div>
    </div>
  );
}
