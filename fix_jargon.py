import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

# Fix UI jargon
code = code.replace('Audit Ledger Book', 'Practice Questions')
code = code.replace('Delphi Compiler Stream', 'Practice Questions')
code = code.replace('Select statement module to audit', 'Select a topic to practice')
code = code.replace('Select topic module to inject error-states', 'Select a topic to practice')
code = code.replace('Inject Leak', 'Load Challenge')
code = code.replace('Inject Bug', 'Load Challenge')
code = code.replace('ledger_books.txt — EDITABLE STATEMENT', 'Worksheet')
code = code.replace('delphi_unit.pas — EDITABLE IDE', 'Code Editor')
code = code.replace('FORENSIC AUDIT TARGET GOAL:', 'Goal:')
code = code.replace('COMPILER TARGET GOAL:', 'Goal:')
code = code.replace('Scanning General Ledger books for accounting leaks on:', 'Loading accounting practice for:')
code = code.replace('Delphi code loaded into IDE buffer.', 'Code loaded.')
code = code.replace('Failed to establish a network link with Audit-Bot.', 'Failed to load check.')
code = code.replace('Initiating ledger accounting discrepancy validation...', 'Checking your answer...')
code = code.replace('AUDIT SUCCESS: Discrepancies resolved. Ledger books balance cleanly!', 'Success: Your answer is correct!')
code = code.replace('AUDIT ERROR: Statement does not balance. Bookkeeping errors remain.', 'Error: The answer is incorrect. Keep trying!')
code = code.replace('Workspace buffer cleared back to original buggy code. Try again.', 'Workspace reset. Try again.')
code = code.replace('Submit to Audit-Bot', 'Check Answer')
code = code.replace('Submit to Syntax-Bot', 'Check Answer')
code = code.replace('AUDITOR LOG BUFFER', 'FEEDBACK LOG')
code = code.replace('COMPILER LOG BUFFER', 'FEEDBACK LOG')
code = code.replace('Audit-Bot', 'Accounting Tutor')
code = code.replace('Syntax-Bot', 'Coding Tutor')
code = code.replace('AUDITOR v3.12', 'TUTOR')
code = code.replace('COMPILER v9.82', 'TUTOR')
code = code.replace('AUDITING...', 'CHECKING...')
code = code.replace('READY / SCANNING', 'READY')
code = code.replace('STABLE / SCANNING', 'READY')
code = code.replace('LOADING ACCOUNTING CHALLENGE...', 'LOADING...')
code = code.replace('LOADING CODING CHALLENGE...', 'LOADING...')

# Add a function to randomly scramble numbers in the task code
scramble_func = """
  const scrambleNumbers = (text: string, level: number) => {
    if (level === 0) return text;
    const rng = (seed: number) => {
      let x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return text.replace(/\d+/g, (match) => {
      const num = parseInt(match, 10);
      if (num < 10) return match; // don't scramble small structural numbers
      const variation = Math.floor(rng(level + num) * 5) + 1;
      return (num + variation * 10).toString();
    });
  };
"""

code = code.replace('const generateTask = async', scramble_func + '\n  const generateTask = async')

# Modify the generateTask to use the scramble_func for levels beyond what's in the array
code = code.replace(
    'const data = targetTopic.tasks?.[currentLevelIndex] || {',
    '''const baseTask = targetTopic.tasks?.[currentLevelIndex % (targetTopic.tasks?.length || 1)] || {
        goal: `Fix the issue with ${targetTopic.name}`,
        bounty: 40,
        code: "// Error: Task not found",
        bugsExplanation: ["N/A"],
        hints: ["No hints available."]
      };
      
      const data = {
        ...baseTask,
        code: scrambleNumbers(baseTask.code || "", currentLevelIndex),
        goal: currentLevelIndex > 0 ? baseTask.goal + ` (Level ${currentLevelIndex + 1})` : baseTask.goal
      };'''
)

code = code.replace('const data = targetTopic.tasks', '// replaced')

# Adjust handleNextTopic to allow up to 100 levels
code = code.replace(
    'const totalLevels = currentTopic.tasks?.length || 1;',
    'const totalLevels = 100; // Generate up to 100 levels'
)
code = code.replace(
    '{currentTopic.tasks && currentLevelIndex < currentTopic.tasks.length - 1 ? "Next Level" : "Next Topic"}',
    '{currentLevelIndex < 99 ? "Next Level" : "Next Topic"}'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated CodeTournament jargon and added infinite questions")
