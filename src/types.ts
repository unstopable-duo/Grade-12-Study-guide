export type GameMode = "SELECT" | "FEYNMAN" | "CODE_TOURNAMENT" | "STUDY_CENTRE";
export type Subject = "IT" | "ACCOUNTING";
export type Difficulty = "EASY" | "MEDIUM" | "HARD" | "MATRIC_FINAL";

export interface ScoreboardState {
  score: number;
  streak: number;
  highScore: number;
  rank: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  jargonUsed?: string[];
  victory?: boolean;
}

export interface CodeTask {
  goal: string;
  points: number;
  code: string;
  bugsExplanation: string[];
  hints: string[];
}

export interface VerificationResult {
  success: boolean;
  reply: string;
  pointsAwarded: number;
}

export const THEORY_TOPICS = [
  {
    id: "relational_databases",
    name: "Relational Databases",
    description: "How multiple tables of data link together through relations.",
    exampleAnalogy: "Like multiple spreadsheets linked together by a matching student ID number.",
    microProblem: "A school wants to keep a record of all the different subjects they offer, and also a record of every student enrolled. Should they keep everything in one massive spreadsheet, or separate spreadsheets? How would they link a student's enrollment to the specific subject?"
  },
  {
    id: "primary_keys",
    name: "Primary & Foreign Keys",
    description: "Unique identifiers and pointers that link tables of data.",
    exampleAnalogy: "Like a unique national ID number assigned to each citizen and referencing that number in tax records.",
    microProblem: "Imagine two students both named 'John Smith' attend your school. In your database, how do you make absolutely sure you know which John owes library fines, and how do you link that to his specific account?"
  },
  {
    id: "sql_queries",
    name: "SQL SELECT Queries",
    description: "Searching, filtering, and retrieving data from storage.",
    exampleAnalogy: "Like using a search filter on a shopping website to only show shoes in your size.",
    microProblem: "You have a massive database filled with thousands of customer orders. You only want to see the records of customers who spent more than R500. What exact logical instructions would you give the system to filter them out?"
  },
  {
    id: "ram_rom",
    name: "RAM vs ROM Memory",
    description: "Volatile workspace memory vs permanent read-only startup memory.",
    exampleAnalogy: "Like your temporary short-term memory while doing math in your head (RAM) vs your permanent memory of how to ride a bike (ROM).",
    microProblem: "Imagine a computer has a built-in chip (ROM) where the fundamental instructions for booting up are stored, and a memory module (RAM) where it places the programs you currently have open. What happens to the data in RAM when you suddenly lose power?"
  },
  {
    id: "client_server",
    name: "Client-Server Architecture",
    description: "How computer nodes request and serve information.",
    exampleAnalogy: "Like a customer at a restaurant ordering food from the waiter, who brings it from the kitchen.",
    microProblem: "Picture a bustling coffee shop. A customer uses their phone app to order a cappuccino. The barista receives the order and makes the coffee. Describe the exact step-by-step process of how this data flows, identifying the 'client' and the 'server'."
  },
  {
    id: "normalization",
    name: "Data Normalization",
    description: "Organizing data to reduce redundancy and improve data integrity.",
    exampleAnalogy: "Like storing a supplier's contact details in one central address book, rather than typing out their full address on every single invoice.",
    microProblem: "If you type 'Supplier XYZ, 5 River Street' 100 times for 100 invoices, what happens if the supplier moves to '10 Hill Road'? How could you structure your database to only have to update their address once?"
  },
  {
    id: "data_types",
    name: "Data Types",
    description: "Classifying data into types like integers, strings, and booleans.",
    exampleAnalogy: "Like separating different types of inputs into text boxes, number spin-boxes, and checkboxes so the system knows how to process them.",
    microProblem: "If you have a form asking for a person's age, and they type 'Twenty' as text, why might that cause a problem if you later try to mathematically calculate the average age of all users?"
  },
  {
    id: "cyber_security",
    name: "Cyber Security Fundamentals",
    description: "Protecting systems, networks, and programs from digital attacks.",
    exampleAnalogy: "Like having a firewall, antivirus software, and requiring a strong password to access a network.",
    microProblem: "If a hacker manages to steal the login password to your email account, locking the device won't help anymore. What secondary security measure (like MFA) could you enable to protect your account?"
  },
  {
    id: "algorithms",
    name: "Algorithms",
    description: "A step-by-step procedure or formula for solving a problem.",
    exampleAnalogy: "Like a very specific recipe for baking a cake: first mix ingredients, then pour into pan, then bake for exactly 30 minutes.",
    microProblem: "You need to find a specific name in a 1,000-page printed telephone directory. Would you read every single page starting from page 1? Describe a faster step-by-step method (like binary search) to find the name."
  },
  {
    id: "system_technologies",
    name: "System Technologies",
    description: "Motherboard components, CPU architecture, Cache, Virtual Memory, and Operating Systems.",
    exampleAnalogy: "Like the engine and dashboard of a car working together to make it drive smoothly.",
    microProblem: "If your computer is running very slowly when opening many applications, and the hard drive is constantly spinning, what type of memory is being heavily used as a 'backup' to RAM?"
  },
  {
    id: "network_technologies",
    name: "Network Technologies",
    description: "LAN topologies, UTP vs Fibre Optic, WiFi, and network devices (routers, switches, access points).",
    exampleAnalogy: "Like the roads and traffic lights connecting different houses and towns.",
    microProblem: "Your school uses a Star topology for its network. If one computer's cable is cut, what happens to the rest of the network? What if the central switch loses power?"
  },
  {
    id: "internet_technologies",
    name: "Internet & Web Technologies",
    description: "Web evolution (1.0 vs 2.0 vs 3.0), cookies, streaming vs downloading, and compression.",
    exampleAnalogy: "Like the difference between reading a static poster (Web 1.0) and participating in a town hall meeting (Web 2.0).",
    microProblem: "You are watching a live sports game online. Should the video be sent using a 'lossless' or 'lossy' compression method, and why?"
  },
  {
    id: "data_management",
    name: "Data Management & Validation",
    description: "Ensuring data integrity through validation and verification techniques.",
    exampleAnalogy: "Like a guard checking if an ID card looks real (validation) versus calling the issuer to confirm the person exists (verification).",
    microProblem: "A user types '31 February' into a date field. Is checking that the date is valid an example of Data Validation or Data Verification?"
  },
  {
    id: "binary_logic",
    name: "Binary Logic (AND, OR, NOT)",
    description: "Fundamental logic operations used in computing.",
    exampleAnalogy: "Like a drawbridge that only lowers if BOTH the King AND the Queen insert their keys.",
    microProblem: "A secret door opens if condition A is true OR condition B is true. The door does not open if condition C is true. If A is false, B is true, and C is true, does the door open? Why or why not?"
  }
];

