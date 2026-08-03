with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

# Replace jargon
code = code.replace("secure the XP bounty!", "earn points.")
code = code.replace("secure the XP bounty", "earn points")
code = code.replace("An audited Ledger Sheet has been retrieved on", "A new accounting challenge is ready for")
code = code.replace("Locate the leak to secure the XP bounty!", "Find the error to earn points!")
code = code.replace("A highly unstable Pascal module has been generated on", "A new Pascal coding challenge is ready for")
code = code.replace("Compile failure imminent. Resolve logical bugs", "Find and fix the logical bugs")
code = code.replace("XP Bounty:", "Points:")
code = code.replace("Bounty reduced", "Points reduced")
code = code.replace("bounty points", "points")
code = code.replace("XP GRANTED", "POINTS EARNED")
code = code.replace("XP", "pts")
code = code.replace("XP.", "pts.")
code = code.replace("Active Bounty:", "Reward:")
code = code.replace("SECURED BOUNTY:", "EARNED:")

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated CodeTournament jargon")

