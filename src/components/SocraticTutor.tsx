import { useState, useRef, useEffect, FormEvent } from "react";
import { BookOpen, Send, ShieldAlert, Sparkles, RefreshCw, VolumeX, AlertCircle, CheckCircle, HelpCircle, GraduationCap } from "lucide-react";
import { THEORY_TOPICS, ACCOUNTING_THEORY_TOPICS, ChatMessage, Subject, Difficulty } from "../types";
import { motion, AnimatePresence } from "motion/react";
import StudyCentre from "./StudyCentre";

interface SocraticTutorProps {
  score: number;
  streak: number;
  subject: Subject;
  difficulty: Difficulty;
  onUpdateScoreboard: (points: number, incrementStreak: boolean) => void;
}

export default function SocraticTutor({
  score,
  streak,
  subject,
  difficulty,
  onUpdateScoreboard,
}: SocraticTutorProps) {
  const topics = subject === "ACCOUNTING" ? ACCOUNTING_THEORY_TOPICS : THEORY_TOPICS;
  
  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [showStudyCentre, setShowStudyCentre] = useState(false);
  const [isVictory, setIsVictory] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  // Sync selectedTopicId when subject changes
  useEffect(() => {
    const activeTopics = subject === "ACCOUNTING" ? ACCOUNTING_THEORY_TOPICS : THEORY_TOPICS;
    setSelectedTopicId(activeTopics[0].id);
  }, [subject]);

  // Initialize chat when topic changes
  useEffect(() => {
    setMessages([]);
    setIsVictory(false);
    setErrorText(null);
    initConversation();
  }, [selectedTopicId, currentTopic, subject, difficulty]);

  const initConversation = async () => {
    setIsLoading(true);
    try {
      const initMessages = [{ role: "user", content: "BEGIN_LESSON" }];
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: initMessages,
          topic: currentTopic.name,
          subject: subject,
          difficulty: difficulty,
        }),
      });

      if (!response.ok) throw new Error("Failed to fetch tutor response.");
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages([{
        id: Math.random().toString(),
        role: "model",
        content: data.reply || `Let's begin the lesson on ${currentTopic.name}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        victory: false,
      }]);
    } catch (err: any) {
      setErrorText(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  // Scroll to bottom on message updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Handle message send
  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading || isVictory) return;

    setErrorText(null);
    const userText = inputValue;
    setInputValue("");

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          topic: currentTopic.name,
          subject: subject,
          difficulty: difficulty,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response. Please try again.");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // Add Tutor's response to the chat log
      const tutorMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: data.reply || "Could you elaborate on your thought process?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        jargonUsed: [],
        victory: data.victoryDeclared || false,
      };

      setMessages((prev) => [...prev, tutorMessage]);

      if (data.victoryDeclared) {
        setIsVictory(true);
        onUpdateScoreboard(50, true); // Award 50 points and increment streak
      }
    } catch (err: any) {
      setErrorText(err.message || "An unexpected error occurred connecting to the Tutor.");
      // Rollback user input so they don't lose their typing
      setInputValue(userText);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset the arena
  const handleReset = () => {
    setMessages([]);
    setIsVictory(false);
    setErrorText(null);
    initConversation();
  };

  // Advance to next topic
  const handleNextTopic = () => {
    const currentIndex = topics.findIndex((t) => t.id === selectedTopicId);
    const nextIndex = (currentIndex + 1) % topics.length;
    setSelectedTopicId(topics[nextIndex].id);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* LEFT COLUMN: TOPIC SELECT */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        
        {/* STUDY CHEAT SHEET BUTTON */}
        <button
          onClick={() => setShowStudyCentre(true)}
          className="w-full py-3.5 px-4 bg-indigo-50 border-2 border-indigo-200 hover:bg-indigo-100/80 text-indigo-900 font-extrabold font-mono text-xs uppercase tracking-wider rounded-2xl transition-colors flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
        >
          <GraduationCap className="w-4 h-4 text-indigo-600 shrink-0 animate-pulse" />
          📖 Matric Study Guide
        </button>

        {/* SELECT TOPIC CARD */}
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 card-shadow">
          <div className="flex items-center gap-2 mb-4 text-orange-600">
            <BookOpen className="w-4 h-4" />
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase">
              SELECT THEORY TOPIC
            </h3>
          </div>
          <select
            id="theory-topic-select"
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
            className="w-full bg-slate-50 text-slate-800 border-2 border-slate-200 px-3 py-2.5 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-orange-500/25 mb-4 cursor-pointer font-medium"
          >
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-600">
            <h4 className="font-bold text-slate-800 mb-1">Learning Goal:</h4>
            <p className="leading-relaxed italic">{currentTopic.description}</p>
          </div>
        </div>
      </div>

      {/* MIDDLE & RIGHT COLUMN: CHAT INTERFACE */}
      <div className="lg:col-span-3 flex flex-col bg-white border-2 border-slate-200 rounded-2xl overflow-hidden min-h-[550px] card-shadow relative">
        
        {/* Chat Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Tutor Profile */}
            <div className="w-10 h-10 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-lg shadow-sm">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm">Interactive Tutor</h3>
                <span className="text-[10px] font-mono text-indigo-700 bg-indigo-100 border border-indigo-200/50 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Socratic Method
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
                Current Lesson: <span className="text-indigo-600 font-bold">{currentTopic.name}</span>
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition-colors focus:outline-none cursor-pointer shadow-sm"
            title="Reset Lesson"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Victory Banner Overlay */}
        {isVictory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-white/95 z-20 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="p-4 bg-indigo-100 border border-indigo-200 rounded-full mb-4 text-indigo-600 animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans mb-2">
              CONCEPT MASTERED!
            </h2>
            <p className="text-slate-600 text-sm max-w-md leading-relaxed mb-6">
              You've successfully built a first-principles understanding of <strong className="text-indigo-600">"{currentTopic.name}"</strong> by solving the micro-puzzles.
            </p>
            <div className="bg-slate-50 border border-slate-200 px-6 py-3 rounded-xl mb-6 flex items-center gap-3">
              <span className="text-xl">🏆</span>
              <div className="text-left">
                <span className="text-[10px] font-mono text-slate-400 leading-none">LESSON COMPLETE</span>
                <p className="text-sm font-bold font-mono text-slate-800 mt-0.5 leading-none">
                  +50 pts Reward
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={handleNextTopic}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors cursor-pointer text-sm font-mono uppercase tracking-wider"
              >
                Start Next Topic
              </button>
            </div>
          </motion.div>
        )}

        {/* Chat History Scroll Box */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-[420px] min-h-[300px] bg-slate-50/40">
          <AnimatePresence initial={false}>
            {messages.filter(m => m.content !== "BEGIN_LESSON").map((msg) => {
              const isUser = msg.role === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 border text-sm leading-relaxed ${
                      isUser
                        ? "bg-slate-900 border-slate-800 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-800 shadow-[0_2px_8px_rgba(15,23,42,0.02)]"
                    }`}
                  >
                    {/* Role Tag & Time */}
                    <div className="flex items-center justify-between gap-6 text-[10px] text-slate-400 font-mono mb-1.5">
                      <span className={isUser ? "text-slate-400 font-bold" : "text-indigo-600 font-bold"}>
                        {isUser ? "YOU" : "TUTOR"}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {/* Content */}
                    <p className="whitespace-pre-line text-xs md:text-sm">{msg.content}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Loading States */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 flex items-center gap-2 text-xs text-slate-600">
                <span className="text-base animate-bounce">🤖</span>
                <span>The tutor is thinking about the next puzzle step...</span>
              </div>
            </motion.div>
          )}

          {errorText && (
            <div className="bg-red-50 border border-red-100 p-3.5 rounded-xl text-xs text-red-600 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Connection Interrupted:</span>
                <p className="mt-0.5 leading-relaxed">{errorText}</p>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="bg-slate-50 border-t border-slate-200 p-3.5 flex gap-2.5 items-center"
        >
          <input
            id="tutor-input-box"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading || isVictory}
            placeholder={
              isVictory
                ? "Lesson complete!"
                : "Type your answer or ask for a hint..."
            }
            className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs md:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 disabled:opacity-50"
          />
          <button
            id="feynman-send-btn"
            type="submit"
            disabled={isLoading || !inputValue.trim() || isVictory}
            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors disabled:opacity-40 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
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