export const ACCOUNTING_THEORY_TOPICS = [
  {
    id: "accounting_equation",
    name: "The Accounting Equation",
    description: "Assets = Liabilities + Equity. Possessions must always balance against what is owed to others and owners.",
    exampleAnalogy: "The farm's total possessions (barn, carts, sheep) must always exactly equal the gold borrowed from the merchant (Liabilities) plus the farmer's own personal gold invested (Equity).",
    microProblem: "If a blacksmith's shop (Assets) is worth 100 gold coins, and he borrowed 40 gold coins from the town lender (Liabilities), how much of the shop's value actually belongs to the blacksmith himself (Equity)?"
  },
  {
    id: "debits_credits",
    name: "Debits and Credits",
    description: "Explain why debiting cash increases it, but when a bank credits your account, your balance goes up.",
    exampleAnalogy: "Debiting your cash drawer adds real physical gold (an asset), but to the goldsmith who holds your gold, your account is a credit (a debt/liability they owe back to you).",
    microProblem: "You deposit 50 silver coins into the town vault. To you, those 50 coins are an asset. But the vault keeper writes it down as a 'credit' on their books. Why does the vault keeper view your money as a credit (a liability) to them?"
  },
  {
    id: "business_entity",
    name: "Business Entity Rule",
    description: "The business accounts and the owner's personal funds must be kept completely separate.",
    exampleAnalogy: "The farm's money and the farmer's personal gold coins must be kept in two completely separate wooden chests. The farm's chest cannot pay for the farmer's personal fine silk cloak.",
    microProblem: "A baker takes 5 gold coins out of the bakery's cash register to buy a new personal dress for a town festival. Why is it dangerous to record this as a 'bakery expense'?"
  },
  {
    id: "going_concern",
    name: "Going Concern Principle",
    description: "Assuming the business will continue to run and operate indefinitely into the future.",
    exampleAnalogy: "Assuming the farm will continue to grow wheat and breed livestock season after season, rather than planning to liquidate and sell off all land tomorrow.",
    microProblem: "When you buy a massive stone mill that will last 50 years, you don't record the full cost as an expense today. Instead, you spread the cost over its useful life. What assumption about the future of your milling business makes this logical?"
  },
  {
    id: "historic_cost",
    name: "Historic Cost Principle",
    description: "Assets must be recorded at their original purchase cost price, not current shinier value.",
    exampleAnalogy: "Recording a strong ox at the exact four silver coins paid to the breeder three winters ago, rather than the six coins it might fetch at the fair today.",
    microProblem: "You bought a plot of land for 100 gold coins five years ago. Today, a merchant offers you 300 gold coins for it. On your official ledger, what value should the land still be recorded as, and why?"
  },
  {
    id: "matching_principle",
    name: "Matching Principle",
    description: "Expenses should be recorded in the same period as the revenues they helped generate.",
    exampleAnalogy: "If you bought seeds in winter but sold the wheat in summer, you must match the cost of those specific seeds to the summer profit, not just when you paid for them.",
    microProblem: "A carpenter buys wood in December but uses it to build and sell a table in January. To get an accurate picture of January's profitability, should the cost of the wood be matched against December's or January's income?"
  },
  {
    id: "accrual_basis",
    name: "Accrual vs Cash Basis",
    description: "Recording income/expenses when earned/incurred, not when cash exchanges hands.",
    exampleAnalogy: "Writing down that the King owes you 50 gold today because you delivered his armor, even though he will only hand over the physical gold next month.",
    microProblem: "You fix a farmer's tractor in November, and give him the bill. He pays you in December. Under the accrual basis of accounting, in which month do you officially record the revenue?"
  },
  {
    id: "depreciation",
    name: "Depreciation Concepts",
    description: "The systematic allocation of the cost of a tangible asset over its useful life.",
    exampleAnalogy: "A horse drawn cart slowly wearing down year by year, losing a fraction of its original value with every harvest.",
    microProblem: "You buy a delivery van for R100,000. It will last 5 years. Why is it more accurate to record an expense of R20,000 each year rather than a massive R100,000 expense in the first year?"
  },
  {
    id: "inventory_systems",
    name: "Perpetual vs Periodic Inventory",
    description: "Updating inventory records continuously (perpetual) versus doing a physical count at the end of a period (periodic).",
    exampleAnalogy: "Counting the sheep in the pen every single time one leaves (perpetual), versus just doing a massive head count once at the end of the year (periodic).",
    microProblem: "A grocery store sells thousands of items a day. If they use a periodic inventory system, how do they calculate their Cost of Sales at the end of the month, since they haven't been tracking it per sale?"
  },
  {
    id: "internal_controls",
    name: "Internal Controls",
    description: "Procedures put in place to protect assets, ensure reliable accounting, and promote efficiency.",
    exampleAnalogy: "Having one guard count the gold, and a completely different guard hold the key to the vault.",
    microProblem: "In a small shop, the same person who rings up customers on the cash register is also the person who deposits the cash at the bank and records it in the ledger. Why is this a massive risk, and how would you fix it?"
  },
  {
    id: "corporate_governance",
    name: "Corporate Governance & Ethics",
    description: "The system of rules, practices, and processes by which a company is directed and controlled.",
    exampleAnalogy: "Like the rules and referees in a sports tournament ensuring fair play, transparency, and accountability.",
    microProblem: "If a company director secretly buys land knowing the company plans to build a factory there, why is this a problem for the other shareholders, and what principle does it violate?"
  },
  {
    id: "audit_reports",
    name: "Audit Reports",
    description: "An independent evaluation of whether a company's financial statements present a true and fair view.",
    exampleAnalogy: "Like an independent health inspector checking a restaurant's kitchen to ensure it meets public safety standards.",
    microProblem: "An auditor issues a 'qualified' audit report for a company. What does 'qualified' mean in this context, and should the shareholders be worried?"
  },
  {
    id: "financial_indicators",
    name: "Financial Indicators & Ratios",
    description: "Mathematical comparisons of financial statement figures used to analyze a company's performance, liquidity, and solvency.",
    exampleAnalogy: "Like reading a car's dashboard—speed, fuel, and engine temperature—to understand how well it's running.",
    microProblem: "A company has a current ratio of 0.5:1. If it suddenly needs to pay all its short-term debts tomorrow, what will happen?"
  },
  {
    id: "cash_budgeting",
    name: "Cash Budgeting & Variance",
    description: "Forecasting future cash inflows and outflows to manage liquidity and comparing them to actual results.",
    exampleAnalogy: "Like planning how much water you need for a long desert hike and checking your canteen at each mile marker.",
    microProblem: "Your cash budget predicted R50,000 in sales, but actual sales were R40,000. This is an 'adverse variance'. What action should management take immediately?"
  }
];

