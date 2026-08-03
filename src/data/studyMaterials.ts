export interface StudyModule {
  id: number;
  name: string;
  concept: string;
  capsNote: string;
  interactiveExample: string;
  quizQuestion: string;
  quizOptions: string[];
  quizAnswer: string;
  proTip?: string;
}

export interface SyllabusTopic {
  id: string;
  category: "theory" | "practical";
  title: string;
  capsFocus?: string;
  trap?: string;
  tip?: string;
  examQuestion?: string;
  examAnswer?: string;
  modules?: StudyModule[];
}

export interface CheatsheetSection {
  title: string;
  content?: string;
  bulletPoints: string[];
  codeBlock?: string;
  language?: string;
}

export const IT_SYLLABUS_TOPICS: SyllabusTopic[] = [
  {
    "id": "it_normalisation",
    "category": "theory",
    "title": "Database Normalisation (1NF, 2NF, 3NF)",
    "capsFocus": "Eliminating data redundancy and update anomalies in relational databases (Paper 2, worth 15+ marks).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Un-normalised Form (UNF)",
        "concept": "UNF is raw data containing repeating groups. For example, a student record where 'Subjects' contains 'Math, IT, English' in a single cell.",
        "capsNote": "Grade 11/12 Paper 2. Identifying repeating groups.",
        "interactiveExample": "Student: [Name: John, Subjects: {Math, IT}]",
        "quizQuestion": "What is the primary characteristic of Un-normalised Form (UNF)?",
        "quizOptions": [
          "No primary keys",
          "Repeating groups in a single cell",
          "Partial dependencies"
        ],
        "quizAnswer": "Repeating groups in a single cell"
      },
      {
        "id": 2,
        "name": "Module 2: First Normal Form (1NF)",
        "concept": "To reach 1NF, we remove repeating groups so that every cell contains only one atomic value. We also ensure there is a Primary Key.",
        "capsNote": "Grade 11/12 Paper 2. Creating atomic values.",
        "interactiveExample": "Record 1: [John, Math], Record 2: [John, IT]",
        "quizQuestion": "How do you achieve 1NF?",
        "quizOptions": [
          "Remove transitive dependencies",
          "Ensure every cell holds a single atomic value",
          "Add foreign keys"
        ],
        "quizAnswer": "Ensure every cell holds a single atomic value"
      },
      {
        "id": 3,
        "name": "Module 3: 2NF and 3NF",
        "concept": "2NF removes partial dependencies (where non-key attributes depend on only part of a composite key). 3NF removes transitive dependencies (where a non-key attribute depends on another non-key attribute).",
        "capsNote": "Grade 12 Paper 2. Full normalisation to 3NF is heavily tested.",
        "interactiveExample": "2NF: Split [OrderID, ProductID, ProductName] into [Products] and [OrderDetails].",
        "quizQuestion": "Which normal form requires removing transitive dependencies?",
        "quizOptions": [
          "1NF",
          "2NF",
          "3NF"
        ],
        "quizAnswer": "3NF"
      }
    ]
  },
  {
    "id": "it_networking",
    "category": "theory",
    "title": "Network Topologies & Protocols",
    "capsFocus": "Understanding Star vs Bus topologies and protocols like TCP/IP, FTP, and HTTP (Paper 2, Question 3).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Topologies (Star vs Bus)",
        "concept": "A Star topology connects all devices to a central switch. If one cable breaks, only that node fails. A Bus topology uses a single central backbone cable; if it breaks, the whole network fails.",
        "capsNote": "Grade 11/12 Paper 2. Comparing reliability and cost.",
        "interactiveExample": "Star: Computers -> Switch. Bus: Computers -> Single Wire.",
        "quizQuestion": "In which topology does a central switch failure cause the entire network to go down?",
        "quizOptions": [
          "Bus",
          "Ring",
          "Star"
        ],
        "quizAnswer": "Star"
      },
      {
        "id": 2,
        "name": "Module 2: Network Protocols",
        "concept": "Protocols are rules for communication. TCP/IP is the foundational suite for the Internet. HTTP is for web pages, FTP for file transfers, and SMTP for sending email.",
        "capsNote": "Grade 12 Paper 2. Protocol identification.",
        "interactiveExample": "Downloading a file: FTP. Loading a website: HTTP.",
        "quizQuestion": "Which protocol is used specifically for transferring large files across a network?",
        "quizOptions": [
          "HTTP",
          "SMTP",
          "FTP",
          "POP3"
        ],
        "quizAnswer": "FTP"
      }
    ]
  },
  {
    "id": "it_hardware",
    "category": "theory",
    "title": "Hardware Components & Bottlenecks",
    "capsFocus": "Evaluating CPU, RAM, and Storage relationships to identify system performance bottlenecks (Paper 2, Question 1/2).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Processing Triangle",
        "concept": "The CPU (brain), RAM (workspace), and Storage (filing cabinet) work together. A slow component creates a bottleneck, limiting the speed of the whole system.",
        "capsNote": "Grade 10-12 Paper 2. Hardware specs and evaluation.",
        "interactiveExample": "Fast CPU + 2GB RAM = Bottleneck. The CPU waits for RAM to load data.",
        "quizQuestion": "If a computer has a 4GHz i7 CPU but only 4GB of RAM, what is the most likely cause of slow performance when running multiple apps?",
        "quizOptions": [
          "CPU is too slow",
          "Not enough RAM (thrashing occurs)",
          "Hard drive is too large"
        ],
        "quizAnswer": "Not enough RAM (thrashing occurs)"
      },
      {
        "id": 2,
        "name": "Module 2: SSD vs HDD",
        "concept": "Solid State Drives (SSDs) use flash memory (no moving parts) and are extremely fast. Hard Disk Drives (HDDs) use magnetic spinning platters and are slower but cheaper per GB.",
        "capsNote": "Grade 11/12 Paper 2. Comparing storage media.",
        "interactiveExample": "Boot time HDD: 45s. Boot time SSD: 10s.",
        "quizQuestion": "Why is an SSD faster than an HDD?",
        "quizOptions": [
          "It spins faster",
          "It uses lasers to read data",
          "It has no moving parts (uses flash memory)"
        ],
        "quizAnswer": "It has no moving parts (uses flash memory)"
      }
    ]
  },
  {
    "id": "it_cybersecurity",
    "category": "theory",
    "title": "Cybersecurity Threats & Defenses",
    "capsFocus": "Differentiating malware (Trojans, Ransomware, Phishing) and applying security measures (Paper 2, Question 6).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Types of Malware",
        "concept": "Ransomware encrypts your files until you pay. A Trojan pretends to be useful software but contains malicious code. Phishing is a social engineering trick via email.",
        "capsNote": "Grade 11/12 Paper 2. Identifying social engineering vs malware.",
        "interactiveExample": "Fake Bank Email -> Phishing. 'Free Game' virus -> Trojan.",
        "quizQuestion": "Which attack encrypts user data and demands payment for the decryption key?",
        "quizOptions": [
          "Spyware",
          "Ransomware",
          "Keylogger"
        ],
        "quizAnswer": "Ransomware"
      },
      {
        "id": 2,
        "name": "Module 2: Defense Mechanisms",
        "concept": "Antivirus software scans for known malware signatures. A Firewall monitors incoming and outgoing network traffic to block unauthorized access.",
        "capsNote": "Grade 12 Paper 2. Implementing security.",
        "interactiveExample": "Firewall blocks port 21. Antivirus quarantines a .exe file.",
        "quizQuestion": "What is the primary function of a Firewall?",
        "quizOptions": [
          "To remove viruses from a flash drive",
          "To encrypt passwords",
          "To monitor and block unauthorized network traffic"
        ],
        "quizAnswer": "To monitor and block unauthorized network traffic"
      }
    ]
  },
  {
    "id": "it_virtualisation",
    "category": "theory",
    "title": "Cloud Computing & Virtualisation",
    "capsFocus": "SaaS, IaaS, PaaS, and running Virtual Machines (Paper 2, Modern Tech Trends).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Cloud Service Models",
        "concept": "SaaS (Software as a Service) gives you an app like Gmail. IaaS (Infrastructure as a Service) gives you virtual servers. PaaS (Platform as a Service) gives developers tools to build apps.",
        "capsNote": "Grade 12 Paper 2. Differentiating cloud models.",
        "interactiveExample": "Google Drive = SaaS. AWS EC2 = IaaS.",
        "quizQuestion": "Which cloud model provides a complete, ready-to-use application over the internet?",
        "quizOptions": [
          "IaaS",
          "PaaS",
          "SaaS"
        ],
        "quizAnswer": "SaaS"
      },
      {
        "id": 2,
        "name": "Module 2: Virtual Machines (VMs)",
        "concept": "A VM is software that behaves like a separate physical computer. You can run Linux inside a window on a Windows PC using a hypervisor.",
        "capsNote": "Grade 12 Paper 2. Understanding hardware abstraction.",
        "interactiveExample": "Host OS (Windows) -> Hypervisor -> Guest OS (Ubuntu).",
        "quizQuestion": "What software creates and runs Virtual Machines?",
        "quizOptions": [
          "Compiler",
          "Hypervisor",
          "Operating System kernel"
        ],
        "quizAnswer": "Hypervisor"
      }
    ]
  },
  {
    "id": "it_delphi_strings",
    "category": "practical",
    "title": "Delphi String Manipulation",
    "capsFocus": "Using Length, Copy, Pos, Insert, Delete (Paper 1, Question 1).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Indexing & Length",
        "concept": "In Delphi, strings are 1-indexed. The first character is at position 1. `Length(sText)` returns the total number of characters.",
        "capsNote": "Grade 10-12 Paper 1. Foundation of all string manipulation.",
        "interactiveExample": "s := 'Hello'; s[1] is 'H'. Length(s) is 5.",
        "quizQuestion": "If sWord := 'Matric', what does sWord[2] return?",
        "quizOptions": [
          "M",
          "a",
          "t"
        ],
        "quizAnswer": "a"
      },
      {
        "id": 2,
        "name": "Module 2: Copy and Pos",
        "concept": "`Pos('a', sText)` finds the index of 'a'. `Copy(sText, Start, Count)` extracts a substring.",
        "capsNote": "Grade 11/12 Paper 1. Extracting data.",
        "interactiveExample": "Copy('Delphi', 1, 3) returns 'Del'.",
        "quizQuestion": "What is the result of Copy('Programming', 4, 4)?",
        "quizOptions": [
          "Prog",
          "gram",
          "ramm"
        ],
        "quizAnswer": "gram"
      }
    ]
  },
  {
    "id": "it_delphi_textfiles",
    "category": "practical",
    "title": "Text File Processing",
    "capsFocus": "AssignFile, Reset, Rewrite, Append, EOF reading loops (Paper 1, Question 2/3).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Opening Files",
        "concept": "`AssignFile(tFile, 'data.txt')` links the variable to the physical file. `Reset(tFile)` opens it for reading. `Rewrite(tFile)` creates a new file (or overwrites). `Append(tFile)` adds to an existing file.",
        "capsNote": "Grade 11/12 Paper 1. Core file handling.",
        "interactiveExample": "AssignFile(tf, 'log.txt'); Append(tf); Writeln(tf, 'New Log'); CloseFile(tf);",
        "quizQuestion": "Which command must be used to open an existing text file to add new lines at the end without erasing it?",
        "quizOptions": [
          "Reset",
          "Rewrite",
          "Append"
        ],
        "quizAnswer": "Append"
      },
      {
        "id": 2,
        "name": "Module 2: Reading Loops (EOF)",
        "concept": "To read all lines, use a `while not EOF(tFile) do` loop. Read each line using `Readln(tFile, sLine)`.",
        "capsNote": "Grade 11/12 Paper 1. Processing data files line by line.",
        "interactiveExample": "while not EOF(tf) do begin Readln(tf, sLine); end;",
        "quizQuestion": "What happens if you forget `Readln(tf, sLine)` inside the EOF loop?",
        "quizOptions": [
          "The file is deleted",
          "Infinite loop (program freezes)",
          "Syntax error"
        ],
        "quizAnswer": "Infinite loop (program freezes)"
      }
    ]
  },
  {
    "id": "it_delphi_grids",
    "category": "practical",
    "title": "2D Arrays & StringGrids",
    "capsFocus": "Populating and calculating row/column totals in a 2D array and displaying in a StringGrid (Paper 1).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: 2D Array Declaration",
        "concept": "A 2D array is a table (rows and columns). Declared as `arrScores : array[1..5, 1..3] of Integer;` (5 rows, 3 cols).",
        "capsNote": "Grade 11/12 Paper 1. Memory structures.",
        "interactiveExample": "arrScores[Row, Col] := 95;",
        "quizQuestion": "In `array[1..10, 1..4]`, what is the total number of elements that can be stored?",
        "quizOptions": [
          "14",
          "40",
          "10"
        ],
        "quizAnswer": "40"
      },
      {
        "id": 2,
        "name": "Module 2: StringGrid vs 2D Array Coordinates",
        "concept": "Arrays are [Row, Col]. StringGrids are accessed via `Cells[Col, Row]`. This coordinate swap is a massive trap!",
        "capsNote": "Grade 11/12 Paper 1. The most common matrix error.",
        "interactiveExample": "StringGrid1.Cells[iCol, iRow] := IntToStr(arr[iRow, iCol]);",
        "quizQuestion": "To place data into the 3rd Row and 2nd Column of a StringGrid, what is the correct syntax?",
        "quizOptions": [
          "Cells[3, 2]",
          "Cells[2, 3]",
          "Cells[Row, Col]"
        ],
        "quizAnswer": "Cells[2, 3]"
      }
    ]
  },
  {
    "id": "it_delphi_oop",
    "category": "practical",
    "title": "Grade 12: Object-Oriented Programming (OOP)",
    "capsFocus": "Designing and implementing classes, objects, constructors, and encapsulation (Paper 1, Question 2).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Classes vs Objects",
        "concept": "A Class is a theoretical blueprint (like a cookie cutter). An Object is an actual physical instance created from that blueprint (the cookie itself). In Delphi, a class contains attributes (variables) and methods (procedures/functions).",
        "capsNote": "Grade 11/12 Paper 1. Understanding the difference between defining a class and declaring an object.",
        "interactiveExample": "type TStudent = class\nprivate fName: string;\npublic constructor Create(sName: string);\nend;",
        "quizQuestion": "What is the primary difference between a Class and an Object?",
        "quizOptions": [
          "A class is the blueprint, an object is the instance.",
          "They are exactly the same.",
          "An object is the blueprint, a class is the instance."
        ],
        "quizAnswer": "A class is the blueprint, an object is the instance."
      },
      {
        "id": 2,
        "name": "Module 2: Encapsulation & Mutators",
        "concept": "Encapsulation means hiding the internal data (attributes) by making them 'private'. We control how the outside world interacts with this data using public Accessor (Get) and Mutator (Set) methods.",
        "capsNote": "Grade 12 Paper 1. Applying security to object data.",
        "interactiveExample": "procedure TStudent.SetMark(iMark: integer);\nbegin\n  if (iMark >= 0) and (iMark <= 100) then\n    fMark := iMark;\nend;",
        "quizQuestion": "Why do we make class attributes (fields) private?",
        "quizOptions": [
          "To make the code run faster.",
          "To protect the data from direct, unsafe modification from outside.",
          "Because Delphi requires all variables to be private."
        ],
        "quizAnswer": "To protect the data from direct, unsafe modification from outside."
      },
      {
        "id": 3,
        "name": "Module 3: Instantiation & Constructors",
        "concept": "To bring an object to life in RAM, we must instantiate it using the 'Create' constructor. If you try to use an object variable before calling its constructor, Delphi will throw a fatal Access Violation!",
        "capsNote": "Grade 12 Paper 1. Managing object memory lifetimes.",
        "interactiveExample": "var objLearner : TStudent;\nbegin\n  objLearner := TStudent.Create('John');\n  // Now safe to use objLearner\nend;",
        "quizQuestion": "What error occurs if you call a method on an object before instantiating it with Create?",
        "quizOptions": [
          "Syntax Error (Compilation)",
          "Access Violation (Runtime Error)",
          "Out of Bounds Error"
        ],
        "quizAnswer": "Access Violation (Runtime Error)"
      }
    ]
  },
  {
    "id": "it_delphi_sql_params",
    "category": "practical",
    "title": "Grade 12: Database & SQL Integration",
    "capsFocus": "Executing SQL statements dynamically from Delphi via ADO components (Paper 1, Question 4).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: DML vs DDL",
        "concept": "SQL has two main languages. DDL (Data Definition) builds the structure (CREATE, ALTER). DML (Data Manipulation) interacts with the records inside (SELECT, INSERT, UPDATE, DELETE). In Matric, you focus almost exclusively on DML.",
        "capsNote": "Grade 11/12 Paper 1. Understanding the scope of required SQL.",
        "interactiveExample": "SELECT * FROM Clients WHERE Age > 18 (This is a DML query).",
        "quizQuestion": "Which of the following SQL commands is part of DDL (Data Definition Language)?",
        "quizOptions": [
          "UPDATE",
          "INSERT",
          "CREATE TABLE",
          "SELECT"
        ],
        "quizAnswer": "CREATE TABLE"
      },
      {
        "id": 2,
        "name": "Module 2: The ExecSQL vs Open Trap",
        "concept": "Delphi executes SQL queries in two different ways. If the query returns a dataset table (like SELECT), you MUST use `ADOQuery.Open`. If the query modifies the database without returning a table (INSERT, UPDATE, DELETE), you MUST use `ADOQuery.ExecSQL`.",
        "capsNote": "Grade 11/12 Paper 1. This is the most common cause of runtime crashes in Question 4.",
        "interactiveExample": "SQL.Add('DELETE FROM Users'); \nADOQuery1.ExecSQL;",
        "quizQuestion": "Which Delphi ADOQuery method must be used to safely execute an UPDATE statement?",
        "quizOptions": [
          "ADOQuery.Open",
          "ADOQuery.ExecSQL",
          "ADOQuery.Active := True"
        ],
        "quizAnswer": "ADOQuery.ExecSQL"
      },
      {
        "id": 3,
        "name": "Module 3: Parameterized Queries",
        "concept": "Never build SQL strings manually with '+' (e.g. 'WHERE Name = ' + sName). If the variable contains an apostrophe (like O'Connor), it crashes the SQL engine! Instead, use parameters marked with a colon ':' to inject data safely.",
        "capsNote": "Grade 12 Paper 1. Preventing crashes and SQL injection.",
        "interactiveExample": "SQL.Add('UPDATE Users SET Name = :PName'); \nParameters.ParamByName('PName').Value := 'O''Connor';",
        "quizQuestion": "What character is used to denote a parameter in a Delphi ADO SQL string?",
        "quizOptions": [
          "?",
          "$",
          ":",
          "@"
        ],
        "quizAnswer": ":"
      }
    ]
  },
  {
    "id": "it_delphi_sort_parallel",
    "category": "practical",
    "title": "Sorting Parallel Arrays",
    "capsFocus": "Bubble or Selection sort across multiple synchronized arrays (Paper 1).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Bubble Sort Concept",
        "concept": "Bubble Sort compares adjacent elements and swaps them if they are in the wrong order. It repeats this until the array is sorted.",
        "capsNote": "Grade 11/12 Paper 1. Array sorting algorithms.",
        "interactiveExample": "[5, 3, 4] -> swap 5&3 -> [3, 5, 4] -> swap 5&4 -> [3, 4, 5]",
        "quizQuestion": "If sorting in Ascending order, when does a swap occur?",
        "quizOptions": [
          "When left > right",
          "When left < right",
          "When left = right"
        ],
        "quizAnswer": "When left > right"
      },
      {
        "id": 2,
        "name": "Module 2: Parallel Swapping",
        "concept": "When sorting parallel arrays (e.g., Names and Marks), if you swap the Marks, you MUST also swap the Names at the exact same indices, otherwise the data disconnects!",
        "capsNote": "Grade 11/12 Paper 1. Keeping parallel data intact.",
        "interactiveExample": "Swap(arrMarks); Swap(arrNames);",
        "quizQuestion": "Why must parallel arrays be swapped simultaneously?",
        "quizOptions": [
          "To keep the data linked together",
          "To save processing time",
          "To prevent compilation errors"
        ],
        "quizAnswer": "To keep the data linked together"
      }
    ]
  },
  {
    "id": "it_math_ordinals",
    "category": "practical",
    "title": "Mathematical Modulo & Div",
    "capsFocus": "Extracting digits from numbers or converting bases (Paper 1 logic).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: DIV and MOD",
        "concept": "`DIV` performs integer division (throws away the remainder). `MOD` gives you ONLY the remainder.",
        "capsNote": "Grade 10-12 Paper 1. Crucial for digit extraction.",
        "interactiveExample": "17 DIV 5 = 3. 17 MOD 5 = 2.",
        "quizQuestion": "What is the result of 23 MOD 10?",
        "quizOptions": [
          "2.3",
          "2",
          "3"
        ],
        "quizAnswer": "3"
      },
      {
        "id": 2,
        "name": "Module 2: Digit Extraction",
        "concept": "To extract the last digit of a number, use `MOD 10`. To chop off the last digit, use `DIV 10`. This is used in ISBN/ID number validations.",
        "capsNote": "Grade 11/12 Paper 1. ID number verification algorithms.",
        "interactiveExample": "Num := 145. LastDigit := 145 MOD 10 (which is 5).",
        "quizQuestion": "How do you remove the last digit from an integer variable `Num`?",
        "quizOptions": [
          "Num := Num MOD 10",
          "Num := Num DIV 10",
          "Num := Trunc(Num)"
        ],
        "quizAnswer": "Num := Num DIV 10"
      }
    ]
  }
];

