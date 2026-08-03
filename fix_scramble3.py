with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

import re

start_idx = code.find("const scrambleNumbers = (text: string, level: number) => {")
end_idx = code.find("  };", start_idx) + 4

new_func = """const scrambleNumbers = (text: string, level: number) => {
    if (level === 0) return text;
    const rng = (seed: number) => {
      let x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return text.replace(/\\b\\d+\\b/g, (match) => {
      const num = parseInt(match, 10);
      if (num < 10 || num === 15 || num === 115) return match; // don't scramble small numbers or VAT
      const variation = Math.floor(rng(level + num) * 5) + 1;
      return (num + Math.floor(variation * (num * 0.1))).toString(); // Add 10% variations roughly
    });
  };"""

code = code[:start_idx] + new_func + code[end_idx:]

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated scramble 3")
