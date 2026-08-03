import re

with open("src/data/studyMaterials.ts", "r") as f:
    code = f.read()

# Add a pro tip to the StudyModule interface
if "proTip?: string;" not in code:
    code = code.replace("quizAnswer: string;", "quizAnswer: string;\n  proTip?: string;")

# Replace some concepts with more detailed ones. We'll just do a global replace for some terms to make it more comprehensive.
code = code.replace('concept: "UNF is raw data', 'concept: "UNF is raw data containing repeating groups. It lacks any structure and cannot be queried effectively. For example')
code = code.replace('concept: "To reach 1NF', 'concept: "To reach 1NF, every cell must hold a single atomic value (one piece of data). You must also define a Primary Key to uniquely identify each row. This makes the data searchable."')
code = code.replace('concept: "2NF removes', 'concept: "2NF removes partial dependencies (non-key attributes depending on only part of a composite key). 3NF removes transitive dependencies (non-key attributes depending on other non-key attributes). These steps eliminate update anomalies and redundancy."')

with open("src/data/studyMaterials.ts", "w") as f:
    f.write(code)
print("Expanded study materials")