export const DELPHI_TOPICS = [
  {
    id: "string_manipulation",
    name: "String Manipulation",
    description: "Analyzing, cutting, and stitching text characters.",
    commonBugs: "Delphi strings are 1-indexed; off-by-one errors with Length(s).",
    tasks: [
    {
      goal: "Fix the function so it returns the last character of the given string.",
      points: 30,
      code: "function GetLastChar(s: string): char;\nbegin\n  // BUG: Strings are 1-indexed in Delphi\n  Result := s[Length(s) - 1];\nend;",
      bugsExplanation: ["Delphi strings are 1-indexed, so the last character is at `Length(s)`, not `Length(s) - 1`."],
      hints: ["How does indexing work in Delphi vs C++ or Python?", "What does Length(s) return for 'Cat'?"]
    },
    {
      goal: "Fix the function so it returns the last character of the given string. (Advanced Level)",
      points: 50,
      code: "function GetLastChar(s: string): char;\nbegin\n  // BUG: (Advanced) Multiple issues. Strings are 1-indexed in Delphi\n  Result := s[Length(s) - 1];\nend;",
      bugsExplanation: ["Delphi strings are 1-indexed, so the last character is at `Length(s)`, not `Length(s) - 1`."],
      hints: ["How does indexing work in Delphi vs C++ or Python?", "What does Length(s) return for 'Cat'?"]
    }
    ]
  },
  {
    id: "arrays_1d_2d",
    name: "1D & 2D Arrays",
    description: "Storing items in linear shelves or matrix grids.",
    commonBugs: "Accessing index 0; index out of bounds; incorrect nested loops.",
    tasks: [
    {
      goal: "Fix the loop that sums up all elements in the 1D array.",
      points: 40,
      code: "var\n  arr: array[1..5] of integer;\n  sum, i: integer;\nbegin\n  sum := 0;\n  // BUG: Accessing index 0 which is out of bounds\n  for i := 0 to 4 do\n    sum := sum + arr[i];\nend;",
      bugsExplanation: ["The array is declared from 1 to 5, but the loop runs from 0 to 4. Index 0 will cause an out of bounds error."],
      hints: ["Look at the declaration of `arr`.", "Where does the array start?"]
    },
    {
      goal: "Fix the loop that sums up all elements in the 1D array. (Advanced Level)",
      points: 60,
      code: "var\n  arr: array[1..5] of integer;\n  sum, i: integer;\nbegin\n  sum := 0;\n  // BUG: (Advanced) Multiple issues. Accessing index 0 which is out of bounds\n  for i := 0 to 4 do\n    sum := sum + arr[i];\nend;",
      bugsExplanation: ["The array is declared from 1 to 5, but the loop runs from 0 to 4. Index 0 will cause an out of bounds error."],
      hints: ["Look at the declaration of `arr`.", "Where does the array start?"]
    }
    ]
  },
  {
    id: "text_files",
    name: "Text File Read/Write",
    description: "Reading or writing logs and text lines permanently.",
    commonBugs: "Forgetting CloseFile; using Reset instead of Append; missing EOF checks.",
    tasks: [
    {
      goal: "Fix the code to append a new line to an existing text file.",
      points: 50,
      code: "var\n  myFile: TextFile;\nbegin\n  AssignFile(myFile, 'log.txt');\n  // BUG: Reset opens for reading, not appending\n  Reset(myFile);\n  Writeln(myFile, 'New Log Entry');\n  CloseFile(myFile);\nend;",
      bugsExplanation: ["`Reset` opens a file for reading. `Append` should be used to add lines to the end of an existing file."],
      hints: ["What does `Reset` do to a TextFile?", "Is there a better procedure for adding text to the end?"]
    },
    {
      goal: "Fix the code to append a new line to an existing text file. (Advanced Level)",
      points: 70,
      code: "var\n  myFile: TextFile;\nbegin\n  AssignFile(myFile, 'log.txt');\n  // BUG: (Advanced) Multiple issues. Reset opens for reading, not appending\n  Reset(myFile);\n  Writeln(myFile, 'New Log Entry');\n  CloseFile(myFile);\nend;",
      bugsExplanation: ["`Reset` opens a file for reading. `Append` should be used to add lines to the end of an existing file."],
      hints: ["What does `Reset` do to a TextFile?", "Is there a better procedure for adding text to the end?"]
    }
    ]
  },
  {
    id: "ado_queries",
    name: "Delphi ADO Queries",
    description: "Connecting and running SQL code from Delphi UI.",
    commonBugs: "Using Open for non-select queries; missing SQL.Clear or SQL.Add.",
    tasks: [
    {
      goal: "Execute an INSERT SQL query via ADOQuery.",
      points: 50,
      code: "begin\n  ADOQuery1.SQL.Clear;\n  ADOQuery1.SQL.Add('INSERT INTO Users (Name) VALUES (''John'')');\n  // BUG: Open is only for SELECT queries\n  ADOQuery1.Open;\nend;",
      bugsExplanation: ["`Open` expects a result set (like from SELECT). For action queries (INSERT, UPDATE, DELETE), use `ExecSQL`."],
      hints: ["Does an INSERT query return a dataset of rows?", "What method should you use for action queries?"]
    },
    {
      goal: "Execute an INSERT SQL query via ADOQuery. (Advanced Level)",
      points: 70,
      code: "begin\n  ADOQuery1.SQL.Clear;\n  ADOQuery1.SQL.Add('INSERT INTO Users (Name) VALUES (''John'')');\n  // BUG: (Advanced) Multiple issues. Open is only for SELECT queries\n  ADOQuery1.Open;\nend;",
      bugsExplanation: ["`Open` expects a result set (like from SELECT). For action queries (INSERT, UPDATE, DELETE), use `ExecSQL`."],
      hints: ["Does an INSERT query return a dataset of rows?", "What method should you use for action queries?"]
    }
    ]
  },
  {
    id: "loops_validation",
    name: "Loops & Input Validation",
    description: "Filtering user entry errors and repeating logic.",
    commonBugs: "Infinite repeat-until loops; using = instead of :=; misplaced semicolons.",
    tasks: [
    {
      goal: "Create a loop that asks for input until the user enters a positive number.",
      points: 40,
      code: "var\n  num: integer;\nbegin\n  repeat\n    num := StrToInt(InputBox('Enter', 'Positive number:', '0'));\n  // BUG: Until condition is backwards\n  until num < 0;\nend;",
      bugsExplanation: ["The loop repeats `until` the condition is true. It should stop when `num > 0`."],
      hints: ["When should the repeat loop STOP?", "Translate `until num < 0` to English."]
    },
    {
      goal: "Create a loop that asks for input until the user enters a positive number. (Advanced Level)",
      points: 60,
      code: "var\n  num: integer;\nbegin\n  repeat\n    num := StrToInt(InputBox('Enter', 'Positive number:', '0'));\n  // BUG: (Advanced) Multiple issues. Until condition is backwards\n  until num < 0;\nend;",
      bugsExplanation: ["The loop repeats `until` the condition is true. It should stop when `num > 0`."],
      hints: ["When should the repeat loop STOP?", "Translate `until num < 0` to English."]
    }
    ]
  },
  {
    id: "oop_delphi",
    name: "Object-Oriented Delphi",
    description: "Creating custom classes, constructors, methods, and private fields.",
    commonBugs: "Forgetting TObject inheritance; missing F prefix for private variables; forgetting to instantiate with .Create; not returning a value in custom Functions.",
    tasks: [
    {
      goal: "Instantiate an object of class TCar and call its Drive method.",
      points: 50,
      code: "var\n  myCar: TCar;\nbegin\n  // BUG: Forgot to create the object before using it\n  myCar.Drive;\nend;",
      bugsExplanation: ["In Delphi, objects are pointers and must be instantiated using `.Create` before accessing methods."],
      hints: ["Is `myCar` pointing to a valid object in memory?", "How do you allocate memory for an object?"]
    },
    {
      goal: "Instantiate an object of class TCar and call its Drive method. (Advanced Level)",
      points: 70,
      code: "var\n  myCar: TCar;\nbegin\n  // BUG: (Advanced) Multiple issues. Forgot to create the object before using it\n  myCar.Drive;\nend;",
      bugsExplanation: ["In Delphi, objects are pointers and must be instantiated using `.Create` before accessing methods."],
      hints: ["Is `myCar` pointing to a valid object in memory?", "How do you allocate memory for an object?"]
    }
    ]
  },
  {
    id: "string_grids",
    name: "StringGrid Manipulation",
    description: "Displaying tabular data, nested grid cells, and cell editing.",
    commonBugs: "Swapping columns and rows in Cells[Col, Row] (which is the reverse of array[Row, Col]); forgetting 0-indexing of StringGrids; incorrect RowCount increments.",
    tasks: [
    {
      goal: "Set the text of the top-left cell in a StringGrid to 'Header'.",
      points: 30,
      code: "begin\n  // BUG: StringGrid cells are 0-indexed\n  StringGrid1.Cells[1, 1] := 'Header';\nend;",
      bugsExplanation: ["StringGrid columns and rows start at index 0. So the top-left cell is `Cells[0, 0]`."],
      hints: ["Where do StringGrid indices start?", "What is the index of the first row and column?"]
    },
    {
      goal: "Set the text of the top-left cell in a StringGrid to 'Header'. (Advanced Level)",
      points: 50,
      code: "begin\n  // BUG: (Advanced) Multiple issues. StringGrid cells are 0-indexed\n  StringGrid1.Cells[1, 1] := 'Header';\nend;",
      bugsExplanation: ["StringGrid columns and rows start at index 0. So the top-left cell is `Cells[0, 0]`."],
      hints: ["Where do StringGrid indices start?", "What is the index of the first row and column?"]
    }
    ]
  },
  {
    id: "functions_procedures",
    name: "Functions vs Procedures",
    description: "Modular programming blocks. Functions return values, procedures do not.",
    commonBugs: "Using a function without assigning its result; forgetting the Result keyword.",
    tasks: [
    {
      goal: "Fix the function so it successfully returns the sum.",
      points: 40,
      code: "function Add(A, B: integer): integer;\nbegin\n  // BUG: Not assigning the return value correctly\n  Add := A + B;\nend;",
      bugsExplanation: ["While older Pascal used the function name (e.g. `Add := A + B`), modern Delphi standard is to use the `Result` keyword."],
      hints: ["What special variable is used in Delphi to return a value from a function?"]
    },
    {
      goal: "Fix the function so it successfully returns the sum. (Advanced Level)",
      points: 60,
      code: "function Add(A, B: integer): integer;\nbegin\n  // BUG: (Advanced) Multiple issues. Not assigning the return value correctly\n  Add := A + B;\nend;",
      bugsExplanation: ["While older Pascal used the function name (e.g. `Add := A + B`), modern Delphi standard is to use the `Result` keyword."],
      hints: ["What special variable is used in Delphi to return a value from a function?"]
    }
    ]
  },
  {
    id: "dynamic_arrays",
    name: "Dynamic Arrays",
    description: "Arrays that can grow and shrink at runtime.",
    commonBugs: "Forgetting SetLength before use; Out of Bounds (they are 0-indexed unlike traditional static arrays).",
    tasks: [
    {
      goal: "Allocate memory for 5 integers in the dynamic array.",
      points: 50,
      code: "var\n  dynArr: array of integer;\nbegin\n  // BUG: Missing memory allocation\n  dynArr[0] := 10;\nend;",
      bugsExplanation: ["Dynamic arrays start empty. You must use `SetLength` to allocate memory before assigning values."],
      hints: ["How do you tell Delphi how big `dynArr` should be?"]
    },
    {
      goal: "Allocate memory for 5 integers in the dynamic array. (Advanced Level)",
      points: 70,
      code: "var\n  dynArr: array of integer;\nbegin\n  // BUG: (Advanced) Multiple issues. Missing memory allocation\n  dynArr[0] := 10;\nend;",
      bugsExplanation: ["Dynamic arrays start empty. You must use `SetLength` to allocate memory before assigning values."],
      hints: ["How do you tell Delphi how big `dynArr` should be?"]
    }
    ]
  },
  {
    id: "exception_handling",
    name: "Exception Handling",
    description: "Using try..except and try..finally blocks to handle errors gracefully.",
    commonBugs: "Failing to free objects created before a try block; catching exceptions but doing nothing.",
    tasks: [
    {
      goal: "Ensure the stringlist is freed even if an error occurs.",
      points: 50,
      code: "var sl: TStringList;\nbegin\n  sl := TStringList.Create;\n  // BUG: Missing protection block\n  sl.Add(IntToStr(10 div 0));\n  sl.Free;\nend;",
      bugsExplanation: ["If `10 div 0` causes an exception, the code jumps out and `sl.Free` is never called. Use `try..finally`."],
      hints: ["What block guarantees execution of code (like freeing memory) regardless of errors?"]
    },
    {
      goal: "Ensure the stringlist is freed even if an error occurs. (Advanced Level)",
      points: 70,
      code: "var sl: TStringList;\nbegin\n  sl := TStringList.Create;\n  // BUG: (Advanced) Multiple issues. Missing protection block\n  sl.Add(IntToStr(10 div 0));\n  sl.Free;\nend;",
      bugsExplanation: ["If `10 div 0` causes an exception, the code jumps out and `sl.Free` is never called. Use `try..finally`."],
      hints: ["What block guarantees execution of code (like freeing memory) regardless of errors?"]
    }
    ]
  }
];

