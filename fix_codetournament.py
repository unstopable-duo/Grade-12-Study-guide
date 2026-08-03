with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

bad_remnant = """      };
        goal: `Fix the issue with ${targetTopic.name}`,
        bounty: 40,
        code: "// Error: Task not found in local databanks.",
        bugsExplanation: ["N/A"],
        hints: ["No hints available."]"""

code = code.replace(bad_remnant, "      };")
code = code.replace('      // replaced', '')

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Fixed code tournament bad remnant")
