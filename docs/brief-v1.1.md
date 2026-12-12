# Product Design Brief — Multi-Tenant Teachers Platform

**Frontend UI/UX Prototype | Market Validation Edition**  
**Version:** 1.1  
**Proposed initial market:** Egypt, with room to expand to other Arab countries  
**Purpose:** Design a complete, demo-ready prototype to show teachers and test their willingness to subscribe before Backend work begins.

> Arabic original: [`brief-v1.1.ar.md`](brief-v1.1.ar.md)

> **What's new in v1.1:**
>
> - Center model: independent teacher, teacher working in several centers, and a center with several teachers (3.2).
> - Every teacher picks their own theme and branding, even inside a center (3.3).
> - Egyptian payment methods: top-up codes, wallet, transfer-receipt review, single-lecture sales (B.8).
> - The assistant as a core role, with a mobile interface for QR attendance and cash collection (B.12).
> - WhatsApp as the primary communication channel, plus parent reports (B.13).
> - Center dashboard (B.14).
> - Question bank, math equations, and leaderboard (B.7).

---

## 1. Product Summary

We are building a multi-tenant SaaS platform that lets every teacher create and run their own independent learning platform under their own name and brand.

After signing up, the teacher gets:

- An independent learning website that students can visit and register on.
- A dashboard to manage courses, content, and students.
- Tools to manage groups, attendance, exams, and assignments.
- Tracking of payments, subscriptions, and outstanding dues.
- Reports on student performance, sales, and engagement.
- Settings to control access to content and devices.

**Core idea:** The teacher doesn't just sell a course on our site; they own an independent learning space from which they run their whole business, while we provide the infrastructure and tools.

### Value Proposition

**For the teacher:** A professional platform without building a website or hiring a tech team, with full control over students, content, pricing, and data.

**For the student:** One place to watch lessons, take exams, track progress, and check attendance and payments.

**For the parent platform:** Recurring revenue from teacher subscriptions, with the option to add higher-tier plans and paid services in the future.

---

## 2. Market Analysis and Competitive Positioning

### 2.1 Existing Market Models

| Model | Description | Strengths | Limitations |
|---|---|---|---|
| Marketplace | Teachers list content inside a single platform | Teacher discovery and student acquisition | The teacher depends on the platform's brand and rules |
| Teacher SaaS | Each teacher builds their own site | Independence, own identity, more control | The teacher is responsible for attracting their own audience |
| Hybrid | Central marketplace + independent sites | Combines discovery and independence | More complex product and operations |

**Recommendation:** Build the product architecture and the pilot around Teacher SaaS, making a central Marketplace a future option rather than a requirement for the first launch.

### 2.2 Reference Examples for Comparison

These examples are for understanding product patterns and user experiences; they are not a claim that each product offers the same feature scope:

- **Teachable:** reference for building a learning website, selling courses, and managing students. https://teachable.com/
- **Thinkific:** reference for course building, quizzes, subscriptions, analytics, and learner management. https://www.thinkific.com/
- **Noon Academy:** reference for the learning experience and social interaction between teachers and students. https://www.noonacademy.com/
- **Nagwa:** reference for organizing educational content and assessment. https://www.nagwa.com/
- **EgEdunex:** a local example offering tools for teachers and students such as lessons, quizzes, and progress. https://egedunex.com/

### 2.3 The Opportunity We Want to Test

The opportunity isn't claiming to be the first learning platform; it's testing whether teachers are willing to pay for a solution that brings together in one place:

1. An independent website under their own name.
2. Course and student management.
3. Attendance and exam tracking.
4. Payment collection and visibility into overdue amounts.
5. Content protection and reduced account sharing.
6. Simple reports that help them run their business.

### 2.4 Initial Customer Segments

Start the design with scenarios for different kinds of teachers:

- A secondary-school teacher selling recorded courses and revision packages.
- A teacher running both in-person and online groups.
- A language or skills teacher running courses in cohorts.
- A small academy with more than one teacher or assistant.
- A teacher working in several centers, who may also have their own online platform.
- A center hosting several teachers that wants to manage schedules, rooms, and collections.

Don't assume all teachers work the same way. The design must support recorded lessons, groups, schedules, and subscriptions.

### 2.5 Questions to Test with Teachers

- Does the teacher need an independent website, or is a page inside a Marketplace enough?
- Do they sell a full course, a monthly subscription, or individual lectures?
- Do they run in-person groups alongside online?
- How do they currently record attendance?
- How do they confirm payment? Do they need online payment, or manual payment recording as well?
- Does the parent need an account to follow the student?
- Is video protection and device limiting a real problem for them?
- Which report do they need most on a daily basis?
- Do they prefer a fixed monthly subscription or a commission on sales?

