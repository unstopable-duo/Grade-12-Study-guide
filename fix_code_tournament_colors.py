import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = code.replace(
    '<p className="text-slate-700 mt-1 text-xs">{currentTask?.goal || "Waiting for stream..."}</p>',
    '<p className="text-slate-300 mt-1 text-xs">{currentTask?.goal || "Waiting for stream..."}</p>'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated colors")
