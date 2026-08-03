with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

# We need the textarea to have visible text if it's accounting
code = code.replace(
    'className="absolute inset-0 w-full h-full bg-transparent text-transparent caret-white font-mono p-4 pl-14 resize-none focus:outline-none focus:ring-0 z-10"',
    'className={`absolute inset-0 w-full h-full bg-transparent caret-white font-mono p-4 resize-none focus:outline-none focus:ring-0 z-10 ${isAccounting ? "text-slate-100 placeholder-slate-500" : "text-transparent pl-14"}`}'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed textarea visibility")
