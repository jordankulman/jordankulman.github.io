# Notion Invoice Tracker Template

## Database: Invoices

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Invoice # | Title | Unique invoice number (INV-2026-001) |
| Client | Relation → Clients DB | Link to client record |
| Issue Date | Date | When invoice was sent |
| Due Date | Date | Payment deadline |
| Status | Select | Draft / Sent / Paid / Overdue / Cancelled |
| Line Items | Text | Description of services |
| Subtotal | Number (€) | Sum of line items |
| Tax Rate | Number (%) | VAT/sales tax rate |
| Tax Amount | Formula | Subtotal × Tax Rate |
| Total | Formula | Subtotal + Tax Amount |
| Paid Date | Date | When payment received |
| Payment Method | Select | Gumroad / Card / PayPal / Bank Transfer |
| Notes | Text | Additional notes |

### Formula: Tax Amount
```
prop("Subtotal") * prop("Tax Rate") / 100
```

### Formula: Total
```
prop("Subtotal") + prop("Tax Amount")
```

### Formula: Days Overdue (for Status view)
```
if(prop("Status") == "Paid", 0, dateBetween(now(), prop("Due Date"), "days"))
```

### Views

**1. All Invoices (Table View)**
- Sort: Due Date (ascending)
- Filter: Status is not "Cancelled"
- Columns: Invoice #, Client, Issue Date, Due Date, Status, Total, Paid Date

**2. Unpaid Invoices (Board View)**
- Group by: Status
- Columns: Draft, Sent, Overdue
- Sort: Due Date (ascending)

**3. Monthly Revenue (Calendar View)**
- Date: Issue Date
- Show: Invoice #, Client, Total

**4. Overdue (Table View)**
- Filter: Status = "Overdue" OR (Status = "Sent" AND Due Date < now())
- Sort: Due Date (ascending)
- Highlight: Red

### Dashboard (Linked View)
- **Total Outstanding:** Sum of Total where Status ≠ "Paid"
- **Total Paid This Month:** Sum of Total where Paid Date is this month
- **Overdue Count:** Count where Status = "Overdue"
- **Average Payment Time:** Average of (Paid Date - Issue Date) in days

---

## Database: Clients

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Name | Title | Client name |
| Company | Text | Company name |
| Email | Email | Contact email |
| Phone | Phone | Contact phone |
| Address | Text | Billing address |
| Tax ID | Text | VAT/Tax number |
| Payment Terms | Select | Net 7 / Net 15 / Net 30 / Net 60 |
| Notes | Text | Client notes |
| Total Billed | Rollup | Sum of all invoice totals |
| Total Paid | Rollup | Sum of paid invoice totals |
| Outstanding | Formula | Total Billed - Total Paid |

### Formula: Outstanding
```
prop("Total Billed") - prop("Total Paid")
```

---

## How to Use

1. **Create a new Notion page** called "Invoice Tracker"
2. **Add two databases:** Invoices and Clients
3. **Set up the relation:** Invoices → Clients (Client property)
4. **Add rollups** on Clients DB for Total Billed and Total Paid
5. **Create views** as described above
6. **Start invoicing!**

## Template Includes
- Pre-configured database structure
- 4 views (All, Unpaid, Monthly Revenue, Overdue)
- Client management database
- Dashboard with key metrics
- All formulas ready to use

**Price: €9** (or included in Complete Bundle €99)

---

*This is a Notion-compatible version of our Invoice Template. For the Excel/Google Sheets version, visit [Digital Templates Store](https://digital-templates-store.sitey.my/).*