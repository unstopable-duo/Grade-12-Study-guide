import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Terminal, RefreshCw, Send, HelpCircle, ShieldAlert, Cpu, CheckCircle, AlertCircle, Play, GraduationCap } from "lucide-react";
import { DELPHI_TOPICS, ACCOUNTING_PRACTICAL_TOPICS, CodeTask, VerificationResult, Subject, Difficulty } from "../types";
import { motion, AnimatePresence } from "motion/react";
import StudyCentre from "./StudyCentre";

interface CodeTournamentProps {
  score: number;
  streak: number;
  subject: Subject;
  difficulty: Difficulty;
  onUpdateScoreboard: (points: number, incrementStreak: boolean) => void;
}

export default function CodeTournament({
  score,
  streak,
  subject,
  difficulty,
  onUpdateScoreboard,
}: CodeTournamentProps) {
  const topics = subject === "ACCOUNTING" ? ACCOUNTING_PRACTICAL_TOPICS : DELPHI_TOPICS;
  const isAccounting = subject === "ACCOUNTING";

  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [currentTask, setCurrentTask] = useState<CodeTask | null>(null);
  const [userCode, setUserCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [botDialogue, setBotDialogue] = useState(
    isAccounting
      ? "Select an accounting topic to get started."
      : "Select a Delphi topic to get started."
  );
  const [verificationFeedback, setVerificationFeedback] = useState<VerificationResult | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showStudyCentre, setShowStudyCentre] = useState(false);
  const [activeHintIndex, setActiveHintIndex] = useState<number>(-1); // -1: no hints, 0: hint 1, 1: hint 2
  const [adjustedPoints, setAdjustedPoints] = useState(40);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const currentTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  // Add line helper to logs
  const logToConsole = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setConsoleLogs((prev) => [`[${timestamp}] ${msg}`, ...prev].slice(0, 10));
  };

  // Sync selectedTopicId and reset dialog on subject change
  useEffect(() => {
    const activeTopics = subject === "ACCOUNTING" ? ACCOUNTING_PRACTICAL_TOPICS : DELPHI_TOPICS;
    setSelectedTopicId(activeTopics[0].id);
    setBotDialogue(
      subject === "ACCOUNTING"
        ? "Select an accounting topic to get started."
        : "Select a Delphi topic to get started."
    );
  }, [subject]);

  // Generate task
  
  const scrambleNumbers = (text: string, level: number) => {
    if (level === 0) return text;
    const rng = (seed: number) => {
      let x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return text.replace(/\b\d+\b/g, (match) => {
      const num = parseInt(match, 10);
      if (num < 10 || num === 15 || num === 115) return match; // don't scramble small numbers or VAT
      const variation = Math.floor(rng(level + num) * 5) + 1;
      return (num + Math.floor(variation * (num * 0.1))).toString(); // Add 10% variations roughly
    });
  };

  const generateTask = async (overrideTopicId?: string) => {
    // If it's a DOM Event (like onClick), it might pass an Event object instead of a string.
    const targetTopicId = typeof overrideTopicId === 'string' ? overrideTopicId : selectedTopicId;
    const targetTopic = topics.find((t) => t.id === targetTopicId) || topics[0];

    setIsLoading(true);
    setVerificationFeedback(null);
    setErrorText(null);
    setActiveHintIndex(-1);
    
    if (isAccounting) {
      logToConsole(`Loading accounting practice for: ${targetTopic.name}...`);
    } else {
      logToConsole(`Loading challenge for ${targetTopic.name}...`);
    }

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 600));

      const baseTask = targetTopic.tasks?.[currentLevelIndex % (targetTopic.tasks?.length || 1)] || {
        goal: `Fix the issue with ${targetTopic.name}`,
        bounty: 40,
        code: "// Error: Task not found",
        bugsExplanation: ["N/A"],
        hints: ["No hints available."]
      };
      
      const data = {
        ...baseTask,
        code: scrambleNumbers(baseTask.code || "", currentLevelIndex),
        goal: currentLevelIndex > 0 ? baseTask.goal + ` (Level ${currentLevelIndex + 1})` : baseTask.goal
      };

      setCurrentTask(data);
      setUserCode(isAccounting ? "" : (data.code || ""));
      setAdjustedPoints(data.points || 40);
      setBotDialogue(
        isAccounting
          ? `Challenge loaded: "${targetTopic.name}". Find the accounting error to earn points!`
          : `Challenge loaded: "${targetTopic.name}". Find and fix the bugs to earn points!`
      );
      
      setConsoleLogs([]);
      logToConsole(
        isAccounting
          ? "Accounting challenge loaded."
          : "Code loaded."
      );
      logToConsole(`Topic stream: ${currentTopic.name}`);
      logToConsole(`Base Points: ${data.points} pts`);
    } catch (err: any) {
      setErrorText(
        err.message ||
          (isAccounting
            ? "Failed to load check."
            : "Failed to establish a network link with Coding Tutor.")
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger task load on topic select if none loaded
  useEffect(() => {
    setCurrentLevelIndex(0);
  }, [selectedTopicId, subject]);

  useEffect(() => {
    generateTask();
  }, [selectedTopicId, subject, currentLevelIndex]);


  // Handle subtle hints
  const handleRevealHint = () => {
    if (!currentTask || activeHintIndex >= 1) return;

    const nextIndex = activeHintIndex + 1;
    setActiveHintIndex(nextIndex);
    
    // Strategy: each hint revealed deducts 5 points from bounty
    const newBounty = Math.max(15, adjustedPoints - 5);
    setAdjustedPoints(newBounty);

    const revealedHint = currentTask.hints[nextIndex];
    setBotDialogue(`[DECRYPTED WARNING]: ${revealedHint}`);
    logToConsole(`Hint #${nextIndex + 1} revealed. Points reduced to ${newBounty} pts.`);
  };

  // Submit code to Coding Tutor
  const handleSubmit = async () => {
    if (!currentTask || isVerifying || (verificationFeedback && verificationFeedback.success)) return;

    setIsVerifying(true);
    setErrorText(null);
    logToConsole(
      isAccounting
        ? "Checking your answer..."
        : "Initiating syntax semantic validation..."
    );

    try {
      const response = await fetch("/api/syntax-bot/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          originalBuggyCode: currentTask.code,
          userSubmission: userCode,
          bugsExplanation: currentTask.bugsExplanation,
          goal: currentTask.goal,
          subject: subject,
          difficulty: difficulty,
        }),
      });

      if (!response.ok) {
        throw new Error(
          isAccounting
            ? "Ledger auditor check timed out. Try again."
            : "Semantic compiler check timed out. Try again."
        );
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const result: VerificationResult = {
        success: data.success || false,
        reply: data.reply || "Diagnostic analysis incomplete.",
        pointsAwarded: data.success ? adjustedPoints : 0,
      };

      setVerificationFeedback(result);
      setBotDialogue(result.reply);

      if (result.success) {
        logToConsole(
          isAccounting
            ? "Success: Your answer is correct!"
            : "COMPILE SUCCESS: Object Pascal binaries compiled with 0 errors!"
        );
        logToConsole(`POINTS EARNED: +${adjustedPoints} pts secured!`);
        onUpdateScoreboard(adjustedPoints, true); // Award adjusted bounty and increment streak
      } else {
        logToConsole(
          isAccounting
            ? "Error: The answer is incorrect. Keep trying!"
            : "COMPILE ERROR: Compilation failed. Semantic errors remaining."
        );
        // Deduct/reset streak on compile failure
        onUpdateScoreboard(0, false);
      }
    } catch (err: any) {
      setErrorText(err.message || "Compiler network failure.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Reset user's code to original buggy code
  const handleResetCode = () => {
    if (!currentTask) return;
    setUserCode(isAccounting ? "" : currentTask.code);
    setVerificationFeedback(null);
    setBotDialogue("Workspace reset. Try again.");
    logToConsole("IDE workspace buffer re-synchronized.");
  };

  // Advance to next topic
  const handleNextTopic = () => {
    const totalLevels = 100; // Generate up to 100 levels
    if (currentLevelIndex < totalLevels - 1) {
        setCurrentLevelIndex(prev => prev + 1);
    } else {
        const currentIndex = topics.findIndex((t) => t.id === selectedTopicId);
        const nextIndex = (currentIndex + 1) % topics.length;
        const nextTopic = topics[nextIndex];
        
        setSelectedTopicId(nextTopic.id);
        setCurrentLevelIndex(0);
        // generateTask will be triggered by useEffect
    }
  };

  // Helper to split lines and render with numbers
  const linesOfCode = userCode.split("\n");

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* TOP ROW CONTROL STRIP */}
      <div className="lg:col-span-12 bg-white border-2 border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 card-shadow z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-xl border border-blue-100 text-blue-600">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm font-display">
              {isAccounting ? "Practice Questions" : "Practice Questions"}
            </h3>
            <p className="text-[11px] text-slate-500 font-mono">
              {isAccounting ? "Select a topic to practice" : "Select a topic to practice"}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <button
            onClick={() => setShowStudyCentre(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-mono font-bold rounded-xl border border-indigo-200 transition-colors cursor-pointer shrink-0"
          >
            <GraduationCap className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            📖 Study Notes
          </button>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              id="delphi-topic-select"
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              disabled={isLoading || isVerifying}
              className="flex-1 md:w-64 bg-slate-50 text-slate-850 border-2 border-slate-200 px-3 py-2 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-blue-500/25 cursor-pointer disabled:opacity-50 font-bold"
            >
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.name}
                </option>
              ))}
            </select>
            <button
              onClick={generateTask}
              disabled={isLoading || isVerifying}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-bold rounded-xl border border-slate-200 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              {isAccounting ? "Load Challenge" : "Load Challenge"}
            </button>
          </div>
        </div>
      </div>

      {/* LEFT COLUMN: THE DELPHI CODE EDITOR (IDE) */}
      <div className="lg:col-span-7 flex flex-col gap-4 z-10">
        {/* IDE HEAD */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden card-shadow flex flex-col">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="text-[10px] font-mono font-bold text-slate-400 ml-2">
                {isAccounting ? "Worksheet" : "Code Editor"}
              </span>
            </div>
            {currentTask && (
              <span className="text-[10px] font-mono text-blue-700 bg-blue-100 border border-blue-200/50 px-2.5 py-0.5 rounded-full font-bold">
                Reward: <strong className="text-blue-900">{adjustedPoints} pts</strong>
              </span>
            )}
          </div>

          {/* GOAL / GOVERNANCE BOX */}
          <div className="bg-slate-50/50 p-4 border-b border-slate-200">
            <div className="text-xs text-slate-600 font-mono leading-relaxed">
              <strong className="text-blue-700 font-bold tracking-wider">
                {isAccounting ? "Goal:" : "Goal:"}
              </strong>
              <p className="text-slate-300 mt-1 text-xs">{currentTask?.goal || "Waiting for stream..."}</p>
            </div>
          </div>

          {/* THE EDITOR BOX */}
          <div className={`relative flex flex-1 bg-slate-900 font-mono text-xs md:text-sm min-h-[300px] ${isAccounting ? "flex-col" : ""}`}>
            {isLoading ? (
              <div className="absolute inset-0 bg-slate-950/90 z-10 flex flex-col items-center justify-center text-center p-4">
                <div className="p-3 bg-blue-950/50 rounded-full text-blue-400 animate-spin mb-3">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <p className="text-xs text-blue-500 font-mono uppercase tracking-widest">
                  {isAccounting ? "LOADING..." : "LOADING..."}
                </p>
              </div>
            ) : null}

            {isAccounting && currentTask?.code && (
              <div className="p-4 bg-slate-800 border-b border-slate-700 overflow-y-auto text-slate-200">
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {currentTask.code}
                  </ReactMarkdown>
                </div>
              </div>
            )}
            
            {/* Simulated Line Numbers */}
            {!isAccounting && (
              <div className="p-4 bg-slate-950 border-r border-slate-800/80 text-slate-600 text-right select-none pr-3 min-w-[3rem] font-mono text-xs shrink-0">
                {linesOfCode.map((_, i) => (
                  <div key={i} className="h-6 leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
            )}

            {/* Editable Text Area */}
            <textarea
              id="delphi-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              spellCheck={false}
              placeholder={isAccounting ? "Write your corrected accounting entry, calculation, or explanation here..." : ""}
              disabled={isLoading || isVerifying || (verificationFeedback?.success ?? false)}
              className={`flex-1 p-4 bg-transparent text-slate-100 leading-6 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text font-mono text-xs md:text-sm caret-white z-10`}
              style={{ minHeight: isAccounting ? "150px" : "300px", tabSize: 2 }}
            />
          </div>

          {/* WORKSPACE ACTIONS */}
          <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex items-center justify-between gap-4">
            <button
              onClick={handleResetCode}
              disabled={isLoading || isVerifying}
              className="text-xs text-slate-500 hover:text-slate-800 underline focus:outline-none disabled:opacity-50 cursor-pointer font-medium"
            >
              {isAccounting ? "Reset Worksheet" : "Reset Code"}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRevealHint}
                disabled={isLoading || isVerifying || activeHintIndex >= 1 || (verificationFeedback?.success ?? false)}
                className="flex items-center gap-1 text-xs font-mono font-bold px-3 py-2 rounded-lg bg-white border border-slate-200 text-amber-600 hover:bg-slate-50 hover:text-amber-700 disabled:opacity-40 transition-colors cursor-pointer shadow-sm"
                title="Revealing a hint costs 5 points!"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>
                  {activeHintIndex === -1 ? "Subtle Hint" : activeHintIndex === 0 ? "Second Hint" : "Hints Maxed"}
                </span>
                <span className="text-[10px] text-slate-400 font-normal">(-5 pts)</span>
              </button>

              <button
                id="submit-code-btn"
                onClick={handleSubmit}
                disabled={isLoading || isVerifying || !userCode.trim() || (verificationFeedback?.success ?? false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs font-mono transition-colors disabled:opacity-50 cursor-pointer shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                Submit to {isAccounting ? "Accounting Tutor" : "Coding Tutor"}
              </button>
            </div>
          </div>
        </div>

        {/* COMPILER OUTPUT LOGS */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col h-40">
          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 mb-2 uppercase block">
            {isAccounting ? "FEEDBACK LOG" : "FEEDBACK LOG"}
          </span>
          <div className="flex-1 bg-slate-900 rounded-xl p-3 font-mono text-[11px] overflow-y-auto flex flex-col-reverse gap-1 shadow-inner border border-slate-950">
            {consoleLogs.length === 0 ? (
              <span className="text-slate-500">No logs generated. Awaiting code execution.</span>
            ) : (
              consoleLogs.map((log, index) => (
                <div
                  key={index}
                  className={`leading-relaxed ${
                    log.includes("SUCCESS") || log.includes("GRANTED")
                      ? "text-emerald-400"
                      : log.includes("ERROR")
                      ? "text-red-400 font-semibold"
                      : log.includes("Hint")
                      ? "text-amber-400"
                      : "text-slate-400"
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: DIAGNOSTIC BOT / CONSOLE */}
      <div className="lg:col-span-5 flex flex-col gap-4 z-10">
        {/* BOT TERMINAL CARD */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 card-shadow flex-1 flex flex-col">
          
          {/* Bot Title Header */}
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-150 flex items-center justify-center text-lg shadow-sm">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm">
                  {isAccounting ? "Accounting Tutor" : "Coding Tutor"}
                </h3>
                <span className="text-[10px] font-mono text-blue-700 bg-blue-100 border border-blue-200/55 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  {isAccounting ? "TUTOR" : "TUTOR"}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Status:{" "}
                <span className={isVerifying ? "text-yellow-600 font-bold animate-pulse" : "text-blue-600 font-bold"}>
                  {isVerifying
                    ? isAccounting
                      ? "CHECKING..."
                      : "CHECKING COMPILE..."
                    : isAccounting
                    ? "READY"
                    : "READY"}
                </span>
              </p>
            </div>
          </div>

          {/* Bot Speech Bubble */}
          <div className="flex-1 bg-slate-50 border border-slate-150 rounded-2xl p-4 mb-4 font-sans text-xs md:text-sm text-slate-700 leading-relaxed shadow-inner overflow-y-auto max-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={botDialogue}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="whitespace-pre-line"
              >
                {botDialogue}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* DIAGNOSTIC VERDICT RESULT */}
          {verificationFeedback && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`p-4 rounded-xl border mb-2 flex gap-3 ${
                verificationFeedback.success
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {verificationFeedback.success ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 animate-pulse" />
                )}
              </div>
              <div>
                <h4 className="font-extrabold text-xs uppercase font-mono tracking-wider">
                  {verificationFeedback.success ? "COMPILE STATUS: SUCCESSFUL" : "COMPILE STATUS: TERMINATED"}
                </h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                  {verificationFeedback.success
                    ? `Semantic compiler check passed! EARNED: +${verificationFeedback.pointsAwarded} pts. Great debugging!`
                    : "Semantic compiler failed due to remaining syntax or logic bugs. Review Coding Tutor's clue and re-attempt compilation."}
                </p>
              </div>
            </motion.div>
          )}

          {errorText && (
            <div className="bg-red-50 border border-red-100 p-4 rounded-xl text-xs text-red-600 flex items-start gap-2 mb-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold font-mono">LINK DISRUPTED:</span>
                <p className="mt-0.5 leading-relaxed">{errorText}</p>
              </div>
            </div>
          )}

          {/* Quick Action Button for Successful round */}
          {verificationFeedback?.success && (
            <motion.button
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNextTopic}
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest font-mono transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 mt-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {currentLevelIndex < 99 ? "Next Level" : "Next Topic"}
            </motion.button>
          )}
        </div>
      </div>

      {/* MATRIC STUDY CENTRE OVERLAY MODAL */}
      {showStudyCentre && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 overflow-y-auto animate-fade-in">
          <div className="min-h-full flex items-center justify-center p-4 py-8">
            <div className="relative max-w-6xl w-full">
              <StudyCentre subject={subject} onClose={() => setShowStudyCentre(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
