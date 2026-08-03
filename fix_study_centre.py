import re

with open("src/components/StudyCentre.tsx", "r") as f:
    code = f.read()

bad_func = """  // Generate 100 modules dynamically if needed
  const getExtendedModules = (modules?: StudyModule[]) => {
    if (!modules || modules.length === 0) return [];
    if (modules.length >= 100) return modules;
    
    const extended: StudyModule[] = [...modules];
    const baseLen = modules.length;
    
    for (let i = baseLen; i < 100; i++) {
      const baseMod = modules[i % baseLen];
      extended.push({
        ...baseMod,
        id: i + 1,
        name: `${baseMod.name.split(':')[0].replace(/[0-9]+/, String(i+1))}: Practice Mastery ${i+1}`,
        concept: `${baseMod.concept} (In-depth practice variation ${i+1})`,
        quizQuestion: `Variation ${i+1}: ${baseMod.quizQuestion}`,
      });
    }
    return extended;
  };
"""

code = code.replace(bad_func, "")

# inject it inside the component instead
good_func = """  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Generate 100 modules dynamically if needed
  const getExtendedModules = (modules?: StudyModule[]) => {
    if (!modules || modules.length === 0) return [];
    if (modules.length >= 100) return modules;
    
    const extended = [...modules];
    const baseLen = modules.length;
    
    for (let i = baseLen; i < 100; i++) {
      const baseMod = modules[i % baseLen];
      extended.push({
        ...baseMod,
        id: i + 1,
        name: `${baseMod.name.split(':')[0].replace(/[0-9]+/, String(i+1))}: Practice Mastery ${i+1}`,
        concept: `${baseMod.concept} (In-depth practice variation ${i+1})`,
        quizQuestion: `Variation ${i+1}: ${baseMod.quizQuestion}`,
      });
    }
    return extended;
  };"""

code = code.replace("  const [quizScore, setQuizScore] = useState<number | null>(null);", good_func)

with open("src/components/StudyCentre.tsx", "w") as f:
    f.write(code)
print("Fixed StudyCentre getExtendedModules")
