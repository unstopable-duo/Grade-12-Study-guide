import { useState, useEffect } from "react";
import { GameMode, Subject, Difficulty } from "./types";
import Scoreboard from "./components/Scoreboard";
import Onboarding from "./components/Onboarding";
import SocraticTutor from "./components/SocraticTutor";
import CodeTournament from "./components/CodeTournament";
import StudyCentre from "./components/StudyCentre";
import { Shield } from "lucide-react";

export default function App() {
  const [currentMode, setCurrentMode] = useState<GameMode>("SELECT");
  const [activeSubject, setActiveSubject] = useState<Subject>(() => {
    const s = localStorage.getItem("it_engine_subject");
    return (s as Subject) || "IT";
  });

  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    const d = localStorage.getItem("it_engine_difficulty");
    return (d as Difficulty) || "MEDIUM";
  });

  // Load state from localStorage
  const [score, setScore] = useState<number>(() => {
    const s = localStorage.getItem("it_engine_score");
    return s ? parseInt(s, 10) : 0;
  });

  const [streak, setStreak] = useState<number>(() => {
    const s = localStorage.getItem("it_engine_streak");
    return s ? parseInt(s, 10) : 0;
  });

  const [highScore, setHighScore] = useState<number>(() => {
    const s = localStorage.getItem("it_engine_highscore");
    return s ? parseInt(s, 10) : 0;
  });

  // Sync state to localStorage on changes
  useEffect(() => {
    localStorage.setItem("it_engine_score", score.toString());
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("it_engine_highscore", score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    localStorage.setItem("it_engine_streak", streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("it_engine_subject", activeSubject);
  }, [activeSubject]);

  useEffect(() => {
    localStorage.setItem("it_engine_difficulty", difficulty);
  }, [difficulty]);

  // Update score and streak
  const handleUpdateScoreboard = (points: number, incrementStreak: boolean) => {
    if (points > 0) {
      setScore((prev) => prev + points);
    }
    if (incrementStreak) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }
  };

  return (
    <div className="h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-slate-900/10 selection:text-slate-900 relative overflow-x-hidden overflow-y-auto">
      {/* Geometric background elements */}
      <div className="geometric-accent circle-top"></div>
      <div className="geometric-accent square-bottom"></div>

      {/* Top Level Navigation and Scoreboard */}
      <Scoreboard
        score={score}
        streak={streak}
        highScore={highScore}
        currentMode={currentMode}
        onBackToSelect={() => setCurrentMode("SELECT")}
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col justify-center py-4 relative z-10">
        {currentMode === "SELECT" && (
          <Onboarding
            score={score}
            streak={streak}
            activeSubject={activeSubject}
            onChangeSubject={setActiveSubject}
            onSelectMode={(mode) => setCurrentMode(mode)}
          />
        )}

        {currentMode === "FEYNMAN" && (
          <SocraticTutor
            score={score}
            streak={streak}
            subject={activeSubject}
            difficulty={difficulty}
            onUpdateScoreboard={handleUpdateScoreboard}
          />
        )}

        {currentMode === "CODE_TOURNAMENT" && (
          <CodeTournament
            score={score}
            streak={streak}
            subject={activeSubject}
            difficulty={difficulty}
            onUpdateScoreboard={handleUpdateScoreboard}
          />
        )}

        {currentMode === "STUDY_CENTRE" && (
          <StudyCentre
            subject={activeSubject}
            onClose={() => setCurrentMode("SELECT")}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-250 py-6 px-6 text-center text-slate-500 font-mono text-[11px] mt-8 z-10 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:items-start text-center sm:text-left gap-1">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <Shield className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-700">IT & Accounting Learning Core © 2026</span>
            </div>
            <div className="text-[10px] text-slate-400 uppercase tracking-[0.1em] mt-0.5">
              I am a helpful peer, not a rigid teacher. Active learning engaged.
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
              Tutor Model: <strong className="text-slate-700">Gemini 2.5</strong>
            </span>
            <span className="text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
              Syntax-Bot Model: <strong className="text-slate-700">Gemini 2.5</strong>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
