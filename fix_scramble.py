with open("src/components/CodeTournament.tsx", "r") as f:
    code = f.read()

scramble = """  const scrambleNumbers = (text: string, level: number) => {
    if (level === 0) return text;
    const rng = (seed: number) => {
      let x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return text.replace(/\\b\\d+\\b/g, (match) => {
      const num = parseInt(match, 10);
      if (num < 10) return match; // don't scramble small structural numbers
      const variation = Math.floor(rng(level + num) * 5) + 1;
      return (num + variation * 10).toString();
    });
  };"""

new_scramble = """  const scrambleNumbers = (text: string, level: number) => {
    if (level === 0) return text;
    const rng = (seed: number) => {
      let x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    return text.replace(/\\b\\d+\\b/g, (match) => {
      const num = parseInt(match, 10);
      if (num < 10 || num === 15 || num === 115) return match; // don't scramble small structural numbers or VAT rates
      const variation = Math.floor(rng(level + num) * 5) + 1;
      return (num + variation * 10).toString();
    });
  };"""

code = code.replace(scramble, new_scramble)

with open("src/components/CodeTournament.tsx", "w") as f:
    f.write(code)
print("Updated scramble")
