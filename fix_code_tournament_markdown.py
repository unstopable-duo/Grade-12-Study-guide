import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

# Add react-markdown import
if "import ReactMarkdown" not in code:
    code = code.replace('import { useState, useEffect, useRef } from "react";', 'import { useState, useEffect, useRef } from "react";\nimport ReactMarkdown from "react-markdown";\nimport remarkGfm from "remark-gfm";')

# Change userCode initialization for accounting
code = code.replace(
    'setUserCode(data.code || "");',
    'setUserCode(isAccounting ? "" : (data.code || ""));'
)

# Change handleResetCode
code = code.replace(
    'setUserCode(currentTask.code);',
    'setUserCode(isAccounting ? "" : currentTask.code);'
)

# Add Markdown renderer in the editor box
editor_box_start = '          {/* THE EDITOR BOX */}\n          <div className="relative flex flex-1 bg-slate-900 font-mono text-xs md:text-sm min-h-[300px]">'

new_editor_box_start = '''          {/* THE EDITOR BOX */}
          <div className={`relative flex flex-1 bg-slate-900 font-mono text-xs md:text-sm min-h-[300px] ${isAccounting ? "flex-col" : ""}`}>'''
code = code.replace(editor_box_start, new_editor_box_start)

# Add markdown rendering for accounting
simulated_lines = '''            {/* Simulated Line Numbers */}
            {!isAccounting && (
              <div className="p-4 bg-slate-950 border-r border-slate-800/80 text-slate-600 text-right select-none pr-3 min-w-[3rem] font-mono text-xs shrink-0">
                {linesOfCode.map((_, i) => (
                  <div key={i} className="h-6 leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
            )}'''

new_simulated_lines = '''            {isAccounting && currentTask?.code && (
              <div className="p-4 bg-slate-800 border-b border-slate-700 overflow-y-auto text-slate-200">
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {currentTask.code}
                  </ReactMarkdown>
                </div>
              </div>
            )}
            
            {/* Simulated Line Numbers */}
            {!isAccounting && (
              <div className="p-4 bg-slate-950 border-r border-slate-800/80 text-slate-600 text-right select-none pr-3 min-w-[3rem] font-mono text-xs shrink-0">
                {linesOfCode.map((_, i) => (
                  <div key={i} className="h-6 leading-6">
                    {i + 1}
                  </div>
                ))}
              </div>
            )}'''

code = code.replace(simulated_lines, new_simulated_lines)

# Change textarea placeholder
textarea = '''            <textarea
              id="delphi-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              spellCheck={false}
              disabled={isLoading || isVerifying || (verificationFeedback?.success ?? false)}
              className={`flex-1 p-4 bg-transparent text-slate-100 leading-6 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text font-mono text-xs md:text-sm caret-white z-10`}
              style={{ minHeight: "300px", tabSize: 2 }}
            />'''

new_textarea = '''            <textarea
              id="delphi-editor"
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              spellCheck={false}
              placeholder={isAccounting ? "Write your corrected accounting entry, calculation, or explanation here..." : ""}
              disabled={isLoading || isVerifying || (verificationFeedback?.success ?? false)}
              className={`flex-1 p-4 bg-transparent text-slate-100 leading-6 resize-none focus:outline-none focus:ring-0 overflow-y-auto select-text font-mono text-xs md:text-sm caret-white z-10`}
              style={{ minHeight: isAccounting ? "150px" : "300px", tabSize: 2 }}
            />'''

code = code.replace(textarea, new_textarea)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated CodeTournament to use ReactMarkdown for Accounting tasks")
