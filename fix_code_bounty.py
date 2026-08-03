import re

with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = code.replace("data.bounty", "data.points")
code = code.replace("setAdjustedBounty", "setAdjustedPoints")
code = code.replace("adjustedBounty", "adjustedPoints")
code = code.replace("Bounty:", "Reward:")

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed bounty in CodeTournament")
