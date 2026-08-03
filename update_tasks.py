import re

with open("src/types.ts", "r") as f:
    code = f.read()

# Replace microTask: { ... } with tasks: [ { ... }, { ... } ]
# We need to capture the content of microTask.
# Since it might have nested braces (e.g. bugsExplanation, hints), 
# we can use a more robust parsing or just simple split if we know the formatting.

parts = code.split('microTask: {\n')
new_code = parts[0]

for i in range(1, len(parts)):
    part = parts[i]
    # find the end of the microTask block
    # It ends with `\n    }\n  }` or `\n    }\n  },`
    
    end_idx = part.find('\n    }\n  }')
    has_comma = False
    if end_idx == -1:
        end_idx = part.find('\n    }\n  },')
        has_comma = True
        
    if end_idx != -1:
        content = part[:end_idx]
        remainder = part[end_idx + 6:] # skip `\n    }`
        
        task1 = "{\n" + content + "\n    }"
        # create task2 by replacing goal: "..." with goal: "... (Advanced)"
        # and increasing bounty by 10
        task2_goal = re.sub(r'goal: "(.*)"', r'goal: "\1 (Advanced Level)"', content)
        task2_bounty = re.sub(r'bounty: (\d+)', lambda m: f'bounty: {int(m.group(1)) + 20}', task2_goal)
        task2_code = task2_bounty.replace('// BUG:', '// BUG: (Advanced) Multiple issues.')
        task2 = "{\n" + task2_code + "\n    }"
        
        new_code += "tasks: [\n    " + task1 + ",\n    " + task2 + "\n    ]" + remainder
    else:
        new_code += "microTask: {\n" + part

with open("src/types.ts", "w") as f:
    f.write(new_code)
print("Updated src/types.ts")