**Research note:** Published estimates of the e-learning market size vary by market definition and methodology, so don't use general market figures in sales pitches as if they were confirmed. It's better to run interviews and test teachers' willingness to pay before locking in the pricing model.

---

## 3. Product Structure and Roles

### 3.1 Core Roles

1. **Platform Super Admin:** the parent platform team; manages teachers, plans, subscriptions, and global settings.
2. **Teacher / Tenant Owner:** owner of the learning platform; controls their site, students, courses, and payments.
3. **Teacher Assistant:** the teacher's assistant (front office); records attendance, collects money, and reviews receipts with permissions set by the teacher (see B.12).
4. **Center Owner / Admin:** the center's owner or manager; manages the teachers linked to the center, its rooms, schedules, and collections within the center (see B.14).
5. **Center Staff:** a receptionist or assistant employed by the center; works only on groups held inside the center.
6. **Student:** a student who registers on a specific teacher's platform or through a center.
7. **Parent:** has no account in the first release; receives the student's reports on WhatsApp (see B.13). A parent account is a future feature.

The same person can hold more than one role (for example, a center owner who also teaches there) and switches between them using the Workspace Switcher in the Topbar.

### 3.2 Multi-Tenancy Model: Independent Teachers + Centers

The market has three real cases that the design must support from day one:

1. **An independent teacher** who wants a platform of their own.
2. **A teacher working in several centers** (who may also have their own online platform).
3. **A center with several teachers.**

Proposed model:

- **Teacher Space:** each teacher has a single space that owns their data: courses, content, students, exams, and theme. The teacher owns the student and the content.
- **Center Space:** a separate entity with its own name, logo, website, branches, and rooms, containing several teachers.
- **Center Link (teacher-to-center link):** the teacher links their space to one or more centers via an invitation accepted by either party. The link defines: which groups are held inside the center, the center's share (percentage / amount per student / room rental), who collects the money, and who records attendance.
- **A teacher in several centers = one space + several Center Links**, not separate accounts. The teacher sees all their students in one place with a location filter: All / Online / Al-Nour Center / Al-Awael Center.
- The center **sees only** what relates to the groups held there: those groups' students, their attendance, and the amounts collected there. It does not see the teacher's online courses, their exams, or their students at another center.
- No student, course, or report belonging to one teacher appears inside another teacher's space, even if both are in the same center.
- If the teacher works at a center that isn't registered on the platform, they can add it as a "location" by name only, to organize their groups, without a center dashboard.

URLs:

- Teacher site: `ahmed.platform.com`
- Center site: `alnour.platform.com` showing its teachers, subjects, and schedules.
- Teacher page inside the center: `alnour.platform.com/ahmed`, displayed **in the teacher's own theme** with the center's logo in the header.
- Custom Domain is a future feature or part of a higher-tier plan.
- Don't show any real data in the prototype; use clearly fictional sample data.

### 3.3 Themes and Branding per Teacher

Every teacher picks their own theme, even when working inside a center.

- **Theme gallery** (4 initial themes) that differ in layout and feel, not just colors, e.g. "Formal", "Modern", "Vibrant" (suited to younger grades), "Dark".
- After choosing a theme, the teacher customizes: logo, primary and secondary colors, font (from a curated list of Arabic fonts), cover image, and the order of homepage sections (show / hide / drag to reorder).
- **Live Preview** for mobile and desktop before publishing, a "Publish changes" button, and the option to revert to the previously published version.
- The theme applies to: the teacher's public website, student registration and login pages, the student dashboard, and the video player (color and logo).
- The teacher's own dashboard keeps the parent platform's identity for a consistent experience, showing only the teacher's logo.
- A center has its own theme for its homepage, but it **does not impose** its theme on the pages of the teachers inside it.
- Quality guardrails: acceptable color contrast (a warning if text is unreadable), and logo size and format.
- Choosing a theme is a core step in Onboarding.

---

## 4. Required Screen Map

Design **three separate experiences** with a consistent visual identity (the center dashboard and the assistant interface are part of experience B):

### A. Parent Platform Marketing Website

Purpose: convince the teacher to sign up or request a demo.

Screens/sections:

