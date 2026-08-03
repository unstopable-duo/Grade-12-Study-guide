with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = code.replace(
    'className="flex-1 p-4 bg-transparent text-slate-100 leading-6 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text font-mono text-xs md:text-sm"',
    'className={`absolute inset-0 w-full h-full bg-transparent caret-white font-mono p-4 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text text-xs md:text-sm z-10 ${isAccounting ? "text-slate-100 placeholder-slate-500" : "text-transparent pl-14"}`}'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed textarea visibility again")