export const ACCOUNTING_PRACTICAL_TOPICS = [
  {
    id: "balancing_act",
    name: "The Balancing Act",
    description: "Audit a Trial Balance that does not balance. Find which account has been placed on the wrong side.",
    commonBugs: "Assets/Expenses must be Debited; Liabilities/Equity/Incomes must be Credited. Prepaid Expenses or Carriage on Purchases placed as Credit.",
    tasks: [
    {
      goal: "Fix the ledger entries so the Trial Balance balances.",
      points: 40,
      code: "TRIAL BALANCE EXCERPT:\n\n| Details               | Debit (R) | Credit (R) |\n|-----------------------|-----------|------------|\n| Bank                  | 50,000    |            |\n| Cost of Sales         | 20,000    |            |\n| Sales                 | 80,000    |            | // BUG: Sales is income, should be Credit\n| Capital               |           | 150,000    |\n|-----------------------|-----------|------------|",
      bugsExplanation: ["Sales is an Income account. According to DEAD CLIC, Income increases on the Credit side."],
      hints: ["What type of account is Sales?", "Does Income go on the Debit or Credit side?"]
    },
    {
      goal: "Fix the ledger entries so the Trial Balance balances. (Advanced Level)",
      points: 60,
      code: "TRIAL BALANCE EXCERPT:\n\n| Details               | Debit (R) | Credit (R) |\n|-----------------------|-----------|------------|\n| Bank                  | 50,000    |            |\n| Cost of Sales         | 20,000    |            |\n| Sales                 | 80,000    |            | // BUG: (Advanced) Multiple issues. Sales is income, should be Credit\n| Capital               |           | 150,000    |\n|-----------------------|-----------|------------|",
      bugsExplanation: ["Sales is an Income account. According to DEAD CLIC, Income increases on the Credit side."],
      hints: ["What type of account is Sales?", "Does Income go on the Debit or Credit side?"]
    }
    ]
  },
  {
    id: "adjustment_hunt",
    name: "The Adjustment Hunt",
    description: "Audit an Income Statement with adjustments (unrecorded consumables, incorrect depreciation, or accrued expenses) and calculate corrected Net Profit.",
    commonBugs: "Incorrect calculation of depreciation (reducing balance vs straight line); ignoring packing material on hand; omitting interest on loan.",
    tasks: [
    {
      goal: "Adjust the Rent Expense based on the year-end note.",
      points: 50,
      code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\n\nLEDGER ACCOUNT: RENT EXPENSE\n| Details               | Amount (R) |\n|-----------------------|------------|\n| Paid so far           | 13,000     |\n\n// BUG: Wrong adjustment subtraction\nCorrected Rent Expense = 13,000 + 1,000;",
      bugsExplanation: ["Since rent is R1,000/month for 12 months, the correct expense for the year is R12,000. R13,000 was paid, meaning R1,000 is Prepaid (paid in advance) and must be SUBTRACTED."],
      hints: ["How much SHOULD have been paid for 12 months?", "If we paid more than we should have, what do we do with the extra?"]
    },
    {
      goal: "Adjust the Rent Expense based on the year-end note. (Advanced Level)",
      points: 70,
      code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\n\nLEDGER ACCOUNT: RENT EXPENSE\n| Details               | Amount (R) |\n|-----------------------|------------|\n| Paid so far           | 13,000     |\n\n// BUG: (Advanced) Multiple issues. Wrong adjustment subtraction\nCorrected Rent Expense = 13,000 + 1,000;",
      bugsExplanation: ["Since rent is R1,000/month for 12 months, the correct expense for the year is R12,000. R13,000 was paid, meaning R1,000 is Prepaid (paid in advance) and must be SUBTRACTED."],
      hints: ["How much SHOULD have been paid for 12 months?", "If we paid more than we should have, what do we do with the extra?"]
    }
    ]
  },
  {
    id: "cash_flow_leak",
    name: "The Cash Flow Leak",
    description: "Analyze a Cash Flow Statement where final net change does not match bank. Locate incorrect signs on financing or investing activities.",
    commonBugs: "Treating Share Buyback as inflow (+); treating proceeds from sale of equipment with negative sign; treating repurchase of shares as investing instead of financing.",
    tasks: [
    {
      goal: "Fix the Cash Flow from Investing Activities section.",
      points: 50,
      code: "CASH FLOW FROM INVESTING ACTIVITIES:\nPurchase of Fixed Assets: (R100,000)\nProceeds from sale of Equipment: (R20,000) // BUG: Proceeds should be positive inflow\nIncrease in Fixed Deposit: (R10,000)",
      bugsExplanation: ["'Proceeds' means receiving cash from a sale, which is a positive inflow. It should not be in brackets."],
      hints: ["When you sell equipment, does money go out or come in?", "What do brackets represent in a cash flow statement?"]
    },
    {
      goal: "Fix the Cash Flow from Investing Activities section. (Advanced Level)",
      points: 70,
      code: "CASH FLOW FROM INVESTING ACTIVITIES:\nPurchase of Fixed Assets: (R100,000)\nProceeds from sale of Equipment: (R20,000) // BUG: (Advanced) Multiple issues. Proceeds should be positive inflow\nIncrease in Fixed Deposit: (R10,000)",
      bugsExplanation: ["'Proceeds' means receiving cash from a sale, which is a positive inflow. It should not be in brackets."],
      hints: ["When you sell equipment, does money go out or come in?", "What do brackets represent in a cash flow statement?"]
    }
    ]
  },
  {
    id: "cost_accounting",
    name: "Manufacturing Cost Ledger",
    description: "Audit manufacturing cost accounts (Direct Materials, Direct Labour, Factory Overheads) and calculate unit cost of production.",
    commonBugs: "Misallocating admin or sales costs to factory overheads; failing to adjust for accrued factory wages or unrecorded raw material transfers.",
    tasks: [
    {
      goal: "Calculate the total Factory Overhead Cost.",
      points: 60,
      code: "INDIRECT MATERIALS: R10,000\nFACTORY FOREMAN SALARY: R25,000\nOFFICE STATIONERY: R5,000 // BUG: Office costs are not Factory Overheads\n\nTotal Factory Overheads = R40,000",
      bugsExplanation: ["Office Stationery is an Administration cost, not a Factory Overhead. It should be excluded from the factory calculation."],
      hints: ["Is the 'office' part of the 'factory'?", "Which of these costs directly relate to the manufacturing plant?"]
    },
    {
      goal: "Calculate the total Factory Overhead Cost. (Advanced Level)",
      points: 80,
      code: "INDIRECT MATERIALS: R10,000\nFACTORY FOREMAN SALARY: R25,000\nOFFICE STATIONERY: R5,000 // BUG: (Advanced) Multiple issues. Office costs are not Factory Overheads\n\nTotal Factory Overheads = R40,000",
      bugsExplanation: ["Office Stationery is an Administration cost, not a Factory Overhead. It should be excluded from the factory calculation."],
      hints: ["Is the 'office' part of the 'factory'?", "Which of these costs directly relate to the manufacturing plant?"]
    }
    ]
  },
  {
    id: "inventory_valuation",
    name: "FIFO & Weighted Average",
    description: "Verify closing inventory value and cost of sales under FIFO and Weighted Average cost pricing models.",
    commonBugs: "Using sales price instead of cost price; omitting carriage on purchases from FIFO cost calculations; incorrect division of total cost by stock units.",
    tasks: [
    {
      goal: "Calculate the value of closing stock using FIFO (First-In, First-Out).",
      points: 60,
      code: "JAN: Bought 10 units @ R5\nMAR: Bought 10 units @ R8\nSOLD: 15 units\nCLOSING STOCK: 5 units remaining.\n\n// BUG: Valuing closing stock at the oldest price under FIFO\nValue = 5 * R5 = R25;",
      bugsExplanation: ["Under FIFO, the FIRST items bought are the FIRST items sold. So the 5 remaining items must be from the LATEST batch (March, @ R8)."],
      hints: ["If the oldest items were sold first, which batch is left on the shelf?"]
    },
    {
      goal: "Calculate the value of closing stock using FIFO (First-In, First-Out). (Advanced Level)",
      points: 80,
      code: "JAN: Bought 10 units @ R5\nMAR: Bought 10 units @ R8\nSOLD: 15 units\nCLOSING STOCK: 5 units remaining.\n\n// BUG: (Advanced) Multiple issues. Valuing closing stock at the oldest price under FIFO\nValue = 5 * R5 = R25;",
      bugsExplanation: ["Under FIFO, the FIRST items bought are the FIRST items sold. So the 5 remaining items must be from the LATEST batch (March, @ R8)."],
      hints: ["If the oldest items were sold first, which batch is left on the shelf?"]
    }
    ]
  },
  {
    id: "bank_reconciliations",
    name: "Bank Reconciliations",
    description: "Reconcile the business Cash Book with the external Bank Statement. Find missing deposits, interest, and uncleared checks.",
    commonBugs: "Recording EFT payments in receipts; debiting service fees in Cash Book instead of bank charges; confusing outstanding deposits with outstanding checks.",
    tasks: [
    {
      goal: "Update the Cash Book with items from the Bank Statement.",
      points: 50,
      code: "CASH BOOK (Bank Account)\nBalance: R10,000\n\nBANK STATEMENT:\nBank Charges: R200\nInterest on overdraft: R500\n\n// BUG: Adding charges instead of subtracting them\nCorrected Balance = R10,000 + R200 + R500;",
      bugsExplanation: ["Bank charges and interest on overdraft decrease your bank balance. They must be recorded on the Credit (payments) side of the Cash Book."],
      hints: ["Do bank charges give you money or take your money?", "How do you reduce an asset (Bank) in accounting?"]
    },
    {
      goal: "Update the Cash Book with items from the Bank Statement. (Advanced Level)",
      points: 70,
      code: "CASH BOOK (Bank Account)\nBalance: R10,000\n\nBANK STATEMENT:\nBank Charges: R200\nInterest on overdraft: R500\n\n// BUG: (Advanced) Multiple issues. Adding charges instead of subtracting them\nCorrected Balance = R10,000 + R200 + R500;",
      bugsExplanation: ["Bank charges and interest on overdraft decrease your bank balance. They must be recorded on the Credit (payments) side of the Cash Book."],
      hints: ["Do bank charges give you money or take your money?", "How do you reduce an asset (Bank) in accounting?"]
    }
    ]
  },
  {
    id: "creditors_recon",
    name: "Creditors Reconciliation",
    description: "Match the Creditors Ledger account to the statement received from the supplier.",
    commonBugs: "Failing to account for trade discounts; recording returns as an increase in what you owe; ignoring errors on the supplier's statement.",
    tasks: [
    {
      goal: "Reconcile a return of damaged goods.",
      points: 40,
      code: "| Description                               | Amount (R) |\n|-------------------------------------------|------------|\n| CREDITORS LEDGER BALANCE                  | 5,000      |\n| We returned damaged goods to the supplier | 500        |\n|-------------------------------------------|------------|\n// BUG: Adding the return instead of subtracting it\n| Corrected Ledger Balance                  | 5,000 + 500|",
      bugsExplanation: ["Returning goods reduces what you owe the supplier. It must be debited (subtracted) from their account."],
      hints: ["If you return goods to a store, do you owe them more or less money?"]
    },
    {
      goal: "Reconcile a return of damaged goods. (Advanced Level)",
      points: 60,
      code: "| Description                               | Amount (R) |\n|-------------------------------------------|------------|\n| CREDITORS LEDGER BALANCE                  | 5,000      |\n| We returned damaged goods to the supplier | 500        |\n|-------------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Adding the return instead of subtracting it\n| Corrected Ledger Balance                  | 5,000 + 500|",
      bugsExplanation: ["Returning goods reduces what you owe the supplier. It must be debited (subtracted) from their account."],
      hints: ["If you return goods to a store, do you owe them more or less money?"]
    }
    ]
  },
  {
    id: "debtors_recon",
    name: "Debtors Reconciliation",
    description: "Ensure the Debtors Control account matches the Debtors List total.",
    commonBugs: "Failing to write off bad debts; incorrectly recording discount allowed; posting an invoice to the wrong debtor's account.",
    tasks: [
    {
      goal: "Process a debtor whose cheque was dishonoured (R/D).",
      points: 50,
      code: "| Description                               | Amount (R) |\n|-------------------------------------------|------------|\n| DEBTOR BALANCE                            | 2,000      |\n| Cheque returned (R/D)                     | 500        |\n|-------------------------------------------|------------|\n// BUG: Ignoring the R/D cheque\n| New Balance                               | 2,000      |",
      bugsExplanation: ["When a cheque is R/D (Refer to Drawer), it means the payment failed. You must reverse the original receipt, INCREASING the debtor's balance back to R2,500."],
      hints: ["If a payment bounces, does the person still owe you the money?"]
    },
    {
      goal: "Process a debtor whose cheque was dishonoured (R/D). (Advanced Level)",
      points: 70,
      code: "| Description                               | Amount (R) |\n|-------------------------------------------|------------|\n| DEBTOR BALANCE                            | 2,000      |\n| Cheque returned (R/D)                     | 500        |\n|-------------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Ignoring the R/D cheque\n| New Balance                               | 2,000      |",
      bugsExplanation: ["When a cheque is R/D (Refer to Drawer), it means the payment failed. You must reverse the original receipt, INCREASING the debtor's balance back to R2,500."],
      hints: ["If a payment bounces, does the person still owe you the money?"]
    }
    ]
  },
  {
    id: "asset_disposal",
    name: "Asset Disposal",
    description: "Calculate the profit or loss when selling a non-current asset.",
    commonBugs: "Forgetting to update depreciation to the date of sale; using cost instead of carrying value to calculate profit/loss.",
    tasks: [
    {
      goal: "Calculate the Profit or Loss on Sale.",
      points: 60,
      code: "| Description              | Amount (R) |\n|--------------------------|------------|\n| Cost of Vehicle          | 100,000    |\n| Accumulated Depreciation | 40,000     |\n| Sold for                 | 70,000     |\n|--------------------------|------------|\n// BUG: Calculating profit based on Cost Price instead of Carrying Value\n| Profit/Loss              | (30,000)   |",
      bugsExplanation: ["You must first calculate the Carrying Value (Cost - Acc Dep = R60,000). Then compare the Selling Price (R70,000) to the Carrying Value to find a R10,000 Profit."],
      hints: ["What was the vehicle ACTUALLY worth on the books (Carrying Value) before you sold it?"]
    },
    {
      goal: "Calculate the Profit or Loss on Sale. (Advanced Level)",
      points: 80,
      code: "| Description              | Amount (R) |\n|--------------------------|------------|\n| Cost of Vehicle          | 100,000    |\n| Accumulated Depreciation | 40,000     |\n| Sold for                 | 70,000     |\n|--------------------------|------------|\n// BUG: (Advanced) Multiple issues. Calculating profit based on Cost Price instead of Carrying Value\n| Profit/Loss              | (30,000)   |",
      bugsExplanation: ["You must first calculate the Carrying Value (Cost - Acc Dep = R60,000). Then compare the Selling Price (R70,000) to the Carrying Value to find a R10,000 Profit."],
      hints: ["What was the vehicle ACTUALLY worth on the books (Carrying Value) before you sold it?"]
    }
    ]
  },
  {
    id: "vat_calculation",
    name: "VAT Calculations",
    description: "Extracting VAT from inclusive amounts or adding VAT to exclusive amounts.",
    commonBugs: "Multiplying by 15% on a VAT-inclusive amount instead of using the 15/115 fraction.",
    tasks: [
    {
      goal: "Calculate the VAT amount from a VAT-inclusive price.",
      points: 40,
      code: "| Description                        | Amount (R) |\n|------------------------------------|------------|\n| Total Price (VAT Inclusive at 15%) | 115        |\n|------------------------------------|------------|\n// BUG: Calculating VAT by multiplying inclusive price by 15%\n| VAT Amount                         | 17.25      |",
      bugsExplanation: ["To extract VAT from an inclusive amount, you multiply by 15/115, not 15%. (R115 * 15/115 = R15)."],
      hints: ["If R115 represents 115% of the cost, how do you find the 15% portion?"]
    },
    {
      goal: "Calculate the VAT amount from a VAT-inclusive price. (Advanced Level)",
      points: 60,
      code: "| Description                        | Amount (R) |\n|------------------------------------|------------|\n| Total Price (VAT Inclusive at 15%) | 115        |\n|------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Calculating VAT by multiplying inclusive price by 15%\n| VAT Amount                         | 17.25      |",
      bugsExplanation: ["To extract VAT from an inclusive amount, you multiply by 15/115, not 15%. (R115 * 15/115 = R15)."],
      hints: ["If R115 represents 115% of the cost, how do you find the 15% portion?"]
    }
    ]
  },
  {
    id: "financial_ratios",
    name: "Financial Ratio Analysis",
    description: "Calculate and interpret profitability, liquidity, and solvency ratios from financial statements.",
    commonBugs: "Swapping the numerator and denominator; using total assets instead of capital employed for ROCE.",
    tasks: [
    {
      goal: "Calculate the Net Asset Value (NAV) per share.",
      points: 50,
      code: "| Description                        | Amount     |\n|------------------------------------|------------|\n| Shareholders' Equity               | 8,512,300  |\n| Number of issued shares            | 620,000    |\n|------------------------------------|------------|\n// BUG: Dividing by the wrong number or not converting to cents\n| NAV                                | 620,000 / R8,512,300 |",
      bugsExplanation: ["NAV is calculated by dividing Shareholders' Equity by the number of issued shares, not the other way around. It's usually expressed in cents."],
      hints: ["What are you trying to find the value of? A single share.", "How do you distribute the total equity across all shares?"]
    },
    {
      goal: "Calculate the Net Asset Value (NAV) per share. (Advanced Level)",
      points: 70,
      code: "| Description                        | Amount     |\n|------------------------------------|------------|\n| Shareholders' Equity               | 8,512,300  |\n| Number of issued shares            | 620,000    |\n|------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Dividing by the wrong number or not converting to cents\n| NAV                                | 620,000 / R8,512,300 |",
      bugsExplanation: ["NAV is calculated by dividing Shareholders' Equity by the number of issued shares, not the other way around. It's usually expressed in cents."],
      hints: ["What are you trying to find the value of? A single share.", "How do you distribute the total equity across all shares?"]
    }
    ]
  },
  {
    id: "cash_flow_operations",
    name: "Cash Generated from Operations",
    description: "Reconcile net profit to actual cash generated by adjusting for non-cash items and working capital changes.",
    commonBugs: "Adding instead of subtracting an increase in debtors; forgetting to add back depreciation.",
    tasks: [
    {
      goal: "Adjust the net profit for working capital changes.",
      points: 60,
      code: "| Description                                     | Amount (R) |\n|-------------------------------------------------|------------|\n| Operating profit before working capital changes | 139,000    |\n| Increase in Inventory                           | 60,000     |\n|-------------------------------------------------|------------|\n// BUG: Adding an increase in inventory to cash flow\n| Cash Generated                                  | 139,000 + 60,000 |",
      bugsExplanation: ["An increase in inventory means you SPENT cash to buy more stock. Therefore, it is a cash OUTFLOW and must be subtracted."],
      hints: ["If you have more stock in your warehouse now than before, did you spend money or receive money?"]
    },
    {
      goal: "Adjust the net profit for working capital changes. (Advanced Level)",
      points: 80,
      code: "| Description                                     | Amount (R) |\n|-------------------------------------------------|------------|\n| Operating profit before working capital changes | 139,000    |\n| Increase in Inventory                           | 60,000     |\n|-------------------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Adding an increase in inventory to cash flow\n| Cash Generated                                  | 139,000 + 60,000 |",
      bugsExplanation: ["An increase in inventory means you SPENT cash to buy more stock. Therefore, it is a cash OUTFLOW and must be subtracted."],
      hints: ["If you have more stock in your warehouse now than before, did you spend money or receive money?"]
    }
    ]
  },
  {
    id: "corporate_ethics",
    name: "Corporate Governance Scenarios",
    description: "Identify ethical violations, conflicts of interest, and apply King Code principles.",
    commonBugs: "Confusing internal audit roles with external audit roles; ignoring minority shareholders.",
    tasks: [
    {
      goal: "Identify the conflict of interest in the scenario.",
      points: 40,
      code: "SCENARIO: The CEO of Amine Traders proposes donating surplus food to a charity. The CEO's spouse runs that charity.\n\n// BUG: Approving the donation without disclosure\nDecision: Approve the donation immediately to boost CSR.",
      bugsExplanation: ["The CEO has a direct conflict of interest because their spouse runs the charity. This must be disclosed to the board, and the CEO should recuse themselves from the vote."],
      hints: ["Is there a personal connection that might influence the CEO's decision?", "What should a director do when their personal interests overlap with company decisions?"]
    },
    {
      goal: "Identify the conflict of interest in the scenario. (Advanced Level)",
      points: 60,
      code: "SCENARIO: The CEO of Amine Traders proposes donating surplus food to a charity. The CEO's spouse runs that charity.\n\n// BUG: (Advanced) Multiple issues. Approving the donation without disclosure\nDecision: Approve the donation immediately to boost CSR.",
      bugsExplanation: ["The CEO has a direct conflict of interest because their spouse runs the charity. This must be disclosed to the board, and the CEO should recuse themselves from the vote."],
      hints: ["Is there a personal connection that might influence the CEO's decision?", "What should a director do when their personal interests overlap with company decisions?"]
    }
    ]
  },
  {
    id: "stock_valuation_methods",
    name: "Stock Valuation Methods",
    description: "Apply FIFO, Weighted Average, and Specific Identification methods to value closing stock.",
    commonBugs: "Using the oldest prices for FIFO closing stock; forgetting to include carriage on purchases in unit costs.",
    tasks: [
    {
      goal: "Calculate the value of closing stock using the Weighted Average method.",
      points: 60,
      code: "| Description                        | Amount     |\n|------------------------------------|------------|\n| Total cost of goods available      | 176,750    |\n| Total units available              | 1,500      |\n| Units on hand at year end          | 270        |\n|------------------------------------|------------|\n// BUG: Simply multiplying by the last purchase price\n| Closing Stock                      | 270 * 145  |",
      bugsExplanation: ["Under Weighted Average, you must find the average cost per unit (Total Cost / Total Units) and multiply THAT by the units on hand. (R176,750 / 1500 = R117.83)."],
      hints: ["How do you find the 'average' cost of one unit?", "Divide the total money spent by the total number of items."]
    },
    {
      goal: "Calculate the value of closing stock using the Weighted Average method. (Advanced Level)",
      points: 80,
      code: "| Description                        | Amount     |\n|------------------------------------|------------|\n| Total cost of goods available      | 176,750    |\n| Total units available              | 1,500      |\n| Units on hand at year end          | 270        |\n|------------------------------------|------------|\n// BUG: (Advanced) Multiple issues. Simply multiplying by the last purchase price\n| Closing Stock                      | 270 * 145  |",
      bugsExplanation: ["Under Weighted Average, you must find the average cost per unit (Total Cost / Total Units) and multiply THAT by the units on hand. (R176,750 / 1500 = R117.83)."],
      hints: ["How do you find the 'average' cost of one unit?", "Divide the total money spent by the total number of items."]
    }
    ]
  }
];

export function getRank(score: number): string {
  if (score < 50) return "Novice";
  if (score < 150) return "Apprentice";
  if (score < 300) return "Journeyman";
  if (score < 500) return "Adept";
  if (score < 800) return "Master";
  return "Grandmaster";
}