- Home: a clear Hero explaining that the teacher owns their platform.
- Features: courses, students, exams, attendance, payments, content protection.
- How it works: Sign up → Create your platform → Add your courses → Start welcoming students.
- Pricing: placeholder plans with no final prices committed.
- FAQ.
- Contact / Book a Demo.
- Login / Create account.
- **For Centers:** a page for center owners explaining how to manage several teachers while each teacher keeps their own identity and theme.

Suggested CTA: **"Build your learning platform under your own name"** (اعمل منصتك التعليمية باسمك).

### B. Teacher Dashboard

#### 1. Sign-up and Platform Setup (Onboarding)

Design a wizard with clear steps:

1. Create account: name, email or phone, password, and account type: **Teacher** or **Center**.
2. Teacher details: display name, specialty, bio, profile photo.
3. Platform details: platform name, short description.
4. **Choose a theme:** the theme gallery, then logo and color, with a live preview.
5. Platform URL: pick a subdomain name and show the suggested URL.
6. Teaching settings: stages / grades / subjects or specialties.
7. Way of working: online, in-person, or both. If in-person: "Do you teach at a center?" → pick a center registered on the platform (sends a link request) or add a center name manually, with the option to add more than one center.
8. Success screen showing the site URL, a Preview button, and a button to go to the dashboard.

**Center path:** center details and address → branches and rooms → theme and logo → invite teachers (by phone number) → success screen.

Don't make Onboarding long or complicated. Allow non-essential settings to be skipped and completed later.

#### 2. Dashboard Home

Show:

- Total students.
- Active students.
- Published courses.
- Total sales for the period.
- Outstanding payments.
- Attendance rate.
- Average exam score.
- Revenue chart.
- Student sign-ups chart.
- Latest payments.
- Latest student sign-ups.
- Quick actions: add course, add student, create exam, record attendance.

Use realistic sample numbers and data, with a date-range filter.

#### 3. Course Management (Courses)

Course list page:

- Course image.
- Course name.
- Subject/specialty and stage.
- Number of students.
- Price.
- Status: Draft / Published / Archived.
- Creation date.
- Actions: View, Edit, Duplicate, Archive.

Create/edit course:

- Name, description, and image.
- Category, stage, and subject.
- Price and sale type.
- Free / paid / subscription.
- Availability start and end dates.
- Is the course available for purchase or hidden?
- Content order.

Course Builder:

- Modules / Sections.
- Lessons.
- Video Lesson.
- Text / PDF / Attachment.
- Live Session.
- Quiz / Assignment.
- Drag-and-drop ordering.
- Preview as student.

Course details page:

- Overview.
- Curriculum.
- Enrolled Students.
- Revenue.
- Completion / Progress.
- Access settings.

#### 4. Student Management (Students)

Students page:

- Name and photo.
- Phone number.
- Email.
- Enrolled courses.
- Account status.
- Payment status.
- Last activity.
- Progress percentage.

Actions:

- Add a student manually.
- Invite a student.
- Import CSV (mock interface).
- Search and filters.
- Suspend/activate account.
- Open student profile.

Student Profile:

- Basic details.
- Courses and subscriptions.
- Payment history.
- Attendance.
- Exam results.
- Assignments and submissions.
- Lesson viewing progress.
- Registered/active devices (illustrative interface).
- Teacher notes.
- Activity log.

#### 5. Groups & Sessions

Must support a teacher who has different groups within the same course.

- Create a group with a name, stage, and schedule.
- Link the group to a course.
- Assign the teacher/assistant.
- Set capacity.
- Set lecture days and times.
- Student list.
- Weekly/monthly calendar.
- Details of each session.
- Lecture status: Scheduled / Completed / Cancelled.

#### 6. Attendance

- Select the course, group, and lecture.
- Show the student list.
- Statuses: Present / Absent / Late / Excused.
- Record attendance manually.
- Attendance-rate summary per student.
- Attendance report by group or period.
- A clearly designed edit history.

Don't assume that watching a video means attending a live lecture; keep **Video Progress** and **Live/Class Attendance** separate.

#### 7. Exams & Assignments

Exam list:

- Name.
- Course/group.
- Number of questions.
- Total score.
- Exam duration.
- Open and close dates.
- Number of students who took the exam.
- Status.

Exam Builder:

- Multiple Choice.
- True / False.
- Short Answer.
- Essay / Manual Grading.
- Points per question.
- Correct answer for objective questions.
- Exam duration.
- Number of attempts.
- Question ordering/shuffling (optional settings).
- Pass mark.
- Show the result immediately or after grading.
- Preview.

Results:

- Student name.
- Score.
- Percentage.
- Pass/fail status.
- Submission time.
- Answer review.
- Manual grading for essay questions.

