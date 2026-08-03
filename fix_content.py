with open("src/data/studyMaterials.ts", "r") as f:
    code = f.read()

target = """export interface CheatsheetSection {
  title: string;
  bulletPoints: string[];
  codeBlock?: string;
  language?: string;
}"""

replacement = """export interface CheatsheetSection {
  title: string;
  content?: string;
  bulletPoints: string[];
  codeBlock?: string;
  language?: string;
}"""

if target in code:
    code = code.replace(target, replacement)
    with open("src/data/studyMaterials.ts", "w") as f:
        f.write(code)
    print("Success")
else:
    print("Failed to find target")

