with open("src/components/StudyCentre.tsx", "r") as f:
    code = f.read()

target = """                        {selectedTopic.modules.map((mod, idx) => (
                          <div key={mod.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                            <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
                              <span className="font-mono text-[10px] font-black tracking-widest uppercase">{mod.name}</span>
                              <span className="text-slate-400 text-xs font-mono">Step {idx + 1}</span>
                            </div>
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
                              <div className="border-t border-slate-100 pt-4 mt-2">
                                <h4 className="text-[9px] font-black text-indigo-500 uppercase tracking-widest font-mono mb-2 flex items-center gap-1">
                                  <Zap className="w-3 h-3" /> Quick Quiz
                                </h4>
                                <p className="text-xs text-slate-800 font-bold mb-3">{mod.quizQuestion}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {mod.quizOptions.map((opt, oIdx) => (
                                    <button 
                                      key={oIdx}
                                      onClick={() => {
                                        if (opt === mod.quizAnswer) {
                                          alert("Correct! You mastered this module.");
                                        } else {
                                          alert("Incorrect. Try again!");
                                        }
                                      }}
                                      className="text-left px-3 py-2 text-xs font-medium rounded border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors cursor-pointer"
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}"""

replacement = """                        {selectedTopic.modules.map((mod, idx) => {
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
                                          onClick={() => {
                                            if (opt === mod.quizAnswer) {
                                              if (idx === currentUnlocked) {
                                                setUnlockedModules(prev => ({
                                                  ...prev,
                                                  [selectedTopic.id]: idx + 1
                                                }));
                                              }
                                              alert("Correct! You mastered this module.");
                                            } else {
                                              alert("Incorrect. Try again!");
                                            }
                                          }}
                                          className={`text-left px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                                            isCompleted && opt === mod.quizAnswer 
                                              ? "bg-emerald-50 border-emerald-300 text-emerald-800 ring-1 ring-emerald-300"
                                              : "border-slate-200 hover:bg-indigo-50 hover:border-indigo-200"
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}"""

if target in code:
    code = code.replace(target, replacement)
    with open("src/components/StudyCentre.tsx", "w") as f:
        f.write(code)
    print("Success")
else:
    print("Failed to find target")