Assignments:

- Task description.
- Due date.
- File upload or written answer.
- Submission status.
- Teacher's grade and feedback.

Required additions:

- **Question bank:** questions are stored independently and categorized (subject, unit, lesson, difficulty). Exams are built from it manually or randomly (e.g. 10 medium-difficulty questions from Unit 1), and a question can be reused across several exams.
- **Math equations:** an editor that supports writing equations (LaTeX with ready-made symbol buttons) in the question, the choices, and the answer, with equations rendered correctly LTR inside RTL Arabic text. Essential, because the demo scenario is a math teacher.
- **Images:** an image for the question or for the choices (a chart, a geometric figure), and the student can upload a photo of their handwritten solution for essay questions.
- **Leaderboard:** ranking of students per exam and per month, with a setting: show full name / first name only / hide the leaderboard. A "Share top students" button generates an image ready to post.
- **Paper exams at the center:** manually enter each student's score for an exam taken on paper, so it appears in the same results history and reports.

#### 8. Payments & Subscriptions

This is one of the most important screens; it must be very easy to understand.

Overview:

- Total sales.
- Amounts collected.
- Amounts outstanding.
- Amounts refunded.
- Number of successful/failed payments.

Transactions Table:

- Transaction ID.
- Student.
- Course/subscription.
- Amount.
- Payment method.
- Date.
- Status: Paid / Pending / Failed / Refunded.
- Action: View Details.

Scenarios to support in the demo:

- Online payment.
- Cash payment recorded by the teacher.
- Bank transfer / wallet payment recorded by the teacher after verification.
- Partial payment or installments (if enabled).
- Discount/coupon.
- Subscription with a start and end date.
- Subscription renewal/expiry.

Show a clear ledger for each student showing what they paid and what they still owe. Never show a Pending transaction as Paid.

**Egyptian payment methods (required in the design):**

