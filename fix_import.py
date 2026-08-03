with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = code.replace(
    'import { useState, useEffect } from "react";',
    'import { useState, useEffect } from "react";\nimport ReactMarkdown from "react-markdown";\nimport remarkGfm from "remark-gfm";'
)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed import")
