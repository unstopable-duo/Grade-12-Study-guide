import { Trophy, Flame, Award, Shield, BarChart2 } from "lucide-react";
import { getRank, GameMode, Difficulty } from "../types";

interface ScoreboardProps {
  score: number;
  streak: number;
  highScore: number;
  currentMode: GameMode;
  onBackToSelect: () => void;
  difficulty: Difficulty;
  onChangeDifficulty: (difficulty: Difficulty) => void;
}

export default function Scoreboard({
  score,
  streak,
  highScore,
  currentMode,
  onBackToSelect,
  difficulty,
  onChangeDifficulty,
}: ScoreboardProps) {
  const rank = getRank(score);

  // Calculate points needed for next rank
  const rankTiers = [0, 50, 150, 300, 500, 800];
  const rankNames = [
    "Squire Apprentice",
    "Chamber Squire",
    "Logic Yeoman",
    "Syntax Knight",
    "Feynman Adept",
    "Pascal Paladin",
  ];
  const currentTierIndex = rankTiers.findIndex((t, i) => {
    const next = rankTiers[i + 1];
    return score >= t && (!next || score < next);
  });

  const currentTierMin = rankTiers[currentTierIndex];
  const nextTierMax = rankTiers[currentTierIndex + 1] || 1000;
  const progressPercent = Math.min(
    100,
    Math.max(0, ((score - currentTierMin) / (nextTierMax - currentTierMin)) * 100)
  );

  return (
    <div id="scoreboard-header" className="w-full bg-slate-900 text-white border-b border-slate-950 py-3.5 px-4 md:px-8 shadow-[0_4px_20px_rgba(15,23,42,0.15)] z-20 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Title / Back */}
        <div className="flex items-center gap-3">
          {currentMode !== "SELECT" ? (
            <button
              id="back-btn"
              onClick={onBackToSelect}
              className="flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 transition-colors border border-slate-700 cursor-pointer"
            >
              ← Back to Selection
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-400 animate-pulse" />
              <span className="font-extrabold tracking-wider text-white text-sm font-display uppercase">
                LogicLoom Engine <span className="text-orange-400 text-xs font-mono ml-1">v1.0</span>
              </span>
            </div>
          )}
          <span className="hidden md:inline text-slate-700 font-mono">|</span>
          <div className="text-xs font-mono">
            {currentMode === "FEYNMAN" ? (
              <span className="text-orange-400 bg-orange-950/40 px-3 py-1 rounded-full border border-orange-900/40 font-bold uppercase tracking-wide">
                Feynman Arena
              </span>
            ) : currentMode === "CODE_TOURNAMENT" ? (
              <span className="text-blue-400 bg-blue-950/40 px-3 py-1 rounded-full border border-blue-900/40 font-bold uppercase tracking-wide">
                Code Tournament
              </span>
            ) : currentMode === "STUDY_CENTRE" ? (
              <span className="text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-900/40 font-bold uppercase tracking-wide">
                Matric Study Centre
              </span>
            ) : (
              <span className="text-slate-400 uppercase tracking-wide">Ready for Challenge</span>
            )}
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-3 md:gap-5">
          {/* Difficulty Switcher */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-750 shadow-inner">
            <BarChart2 className="w-4 h-4 text-indigo-400" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 leading-none tracking-wider uppercase mb-0.5">LEVEL</span>
              <select
                value={difficulty}
                onChange={(e) => onChangeDifficulty(e.target.value as Difficulty)}
                className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer border-none p-0"
              >
                <option value="EASY" className="bg-slate-900 text-emerald-400 font-bold">Easy (Basic)</option>
                <option value="MEDIUM" className="bg-slate-900 text-yellow-400 font-bold">Medium (CAPS)</option>
                <option value="HARD" className="bg-slate-900 text-orange-400 font-bold">Hard (Trials)</option>
                <option value="MATRIC_FINAL" className="bg-slate-900 text-red-400 font-bold">Final (Peak)</option>
              </select>
            </div>
          </div>

          {/* Score */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-750 shadow-inner">
            <Trophy className="w-4 h-4 text-yellow-400 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 leading-none tracking-wider uppercase mb-0.5">SCORE</span>
              <span className="text-xs font-bold text-white font-mono">
                {score} <span className="text-yellow-400 text-[10px]">pts</span>
              </span>
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-750 shadow-inner">
            <Flame className="w-4 h-4 text-orange-400" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 leading-none tracking-wider uppercase mb-0.5">STREAK</span>
              <span className="text-xs font-bold text-emerald-400 font-mono">
                🔥 {streak}
              </span>
            </div>
          </div>

          {/* Rank */}
          <div className="flex items-center gap-2.5 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-750 shadow-inner">
            <Award className="w-4 h-4 text-indigo-400" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 leading-none tracking-wider uppercase mb-0.5">RANK</span>
              <span className="text-xs font-bold text-indigo-300 font-mono">
                {rank}
              </span>
            </div>
          </div>

          {/* High Score */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-750 shadow-inner">
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-slate-400 leading-none tracking-wider uppercase mb-0.5">BEST</span>
              <span className="text-xs font-bold text-slate-300 font-mono">
                🏆 {highScore}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar to Next Rank */}
      <div className="max-w-7xl mx-auto mt-3">
        <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono tracking-wider mb-1">
          <span>PROGRESS TO NEXT RANK</span>
          <span>{progressPercent.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden border border-slate-800">
          <div
            className="bg-indigo-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
