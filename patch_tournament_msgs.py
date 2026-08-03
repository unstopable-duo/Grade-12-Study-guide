import re
with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

code = re.sub(r'SYSTEM READY: A new accounting challenge is ready for.*?to earn points\.', 'Challenge loaded: "${targetTopic.name}". Find the accounting error to earn points!', code)
code = re.sub(r'SYSTEM READY: A new Pascal coding challenge is ready for.*?to earn points\.', 'Challenge loaded: "${targetTopic.name}". Find and fix the bugs to earn points!', code)
code = re.sub(r'Initializing neural crawler for Delphi:', 'Loading challenge for', code)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Regex updated CodeTournament")
