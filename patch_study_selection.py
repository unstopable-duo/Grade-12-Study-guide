with open("src/components/StudyCentre.tsx", "r") as f:
    code = f.read()

code = code.replace(
    'const [quizFeedback, setQuizFeedback] = useState<Record<string, string>>({});',
    'const [quizFeedback, setQuizFeedback] = useState<Record<string, string>>({});\n  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});'
)

old_quiz_click = """                                          onClick={() => {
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
                                          }}"""

new_quiz_click = """                                          onClick={(e) => {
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
                                          }}"""

code = code.replace(old_quiz_click, new_quiz_click)

old_quiz_class = """                                          className={`text-left px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                                            isCompleted && opt === mod.quizAnswer 
                                              ? "bg-emerald-50 border-emerald-300 text-emerald-800 ring-1 ring-emerald-300"
                                              : "border-slate-200 hover:bg-indigo-50 hover:border-indigo-200"
                                          }`}"""

new_quiz_class = """                                          className={`text-left px-3 py-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                                            isCompleted && opt === mod.quizAnswer 
                                              ? "bg-emerald-50 border-emerald-300 text-emerald-800 ring-1 ring-emerald-300"
                                              : selectedOptions[mod.id] === opt
                                                ? "bg-slate-100 border-slate-400 text-slate-800 ring-1 ring-slate-400"
                                                : "border-slate-200 hover:bg-indigo-50 hover:border-indigo-200"
                                          }`}"""
                                          
code = code.replace(old_quiz_class, new_quiz_class)

with open("src/components/StudyCentre.tsx", "w") as f:
    f.write(code)
print("Updated StudyCentre with selectedOptions")
