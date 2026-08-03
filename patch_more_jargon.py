import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = code.replace(
    '{linesOfCode.map((_, i) => (',
    '{!isAccounting && linesOfCode.map((_, i) => ('
)
code = code.replace(
    'Reset Code to Original',
    '{isAccounting ? "Reset Worksheet" : "Reset Code"}'
)
code = code.replace(
    'onChange={(e) => setUserCode(e.target.value)}',
    'onChange={(e) => setUserCode(e.target.value)}\n              spellCheck={false}'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated CodeTournament more jargon")
