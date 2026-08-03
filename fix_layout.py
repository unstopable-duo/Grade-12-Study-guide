import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

line_numbers = """            {/* Simulated Line Numbers */}
            <div className="p-4 bg-slate-950 border-r border-slate-800/80 text-slate-600 text-right select-none pr-3 min-w-[3rem] font-mono text-xs">
              {!isAccounting && linesOfCode.map((_, i) => (
                <div key={i} className="h-6 leading-6">
                  {i + 1}
                </div>
              ))}
            </div>"""

new_line_numbers = """            {/* Simulated Line Numbers */}
            {!isAccounting && (
              <div className="p-4 bg-slate-950 border-r border-slate-800/80 text-slate-600 text-right select-none pr-3 min-w-[3rem] font-mono text-xs shrink-0">
                {linesOfCode.map((_, i) => (
                  <div key={i} className="h-6 leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
            )}"""

code = code.replace(line_numbers, new_line_numbers)

textarea = """            <textarea
              id="delphi-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              spellCheck={false}
              disabled={isLoading || isVerifying || (verificationFeedback?.success ?? false)}
              
              className={`absolute inset-0 w-full h-full bg-transparent caret-white font-mono p-4 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text text-xs md:text-sm z-10 ${isAccounting ? "text-slate-100 placeholder-slate-500" : "text-transparent pl-14"}`}
              style={{ minHeight: "300px", tabSize: 2 }}
            />"""

new_textarea = """            <textarea
              id="delphi-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              spellCheck={false}
              disabled={isLoading || isVerifying || (verificationFeedback?.success ?? false)}
              className={`flex-1 p-4 bg-transparent text-slate-100 leading-6 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text font-mono text-xs md:text-sm caret-white z-10`}
              style={{ minHeight: "300px", tabSize: 2 }}
            />"""

code = code.replace(textarea, new_textarea)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed layout")
