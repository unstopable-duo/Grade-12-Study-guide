import re

with open("src/components/StudyCentre.tsx", "r") as f:
    code = f.read()

# Add a state for quizFeedback
code = code.replace(
    "const [unlockedModules, setUnlockedModules] = useState<Record<string, number>>({});",
    "const [unlockedModules, setUnlockedModules] = useState<Record<string, number>>({});\n  const [quizFeedback, setQuizFeedback] = useState<Record<string, string>>({});"
)

old_quiz_onClick = """                                          onClick={() => {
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
                                          }}"""
new_quiz_onClick = """                                          onClick={() => {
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

code = code.replace(old_quiz_onClick, new_quiz_onClick)

# Now display the feedback below the options
old_quiz_grid = """                                    </div>
                                  </div>"""
new_quiz_grid = """                                    </div>
                                    {quizFeedback[mod.id] && (
                                      <div className={`mt-3 text-[10px] font-bold px-3 py-2 rounded ${quizFeedback[mod.id].includes('Correct') ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                                        {quizFeedback[mod.id]}
                                      </div>
                                    )}
                                  </div>"""
code = code.replace(old_quiz_grid, new_quiz_grid)

with open("src/components/StudyCentre.tsx", "w") as f:
    f.write(code)
print("Updated alerts to UI feedback")
