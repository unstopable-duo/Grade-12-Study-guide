with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

old_next = """  const handleNextTopic = () => {
    const currentIndex = topics.findIndex((t) => t.id === selectedTopicId);
    const nextIndex = (currentIndex + 1) % topics.length;
    const nextTopic = topics[nextIndex];
    
    setSelectedTopicId(nextTopic.id);
    generateTask(nextTopic.id);
  };"""

new_next = """  const handleNextTopic = () => {
    const totalLevels = currentTopic.tasks?.length || 1;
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
  };"""

code = code.replace(old_next, new_next)
code = code.replace('Next Bug Module', '{currentTopic.tasks && currentLevelIndex < currentTopic.tasks.length - 1 ? "Next Level" : "Next Topic"}')

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated handleNextTopic")
