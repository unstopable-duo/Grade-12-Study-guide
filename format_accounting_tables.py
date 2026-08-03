import re

with open("src/types.ts", "r") as f:
    code = f.read()

# Replace The Balancing Act
code = code.replace(
    'code: "TRIAL BALANCE EXCERPT:\\n\\nDEBIT:\\nBank: R50,000\\nCost of Sales: R20,000\\nSales: R80,000 // BUG: Sales is income, should be Credit\\n\\nCREDIT:\\nCapital: R150,000",',
    'code: "TRIAL BALANCE EXCERPT:\\n\\n| Details               | Debit (R) | Credit (R) |\\n|-----------------------|-----------|------------|\\n| Bank                  | 50,000    |            |\\n| Cost of Sales         | 20,000    |            |\\n| Sales                 | 80,000    |            | // BUG: Sales is income, should be Credit\\n| Capital               |           | 150,000    |\\n|-----------------------|-----------|------------|",')

code = code.replace(
    'code: "TRIAL BALANCE EXCERPT:\\n\\nDEBIT:\\nBank: R50,000\\nCost of Sales: R20,000\\nSales: R80,000 // BUG: (Advanced) Multiple issues. Sales is income, should be Credit\\n\\nCREDIT:\\nCapital: R150,000",',
    'code: "TRIAL BALANCE EXCERPT:\\n\\n| Details               | Debit (R) | Credit (R) |\\n|-----------------------|-----------|------------|\\n| Bank                  | 50,000    |            |\\n| Cost of Sales         | 20,000    |            |\\n| Sales                 | 80,000    |            | // BUG: (Advanced) Multiple issues. Sales is income, should be Credit\\n| Capital               |           | 150,000    |\\n|-----------------------|-----------|------------|",')

# Replace The Adjustment Hunt
code = code.replace(
    'code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\\n\\nLEDGER:\\nRent Expense (Paid so far): R13,000\\n\\n// BUG: Wrong adjustment subtraction\\nCorrected Rent Expense = R13,000 + R1,000;",',
    'code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\\n\\nLEDGER ACCOUNT: RENT EXPENSE\\n| Details               | Amount (R) |\\n|-----------------------|------------|\\n| Paid so far           | 13,000     |\\n\\n// BUG: Wrong adjustment subtraction\\nCorrected Rent Expense = 13,000 + 1,000;",')

code = code.replace(
    'code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\\n\\nLEDGER:\\nRent Expense (Paid so far): R13,000\\n\\n// BUG: (Advanced) Multiple issues. Wrong adjustment subtraction\\nCorrected Rent Expense = R13,000 + R1,000;",',
    'code: "NOTE: Rent for the year is R1,000 per month. The financial year ends 28 Feb (12 months).\\n\\nLEDGER ACCOUNT: RENT EXPENSE\\n| Details               | Amount (R) |\\n|-----------------------|------------|\\n| Paid so far           | 13,000     |\\n\\n// BUG: (Advanced) Multiple issues. Wrong adjustment subtraction\\nCorrected Rent Expense = 13,000 + 1,000;",')

# Replace The Cash Flow Leak
code = code.replace(
    'code: "CASH FLOW STATEMENT EXCERPT:\\n\\nCash flows from Investing Activities:\\nPurchase of Equipment: (R120,000)\\nProceeds from sale of Equipment: (R40,000) // BUG: Proceeds is an inflow (+)\\n\\nNet cash from investing: (R160,000)",',
    'code: "CASH FLOW STATEMENT EXCERPT:\\n\\n| Cash flows from Investing Activities | Amount (R) |\\n|--------------------------------------|------------|\\n| Purchase of Equipment                | (120,000)  |\\n| Proceeds from sale of Equipment      | (40,000)   | // BUG: Proceeds is an inflow (+)\\n|--------------------------------------|------------|\\n| Net cash from investing              | (160,000)  |",')

code = code.replace(
    'code: "CASH FLOW STATEMENT EXCERPT:\\n\\nCash flows from Investing Activities:\\nPurchase of Equipment: (R120,000)\\nProceeds from sale of Equipment: (R40,000) // BUG: (Advanced) Multiple issues. Proceeds is an inflow (+)\\n\\nNet cash from investing: (R160,000)",',
    'code: "CASH FLOW STATEMENT EXCERPT:\\n\\n| Cash flows from Investing Activities | Amount (R) |\\n|--------------------------------------|------------|\\n| Purchase of Equipment                | (120,000)  |\\n| Proceeds from sale of Equipment      | (40,000)   | // BUG: (Advanced) Multiple issues. Proceeds is an inflow (+)\\n|--------------------------------------|------------|\\n| Net cash from investing              | (160,000)  |",')

# Replace The Factory Fault
code = code.replace(
    'code: "PRODUCTION COST STATEMENT EXCERPT:\\n\\nDirect Materials: R100,000\\nDirect Labour: R80,000\\nFactory Overhead: R40,000\\nOffice Stationery: R5,000 // BUG: Office stationery is an administration cost, not factory overhead.\\n\\nTotal Cost of Production: R225,000",',
    'code: "PRODUCTION COST STATEMENT EXCERPT:\\n\\n| Details                              | Amount (R) |\\n|--------------------------------------|------------|\\n| Direct Materials                     | 100,000    |\\n| Direct Labour                        | 80,000     |\\n| Factory Overhead                     | 40,000     |\\n| Office Stationery                    | 5,000      | // BUG: Office stationery is an administration cost\\n|--------------------------------------|------------|\\n| Total Cost of Production             | 225,000    |",')

code = code.replace(
    'code: "PRODUCTION COST STATEMENT EXCERPT:\\n\\nDirect Materials: R100,000\\nDirect Labour: R80,000\\nFactory Overhead: R40,000\\nOffice Stationery: R5,000 // BUG: (Advanced) Multiple issues. Office stationery is an administration cost, not factory overhead.\\n\\nTotal Cost of Production: R225,000",',
    'code: "PRODUCTION COST STATEMENT EXCERPT:\\n\\n| Details                              | Amount (R) |\\n|--------------------------------------|------------|\\n| Direct Materials                     | 100,000    |\\n| Direct Labour                        | 80,000     |\\n| Factory Overhead                     | 40,000     |\\n| Office Stationery                    | 5,000      | // BUG: (Advanced) Multiple issues. Office stationery\\n|--------------------------------------|------------|\\n| Total Cost of Production             | 225,000    |",')

with open("src/types.ts", "w") as f:
    f.write(code)
print("Updated accounting code to tables")