export const ACCOUNTING_SYLLABUS_TOPICS: SyllabusTopic[] = [
  {
    "id": "acc_grade10_equation",
    "category": "theory",
    "title": "Grade 10: The Accounting Equation",
    "capsFocus": "Understanding how Assets, Owners Equity, and Liabilities balance (Paper 1 focus).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Balancing Act",
        "concept": "The core rule of accounting is that everything the business owns (Assets) was either funded by the owner's own money (Owner's Equity) or borrowed money (Liabilities). Hence: Assets = Owner's Equity + Liabilities.",
        "capsNote": "Paper 1 (Financial Accounting). This is the foundation of the Balance Sheet.",
        "interactiveExample": "Asset (R10,000 Delivery Bike) = Equity (R6,000 from savings) + Liability (R4,000 bank loan)",
        "quizQuestion": "If a business has Assets of R50,000 and Liabilities of R20,000, what is the Owner's Equity?",
        "quizOptions": [
          "R70,000",
          "R30,000",
          "R20,000",
          "R50,000"
        ],
        "quizAnswer": "R30,000"
      },
      {
        "id": 2,
        "name": "Module 2: Impact of Incomes & Expenses",
        "concept": "Owner's Equity isn't just starting capital. It grows when the business makes an Income (like sales) and shrinks when the business has an Expense (like rent). Income increases OE, Expenses decrease OE.",
        "capsNote": "Paper 1 (Income Statement). Understanding how net profit affects equity.",
        "interactiveExample": "Start Equity (R100) + Sales Income (R50) - Rent Expense (R20) = New Equity (R130)",
        "quizQuestion": "How does paying the monthly electricity bill (R500) affect the accounting equation?",
        "quizOptions": [
          "Increases Assets, Increases OE",
          "Decreases Assets (Bank), Decreases OE (Expense)",
          "Increases Liabilities, Decreases OE",
          "No effect"
        ],
        "quizAnswer": "Decreases Assets (Bank), Decreases OE (Expense)"
      },
      {
        "id": 3,
        "name": "Module 3: Double Entry & The Equation",
        "concept": "Every single transaction affects at least two accounts. If an asset increases, another asset must decrease, or a liability/equity must increase to keep the equation balanced.",
        "capsNote": "Paper 1 (General Ledger). Testing the double-entry principle.",
        "interactiveExample": "Buy inventory cash (R5,000): Asset (Inventory) increases R5,000. Asset (Bank) decreases R5,000. Net effect on Assets = R0. Equation remains balanced.",
        "quizQuestion": "A business buys a computer on credit. How does this affect the accounting equation?",
        "quizOptions": [
          "Increases Assets, Decreases OE",
          "Decreases Assets, Increases Liabilities",
          "Increases Assets, Increases Liabilities",
          "Increases Assets, Increases OE"
        ],
        "quizAnswer": "Increases Assets, Increases Liabilities"
      }
    ]
  },
  {
    "id": "acc_gaap",
    "category": "theory",
    "title": "GAAP Principles",
    "capsFocus": "Matching, Prudence, Materiality, Business Entity principles (Paper 1 Theory).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Matching Principle",
        "concept": "Incomes and expenses must be recorded in the specific financial year they occurred, regardless of when cash exchanged hands. This is why we have Year-End Adjustments.",
        "capsNote": "Grade 10-12 Paper 1. Foundation of all accruals.",
        "interactiveExample": "December Rent paid in January. It must be recorded as an expense in December.",
        "quizQuestion": "Which principle dictates that an expense must be recorded in the year it was incurred?",
        "quizOptions": [
          "Matching Concept",
          "Business Entity",
          "Prudence"
        ],
        "quizAnswer": "Matching Concept"
      },
      {
        "id": 2,
        "name": "Module 2: Prudence",
        "concept": "Prudence means being conservative. Never overstate assets or profits; never understate liabilities or expenses. Always anticipate losses.",
        "capsNote": "Grade 11/12 Paper 1. Justifies writing off bad debts.",
        "interactiveExample": "If a debtor might not pay, create a Provision for Bad Debts.",
        "quizQuestion": "Which principle ensures that a business doesn't look more profitable than it actually is?",
        "quizOptions": [
          "Going Concern",
          "Materiality",
          "Prudence"
        ],
        "quizAnswer": "Prudence"
      }
    ]
  },
  {
    "id": "acc_audit_opinions",
    "category": "theory",
    "title": "Independent Audit Reports",
    "capsFocus": "Unqualified, Qualified, Disclaimer, and Adverse opinions (Paper 1 Corporate Governance).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Unqualified Report",
        "concept": "The best outcome. 'Unqualified' means the auditor has NO reservations. The financial statements are a fair reflection of the business. It is a 'clean' bill of health.",
        "capsNote": "Grade 12 Paper 1. Distinguishing report types.",
        "interactiveExample": "Auditor: 'The statements fairly present the financial position.'",
        "quizQuestion": "Which audit report is the best possible outcome for a company?",
        "quizOptions": [
          "Qualified",
          "Adverse",
          "Unqualified"
        ],
        "quizAnswer": "Unqualified"
      },
      {
        "id": 2,
        "name": "Module 2: Qualified vs Disclaimer",
        "concept": "Qualified: The report is clean EXCEPT for one specific issue (e.g. missing inventory records). Disclaimer: The auditor could not get enough evidence to form any opinion at all.",
        "capsNote": "Grade 12 Paper 1. Analyzing corporate governance scenarios.",
        "interactiveExample": "Qualified = 'Clean, except for X'. Disclaimer = 'I cannot tell you'.",
        "quizQuestion": "If an auditor is denied access to the company's bank statements and cannot verify cash balances, what report will they issue?",
        "quizOptions": [
          "Unqualified",
          "Disclaimer of Opinion",
          "Qualified"
        ],
        "quizAnswer": "Disclaimer of Opinion"
      }
    ]
  },
  {
    "id": "acc_depreciation",
    "category": "theory",
    "title": "Depreciation Calculations",
    "capsFocus": "Cost Price vs Diminishing Balance methods and Asset Disposal (Paper 1 Adjustments).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Straight-Line (Cost) Method",
        "concept": "Depreciation is calculated on the original Cost Price every year. The amount remains exactly the same every year.",
        "capsNote": "Grade 10-12 Paper 1. Asset valuation.",
        "interactiveExample": "R100k Cost x 10% = R10k. Next year = R10k.",
        "quizQuestion": "Under the straight-line method, does the annual depreciation amount change each year?",
        "quizOptions": [
          "Yes, it decreases",
          "Yes, it increases",
          "No, it stays the same"
        ],
        "quizAnswer": "No, it stays the same"
      },
      {
        "id": 2,
        "name": "Module 2: Diminishing Balance Method",
        "concept": "Calculated on the Carrying Value (Cost - Accumulated Depreciation). The depreciation amount gets smaller every year.",
        "capsNote": "Grade 11/12 Paper 1. Careful calculation required.",
        "interactiveExample": "Yr 1: R100k x 10% = R10k. Yr 2: (R100k - R10k) x 10% = R9k.",
        "quizQuestion": "To calculate diminishing balance depreciation, you multiply the percentage by the...",
        "quizOptions": [
          "Cost Price",
          "Carrying Value",
          "Accumulated Depreciation"
        ],
        "quizAnswer": "Carrying Value"
      }
    ]
  },
  {
    "id": "acc_inventory_fifo_wa",
    "category": "theory",
    "title": "Inventory Valuation (FIFO vs WA)",
    "capsFocus": "Calculating closing stock using First-In-First-Out or Weighted Average methods (Paper 2, Question 1).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: First-In-First-Out (FIFO)",
        "concept": "Assumes the oldest stock is sold first. The closing stock on hand is valued using the most recent (newest) purchase prices.",
        "capsNote": "Grade 11/12 Paper 2. Accurate closing stock valuation.",
        "interactiveExample": "Bought Jan: R10. Bought Dec: R15. Stock left at year-end is valued at R15.",
        "quizQuestion": "In FIFO, the closing stock is valued based on the prices of the...",
        "quizOptions": [
          "Oldest purchases",
          "Average of all purchases",
          "Most recent purchases"
        ],
        "quizAnswer": "Most recent purchases"
      },
      {
        "id": 2,
        "name": "Module 2: Weighted Average (WA)",
        "concept": "Total Value of Goods Available divided by Total Units Available. It smooths out price fluctuations.",
        "capsNote": "Grade 11/12 Paper 2. Cost calculation.",
        "interactiveExample": "(Total R1,000 / 100 units) = R10 average per unit.",
        "quizQuestion": "What is included in the 'Total Value of Goods Available' for WA?",
        "quizOptions": [
          "Only purchases",
          "Opening Stock + Purchases + Carriage Inwards",
          "Closing Stock + Sales"
        ],
        "quizAnswer": "Opening Stock + Purchases + Carriage Inwards"
      }
    ]
  },
  {
    "id": "acc_manufacturing",
    "category": "practical",
    "title": "Manufacturing Ledger Accounts",
    "capsFocus": "Raw Materials, Work in Process, and Finished Goods accounts (Paper 2, Question 3/4).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Direct vs Indirect Costs",
        "concept": "Direct Costs (Raw Materials, Direct Labour) are tied directly to making the product. Indirect Costs (Factory Overheads like factory rent/electricity) are necessary but cannot be traced to a single unit.",
        "capsNote": "Grade 10-12 Paper 2. Production cost statement foundation.",
        "interactiveExample": "Direct = Wood for a desk. Indirect = Factory supervisor salary.",
        "quizQuestion": "Is the salary of the factory cleaner a direct or indirect cost?",
        "quizOptions": [
          "Direct",
          "Indirect"
        ],
        "quizAnswer": "Indirect"
      },
      {
        "id": 2,
        "name": "Module 2: Work in Process (WIP)",
        "concept": "The WIP account collects all manufacturing costs: Raw Materials Issued + Direct Labour + Factory Overheads. After adjusting for opening/closing WIP, the balancing figure is the Cost of Production of Finished Goods.",
        "capsNote": "Grade 11/12 Paper 2. The most critical ledger account in manufacturing.",
        "interactiveExample": "WIP Debit = Costs. WIP Credit = Finished Goods sent to storeroom.",
        "quizQuestion": "Where is the final 'Cost of Production' transferred to from the WIP account?",
        "quizOptions": [
          "Cost of Sales",
          "Trading Account",
          "Finished Goods Account"
        ],
        "quizAnswer": "Finished Goods Account"
      }
    ]
  },
  {
    "id": "acc_adjustments",
    "category": "practical",
    "title": "Year-End Adjustments",
    "capsFocus": "Income/Expenses Accrued or Prepaid affecting the Income Statement and Balance Sheet (Paper 1, Question 2).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Prepaid Expenses & Accrued Income",
        "concept": "Prepaid Expense: You paid for next year already (Asset). Accrued Income: You earned it but haven't received the cash yet (Asset). Both INCREASE your assets and must be adjusted.",
        "capsNote": "Grade 10-12 Paper 1. Trade & Other Receivables.",
        "interactiveExample": "Paid 13 months rent. The 13th month is Prepaid Expense (Asset).",
        "quizQuestion": "Where is 'Prepaid Expense' shown on the Balance Sheet?",
        "quizOptions": [
          "Current Liabilities",
          "Current Assets (Trade & Other Receivables)",
          "Non-Current Assets"
        ],
        "quizAnswer": "Current Assets (Trade & Other Receivables)"
      },
      {
        "id": 2,
        "name": "Module 2: Accrued Expenses & Income Received in Advance",
        "concept": "Accrued Expense: You owe money for an expense this year (Liability). Income Received in Advance: You got cash for next year's work (Liability). Both INCREASE your liabilities.",
        "capsNote": "Grade 10-12 Paper 1. Trade & Other Payables.",
        "interactiveExample": "Haven't paid Dec water bill yet. It is an Accrued Expense (Liability).",
        "quizQuestion": "If a tenant pays their January rent in December, how does the business record it in December?",
        "quizOptions": [
          "Accrued Income (Asset)",
          "Income Received in Advance (Liability)",
          "Prepaid Expense (Asset)"
        ],
        "quizAnswer": "Income Received in Advance (Liability)"
      }
    ]
  },
  {
    "id": "acc_reconciliation",
    "category": "practical",
    "title": "Creditors Reconciliation",
    "capsFocus": "Reconciling the Creditors Ledger account with the Statement received from the Supplier (Paper 2, Question 2).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Cross-Checking",
        "concept": "The Supplier's Statement is their view of what you owe them. Your Creditors Ledger is your view. You must identify differences (omissions, errors) and adjust the relevant side.",
        "capsNote": "Grade 11/12 Paper 2. Reconciling debts.",
        "interactiveExample": "We forgot to record an invoice -> Update Creditors Ledger. Supplier charged us twice -> Tell Supplier to fix their Statement.",
        "quizQuestion": "If the business forgot to enter a discount received in their books, which record must be updated?",
        "quizOptions": [
          "Supplier Statement",
          "Creditors Ledger"
        ],
        "quizAnswer": "Creditors Ledger"
      }
    ]
  },
  {
    "id": "acc_vat",
    "category": "practical",
    "title": "VAT Control Account",
    "capsFocus": "Calculating VAT Output vs Input and finding the amount payable/receivable from SARS (Paper 2, Question 1).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: VAT Input vs Output",
        "concept": "VAT Input: VAT you pay on purchases (You claim it back from SARS). VAT Output: VAT you collect on sales (You owe this to SARS).",
        "capsNote": "Grade 11/12 Paper 2. Core VAT principles.",
        "interactiveExample": "Buy goods: Claim VAT Input. Sell goods: Owe VAT Output.",
        "quizQuestion": "When a business sells goods to a customer, the VAT charged is called...",
        "quizOptions": [
          "VAT Input",
          "VAT Exempt",
          "VAT Output"
        ],
        "quizAnswer": "VAT Output"
      },
      {
        "id": 2,
        "name": "Module 2: Calculations (15/115)",
        "concept": "If an amount EXCLUDES VAT, multiply by 15% to find VAT. If it INCLUDES VAT, multiply by 15/115 to extract the VAT amount.",
        "capsNote": "Grade 11/12 Paper 2. Math extraction.",
        "interactiveExample": "VAT Inclusive: R115 x (15/115) = R15 VAT.",
        "quizQuestion": "An item costs R230 including VAT. How much is the VAT amount?",
        "quizOptions": [
          "R34.50",
          "R30",
          "R200"
        ],
        "quizAnswer": "R30"
      }
    ]
  },
  {
    "id": "acc_cash_flow",
    "category": "practical",
    "title": "Grade 12: Cash Flow Statement",
    "capsFocus": "Reconciling net change in cash against operating, investing, and financing items (Paper 1 core, worth 25-35 marks).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Operating Activities & Taxation Paid",
        "concept": "Operating activities show cash generated from normal business operations. A tricky part is Taxation Paid: we must calculate the actual cash paid to SARS by using the ledger account (Opening Balance + Income Statement Amount - Closing Balance).",
        "capsNote": "Grade 12 Paper 1. Understanding the cash effect of operating activities.",
        "interactiveExample": "Tax opening balance R10k (Cr). Tax for year R50k (Dr). Tax closing balance R15k (Cr). Paid = R10k + R50k - R15k = R45k.",
        "quizQuestion": "If SARS opening balance is R5,000 (Cr), income tax for the year is R50,000, and closing balance is R8,000 (Cr). How much tax was paid?",
        "quizOptions": [
          "R47,000",
          "R53,000",
          "R50,000",
          "R45,000"
        ],
        "quizAnswer": "R47,000"
      },
      {
        "id": 2,
        "name": "Module 2: Investing Activities (Fixed Assets)",
        "concept": "This section records cash flows from buying and selling non-current assets. Selling an asset brings cash IN (+), while purchasing an asset takes cash OUT (-). Remember, non-cash items like depreciation are ignored here.",
        "capsNote": "Grade 12 Paper 1. Analyzing cash movements from fixed assets.",
        "interactiveExample": "Bought new vehicle for R200,000 (Outflow). Sold old equipment for R50,000 (Inflow).",
        "quizQuestion": "How do you show the purchase of a new delivery vehicle for R300,000 on the Cash Flow Statement?",
        "quizOptions": [
          "Positive R300,000",
          "Negative (R300,000) in brackets",
          "It is not shown"
        ],
        "quizAnswer": "Negative (R300,000) in brackets"
      },
      {
        "id": 3,
        "name": "Module 3: Financing Activities (Share Capital & Dividends)",
        "concept": "Financing activities relate to how the business is funded: issuing/buying back shares and taking/repaying loans. Dividends paid (cash out) must be calculated using opening/closing shareholders for dividends.",
        "capsNote": "Grade 12 Paper 1. Tracking capital structure changes.",
        "interactiveExample": "Issued shares for R500,000 (Inflow). Paid dividends of R100,000 (Outflow).",
        "quizQuestion": "A company issues new shares to the public for R1,000,000 cash. How is this recorded?",
        "quizOptions": [
          "Operating Activities: +R1,000,000",
          "Investing Activities: +R1,000,000",
          "Financing Activities: +R1,000,000"
        ],
        "quizAnswer": "Financing Activities: +R1,000,000"
      }
    ]
  },
  {
    "id": "acc_ratio_analysis",
    "category": "practical",
    "title": "Financial Ratio Analysis",
    "capsFocus": "Interpreting liquidity, solvency, return, and risk indicators to advise shareholders (Paper 1, Question 4).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Liquidity (Current Ratio)",
        "concept": "Liquidity measures if a business can pay its short-term debts. The Current Ratio compares Current Assets to Current Liabilities. The ideal ratio is roughly 2:1.",
        "capsNote": "Grade 11/12 Paper 1. Assessing short-term survival.",
        "interactiveExample": "Assets R200k / Liabilities R100k = 2:1. Good liquidity.",
        "quizQuestion": "If a company has a Current Ratio of 0.5:1, what does this indicate?",
        "quizOptions": [
          "They have too much cash",
          "They struggle to pay short-term debts",
          "They are highly profitable"
        ],
        "quizAnswer": "They struggle to pay short-term debts"
      },
      {
        "id": 2,
        "name": "Module 2: Solvency & Gearing",
        "concept": "Solvency (Total Assets : Total Liabilities) shows long-term survival. Gearing (Debt/Equity Ratio) shows risk: how much is funded by loans vs owner's equity.",
        "capsNote": "Grade 12 Paper 1. Advising on taking new loans.",
        "interactiveExample": "High gearing (>0.5:1) = High Risk. The business relies heavily on borrowed money.",
        "quizQuestion": "Which ratio specifically measures financial risk related to long-term borrowing?",
        "quizOptions": [
          "Acid Test Ratio",
          "Debt/Equity Ratio",
          "Operating Profit Margin"
        ],
        "quizAnswer": "Debt/Equity Ratio"
      }
    ]
  },
  {
    "id": "acc_bank_recon",
    "category": "practical",
    "title": "Bank Reconciliation Statement",
    "capsFocus": "Updating the Cash Book and drafting the Bank Reconciliation Statement (Paper 2, worth 15-20 marks).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Mirror Principle",
        "concept": "Your Cash Book represents your perspective (money in the bank is an Asset = Debit). The Bank Statement represents the bank's perspective (your money in the bank is a Liability to them = Credit). They are mirrors!",
        "capsNote": "Paper 2 focus. Understanding the mirrored relationship is crucial.",
        "interactiveExample": "Cash Book: R5,000 (Dr). Bank Statement: R5,000 (Cr).",
        "quizQuestion": "If the bank statement shows a 'Credit Balance of R10,000', does the business have money in the bank or an overdraft?",
        "quizOptions": [
          "Money in the bank (Favourable)",
          "Overdraft (Unfavourable)"
        ],
        "quizAnswer": "Money in the bank (Favourable)"
      },
      {
        "id": 2,
        "name": "Module 2: Updating the Cash Journals",
        "concept": "The bank knows things we don't know yet (bank charges, interest on overdraft, direct deposits). We must update our Cash Receipts Journal (CRJ) and Cash Payments Journal (CPJ) with these items before we reconcile.",
        "capsNote": "Paper 2 focus. The Cash Book must reflect all actual bank transactions first.",
        "interactiveExample": "Bank Statement shows R50 bank charges. We record this in the CPJ. Bank Statement shows a direct deposit of R500. We record this in the CRJ.",
        "quizQuestion": "A tenant pays rent via EFT directly into the business bank account. Where is this first recorded by the business?",
        "quizOptions": [
          "Bank Reconciliation Statement",
          "Cash Receipts Journal (CRJ)",
          "Cash Payments Journal (CPJ)"
        ],
        "quizAnswer": "Cash Receipts Journal (CRJ)"
      },
      {
        "id": 3,
        "name": "Module 3: The Bank Reconciliation Statement",
        "concept": "After updating journals, we reconcile our new Bank Account balance with the Bank Statement. We list items we know about that the bank hasn't processed yet (outstanding deposits, outstanding cheques/EFTs).",
        "capsNote": "Paper 2 focus. Reconciling the timing differences.",
        "interactiveExample": "Debit Balance per Bank Account + Credit Outstanding Deposits - Debit Outstanding EFTs = Balance per Bank Statement.",
        "quizQuestion": "Where do you record an 'Outstanding Deposit' on the Bank Reconciliation Statement?",
        "quizOptions": [
          "Debit Column",
          "Credit Column",
          "It is not recorded"
        ],
        "quizAnswer": "Credit Column"
      }
    ]
  },
  {
    "id": "acc_retained_income",
    "category": "practical",
    "title": "Retained Income Note",
    "capsFocus": "Constructing the Retained Income note for Companies (Paper 1, Question 2/3).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: The Core Structure",
        "concept": "Retained Income is the profit a company keeps after paying taxes and dividends. Formula: Balance at beginning + Net Profit after tax - Dividends (Paid + Recommended) - Share Buyback deficit = Balance at end.",
        "capsNote": "Grade 12 Paper 1. Foundation for the Balance Sheet equity section.",
        "interactiveExample": "Start R100k + Profit R50k - Dividends R20k = End R130k.",
        "quizQuestion": "Which of the following decreases Retained Income?",
        "quizOptions": [
          "Net Profit After Tax",
          "Dividends Paid & Recommended",
          "Issuing new shares"
        ],
        "quizAnswer": "Dividends Paid & Recommended"
      }
    ]
  },
  {
    "id": "acc_ethics_controls",
    "category": "practical",
    "title": "Ethics and Internal Controls",
    "capsFocus": "Suggesting internal controls to prevent theft, fraud, and negligence (Paper 1 & 2 integration).",
    "modules": [
      {
        "id": 1,
        "name": "Module 1: Division of Duties",
        "concept": "The best internal control is dividing tasks so no single person controls an entire process from start to finish. This prevents fraud because it would require collusion to steal.",
        "capsNote": "Grade 10-12 Papers 1 & 2. Corporate Governance.",
        "interactiveExample": "Person A authorizes payment. Person B loads the EFT. Person C releases the EFT.",
        "quizQuestion": "Why is 'Division of Duties' an effective internal control?",
        "quizOptions": [
          "It speeds up the process",
          "It saves money on salaries",
          "It requires two or more people to collude to commit fraud"
        ],
        "quizAnswer": "It requires two or more people to collude to commit fraud"
      }
    ]
  }
];

