import re
import math

with open("src/types.ts", "r") as f:
    content = f.read()

def generate_variations(tasks):
    if not tasks: return []
    extended = []
    base_len = len(tasks)
    for i in range(100):
        base = tasks[i % base_len].copy()
        
        # We need to vary the numbers in the code string based on i
        code = base.get('code', '')
        def repl(match):
            val = int(match.group(0))
            if val < 10: return str(val) # keep small numbers
            return str(val + (i * 10))
            
        new_code = re.sub(r'\d+', repl, code)
        base['code'] = new_code
        base['goal'] = base.get('goal', '') + f" (Variation {i+1})"
        extended.append(base)
    return extended

# Actually, parsing TS object literal in Python is hard. 
# Let's do it in Typescript by injecting a generator function.
