# Notion Content Calendar Template

## Database: Content Calendar

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Title | Title | Post title / headline |
| Platform | Multi-select | Twitter, LinkedIn, Instagram, Facebook, TikTok, Blog, Newsletter, Pinterest |
| Status | Select | Idea / Draft / Review / Scheduled / Published / Archived |
| Publish Date | Date | When to publish |
| Content Pillar | Select | Educational / Promotional / Engagement / Behind-the-scenes / User-generated |
| Format | Select | Text / Image / Video / Carousel / Story / Reel / Thread |
| Caption | Text | Post copy |
| Hashtags | Text | Relevant hashtags |
| Link | URL | Destination URL |
| Media | Files & Media | Attached images/videos |
| Engagement | Number | Likes + comments + shares |
| Reach | Number | Impressions/views |
| Clicks | Number | Link clicks |
| Notes | Text | Additional context |

### Formula: Days Until Publish
```
if(prop("Status") == "Published", 0, dateBetween(prop("Publish Date"), now(), "days"))
```

### Formula: Engagement Rate
```
if(prop("Reach") == 0, 0, prop("Engagement") / prop("Reach") * 100)
```

### Views

**1. Calendar View (Month)**
- Date: Publish Date
- Show: Title, Platform, Status
- Color by: Status

**2. Kanban Board (by Status)**
- Group by: Status
- Columns: Idea, Draft, Review, Scheduled, Published, Archived
- Card preview: Platform, Publish Date, Content Pillar

**3. By Platform (Board)**
- Group by: Platform
- Columns: One per platform
- Sort: Publish Date (ascending)

**4. This Week (Table)**
- Filter: Publish Date is within this week
- Sort: Publish Date (ascending)
- Columns: Title, Platform, Status, Format, Publish Date

**5. Published (Table)**
- Filter: Status = "Published"
- Sort: Publish Date (descending)
- Columns: Title, Platform, Publish Date, Engagement, Reach, Clicks, Engagement Rate

**6. Content Pillars (Board)**
- Group by: Content Pillar
- Columns: Educational, Promotional, Engagement, Behind-the-scenes, User-generated
- Sort: Publish Date (ascending)

---

## Database: Content Pillars (Reference)

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Pillar Name | Title | Pillar name |
| Description | Text | What this pillar covers |
| Target % | Number (%) | Target percentage of content |
| Actual % | Formula | Actual percentage of published posts |
| Color | Select | Color for visual coding |
| Examples | Text | Example post topics |

### Default Pillars
| Pillar | Target % | Examples |
|--------|----------|----------|
| Educational | 40% | How-to guides, tips, tutorials, industry insights |
| Promotional | 20% | Product launches, offers, testimonials, case studies |
| Engagement | 20% | Questions, polls, behind-the-scenes, personal stories |
| Behind-the-scenes | 10% | Process, workspace, tools, day-in-the-life |
| User-generated | 10% | Customer features, reviews, community highlights |

---

## Database: Hashtag Bank

### Properties
| Property | Type | Description |
|----------|------|-------------|
| Hashtag | Title | The hashtag |
| Platform | Multi-select | Where it's used |
| Category | Select | Branded / Industry / Trending / Niche |
| Reach | Number | Average reach/impressions |
| Notes | Text | When to use |

---

## Dashboard Page

### Linked Views
1. **This Week's Posts** (Table) — filter: Publish Date is within this week
2. **Content Pipeline** (Kanban) — all non-published posts
3. **Published Performance** (Table) — sorted by engagement rate
4. **Platform Distribution** (Chart) — posts per platform
5. **Pillar Balance** (Chart) — actual vs target per pillar

### Key Metrics
- Total Posts This Month: `{{count of posts where Publish Date is this month}}`
- Posts Published: `{{count where Status = "Published"}}`
- Average Engagement Rate: `{{average of Engagement Rate}}`
- Most Engaging Platform: `{{platform with highest total engagement}}`

---

## Content Workflow

### 1. Ideation (Monday)
- Brainstorm 10-15 post ideas
- Assign to content pillars
- Prioritize by relevance and timeliness

### 2. Creation (Tuesday-Wednesday)
- Write captions
- Create/collect media
- Add hashtags
- Set publish dates

### 3. Review (Thursday)
- Review all drafts
- Check brand voice consistency
- Verify links work
- Approve for scheduling

### 4. Scheduling (Friday)
- Schedule posts in native platforms or scheduler
- Set reminders for engagement (reply to comments)
- Update status to "Scheduled"

### 5. Analysis (Weekly)
- Review engagement metrics
- Identify top-performing content
- Adjust strategy based on data
- Archive old posts

---

## Best Practices

1. **Batch create** — Write 2 weeks of content in one session
2. **Repurpose** — Turn one blog post into 5 social posts
3. **Consistency > frequency** — 3 posts/week consistently beats 10 posts one week and 0 the next
4. **Engage** — Spend 15 min/day replying to comments and engaging with others
5. **Track everything** — You can't improve what you don't measure
6. **Content pillars** — Stick to 3-5 pillars, don't try to cover everything

## Posting Schedule (Recommended)

| Day | Platform | Format | Pillar |
|-----|----------|--------|--------|
| Mon | LinkedIn | Text post | Educational |
| Tue | Twitter | Thread | Educational |
| Wed | Instagram | Carousel | Engagement |
| Thu | LinkedIn | Article share | Promotional |
| Fri | Twitter | Single tweet | Behind-the-scenes |
| Sat | Pinterest | Pin | Educational |
| Sun | Rest | — | — |

---

## Template Includes
- Content Calendar database with 14 properties
- 6 views (Calendar, Kanban, Platform, Weekly, Published, Pillars)
- Content Pillars reference database
- Hashtag bank
- Dashboard with metrics
- Content workflow guide

**Price: €9** (or included in Complete Bundle €99)

---

*This is a Notion-compatible version of our Social Media Content Calendar. For the Excel/Google Sheets version, visit [Digital Templates Store](https://digital-templates-store.sitey.my/).*