import re

with open("src/types.ts", "r") as f:
    code = f.read()

code = code.replace("bounty: number;", "points: number;")
code = code.replace("bounty:", "points:")

with open("src/types.ts", "w") as f:
    f.write(code)
print("Fixed bounty in types.ts")