export const IT_CHEATSHEET: CheatsheetSection[] = [
  {
    title: "Delphi Quick Reference",
    bulletPoints: [
      "StringGrid: StringGrid1.Cells[Col, Row] := 'Data';",
      "2D Array: arr[Row, Col] := Data;",
      "Random Range: iRand := RandomRange(1, 10); // 1 to 9",
      "TextFile Reset: Reset() opens for reading.",
      "TextFile Append: Append() opens for adding.",
      "ADOQuery Select: ADOQuery.Open;",
      "ADOQuery Mod: ADOQuery.ExecSQL;"
    ],
    codeBlock: "var\n  tf: TextFile;\nbegin\n  AssignFile(tf, 'log.txt');\n  Append(tf);\n  Writeln(tf, 'New Log');\n  CloseFile(tf);\nend;",
    language: "pascal"
  }
];

export const ACCOUNTING_CHEATSHEET: CheatsheetSection[] = [
  {
    title: "Financial Statements Quick Checks",
    bulletPoints: [
      "Assets = Owners Equity + Liabilities",
      "Gross Profit = Sales - Cost of Sales",
      "Operating Profit = Gross Profit + Operating Incomes - Operating Expenses",
      "Taxation Paid: Always a negative outflow (-), written inside brackets.",
      "Dividends Paid: Outflow (-), calculated as: Interim Dividend + Last Year's Unpaid Final Dividend."
    ]
  }
];