- **Top-up codes (Codes / Cards):**
  - The teacher (or the center, with the teacher's permission) generates a batch of codes: quantity, what the code unlocks (course / lecture / month / wallet credit), expiry date, and point of sale (Al-Nour Center / bookshop / online).
  - Code list: code, status (Unused / Used / Expired / Disabled), used by, date used, point of sale.
  - Export codes for printing as cards (UI only), and disable a single code or an entire batch if leaked.
  - Report: codes sold and used by point of sale.
- **Student wallet:** a balance topped up by code, transfer, or cash, from which the student buys courses or lectures. A clear transaction history (top-up / purchase / refund).
- **Transfer-receipt review (InstaPay / Vodafone Cash / bank transfer):**
  - The student uploads a photo of the receipt and enters the amount and the sender's name or number.
  - A "Pending review" list for the teacher or assistant: enlarged receipt image, student details, amount due vs. amount transferred, and Accept / Reject buttons with a reason.
  - The transaction stays **Pending** until accepted, and the student sees its status on their side.
  - Warning if the same receipt is uploaded twice (concept).
- **Single-lecture sales:** price each lecture separately alongside the full course and the monthly subscription.
- **Collection location:** every transaction carries its location (Online / Al-Nour Center / Al-Awael Center) and the name of the person who recorded it.
- **Settlement with the center:** for each linked center: amount collected, center's share, teacher's net, and settlement status (Settled / Pending).

#### 9. Analytics & Reports

- Revenue by day/month.
- Sales by course.
- New sign-ups.
- Active and inactive students.
- Course completion rates.
- Attendance.
- Exam results.
- Students with overdue payments.
- CSV/PDF export as a mock UI element.

#### 10. Notifications

- New student.
- Successful payment.
- Subscription about to expire.
- Student overdue on payment.
- Exam submitted.
- New assignment.
- Drop in attendance.
- Transfer receipt pending review.
- Top-up code redeemed.
- Link request from a center, or invitation accepted.
- Assistant shift close-out awaiting confirmation.
- In-dashboard notifications with a Notification Center page.

#### 11. Teacher and Platform Settings

- Profile.
- Theme and branding: theme gallery, logo, colors, font, cover, site section order, preview and publish (see 3.3).
- Public website settings.
- Subdomain URL.
- Custom Domain (shown as a future feature).
- Contact channels.
- Registration settings.
- Payment settings.
- Notification settings.
- Team, assistants, and permissions (see B.12).
- Linked centers: invitations, agreement terms, who collects, and unlinking.
- WhatsApp message templates (see B.13).
- Security settings.
- Subscription plan and billing.

#### 12. Assistants and the Attendance Interface (Assistant Mode)

The assistant is the one who actually records attendance and collects money at the center, so they need a dedicated experience, not just a set of permissions.

- An assistant belongs either to the teacher (works with them in every location) or to the center (Center Staff; works with the center's teachers only on their groups inside the center).
- Configurable permissions per assistant: record attendance, collect cash, review transfer receipts, sell and activate codes, add students, view grades, send WhatsApp messages. Hidden by default: total revenue and financial reports.
- **Assistant mobile interface (mobile-first):**
  - "Lecture now" screen: the current group appears automatically based on time and location.
  - Scan a QR code from the student's ID card or phone → instant attendance with confirmation showing the student's photo and name.
  - Quick search by name or phone number as an alternative to QR.
  - Alert on scan: "Owes 600 EGP" or "Subscription expired", with a "Collect now" button.
  - Record a cash payment from the same screen and send the receipt on WhatsApp.
  - "Offline" state: attendance is recorded and synced later (design the state only).
- **Student ID card:** with name, photo, QR code, and the teacher's logo; printable, and also shown inside the student's account.
- **Audit Log:** every attendance record, payment, and code is logged with who did it, when, and where, and any edit shows the old and new values.
- **Shift close-out:** the assistant sees the total cash collected during the shift and hands it over, and the teacher or center confirms receipt.

#### 13. WhatsApp as the Primary Communication Channel

Design only in the prototype, with no actual sending.

- Ready-made, editable message templates with variables (student name, amount, date, score):
  - Dues reminder.
  - Payment / receipt confirmation.
  - Exam result.
  - Student absent from today's lecture.
  - Lecture reminder, reschedule, or cancellation.
  - Activation code after purchase.
- **Parent report:** a periodic (weekly / monthly) report per student covering attendance, grades, and dues, sent to the parent's number stored in the student profile, with a preview of how the message will look on WhatsApp.
- **Bulk send:** choose a group or filter (e.g. everyone overdue on payment) → preview → send.
- A "Send on WhatsApp" button inside: the student profile, the dues page, exam results, and the attendance screen.
- Message log per student with its status (conceptual: Sent / Delivered / Read / Failed).
- Settings: the teacher's or center's WhatsApp number, enable or disable each message type, and automatic vs. manual messages.
- Added to the student profile: parent's phone number and relationship.

#### 14. Center Dashboard

A separate dashboard for the center owner or manager, simpler than the teacher dashboard:

- **Home:** today's lectures across all rooms, current attendance, amount collected today, and occupied and free rooms.
- **Teachers:** linked teachers, subject, number of groups and students in the center, link status (Active / Pending invitation / Suspended), and invite a new teacher.
- **Schedule and rooms:** a weekly calendar for all rooms with a warning on conflicts (same room at the same time).
- **Collections and settlement:** amount collected per teacher, the center's share per the agreement, the amount due to the teacher, and settlement status.
- **Codes:** the codes the center sells for each teacher and their stock.
- **Center website:** settings for the center's public page and its theme.
- The center cannot access the teacher's online content, exams, or students outside the center.

### C. Student Experience — Student Website

The student website must be different from the teacher dashboard: simple and mobile-friendly.

#### 1. Public Teacher Website

- Home with the teacher's details and branding.
- About Teacher.
- Course list.
- Course details, price, and introductory content.
- Student testimonials (sample data).
- FAQ and Contact.
- Login / Register.

#### 1.b Public Center Website

- The center's page with its logo and theme: address and branches, teachers, subjects, group schedule.
- A card for each teacher linking to their page inside the center, in the teacher's own theme.
- Request to reserve a seat in a group (reviewed by the center or the assistant).

#### 2. Student Registration & Login

- Sign up with name, phone, and email (depending on the design).
- Login.
- Forgot password.
- OTP verification interface as a concept.
- Clearly display the teacher's name and logo.

#### 3. Student Dashboard

- Enrolled courses.
- Available courses.
- Progress percentage.
- Upcoming lectures.
- Required exams.
- Assignments.
- Subscription and payment status.
- Latest notifications.

#### 4. Course Learning Experience

- Content sidebar.
- Modules and Lessons.
- A clear video player.
- Lesson details.
- Description and attachments.
- Progress Bar.
- Previous/next lesson buttons.
- Exam or assignment linked to the lesson.
- List of completed and remaining lessons.
- Access-error or subscription-expired interface.

**Video Player Design:**

- A custom design, not just a default player.
- Show the student's name as a mock Dynamic Watermark that visually moves/changes position.
- Show a message when an unusual session is detected.
- Don't show a Download button.
- Loading / Error / Access Denied states.
- Mobile-friendly design.

#### 5. Exams & Results

- Available exams page.
- Exam details, duration, and attempts.
- Exam-taking screen.
- Submission confirmation screen.
- Result screen.
- Answer review per the teacher's settings.
- Clear rendering of equations and images on mobile.
- Upload a photo of the solution for essay questions.
- The student's rank and the leaderboard (per the teacher's settings).

#### 6. Attendance & Schedule

- Lecture schedule.
- Attendance history.
- Status of each lecture.
- Details of the next session.

#### 7. Payments

- Courses/subscriptions due.
- Amount.
- Payment status.
- Transaction history.
- Mock Checkout UI page.
- Redeem a top-up code.
- Wallet balance and transaction history.
- Upload a transfer receipt and track its status (Pending review / Accepted / Rejected with reason).
- Payment success/failure screen.
- Sample receipt.

#### 8. Profile & Devices

- Student details.
- Change password.
- Active devices and sessions.
- Button to log out of other devices.
- Message explaining the device policy.
- Student ID card (QR) for center attendance.

---

## 5. Video Protection and Device Restriction

This is an important product feature, but it must be designed realistically, without making a security promise that can't be kept.

### Required User Experience in the Prototype

- On first login, a screen introduces the device policy.
- A Devices page shows the current device and registered devices.
- If the student reaches the limit, a screen explains that the account is in use on another device.
- Option to request a device change or to log out of the previous device.
- OTP confirmation or a verification step before changing devices (design only).
- A watermark inside the video player containing the student's name or part of their phone number.
- Clear messages when a session expires or access is denied.

### Important Technical Note for the Next Phase

The frontend alone cannot guarantee that a student won't watch content from another device. Even browser fingerprinting is not a guaranteed or stable device identifier. A real implementation requires Backend Session/Device Management, short-lived access tokens, a session policy, and a suitable Video Streaming/DRM provider where needed.

The realistic goal is **reducing account sharing and content leakage**, not claiming 100% prevention of copying or recording. The screen can be filmed with an external camera even with protection in place.

---

## 6. Frontend Scope for Now

**What's required right now is a UI/UX Prototype only. Don't start the Backend or connect real APIs.**

### Implementation Rules

1. Build a complete, browsable experience using Mock Data.
2. Don't implement real Authentication, a Payment Gateway, or Video DRM.
3. Don't invent a Backend, Database, or API Contracts.
4. Don't include real data, secrets, or keys.
5. All primary buttons must work inside the prototype and lead to a screen, a modal, or a clear state change.
6. Use connected sample data: the same student appears with the same details across courses, payments, attendance, and exams.
7. Design Empty, Loading, Error, Success, and Disabled states.
8. Provide responsive design for mobile, tablet, and desktop.
9. Support Arabic (RTL) and English (LTR), with Arabic as the default language.
10. Use EGP as the default currency, with the ability to change currency later.
11. Use natural Egyptian sample dates, names, and content.
12. Don't cram everything into one crowded dashboard; use a sidebar and clear organization.
13. Keep colors, fonts, buttons, tables, and forms consistent.
14. Don't make the interface look like a typical admin template; we want a professional SaaS product.
15. Add clear demo data that a teacher can understand during the presentation.

### Screens That Must Be Demo-Ready

- Marketing Website.
- Teacher Sign Up / Login.
- Teacher Onboarding.
- Teacher Dashboard.
- Courses List + Course Builder + Course Details.
- Students List + Student Profile.
- Groups + Calendar + Attendance.
- Exams List + Exam Builder + Results.
- Payments + Transactions + Student Dues.
- Analytics & Reports.
- Notifications.
- Teacher Settings + Branding + Team.
- Public Teacher Website.
- Student Register / Login.
- Student Dashboard.
- Course Player.
- Exams / Results.
- Schedule / Attendance.
- Checkout / Payment History.
- Student Profile / Devices.
- Device Limit / Access Denied States.
- Theme Gallery + Branding Editor + Live Preview.
- Codes (generate / list / report) + Student Wallet.
- Transfer-receipt review.
- Assistant Mobile: Lecture now + QR scan + collection + shift close-out.
- WhatsApp Templates + parent report + bulk send.
- Question Bank + equation editor + Leaderboard.
- Center Dashboard: teachers, schedule and rooms, collections and settlement.
- Public Center Website + teacher page inside the center.
- Workspace Switcher and location filter for a teacher linked to several centers.

### Suggested Demo Flow

Prepare a clear presentation path:

1. Open the main website and explain the idea.
2. Sign up as a sample teacher.
3. Complete platform setup and choose a theme.
4. Open the teacher's independent website.
5. Add a sample course.
6. Add a student or open a demo student account.
7. Enroll the student in the course.
8. Open the student experience and watch a lesson.
9. Go back to the teacher and record attendance.
10. Create an exam and show its result.
11. Open payments and show a Paid status and a Pending status, then review Sara's InstaPay receipt and accept it.
12. Generate a batch of codes for Al-Nour Center, and redeem a code from the student's account.
13. Open the assistant interface on mobile and record a student's attendance by scanning a QR code, with the dues alert appearing.
14. Show the preview of the parent report on WhatsApp.
15. Open the Al-Nour Center dashboard: Mr. Ahmed and Ms. Mona each in their own theme, and the settlement with each teacher.
16. Show the Devices page and the Device Limit state.

When presenting to an independent teacher, skip step 15; when presenting to a center owner, start with it.

---

## 7. Visual Direction and User Experience

### Overall Direction

- Modern SaaS.
- Premium / Clean / Trustworthy.
- An educational interface, not a dry accounting interface.
- Lots of information, but well organized.
- Prioritize ease of use over flashy effects.

### Suggested Identity

- Primary: Indigo / Deep Blue.
- Secondary: Teal or a calm supporting color.
- Background: Off-white / Light Gray.
- Cards: White with subtle borders and light shadows.
- Success / Warning / Danger in consistent semantic colors.
- A clear Arabic font such as Cairo or IBM Plex Sans Arabic, with a matching Latin font.

These colors are suggestions, not requirements; the designer may improve them as long as consistency is maintained.

### Layout

**Teacher Dashboard:**

- Fixed sidebar on desktop.
- Topbar for search, notifications, language, and profile.
- Main content with clear headings.
- Cards for key numbers.
- Simple charts.
- Tables with filters, search, and pagination.

**Student Website:**

- A lighter, simpler experience.
- Mobile-first.
- A clear course list.
- A prominent CTA to subscribe.
- A video player and an easy learning path.

### Responsive

- Desktop: full sidebar and wide tables.
- Tablet: collapsible sidebar.
- Mobile: mobile-appropriate navigation, cards instead of wide tables where needed, and clear touch targets.

---

## 8. Sample Demo Data Model

Use a single, unified demo scenario:

**Teacher:** Mr. Ahmed (أستاذ أحمد) — math teacher.  
**Platform:** Mr. Ahmed's Academy (أكاديمية أستاذ أحمد).  
**Courses:**

- Grade 12 (3rd secondary) Mathematics — 1,200 EGP.
- Calculus Revision — 450 EGP.
- Math Foundations — 300 EGP.

**Students:**

- Mohamed Ali (محمد علي).
- Sara Mahmoud (سارة محمود).
- Youssef Ahmed (يوسف أحمد).
- Menna Khaled (منة خالد).

**Payment Examples:**

- Mohamed Ali — Paid.
- Sara Mahmoud — Pending.
- Youssef Ahmed — Partially Paid.
- Menna Khaled — Refunded.

**Attendance Examples:**

- Present.
- Absent.
- Late.
- Excused.

**Exam Examples:**

- Unit 1 exam.
- Calculus revision.
- Weekly quiz.

**Centers:**

- Al-Nour Center (سنتر النور) — Nasr City (Room 1, Room 2) — center's share is 20% of group collections.
- Al-Awael Center (سنتر الأوائل) — Maadi — 50 EGP per student per session.

**Teachers & Themes:**

- Mr. Ahmed — Mathematics — blue "Modern" theme — his online platform + Al-Nour Center + Al-Awael Center.
- Ms. Mona Ibrahim (أستاذة منى إبراهيم) — Chemistry — green "Vibrant" theme — Al-Nour Center only.

**Groups:**

- Saturday 4 PM group — Al-Nour Center — Math, Grade 12.
- Monday 6 PM group — Al-Awael Center — Math, Grade 12.

**Assistants:** Karim (كريم), Mr. Ahmed's assistant; Hala (هالة), front desk at Al-Nour Center.

**Payment details:**

- Mohamed Ali — Paid via a top-up code sold at Al-Nour Center.
- Sara Mahmoud — Pending: an InstaPay receipt for 1,200 EGP awaiting review.
- Youssef Ahmed — Partially Paid: paid 600 EGP cash at Al-Nour Center, 600 EGP remaining.
- Menna Khaled — Refunded.

**Codes:** Batch "December — Al-Nour Center": 50 codes for Calculus Revision (450 EGP), 32 of them used.

**Parent:** Mohamed Ali's parent, with a clearly fake sample number (e.g. 010-0000-0001).

All of this is fictional data for demo purposes only.

---

## 9. Out of Scope for the Current Phase

Don't implement, or claim as actually working, any of the following:

- Multi-tenancy Backend.
- Creating real subdomains or DNS setup.
- Real Custom Domain.
- Online payment or fund settlement.
- Real SMS / Email / WhatsApp sending.
- Generating actually valid top-up codes, or printing them.
- Actual financial settlement between teacher and center.
- Real QR scanning with the camera (simulating the scan is enough).
- Real OTP.
- Video DRM or screen-recording prevention.
- Real Device Fingerprinting.
- API protection or Backend permissions.
- Actual file or video storage.
- Reports computed from a database.
- Real Push notifications.

Their interfaces and scenarios may be shown using Mock Data only.

---

## 10. Design Acceptance Criteria

The prototype is ready for demo when:

- A user can understand the product from the marketing website.
- A teacher can go from sign-up to creating their platform.
- A teacher can navigate between all dashboard sections.
- A teacher can view and manage a sample course and sample students.
- They can browse attendance, exams, payments, and reports.
- A student can enter the teacher's website and see a complete learning experience.
- A student can see their subscription status, results, and attendance.
- There are clear screens for payment, access, and device states.
- The design is responsive and works in Arabic (RTL) and English (LTR).
- Every core interactive element has clear behavior.
- There are no broken links, empty pages, or contradictory data.
- A teacher can choose a theme, edit their branding, and see the result immediately.
- A center owner can see their teachers, schedules, and collections, with each teacher keeping their own theme.
- An assistant can record attendance and collect a payment from mobile.
- A 5–10 minute demo can be given to a non-technical teacher.

---

## 11. Product Recommendations Before Starting the Backend

These are product decisions that need validation with teachers before they are locked in:

1. **Decided:** we support independent teachers, teachers in several centers, and centers with several teachers (see 3.2). Remaining: agreement and ownership details (questions 11–14).
2. Can a student register on several teachers' platforms with the same account? (Most important in the center case: a student studying with 3 teachers at the same center.)
3. Do we need a public Marketplace from the first release?
4. Does the teacher set the course price, or are there only monthly subscription plans?
5. Is online payment required for launch, or do we start with manual payment recording?
6. Do we need a parent account from the first release, or are WhatsApp reports enough?
7. Is attendance required for recorded courses, or only for live/in-person lectures?
8. Is the default limit one device, or a configurable number of devices depending on the teacher's plan?
9. Who receives the money: the parent platform or the teacher's account directly? This is an important commercial, operational, and legal decision.
10. Do we start with secondary-school teachers or allow all specialties from the start?
11. Who pays the platform subscription in the center case: the center per teacher, each teacher for themselves, or both?
12. What are the common agreement models between teacher and center (percentage, amount per student, room rental)? And who actually collects the money?
13. If a teacher leaves the center, who keeps the students and their data? (Proposed: the teacher, with the center keeping only its financial records.)
14. Should a center be allowed to impose a unified theme on the pages of its teachers?
15. Who generates codes: only the teacher, or also the center for its teachers?

**MVP recommendation:** Start with an independent or center-linked teacher, their own themed site, recorded courses, students, subscriptions/payments, exams, and group attendance. Defer the Marketplace, native mobile apps, the parent account (while keeping WhatsApp reports), and AI features to later phases unless interviews prove they are essential.

---

## 12. Initial References

These are reference links for studying products and features, not sources for confirming market size or market share:

- Thinkific Pricing & Features: https://www.thinkific.com/pricing/
- Noon Academy: https://www.noonacademy.com/en-eg
- EgEdunex: https://egedunex.com/
- Teachable: https://teachable.com/
- Nagwa: https://www.nagwa.com/
- Egypt E-Learning & EdTech overview (third-party market research): https://www.kenresearch.com/egypt-e-learning-and-edtech-platforms-market

---

## Final Message to the Developer

**Design the product as a real SaaS ready to show to teachers and investors, not just a collection of admin pages.**

The priority is to show the full journey: from the moment the teacher arrives, to creating their independent platform, managing courses and students, all the way to the student's experience of watching lessons, taking exams, and making payments.

The current phase is Design & Product Validation only. Use Mock Data, pay attention to visual details, UX, and responsiveness, and don't start any Backend implementation before the design is approved and teachers' needs are validated.
