import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

# Add currentLevelIndex state
code = code.replace(
    "const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);",
    "const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);\n  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);"
)

# In handleNextLevel we'll just reset some states and increment currentLevelIndex
next_level_func = """  const handleNextLevel = () => {
    const nextIdx = currentLevelIndex + 1;
    setCurrentLevelIndex(nextIdx);
  };

  useEffect(() => {
    generateTask();
  }, [currentLevelIndex]);
"""

# replace `useEffect(() => { generateTask(); }, [selectedTopicId, subject]);`
code = code.replace(
    """  useEffect(() => {
    generateTask();
  }, [selectedTopicId, subject]);""",
    """  useEffect(() => {
    setCurrentLevelIndex(0);
  }, [selectedTopicId, subject]);

  useEffect(() => {
    generateTask();
  }, [selectedTopicId, subject, currentLevelIndex]);
"""
)

# Update generateTask to use tasks instead of microTask
code = code.replace("const data = targetTopic.microTask || {", "const data = targetTopic.tasks?.[currentLevelIndex] || {")

# Add Next Level button in verification success UI
success_ui = """                <button
                  onClick={generateTask}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white p-3 rounded-lg font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Load Next Challenge
                </button>"""

replacement_success_ui = """                <button
                  onClick={() => {
                     const totalLevels = currentTopic.tasks?.length || 1;
                     if (currentLevelIndex < totalLevels - 1) {
                         setCurrentLevelIndex(prev => prev + 1);
                     } else {
                         generateTask(); // Reload if at max level
                     }
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white p-3 rounded-lg font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> {currentTopic.tasks && currentLevelIndex < currentTopic.tasks.length - 1 ? "Next Level" : "Load Next Challenge"}
                </button>"""
code = code.replace(success_ui, replacement_success_ui)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated CodeTournament for levels")
