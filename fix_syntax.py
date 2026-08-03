with open("src/components/CodeTournament.tsx", "r") as f:
    lines = f.readlines()

new_lines = []
skip = False
for i, line in enumerate(lines):
    if line.strip() == "return text.replace(/\d+/g, (match) => {":
        skip = True
    
    if skip:
        if line.strip() == "};" and "  };" in line:
            skip = False
            continue
    else:
        new_lines.append(line)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.writelines(new_lines)

print("Fixed syntax")
