import re

with open("src/types.ts", "r") as f:
    code = f.read()

# Replace The Dishonoured Cheque
code = code.replace(
    'code: "DEBTOR BALANCE: R2,000\\nCheque from debtor for R500 was returned by the bank due to insufficient funds.\\n\\n// BUG: Ignoring the R/D cheque\\nNew Balance = R2,000;",',
    'code: "| Description                               | Amount (R) |\\n|-------------------------------------------|------------|\\n| DEBTOR BALANCE                            | 2,000      |\\n| Cheque returned (R/D)                     | 500        |\\n|-------------------------------------------|------------|\\n// BUG: Ignoring the R/D cheque\\n| New Balance                               | 2,000      |",')

code = code.replace(
    'code: "DEBTOR BALANCE: R2,000\\nCheque from debtor for R500 was returned by the bank due to insufficient funds.\\n\\n// BUG: (Advanced) Multiple issues. Ignoring the R/D cheque\\nNew Balance = R2,000;",',
    'code: "| Description                               | Amount (R) |\\n|-------------------------------------------|------------|\\n| DEBTOR BALANCE                            | 2,000      |\\n| Cheque returned (R/D)                     | 500        |\\n|-------------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Ignoring the R/D cheque\\n| New Balance                               | 2,000      |",')

# Replace Sale of Asset
code = code.replace(
    'code: "Cost of Vehicle: R100,000\\nAccumulated Depreciation: R40,000\\nSold for: R70,000\\n\\n// BUG: Calculating profit based on Cost Price instead of Carrying Value\\nProfit/Loss = R70,000 - R100,000 = (R30,000) Loss;",',
    'code: "| Description              | Amount (R) |\\n|--------------------------|------------|\\n| Cost of Vehicle          | 100,000    |\\n| Accumulated Depreciation | 40,000     |\\n| Sold for                 | 70,000     |\\n|--------------------------|------------|\\n// BUG: Calculating profit based on Cost Price instead of Carrying Value\\n| Profit/Loss              | (30,000)   |",')

code = code.replace(
    'code: "Cost of Vehicle: R100,000\\nAccumulated Depreciation: R40,000\\nSold for: R70,000\\n\\n// BUG: (Advanced) Multiple issues. Calculating profit based on Cost Price instead of Carrying Value\\nProfit/Loss = R70,000 - R100,000 = (R30,000) Loss;",',
    'code: "| Description              | Amount (R) |\\n|--------------------------|------------|\\n| Cost of Vehicle          | 100,000    |\\n| Accumulated Depreciation | 40,000     |\\n| Sold for                 | 70,000     |\\n|--------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Calculating profit based on Cost Price instead of Carrying Value\\n| Profit/Loss              | (30,000)   |",')

# Replace VAT Calculation
code = code.replace(
    'code: "Total Price (VAT Inclusive at 15%): R115\\n\\n// BUG: Calculating VAT by multiplying inclusive price by 15%\\nVAT Amount = R115 * 0.15 = R17.25;",',
    'code: "| Description                        | Amount (R) |\\n|------------------------------------|------------|\\n| Total Price (VAT Inclusive at 15%) | 115        |\\n|------------------------------------|------------|\\n// BUG: Calculating VAT by multiplying inclusive price by 15%\\n| VAT Amount                         | 17.25      |",')

code = code.replace(
    'code: "Total Price (VAT Inclusive at 15%): R115\\n\\n// BUG: (Advanced) Multiple issues. Calculating VAT by multiplying inclusive price by 15%\\nVAT Amount = R115 * 0.15 = R17.25;",',
    'code: "| Description                        | Amount (R) |\\n|------------------------------------|------------|\\n| Total Price (VAT Inclusive at 15%) | 115        |\\n|------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Calculating VAT by multiplying inclusive price by 15%\\n| VAT Amount                         | 17.25      |",')

# Replace Net Asset Value
code = code.replace(
    'code: "Shareholders\' Equity: R8,512,300\\nNumber of issued shares: 620,000\\n\\n// BUG: Dividing by the wrong number or not converting to cents\\nNAV = 620,000 / R8,512,300;",',
    'code: "| Description                        | Amount     |\\n|------------------------------------|------------|\\n| Shareholders\' Equity               | 8,512,300  |\\n| Number of issued shares            | 620,000    |\\n|------------------------------------|------------|\\n// BUG: Dividing by the wrong number or not converting to cents\\n| NAV                                | 620,000 / R8,512,300 |",')

