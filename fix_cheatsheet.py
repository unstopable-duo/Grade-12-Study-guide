with open("src/data/studyMaterials.ts", "r") as f:
    code = f.read()

target = """export interface CheatsheetSection {
  title: string;
  content: string[];
}"""

replacement = """export interface CheatsheetSection {
  title: string;
  bulletPoints: string[];
  codeBlock?: string;
  language?: string;
}"""

target2 = """export const IT_CHEATSHEET: CheatsheetSection[] = [
  {
    title: "Delphi Quick Reference",
    content: [
      "StringGrid: StringGrid1.Cells[Col, Row] := 'Data';",
      "2D Array: arr[Row, Col] := Data;",
      "Random Range: iRand := RandomRange(1, 10); // 1 to 9",
      "TextFile Reset: Reset() opens for reading.",
      "TextFile Append: Append() opens for adding.",
      "ADOQuery Select: ADOQuery.Open;",
      "ADOQuery Mod: ADOQuery.ExecSQL;"
    ]
  }
];

export const ACCOUNTING_CHEATSHEET: CheatsheetSection[] = [
  {
    title: "Financial Statements Quick Checks",
    content: [
      "Assets = Owners Equity + Liabilities",
      "Gross Profit = Sales - Cost of Sales",
      "Operating Profit = Gross Profit + Operating Incomes - Operating Expenses",
      "Taxation Paid: Always a negative outflow (-), written inside brackets.",
      "Dividends Paid: Outflow (-), calculated as: Interim Dividend + Last Year's Unpaid Final Dividend."
    ]
  }
];"""

replacement2 = """export const IT_CHEATSHEET: CheatsheetSection[] = [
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
    codeBlock: "var\\n  tf: TextFile;\\nbegin\\n  AssignFile(tf, 'log.txt');\\n  Append(tf);\\n  Writeln(tf, 'New Log');\\n  CloseFile(tf);\\nend;",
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
];"""

if target in code and target2 in code:
    code = code.replace(target, replacement).replace(target2, replacement2)
    with open("src/data/studyMaterials.ts", "w") as f:
        f.write(code)
    print("Success")
else:
    print("Failed to find target")

