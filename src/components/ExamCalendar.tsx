import { useState, useEffect, FormEvent } from "react";
import { Calendar as CalendarIcon, Clock, Plus, Trash2, Bell, BookOpen, ChevronLeft, ChevronRight, AlertCircle, CalendarRange } from "lucide-react";

export interface ScheduledExam {
  id: string;
  date: string; // YYYY-MM-DD
  subject: "IT" | "Accounting";
  paper: string; // "Paper 1 (Practical / Financials)" | "Paper 2 (Theory / Governance)" | "Trial Exam" | "Other"
  time: string; // HH:MM
  topics: string; // Comma-separated list of focus topics
}

interface ExamCalendarProps {
  onScheduleChange?: () => void;
}

export default function ExamCalendar({ onScheduleChange }: ExamCalendarProps) {
  const [exams, setExams] = useState<ScheduledExam[]>(() => {
    const saved = localStorage.getItem("matric_scheduled_exams");
    return saved ? JSON.parse(saved) : [
      {
        id: "default-it-p1",
        date: "2026-11-04",
        subject: "IT",
        paper: "Paper 1 (Practical)",
        time: "09:00",
        topics: "2D Arrays, Text Files, OOP and SQL Delphi components"
      },
      {
        id: "default-acc-p1",
        date: "2026-11-10",
        subject: "Accounting",
        paper: "Paper 1 (Financials)",
        time: "09:00",
        topics: "Income Statement, Balance Sheet, Cash Flow and GAAP adjustments"
      }
    ];
  });

  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 15)); // July 15, 2026 based on local time
  const [selectedDateStr, setSelectedDateStr] = useState("2026-07-15");
  
  // Form state
  const [formSubject, setFormSubject] = useState<"IT" | "Accounting">("IT");
  const [formPaper, setFormPaper] = useState("Paper 1 (Practical / Financials)");
  const [formTime, setFormTime] = useState("09:00");
  const [formTopics, setFormTopics] = useState("");
  const [errorMsg, setErrorErrorMsg] = useState("");

  useEffect(() => {
    localStorage.setItem("matric_scheduled_exams", JSON.stringify(exams));
    if (onScheduleChange) onScheduleChange();
  }, [exams]);

  // Calendar math
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sunday, 1 = Monday, etc.

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 15));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 15));
  };

  const formatDateString = (y: number, m: number, d: number) => {
    const mm = String(m + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    return `${y}-${mm}-${dd}`;
  };

  const handleAddExam = (e: FormEvent) => {
    e.preventDefault();
    if (!formTopics.trim()) {
      setErrorErrorMsg("Please add at least one topic to review.");
      return;
    }

    const newExam: ScheduledExam = {
      id: "exam_" + Date.now(),
      date: selectedDateStr,
      subject: formSubject,
      paper: formPaper,
      time: formTime,
      topics: formTopics.trim()
    };

    setExams((prev) => [...prev, newExam].sort((a, b) => a.date.localeCompare(b.date)));
    setFormTopics("");
    setErrorErrorMsg("");
  };

  const handleDeleteExam = (id: string) => {
    setExams((prev) => prev.filter((exam) => exam.id !== id));
  };

  const getDaysRemaining = (examDateStr: string) => {
    const today = new Date(2026, 6, 15); // Local time root
    const examDate = new Date(examDateStr);
    
    // Normalize times
    today.setHours(0, 0, 0, 0);
    examDate.setHours(0, 0, 0, 0);

    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return "Completed";
    if (diffDays === 0) return "Today!";
    if (diffDays === 1) return "1 day left";
    return `${diffDays} days left`;
  };

  // Render month grid days
  const calendarCells = [];
  // Blank cells for alignment
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="p-2 border border-slate-100 bg-slate-50/50" />);
  }

  // Active days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = formatDateString(year, month, d);
    const dayExams = exams.filter((e) => e.date === dateStr);
    const isSelected = selectedDateStr === dateStr;
    const isToday = year === 2026 && month === 6 && d === 15; // July 15, 2026

    calendarCells.push(
      <button
        key={`day-${d}`}
        type="button"
        onClick={() => {
          setSelectedDateStr(dateStr);
          setErrorErrorMsg("");
        }}
        className={`p-2 min-h-12 border border-slate-100 flex flex-col justify-between items-start transition-all relative text-left cursor-pointer group ${
          isSelected 
            ? "bg-slate-900 text-white font-bold border-slate-900" 
            : "bg-white hover:bg-slate-50 text-slate-700"
        } ${isToday && !isSelected ? "ring-2 ring-indigo-500 ring-inset" : ""}`}
      >
        <span className={`text-[11px] font-mono leading-none ${isSelected ? "text-white" : "text-slate-500 font-bold"}`}>
          {d}
        </span>

        {/* Indicators for scheduled exams */}
        {dayExams.length > 0 && (
          <div className="flex gap-1 mt-1 flex-wrap w-full">
            {dayExams.map((exam) => (
              <span 
                key={exam.id}
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  exam.subject === "IT" ? "bg-orange-500" : "bg-blue-600"
                }`}
                title={`${exam.subject}: ${exam.paper}`}
              />
            ))}
          </div>
        )}
      </button>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
      {/* Calendar Area */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarRange className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-800 font-display text-sm tracking-tight">
              Exam Schedule: {monthNames[month]} {year}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button 
              type="button"
              onClick={prevMonth}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              type="button"
              onClick={nextMonth}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Month grid header */}
        <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-t-xl overflow-hidden mb-px">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="py-2 text-center text-[10px] font-black font-mono tracking-wider uppercase bg-slate-150 text-slate-600">
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-b-xl overflow-hidden shadow-inner font-mono">
          {calendarCells}
        </div>

        <div className="flex gap-4 mt-3 text-[10px] font-bold font-mono uppercase text-slate-500 tracking-wide">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            Information Technology
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            Accounting
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-none ring-1 ring-indigo-500" />
            Current Date (July 15, 2026)
          </div>
        </div>
      </div>

      {/* Scheduler Form & Selected Day Details */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {/* Selected Date Header */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h4 className="text-xs font-black font-mono tracking-wider uppercase text-slate-400 mb-2">
            Selected Date
          </h4>
          <p className="text-sm font-black text-slate-900 font-sans tracking-tight">
            {new Date(selectedDateStr).toLocaleDateString("en-ZA", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </p>

          {/* Add Exam Form */}
          <form onSubmit={handleAddExam} className="mt-4 space-y-3.5">
            <div>
              <label className="text-[10px] font-black font-mono uppercase tracking-widest text-slate-500 block mb-1">
                Subject
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormSubject("IT");
                    setFormPaper("Paper 1 (Practical)");
                  }}
                  className={`flex-1 py-1.5 rounded-xl border text-xs font-black font-mono tracking-wider transition-all cursor-pointer ${
                    formSubject === "IT"
                      ? "bg-orange-50 border-orange-300 text-orange-700 shadow-sm"
                      : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                  }`}
                >
                  IT
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubject("Accounting");
                    setFormPaper("Paper 1 (Financials)");
                  }}
                  className={`flex-1 py-1.5 rounded-xl border text-xs font-black font-mono tracking-wider transition-all cursor-pointer ${
                    formSubject === "Accounting"
                      ? "bg-blue-50 border-blue-300 text-blue-700 shadow-sm"
                      : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500"
                  }`}
                >
                  Accounting
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black font-mono uppercase tracking-widest text-slate-500 block mb-1">
                  Exam Type / Paper
                </label>
                <select
                  value={formPaper}
                  onChange={(e) => setFormPaper(e.target.value)}
                  className="w-full bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {formSubject === "IT" ? (
                    <>
                      <option value="Paper 1 (Practical)">Paper 1 (Practical)</option>
                      <option value="Paper 2 (Theory)">Paper 2 (Theory)</option>
                      <option value="Trial Examination">Trial Examination</option>
                      <option value="Test / Assessment">Test / Assessment</option>
                    </>
                  ) : (
                    <>
                      <option value="Paper 1 (Financials)">Paper 1 (Financials)</option>
                      <option value="Paper 2 (Governance)">Paper 2 (Governance)</option>
                      <option value="Trial Examination">Trial Examination</option>
                      <option value="Test / Assessment">Test / Assessment</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black font-mono uppercase tracking-widest text-slate-500 block mb-1">
                  Time
                </label>
                <input
                  type="time"
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                  className="w-full bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black font-mono uppercase tracking-widest text-slate-500 block mb-1">
                Topics & Adjustments to Review
              </label>
              <textarea
                placeholder="e.g. 2D array matrix alignment, Income Statement adjustments"
                value={formTopics}
                onChange={(e) => setFormTopics(e.target.value)}
                rows={2}
                className="w-full bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {errorMsg && (
              <div className="flex items-center gap-1 text-[10px] text-red-600 font-mono font-bold uppercase">
                <AlertCircle className="w-3.5 h-3.5" />
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold font-mono text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Schedule Exam
            </button>
          </form>
        </div>
      </div>

      {/* Scheduled Exams List View */}
      <div className="lg:col-span-12 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-indigo-600" />
          <h3 className="font-extrabold text-slate-800 font-display text-sm tracking-tight">
            Upcoming Matric Scheduled Exams
          </h3>
        </div>

        {exams.length === 0 ? (
          <div className="py-8 text-center text-slate-400 font-mono text-xs border border-dashed border-slate-200 rounded-xl">
            No exams scheduled. Pick a date in the calendar to start scheduling your study path!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exams.map((exam) => {
              const countdown = getDaysRemaining(exam.date);
              const isCompleted = countdown === "Completed";
              const isIT = exam.subject === "IT";

              return (
                <div 
                  key={exam.id} 
                  className={`border rounded-xl p-4 flex flex-col justify-between transition-all relative overflow-hidden ${
                    isCompleted 
                      ? "bg-slate-50/70 border-slate-200 opacity-60" 
                      : isIT
                        ? "bg-orange-50/20 border-orange-100 hover:border-orange-200"
                        : "bg-blue-50/20 border-blue-100 hover:border-blue-200"
                  }`}
                >
                  <div className="absolute right-0 top-0 w-24 h-24 bg-slate-900/[0.01] rounded-full translate-x-8 -translate-y-8" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black font-mono uppercase tracking-wide ${
                          isIT 
                            ? "bg-orange-500/10 text-orange-700 border border-orange-200/50" 
                            : "bg-blue-500/10 text-blue-700 border border-blue-200/50"
                        }`}>
                          {exam.subject} {exam.paper}
                        </span>
                      </div>

                      <span className={`text-[10px] font-bold font-mono uppercase tracking-wider ${
                        countdown === "Today!" 
                          ? "text-red-600 animate-pulse font-black" 
                          : isCompleted 
                            ? "text-slate-400" 
                            : "text-indigo-600"
                      }`}>
                        {countdown}
                      </span>
                    </div>

                    <div className="space-y-1 mt-1 text-slate-800 text-xs">
                      <div className="flex items-center gap-1 text-slate-500 font-mono text-[10px]">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{exam.date} @ {exam.time}</span>
                      </div>

                      <div className="mt-2.5">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono block">
                          Review Syllabus Focus:
                        </span>
                        <p className="text-slate-600 leading-relaxed font-medium text-xs mt-0.5">
                          {exam.topics}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-4 pt-3 border-t border-slate-100/70">
                    <button
                      type="button"
                      onClick={() => handleDeleteExam(exam.id)}
                      className="p-1 hover:bg-red-50 hover:text-red-600 rounded-lg text-slate-400 cursor-pointer transition-colors"
                      title="Remove exam"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