code = code.replace(
    'code: "Shareholders\' Equity: R8,512,300\\nNumber of issued shares: 620,000\\n\\n// BUG: (Advanced) Multiple issues. Dividing by the wrong number or not converting to cents\\nNAV = 620,000 / R8,512,300;",',
    'code: "| Description                        | Amount     |\\n|------------------------------------|------------|\\n| Shareholders\' Equity               | 8,512,300  |\\n| Number of issued shares            | 620,000    |\\n|------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Dividing by the wrong number or not converting to cents\\n| NAV                                | 620,000 / R8,512,300 |",')

# Replace Cash Generated
code = code.replace(
    'code: "Operating profit before working capital changes: R139,000\\nIncrease in Inventory: R60,000\\n\\n// BUG: Adding an increase in inventory to cash flow\\nCash Generated = R139,000 + R60,000;",',
    'code: "| Description                                     | Amount (R) |\\n|-------------------------------------------------|------------|\\n| Operating profit before working capital changes | 139,000    |\\n| Increase in Inventory                           | 60,000     |\\n|-------------------------------------------------|------------|\\n// BUG: Adding an increase in inventory to cash flow\\n| Cash Generated                                  | 139,000 + 60,000 |",')

code = code.replace(
    'code: "Operating profit before working capital changes: R139,000\\nIncrease in Inventory: R60,000\\n\\n// BUG: (Advanced) Multiple issues. Adding an increase in inventory to cash flow\\nCash Generated = R139,000 + R60,000;",',
    'code: "| Description                                     | Amount (R) |\\n|-------------------------------------------------|------------|\\n| Operating profit before working capital changes | 139,000    |\\n| Increase in Inventory                           | 60,000     |\\n|-------------------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Adding an increase in inventory to cash flow\\n| Cash Generated                                  | 139,000 + 60,000 |",')

# Replace Weighted Average
code = code.replace(
    'code: "Total cost of goods available: R176,750\\nTotal units available: 1,500\\nUnits on hand at year end: 270\\n\\n// BUG: Simply multiplying by the last purchase price\\nClosing Stock = 270 * R145;",',
    'code: "| Description                        | Amount     |\\n|------------------------------------|------------|\\n| Total cost of goods available      | 176,750    |\\n| Total units available              | 1,500      |\\n| Units on hand at year end          | 270        |\\n|------------------------------------|------------|\\n// BUG: Simply multiplying by the last purchase price\\n| Closing Stock                      | 270 * 145  |",')

code = code.replace(
    'code: "Total cost of goods available: R176,750\\nTotal units available: 1,500\\nUnits on hand at year end: 270\\n\\n// BUG: (Advanced) Multiple issues. Simply multiplying by the last purchase price\\nClosing Stock = 270 * R145;",',
    'code: "| Description                        | Amount     |\\n|------------------------------------|------------|\\n| Total cost of goods available      | 176,750    |\\n| Total units available              | 1,500      |\\n| Units on hand at year end          | 270        |\\n|------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Simply multiplying by the last purchase price\\n| Closing Stock                      | 270 * 145  |",')

# Replace Creditors Ledger
code = code.replace(
    'code: "CREDITORS LEDGER BALANCE: R5,000\\nWe returned damaged goods worth R500 to the supplier.\\n\\n// BUG: Adding the return instead of subtracting it\\nCorrected Ledger Balance = R5,000 + R500;",',
    'code: "| Description                               | Amount (R) |\\n|-------------------------------------------|------------|\\n| CREDITORS LEDGER BALANCE                  | 5,000      |\\n| We returned damaged goods to the supplier | 500        |\\n|-------------------------------------------|------------|\\n// BUG: Adding the return instead of subtracting it\\n| Corrected Ledger Balance                  | 5,000 + 500|",')

code = code.replace(
    'code: "CREDITORS LEDGER BALANCE: R5,000\\nWe returned damaged goods worth R500 to the supplier.\\n\\n// BUG: (Advanced) Multiple issues. Adding the return instead of subtracting it\\nCorrected Ledger Balance = R5,000 + R500;",',
    'code: "| Description                               | Amount (R) |\\n|-------------------------------------------|------------|\\n| CREDITORS LEDGER BALANCE                  | 5,000      |\\n| We returned damaged goods to the supplier | 500        |\\n|-------------------------------------------|------------|\\n// BUG: (Advanced) Multiple issues. Adding the return instead of subtracting it\\n| Corrected Ledger Balance                  | 5,000 + 500|",')

with open("src/types.ts", "w") as f:
    f.write(code)
print("Updated rest of accounting codes to tables")
