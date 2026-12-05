# Google Sheets Budget Tracker Template

## How to Use
1. Open Google Sheets → File → Import → Upload this file
2. Or copy the structure below into a new Google Sheet
3. All formulas are Google Sheets compatible

---

## Sheet 1: "Monthly Budget"

### Row 1: Title
**A1:** Monthly Budget Tracker — [Month] [Year]

### Row 3: Headers
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Category | Budget | Actual | Variance | % of Budget | Status |

### Category Rows (4-15): Income
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| **INCOME** | | | | | |
| Salary/Wages | 3000 | =C5 | =C5-B5 | =C5/B5 | =IF(C5>=B5,"✓","⚠") |
| Freelance | 500 | =C6 | =C6-B6 | =C6/B6 | =IF(C6>=B6,"✓","⚠") |
| Side Hustle | 200 | =C7 | =C7-B7 | =C7/B7 | =IF(C7>=B7,"✓","⚠") |
| Investments | 100 | =C8 | =C8-B8 | =C8/B8 | =IF(C8>=B8,"✓","⚠") |
| Other Income | 50 | =C9 | =C9-B9 | =C9/B9 | =IF(C9>=B9,"✓","⚠") |
| **Total Income** | =SUM(B5:B9) | =SUM(C5:C9) | =SUM(D5:D9) | =C10/B10 | |

### Category Rows (17-28): Expenses
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| **EXPENSES** | | | | | |
| Rent/Mortgage | 1200 | =C18 | =C18-B18 | =C18/B18 | =IF(C18>B18,"⚠ Over","✓ OK") |
| Utilities | 150 | =C19 | =C19-B19 | =C19/B19 | =IF(C19>B19,"⚠ Over","✓ OK") |
| Groceries | 400 | =C20 | =C20-B20 | =C20/B20 | =IF(C20>B20,"⚠ Over","✓ OK") |
| Transportation | 200 | =C21 | =C21-B21 | =C21/B21 | =IF(C21>B21,"⚠ Over","✓ OK") |
| Insurance | 150 | =C22 | =C22-B22 | =C22/B22 | =IF(C22>B22,"⚠ Over","✓ OK") |
| Entertainment | 100 | =C23 | =C23-B23 | =C23/B23 | =IF(C23>B23,"⚠ Over","✓ OK") |
| Dining Out | 150 | =C24 | =C24-B24 | =C24/B24 | =IF(C24>B24,"⚠ Over","✓ OK") |
| Subscriptions | 50 | =C25 | =C25-B25 | =C25/B25 | =IF(C25>B25,"⚠ Over","✓ OK") |
| Savings | 500 | =C26 | =C26-B26 | =C26/B26 | =IF(C26<B26,"⚠ Under","✓ OK") |
| Other | 100 | =C27 | =C27-B27 | =C27/B27 | =IF(C27>B27,"⚠ Over","✓ OK") |
| **Total Expenses** | =SUM(B18:B27) | =SUM(C18:C27) | =SUM(D18:D27) | =C28/B28 | |

### Row 30: Net
| A | B | C | D | E |
|---|---|---|---|---|
| **Net Income** | =B10-B28 | =C10-C28 | =D10-D28 | =C30/B30 |

### Row 32: Savings Rate
| A | B |
|---|---|
| Savings Rate | =C26/C10 |
| Savings Goal | 20% |

---

## Sheet 2: "Annual Summary"

### Headers (Row 1)
| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Month | Total Income | Total Expenses | Net Income | Savings | Savings Rate | Notes |

### Rows 2-13: Monthly data (linked from Monthly Budget sheets)
| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| January | ='Jan Budget'!C10 | ='Jan Budget'!C28 | =B2-C2 | =E2 | =E2/B2 | |
| February | ='Feb Budget'!C10 | ='Feb Budget'!C28 | =B3-C3 | =E3 | =E3/B3 | |
| ... (repeat for all 12 months) | | | | | | |

### Row 14: Annual Totals
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| **TOTAL** | =SUM(B2:B13) | =SUM(C2:C13) | =SUM(D2:D13) | =SUM(E2:E13) | =E14/B14 |

---

## Sheet 3: "Category Breakdown"

### Pie Chart Data
| A | B | C |
|---|---|---|
| Category | Budget | Actual |
| Rent/Mortgage | 1200 | 1200 |
| Utilities | 150 | 145 |
| Groceries | 400 | 420 |
| Transportation | 200 | 180 |
| Insurance | 150 | 150 |
| Entertainment | 100 | 120 |
| Dining Out | 150 | 175 |
| Subscriptions | 50 | 55 |
| Savings | 500 | 450 |
| Other | 100 | 95 |

### To create chart:
1. Select A1:C11
2. Insert → Chart → Pie Chart
3. Title: "Expense Breakdown"

---

## Conditional Formatting Rules

### Rule 1: Over Budget (Red)
- Range: C5:C27
- Format: Custom formula =C5>$B5
- Background: Light red (#F8CBAD)
- Text: Dark red

### Rule 2: Under Budget (Green)
- Range: C5:C27
- Format: Custom formula =C5<=$B5
- Background: Light green (#C6EFCE)
- Text: Dark green

### Rule 3: Variance > 10% (Yellow)
- Range: D5:D27
- Format: Custom formula =ABS(D5/B5)>0.1
- Background: Light yellow (#FFEB9C)

---

## Google Sheets Specific Features

### Data Validation (Category Dropdown)
1. Select C5:C27
2. Data → Data validation
3. Criteria: List from a range
4. Range: 'Categories'!A2:A20
5. Show dropdown: Yes

### Sparkline (Monthly Trend)
In any cell: `=SPARKLINE(B2:B13, {"charttype","line";"color","#38bdf8"})`

### QUERY Function (Top 5 Expenses)
`=QUERY(A18:C27, "SELECT A, C ORDER BY C DESC LIMIT 5", 1)`

---

## Template Includes
- 3 sheets (Monthly Budget, Annual Summary, Category Breakdown)
- 15+ formulas (SUM, IF, QUERY, SPARKLINE)
- Conditional formatting rules
- Chart-ready data
- Data validation dropdowns

**Price: €12** (or included in Complete Bundle €99)

---

*This is the Google Sheets-optimized version of our Budget Tracker. For the Excel/CSV version, visit [Digital Templates Store](https://digital-templates-store.sitey.my/).*