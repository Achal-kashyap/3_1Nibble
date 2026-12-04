<div align="center">

# 🎓 ScholarMatch

### Find the scholarships you can actually get.

#### 🍪 Built by **Team Nibble**

*Filter by your profile. See your options in one pie chart. Apply on time.*

![Status](https://img.shields.io/badge/status-MVP-7c3aed?style=for-the-badge)
![Users](https://img.shields.io/badge/for-students-06b6d4?style=for-the-badge)
![PRs](https://img.shields.io/badge/PRs-welcome-22c55e?style=for-the-badge)

[**🚀 Open App**](https://ai.studio/apps/e96cc159-248f-4e83-a4b3-3f7004b04d04) · [**⭐ MVP**](#-mvp) · [**📋 PRD**](#-prd)

</div>

> [!NOTE]
> "ScholarMatch" is a working name. This document describes the planned scope and has not been verified against the live app.

---

## ⭐ MVP

> [!IMPORTANT]
> **Core promise:** a student enters basic details and sees matching scholarships, summarised in a pie chart, in under a minute.

| # | Feature | What it does | Priority |
|---|---------|--------------|----------|
| 1 | 🧑‍🎓 **Student profile** | Course, year, marks, family income, category, gender, state | 🔴 Must |
| 2 | 🔍 **Smart filter** | Shows only scholarships the student is eligible for | 🔴 Must |
| 3 | 🥧 **Pie chart** | Splits matches by type: Government, Private, College, NGO | 🔴 Must |
| 4 | 📄 **Scholarship cards** | Amount, deadline, eligibility, official apply link | 🔴 Must |
| 5 | ⏰ **Deadline sort** | Closest deadlines first | 🟡 Should |

**🚫 Not in MVP:** login, in-app applications, payments, notifications, mobile app.

### 🔄 User Flow

```mermaid
flowchart LR
    A[📝 Enter details] --> B[🔍 Filter] --> C[🥧 Pie chart] --> D[📄 Pick scholarship] --> E[✅ Apply on official site]
```

### 🥧 Chart Preview (sample data)

```mermaid
pie showData
    title Matched Scholarships by Type
    "Government" : 45
    "Private" : 25
    "College" : 20
    "NGO" : 10
```

---

## 📋 PRD

> [!TIP]
> **One line:** a scholarship discovery tool that replaces hours of searching with a filtered, visual shortlist.

### 1. Problem
Scholarship information is scattered across many sites. Students miss deadlines or apply where they are not eligible.

### 2. Target Users
- School (class 11–12), undergraduate and postgraduate students
- Parents helping students find financial aid

### 3. Goals
- Show relevant matches quickly
- Make options easy to compare visually
- Send students only to official application pages

### 4. User Stories
- As a student, I want to filter by income and marks so that I see only eligible scholarships.
- As a student, I want a pie chart so that I understand where my options are.
- As a student, I want to see deadlines so that I do not miss them.

### 5. Functional Requirements

| ID | Requirement | Acceptance Criteria |
|----|-------------|---------------------|
| FR1 | Profile form | Required fields are validated |
| FR2 | Filtering | Results match every eligibility rule |
| FR3 | Pie chart | Updates when filters change; totals match the list |
| FR4 | Slice click | Clicking a slice filters the list to that type |
| FR5 | Details | Each card shows amount, deadline and source link |
| FR6 | Empty state | No match shows a hint to adjust filters |

### 6. Non-Functional Requirements
- ⚡ Filter results in under 1 second
- 📱 Works well on phones
- ♿ Chart has text labels and does not rely on colour alone
- 🔒 Personal details are not stored without consent

### 7. Data Model

```ts
interface Scholarship {
  id: string;
  name: string;
  type: "Government" | "Private" | "College" | "NGO";
  amount: number;          // INR
  deadline: string;        // ISO date
  minMarks: number;        // percentage
  maxIncome: number | null;
  categories: string[];
  genders: string[];
  states: string[];
  courses: string[];
  years: string[];
  applyUrl: string;
  verifiedOn: string;
}
```

### 8. Success Metrics (initial targets)

| Metric | Target |
|--------|--------|
| Form completion | 70% |
| Users opening at least one scholarship | 50% |
| Time to first result | under 60 sec |

### 9. Risks

| Risk | Fix |
|------|-----|
| Outdated data | Show "verified on" date, review monthly |
| Fake scholarships | List only verified official sources |
| Wrong eligibility | Ask students to confirm on the official page |

### 10. Roadmap
- [ ] **Phase 1:** MVP (form, filter, pie chart, cards)
- [ ] **Phase 2:** login, saved list, deadline reminders
- [ ] **Phase 3:** AI recommendations, Hindi and Gujarati support

---

<div align="center">

**Made with 💜 for students by Team Nibble 🍪**

</div>  
