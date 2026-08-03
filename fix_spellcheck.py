import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = re.sub(r'spellCheck=\{false\}\n\s*spellCheck=\{false\}', 'spellCheck={false}', code)
code = re.sub(r'spellCheck="false"\n\s*spellCheck=\{false\}', 'spellCheck={false}', code)
code = re.sub(r'spellCheck=\{false\}\n(.*?)spellCheck="false"', r'spellCheck={false}\n\1', code, flags=re.DOTALL)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed spellcheck")
