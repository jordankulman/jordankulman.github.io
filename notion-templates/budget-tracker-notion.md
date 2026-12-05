# Notion Budget Tracker Template

## Database: Monthly Budget

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Month | Title | Month name (e.g., "January 2026") |
| Total Income | Number (€) | Sum of all income |
| Total Expenses | Number (€) | Sum of all expenses |
| Net Income | Formula | Total Income - Total Expenses |
| Savings | Number (€) | Amount saved this month |
| Savings Rate | Formula | Savings / Total Income |
| Status | Select | On Track / Over Budget / Under Budget |
| Notes | Text | Monthly notes |

### Formula: Net Income
```
prop("Total Income") - prop("Total Expenses")
```

### Formula: Savings Rate
```
if(prop("Total Income") == 0, 0, prop("Savings") / prop("Total Income"))
```

---

## Database: Income Entries

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Description | Title | Income source name |
| Amount | Number (€) | Income amount |
| Date | Date | When received |
| Category | Select | Salary / Freelance / Side Hustle / Investments / Other |
| Month | Relation → Monthly Budget | Linked month |
| Recurring | Checkbox | Is this recurring? |
| Notes | Text | Additional notes |

### Views
1. **All Income** (Table) — Sort: Date (descending)
2. **By Category** (Board) — Group by: Category
3. **This Month** (Table) — Filter: Month is current month
4. **Recurring** (Table) — Filter: Recurring = true

---

## Database: Expense Entries

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Description | Title | Expense name |
| Amount | Number (€) | Expense amount |
| Date | Date | When paid |
| Category | Select | Rent / Utilities / Groceries / Transport / Insurance / Entertainment / Dining / Subscriptions / Savings / Other |
| Month | Relation → Monthly Budget | Linked month |
| Budget | Number (€) | Budgeted amount for this category |
| Variance | Formula | Budget - Amount |
| Over Budget? | Formula | Amount > Budget |
| Notes | Text | Additional notes |

### Formula: Variance
```
prop("Budget") - prop("Amount")
```

### Formula: Over Budget?
```
if(prop("Amount") > prop("Budget"), true, false)
```

### Views
1. **All Expenses** (Table) — Sort: Date (descending)
2. **By Category** (Board) — Group by: Category
3. **Over Budget** (Table) — Filter: Over Budget? = true
4. **This Month** (Table) — Filter: Month is current month

---

## Database: Category Budgets

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Category | Title | Expense category name |
| Monthly Budget | Number (€) | Budgeted amount per month |
| Actual (This Month) | Rollup | Sum of expense amounts this month |
| Variance | Formula | Monthly Budget - Actual |
| % Used | Formula | Actual / Monthly Budget |
| Status | Formula | On Track / Over / Under |

### Formula: Variance
```
prop("Monthly Budget") - prop("Actual (This Month)")
```

### Formula: % Used
```
if(prop("Monthly Budget") == 0, 0, prop("Actual (This Month)") / prop("Monthly Budget"))
```

### Formula: Status
```
if(prop("Actual (This Month)") > prop("Monthly Budget"), "Over", if(prop("Actual (This Month)") < prop("Monthly Budget") * 0.8, "Under", "On Track"))
```

---

## Database: Savings Goals

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Goal Name | Title | Savings goal name |
| Target Amount | Number (€) | Target savings amount |
| Current Amount | Number (€) | Amount saved so far |
| Progress | Formula | Current / Target |
| Monthly Contribution | Number (€) | Monthly savings amount |
| Target Date | Date | When to reach goal |
| Status | Select | In Progress / Achieved / Paused |
| Notes | Text | Goal notes |

### Formula: Progress
```
if(prop("Target Amount") == 0, 0, prop("Current Amount") / prop("Target Amount"))
```

### Formula: Months to Goal
```
if(prop("Monthly Contribution") == 0, 0, (prop("Target Amount") - prop("Current Amount")) / prop("Monthly Contribution"))
```

---

## Dashboard Page

### Section 1: Monthly Overview
- **Current Month:** Linked view of Monthly Budget (filtered to current month)
- **Income vs Expenses:** Bar chart comparing total income and total expenses
- **Savings Rate:** Gauge showing savings rate vs 20% target

### Section 2: Category Breakdown
- **Expense Categories:** Pie chart of actual expenses by category
- **Budget vs Actual:** Bar chart comparing budgeted vs actual per category
- **Over Budget Alerts:** Table of categories over budget (red highlight)

### Section 3: Savings Goals
- **Goal Progress:** Progress bars for each savings goal
- **Total Saved:** Sum of all current amounts
- **Monthly Savings:** Total monthly contributions

### Section 4: Annual Summary
- **Monthly Trend:** Line chart of net income over 12 months
- **Annual Totals:** Total income, expenses, savings for the year
- **Best/Worst Month:** Highlighted

---

## Annual Summary (Linked Database View)

### Properties (Rollup from Monthly Budget)
| Property | Type | Description |
|----------|------|-------------|
| Month | Title | Month name |
| Total Income | Number | Monthly income |
| Total Expenses | Number | Monthly expenses |
| Net Income | Number | Income - Expenses |
| Savings Rate | Number | Savings / Income |
| Status | Select | On Track / Over / Under |

### Views
1. **Annual Table** (Table) — All 12 months with totals row
2. **Net Income Trend** (Chart) — Line chart over 12 months
3. **Best Months** (Table) — Sorted by net income (descending)

---

## How to Use

1. **Create a new Notion page** called "Budget Tracker"
2. **Add 5 databases:** Monthly Budget, Income Entries, Expense Entries, Category Budgets, Savings Goals
3. **Set up relations:** Income→Monthly Budget, Expense→Monthly Budget
4. **Add rollups** on Monthly Budget for Total Income, Total Expenses
5. **Set up Category Budgets** with your expense categories
6. **Create the Dashboard page** with linked views
7. **Start tracking!**

### Monthly Workflow
1. **Start of month:** Set budget for each category
2. **Daily:** Log expenses and income as they happen
3. **Weekly:** Review spending vs budget
4. **End of month:** Analyze trends, adjust next month's budget
5. **Quarterly:** Review savings goals, adjust targets

## Template Includes
- 5 interconnected databases
- Income and expense tracking
- Category budget management
- Savings goals with progress tracking
- Annual summary with trends
- Dashboard with charts and metrics
- Conditional formatting for over-budget alerts

**Price: €12** (or included in Complete Bundle €99)

---

*This is a Notion-compatible version of our Monthly Budget Tracker. For the Excel/Google Sheets version, visit [Digital Templates Store](https://digital-templates-store.sitey.my/).*