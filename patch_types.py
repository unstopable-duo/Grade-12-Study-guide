import re

with open("src/types.ts", "r") as f:
    code = f.read()

# I want to find blocks like `microTask: { ... }` and replace with `tasks: [ { ... } ]`
# But also duplicate the object with minor modifications to create level 2.

import json
# I can just use a regex
# But the regex needs to capture the entire object. It's easier to just do simple replacements.

def replace_microtask(match):
    content = match.group(1)
    
    # We create two tasks
    task1 = "{\n      " + content + "\n    }"
    
    # Let's create a slightly harder version for task2
    # We'll just replace 'bounty: 30' with 'bounty: 40' etc. and add " (Level 2)" to the goal
    task2_goal = re.sub(r'goal: "(.*)"', r'goal: "\1 (Level 2)"', content)
    task2 = "{\n      " + task2_goal + "\n    }"
    
    return "tasks: [\n    " + task1 + ",\n    " + task2 + "\n    ]"

# Find microTask: { ... }
# The structure ends with `    }` and the next line is either `  },` or `  }`
# It's better to just do this carefully.

