# Notion Project Management Tracker Template

## Database: Tasks

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Task Name | Title | Task description |
| Project | Relation → Projects DB | Link to project |
| Assignee | Person | Team member responsible |
| Status | Select | Not Started / In Progress / Review / Done / Blocked |
| Priority | Select | Critical / High / Medium / Low |
| Due Date | Date | Deadline |
| Start Date | Date | When work begins |
| Estimated Hours | Number | Time estimate |
| Actual Hours | Number | Time spent |
| Progress | Number (%) | 0-100% completion |
| Tags | Multi-select | Category tags |
| Notes | Text | Additional context |
| Blocked By | Relation → Tasks DB | Dependencies |
| Subtasks | Relation → Tasks DB | Child tasks |

### Formula: Days Remaining
```
if(prop("Status") == "Done", 0, dateBetween(prop("Due Date"), now(), "days"))
```

### Formula: Is Overdue
```
if(prop("Status") != "Done" and prop("Due Date") < now(), true, false)
```

### Views

**1. Kanban Board (Board View)**
- Group by: Status
- Columns: Not Started, In Progress, Review, Done, Blocked
- Card preview: Priority, Due Date, Assignee

**2. By Assignee (Board View)**
- Group by: Assignee
- Columns: One per team member
- Sort: Priority (descending), Due Date (ascending)

**3. Timeline (Timeline View)**
- Date: Start Date → Due Date
- Group by: Project
- Show: Task Name, Assignee, Progress

**4. Overdue Tasks (Table View)**
- Filter: Is Overdue = true
- Sort: Due Date (ascending)
- Highlight: Red background

**5. This Week (Table View)**
- Filter: Due Date is within this week
- Sort: Priority (descending), Due Date (ascending)

---

## Database: Projects

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Project Name | Title | Project name |
| Status | Select | Planning / Active / On Hold / Completed / Cancelled |
| Client | Relation → Clients DB | Linked client |
| Start Date | Date | Project kickoff |
| End Date | Date | Target completion |
| Budget | Number (€) | Project budget |
| Spent | Rollup | Sum of task actual hours × rate |
| Progress | Formula | % of tasks done |
| Priority | Select | Critical / High / Medium / Low |
| Team | Relation → Team DB | Assigned members |
| Notes | Text | Project notes |

### Formula: Progress
```
if(prop("Total Tasks") == 0, 0, prop("Done Tasks") / prop("Total Tasks") * 100)
```

### Views

**1. Active Projects (Gallery View)**
- Filter: Status = "Active"
- Show: Project Name, Progress, End Date, Budget

**2. Project Dashboard (Table View)**
- Columns: Project Name, Status, Progress, Budget, Spent, End Date
- Sort: Priority (descending)

---

## Database: Team (Roster)

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Name | Title | Team member name |
| Role | Select | PM / Developer / Designer / Writer / QA |
| Email | Email | Contact |
| Hourly Rate | Number (€) | Billing rate |
| Availability | Select | Full-time / Part-time / Contractor |
| Active Tasks | Rollup | Count of assigned tasks not done |
| Total Hours | Rollup | Sum of actual hours |

---

## Database: Milestones

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Milestone | Title | Milestone name |
| Project | Relation → Projects DB | Linked project |
| Target Date | Date | Deadline |
| Status | Select | Upcoming / In Progress / Completed / Missed |
| Tasks | Relation → Tasks DB | Linked tasks |
| Progress | Formula | % of linked tasks done |
| Notes | Text | Milestone notes |

---

## Dashboard Page (Top-Level)

### Linked Views
1. **Active Tasks by Status** (Kanban) — filter: Status ≠ "Done"
2. **Overdue Tasks** (Table) — red highlight
3. **Project Progress** (Table) — all active projects
4. **This Week's Deadlines** (Table) — due this week
5. **Team Workload** (Table) — active tasks per member

### Key Metrics (Text blocks with formulas)
- Total Active Tasks: `{{count of tasks where Status ≠ "Done"}}`
- Overdue Tasks: `{{count of overdue tasks}}`
- Projects On Track: `{{count of projects with Progress ≥ 80%}}`
- Team Utilization: `{{sum of active task hours / total available hours}}`

---

## How to Use

1. **Create a new Notion page** called "Project Tracker"
2. **Add 4 databases:** Tasks, Projects, Team, Milestones
3. **Set up relations:** Tasks→Projects, Tasks→Team, Milestones→Projects, Milestones→Tasks
4. **Add rollups** on Projects for Total Tasks, Done Tasks, Spent
5. **Create views** as described above
6. **Build the Dashboard page** with linked views

## Template Includes
- 4 interconnected databases
- 5+ views (Kanban, Timeline, Table, Board, Gallery)
- Team workload tracking
- Milestone management
- Overdue task alerts
- Progress formulas

**Price: €12** (or included in Complete Bundle €99)

---

*This is a Notion-compatible version of our Project Management Tracker. For the Excel/Google Sheets version, visit [Digital Templates Store](https://digital-templates-store.sitey.my/).*