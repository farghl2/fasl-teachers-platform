# User Stories — Teachers Platform (Fasl / فَصْل)

**Reference:** `docs/brief-v1.1.md` (Arabic original: `docs/brief-v1.1.ar.md`)  
**Scope:** UI/UX Prototype only (Mock Data), no Backend.  
**Format:** As a [role], I want [action], so that [value].  
**Priority:**

- **P1** = must appear in the demo.
- **P2** = must exist in the prototype.
- **P3** = simple concept or later phase.

**Screen:** the route inside the prototype (`prototype/index.html#/...`).

---

## 0. Personas

| Persona | Description | Key need |
|---|---|---|
| **Mr. Ahmed Hassan** | Secondary-school math teacher. Has an online platform and teaches at Al-Nour Center and Al-Awael Center | Keep his students, money, and attendance in one place |
| **Ms. Mona Ibrahim** | Chemistry teacher at Al-Nour Center only | Keep her own identity and theme inside the center |
| **Karim** | Mr. Ahmed's assistant | Record attendance and collect payments quickly from his phone |
| **Mr. Sameh (Al-Nour Center)** | Center owner | Know room schedules, collections, and settlement with each teacher |
| **Hala** | Front desk at Al-Nour Center | Record attendance for every teacher's students and sell codes |
| **Mohamed Ali** | Grade 12 (3rd secondary) student who studies on his phone | Watch lessons, take exams, and know what he owes |
| **Sara Mahmoud** | Student who paid via InstaPay | Know that her payment went through |
| **Mohamed's parent** | Has no account | Receives a report on WhatsApp |
| **Platform team** | Super Admin | (Out of scope for the current prototype) |

---

## 1. Marketing Website (MKT)

**MKT-01 — Understand the idea** · P1 · `#/`  
As a teacher, I want to understand from the very first screen that the platform builds me a learning website under my own name, so that I can decide to continue.

- Hero with the message "Build your learning platform under your own name" and two buttons: "Start free" and "Book a demo".
- A mockup preview of a real teacher site inside the Hero.

**MKT-02 — Features** · P1 · `#/`  
As a teacher, I want to see the features clearly grouped, so that I know they solve my problems.

- Sections: courses, students, exams, QR attendance, payments and codes, WhatsApp, content protection, themes.

**MKT-03 — How it works** · P2 · `#/`

- 4 steps: Sign up → Create your platform → Add your courses → Welcome students.

**MKT-04 — For centers** · P1 · `#/` (For Centers section)  
As a center owner, I want to know that the platform manages multiple teachers, so that I subscribe for my center.

- Explains that each teacher keeps their own theme and data, while the center manages rooms and collections.

**MKT-05 — Pricing** · P2 · `#/` (Pricing)

- 3 plans (Basic / Pro / Center), with prices labeled "sample prices".
- Monthly / yearly toggle.

**MKT-06 — FAQ and demo request** · P2 · `#/`

- Expandable/collapsible FAQ.
- Demo booking form (name, phone, account type). On submit a success message appears; until the required fields are filled, the submit button is Disabled.

---

## 2. Sign-up and Onboarding (ONB)

**ONB-01 — Create account** · P1 · `#/signup`  
As a teacher, I want to create an account with my phone or email, so that I can get started.

- Choose account type: Teacher / Center.
- Clear field error messages, and the button stays Disabled until the details are complete.

**ONB-02 — Login** · P1 · `#/login`

- Log in with phone or email, plus "Forgot password".
- Quick demo buttons: "Log in as teacher / as center / as assistant".

**ONB-03 — Teacher wizard** · P1 · `#/onboarding`  
As a teacher, I want to set up my platform in minutes, so that I can see my site right away.

- Steps: personal details → platform name → **theme** → URL → specialty and grades → way of working (online / in-person / both + choose centers) → success.
- Progress bar, "Back" buttons, and "Skip" for non-essential steps.
- Live site preview that updates with the name, theme, and color.
- Subdomain availability check (available / taken).
- The success screen shows the site URL, "Preview my site", and "Go to dashboard".

**ONB-04 — Center wizard** · P2 · `#/onboarding?type=center`

- Steps: center details → branches and rooms → theme → invite teachers by phone → success.

---

## 3. Themes and Branding (THM)

**THM-01 — Choose a theme** · P1 · `#/t/settings?tab=theme`  
As a teacher, I want to choose a theme from a gallery, so that my site has a look that sets me apart.

- 4 themes (Formal, Modern, Vibrant, Dark) that differ in layout, not just color.

**THM-02 — Customize branding** · P1 · `#/t/settings?tab=theme`

- Change the primary and secondary colors, font, logo (initials or image), and cover headline.
- Show / hide / reorder homepage sections.
- Contrast warning if a color is unreadable.

**THM-03 — Preview and publish** · P1 · `#/t/settings?tab=theme`

- Mobile and desktop preview, "Publish changes", and "Revert to published".
- After publishing, the theme appears on the teacher's site and in the student experience.

**THM-04 — Teacher theme inside the center** · P1 · `#/center/alnour/ahmed`  
As a teacher in a center, I want my page inside the center's site to appear in my theme, so that I don't lose my identity.

- Ahmed's page and Mona's page inside Al-Nour Center use two different themes, each with the center's logo.

---

## 4. Teacher Dashboard — Home (DSH)

**DSH-01 — Overview** · P1 · `#/t/dashboard`  
As a teacher, I want to see my key numbers as soon as I log in, so that I know how my business is doing.

- Cards: total students, active students, published courses, sales, dues, attendance rate, average score.
- Period filter (7 days / 30 days / 3 months) and location filter (All / Online / Al-Nour Center / Al-Awael Center).

**DSH-02 — Charts** · P1 · `#/t/dashboard`

- Monthly revenue chart and new sign-ups chart.

**DSH-03 — Recent activity** · P2

- Latest payments, latest sign-ups, and today's lectures.

**DSH-04 — Quick actions** · P1

- Add course, add student, create exam, record attendance, generate codes.

**DSH-05 — Alerts needing action** · P1

- "3 receipts pending review", "5 students overdue on payment"; each alert takes you to the relevant screen.

---

## 5. Courses (CRS)

**CRS-01 — Course list** · P1 · `#/t/courses`

- Cards or table: image, name, subject and grade, number of students, price, status, creation date.
- Status filters, search, and an Empty State when there are no results.
- Actions: view, edit, duplicate, archive (with confirmation).

**CRS-02 — Create course** · P1 · `#/t/courses/new`

- Name, description, image, grade, subject.
- Sale type: free / full course / monthly subscription / **per lecture**.
- Price, availability dates, and hidden or visible.
- "Save as draft" and "Publish".

**CRS-03 — Course Builder** · P1 · `#/t/courses/:id/builder`  
As a teacher, I want to arrange modules and lessons by dragging, so that I can organize the curriculum easily.

- Lesson types: video, PDF / attachment, Live, exam, assignment.
- Price per lecture (if the sale type is per lecture).
- "Preview as student".

**CRS-04 — Course details** · P1 · `#/t/courses/:id`

- Tabs: overview, curriculum, students, revenue, progress, access settings.

---

## 6. Students (STU)

**STU-01 — Student list** · P1 · `#/t/students`

- Name, phone, courses, **source / location**, account status, payment status, last activity, progress.
- Search and filters (course, location, payment status). On mobile the list turns into cards.

**STU-02 — Add / invite / import students** · P1

- Manual add (including the parent's number), invite via link or WhatsApp, and CSV import (UI only, with a column preview).

**STU-03 — Suspend / activate** · P2

- Change status with confirmation; the new status shows in the list immediately.

**STU-04 — Student profile** · P1 · `#/t/students/:id`  
As a teacher, I want to see everything about a student in one place, so that I can follow up with them and contact their parent.

- Tabs: details, courses, payments (paid and remaining), attendance, exams, assignments, video progress, devices, notes, activity log.
- "Send report to parent on WhatsApp" button.
- Printable ID card (QR).
- **The student's data is identical** across all screens.

---

## 7. Groups and Schedules (GRP)

**GRP-01 — Groups** · P1 · `#/t/groups`

- Group name, course, **location** (center / online), room, days and times, capacity and seats taken, assistant.

**GRP-02 — Create group** · P2

- Link the group to a course and a location, plus capacity, days, and assistant.

**GRP-03 — Calendar** · P1 · `#/t/groups?tab=calendar`

- Weekly view, lectures color-coded by location, with status: scheduled / completed / cancelled.
- Clicking a lecture shows its details and a "Record attendance" button.

**GRP-04 — Cancel or postpone a lecture** · P2

- With a "Notify students on WhatsApp" option.

---

## 8. Attendance (ATT)

**ATT-01 — Record attendance** · P1 · `#/t/attendance`  
As a teacher or assistant, I want to record attendance for each student, so that I can track commitment.

- Select the course, group, and lecture.
- 4 statuses: present / absent / late / excused, plus "Mark all present".
- A counter per status, and save with a success message.

**ATT-02 — Edit history** · P2

- Any edit after saving shows who changed it, when, and from what to what.

**ATT-03 — Attendance report** · P2

- Attendance rate per student and per group.
- **Clear separation** between lecture attendance and video viewing progress.

**ATT-04 — Notify parents of absence** · P2

- "Message absentees on WhatsApp" button after saving.

---

## 9. Assistant (AST)

**AST-01 — Assistant mobile interface** · P1 · `#/t/assistant`  
As an assistant, I want to open a single screen on my phone showing the current lecture, so that I can record things quickly.

- "Lecture now": group, room, and time, plus a counter of students present.

**AST-02 — QR scan** · P1

- A "Scan ID card" button simulates the scan, showing the student's card with photo and name and recording their attendance.
- If the student owes money, a red alert shows the amount with a "Collect now" button.
- Search by name or phone as an alternative.

**AST-03 — Cash collection** · P1

- Enter the amount; it's recorded as "Cash — Al-Nour Center — by Karim" and the remaining balance updates.
- "Send receipt on WhatsApp" button.

**AST-04 — Shift close-out** · P2

- Total cash for the shift and number of transactions, then "Hand over", which sets the status to "Awaiting teacher confirmation".

**AST-05 — Offline state** · P3

- Banner: "You're offline — will sync later".

**AST-06 — Permissions** · P1 · `#/t/settings?tab=team`  
As a teacher, I want to set each assistant's permissions, so that they can't see the financial figures.

- Toggle switches for each permission: attendance, collection, receipts, codes, add students, grades, WhatsApp, financial reports.

---

## 10. Exams and Question Bank (EXM / QB)

**EXM-01 — Exam list** · P1 · `#/t/exams`

- Name, course or group, number of questions, total score, duration, open and close dates, number of takers, status.

**EXM-02 — Exam Builder** · P1 · `#/t/exams/:id/builder`

- Question types: multiple choice, true/false, short answer, essay.
- Points per question, and the correct answer.
- **Equation editor** (symbol buttons + preview).
- Image for the question.
- Settings: duration, number of attempts, shuffle questions, pass mark, and show result immediately or after grading.
- "Add from question bank" and "Preview".

**EXM-03 — Results** · P1 · `#/t/exams/:id/results`

- Student, score, percentage, pass or fail, submission time.
- Answer review, and manual grading for essay questions (including the photo of the student's solution).
- "Send results to parents".

**EXM-04 — Leaderboard** · P2 · `#/t/exams/:id/results?tab=leaderboard`

- Top 10, a name-display setting, and a "Share top students" button that generates an image card.

**EXM-05 — Paper exam scores** · P2

- Enter scores manually for each student in a table.

**QB-01 — Question bank** · P1 · `#/t/questions`

- Questions categorized by unit, lesson, difficulty, and type, with filters and search.
- "Generate random exam" (number of questions + unit + difficulty).

**ASG-01 — Assignments** · P2 · `#/t/exams?tab=assignments`

- Description, due date, submission status, grading, and feedback.

---

## 11. Payments (PAY / CODE / WAL / RCPT / SETL)

**PAY-01 — Overview** · P1 · `#/t/payments`

- Total sales, collected, outstanding, refunded, and number of successful and failed transactions.
- Breakdown of collections by payment method and by location.

**PAY-02 — Transactions** · P1 · `#/t/payments?tab=transactions`

- Transaction ID, student, course, amount, method, location, recorded by, date, status.
- **Pending is never shown as Paid.**
- "View details" opens a modal with the receipt.

**PAY-03 — Dues** · P1 · `#/t/payments?tab=dues`  
As a teacher, I want to know who owes money and how much, so that I can collect it.

- Student, amount due, paid, remaining, last payment.
- "WhatsApp reminder" per student or in bulk.

**PAY-04 — Record a manual payment** · P1

- Cash / transfer / wallet, with support for partial payment and a discount coupon.

**RCPT-01 — Receipt review** · P1 · `#/t/payments?tab=receipts`  
As a teacher or assistant, I want to review an InstaPay receipt and accept or reject it, so that the course only unlocks after verification.

- Enlarged receipt image, amount due vs. amount transferred, and the sender's name.
- Accept: the transaction becomes Paid and the course unlocks for the student.
- Reject: a reason field appears, and the student sees the rejection and the reason.
- "Duplicate receipt" warning (concept).

**CODE-01 — Generate codes** · P1 · `#/t/payments?tab=codes`

- Quantity, what the code unlocks (course / lecture / month / credit), value, expiry date, and point of sale.
- After generation, the batch appears in the list.

**CODE-02 — Track codes** · P1

- Per batch: used out of total, the list of codes, and each code's status.
- Disable a single code or an entire batch, and "Export for printing" shows a card preview.

**WAL-01 — Student wallets** · P2

- Each student's balance and transaction history, plus manual top-up.

**SETL-01 — Settlement with centers** · P1 · `#/t/payments?tab=settlement`

- Per center: collected, agreement type, center's share, net, and status.

**PAY-05 — Refund** · P2

- Refund an amount with a reason and confirmation; the transaction then shows as Refunded.

---

## 12. Reports (RPT)

**RPT-01 — Reports** · P1 · `#/t/reports`

- Monthly revenue, sales by course, sign-ups, active and inactive students, completion rates, attendance by group, scores, and students overdue on payment.
- Period and location filters.
- "Export CSV / PDF" shows a "Preparing…" message, then "Done" (concept).

---

## 13. Notifications (NTF)

**NTF-01 — Notification center** · P1 · `#/t/notifications`

- New student, successful payment, receipt pending review, code redeemed, subscription about to expire, overdue payment, exam submitted, drop in attendance, center link request, shift close-out.
- Read and unread, "Mark all as read", and a filter by type.
- The bell in the Topbar shows a counter and a short dropdown list.

---

## 14. WhatsApp (WA)

**WA-01 — Templates** · P1 · `#/t/whatsapp`

- Templates: payment reminder, payment confirmation, exam result, absence, lecture time, activation code.
- Edit the text with variables `{student_name}` `{amount}`, with a preview styled as a WhatsApp bubble.
- Enable/disable, and automatic or manual.

**WA-02 — Parent report** · P1  
As a teacher, I want to send a parent a report about their child, so that they stay informed and reassured.

- Report preview: attendance, latest scores, and dues.
- Send to a single student or to a group.

**WA-03 — Bulk send** · P2

- Choose the audience (group / overdue on payment / absent today) → template → preview → send.

**WA-04 — Message log** · P2

- Status: sent / delivered / read / failed.

---

## 15. Settings (SET)

**SET-01 — Settings** · P1 · `#/t/settings`

- Tabs: profile, theme and branding, site and URL (Subdomain + Custom Domain "coming soon"), contact, registration, payments, notifications, team, **centers**, security (device policy: limit and session alert), plan and billing.

**SET-02 — Linked centers** · P1 · `#/t/settings?tab=centers`

- Linked centers and agreement terms, pending invitations (accept / reject), and add an unregistered center.

**SET-03 — Device policy** · P2

- Number of allowed devices (1–3), require verification on device change, and watermark (name / part of phone number).

---

## 16. Center Dashboard (CTR)

**CTR-01 — Center home** · P1 · `#/c/dashboard`  
As a center owner, I want to know what's happening today, so that I can run the place.

- Today's lectures by room, current attendance, amount collected today, and free rooms.

**CTR-02 — Teachers** · P1 · `#/c/teachers`

- Each teacher with their theme (color and logo), subject, groups, students, link status, and invite a teacher.

**CTR-03 — Room schedule** · P1 · `#/c/schedule`

- Weekly grid (rooms × days), with a warning on conflicts.

**CTR-04 — Collections and settlement** · P1 · `#/c/settlement`

- Per teacher: amount collected, center's share, amount due to the teacher, and "Confirm settlement".
- Confirm receipt of staff shift close-outs.

**CTR-05 — Center visibility limits** · P1

- The center doesn't see teachers' online content or their students outside the center; the design shows this as an explicit note.

**CTR-06 — Center codes** · P2 · `#/c/codes`

- Code stock per teacher, sold and remaining.

---

## 17. Public Teacher Website (SITE)

**SITE-01 — Teacher site home** · P1 · `#/site/ahmed`  
As a student, I want to see the teacher's site in their own branding, so that I trust it and subscribe.

- Themed Hero, bio, courses, student testimonials, top students, FAQ, and contact.

**SITE-02 — Course details** · P1 · `#/site/ahmed/course/:id`

- Description, curriculum (free lessons open for preview), price, "Subscribe now", and available in-person groups.

**SITE-03 — Center site** · P1 · `#/center/alnour`

- Teachers, subjects, group schedule, and "Reserve your seat".

**SITE-04 — Teacher page inside the center** · P1 · `#/center/alnour/ahmed`

- In the teacher's theme with the center's logo.

---

## 18. Student — Login and Devices (SAUTH / SDEV)

**SAUTH-01 — Registration** · P1 · `#/s/register`

- Name, phone, parent's number, grade, and password, with the teacher's logo and name.

**SAUTH-02 — OTP** · P1 · `#/s/otp`

- 6 digit boxes, resend with a countdown timer, and a wrong-code state.

**SAUTH-03 — Login and forgot password** · P1 · `#/s/login`

**SDEV-01 — First-time device policy** · P1 · `#/s/device-policy`

- Simple explanation: "Your account works on two devices only", and an agree button.

**SDEV-02 — Devices** · P1 · `#/s/devices`

- Current device and registered devices, plus "Log out of other devices" with confirmation.

**SDEV-03 — Device limit reached** · P1 · `#/s/device-limit`  
As a student, I want to understand why I can't log in and what to do about it, so that I don't have to call the teacher.

- Options: log out of an old device (with OTP), or request a device change from the teacher.

**SDEV-04 — Access denied / subscription expired / unusual session** · P1

- `#/s/access-denied`, `#/s/expired`, and an alert inside the player.

---

## 19. Student — Learning (SDASH / LRN)

**SDASH-01 — Student dashboard** · P1 · `#/s/dashboard`

- Continue where you left off, courses and progress, next lecture (location and room), required exams, assignments, dues, and notifications.
- On mobile: Bottom Navigation.

**SDASH-02 — ID card** · P2 · `#/s/profile`

- QR with name and photo, for use at the center.

**LRN-01 — Lesson player** · P1 · `#/s/learn/:courseId/:lessonId`

- Sidebar with modules and lessons (completed and locked), a custom player, a **moving watermark** with the student's name and part of their phone number, and no download button.
- Description and attachments, progress bar, previous and next lesson, and the linked exam or assignment.
- States: Loading, Error, Access Denied, and "Unusual session".

---

## 20. Student — Exams (SEXM)

**SEXM-01 — Exam list** · P1 · `#/s/exams`

- Available / upcoming / finished, with duration and attempts.

**SEXM-02 — Taking an exam** · P1 · `#/s/exam/:id`

- Countdown timer, navigation between questions, a "Review later" flag, clearly rendered equations, and photo upload for essay questions.
- Confirmation before submitting (with the number of unanswered questions).

**SEXM-03 — Result** · P1 · `#/s/exam/:id/result`

- Score, percentage, rank, answer review (per the teacher's settings), and an "Awaiting essay grading" state.

---

## 21. Student — Schedule and Payments (SSCH / SPAY)

**SSCH-01 — Schedule and attendance** · P1 · `#/s/schedule`

- Upcoming lectures with location and room, plus attendance history and rate.

**SPAY-01 — My payments** · P1 · `#/s/payments`

- Amount due, paid, remaining, wallet balance, and transaction history.

**SPAY-02 — Checkout** · P1 · `#/s/checkout/:courseId`

- Payment methods: card (concept), Fawry, **InstaPay / Vodafone Cash (receipt upload)**, **top-up code**, wallet, and coupon.

**SPAY-03 — Redeem a code** · P1

- Enter the code; a valid one unlocks the course, while a used or expired one shows an error message.

**SPAY-04 — Upload a receipt** · P1

- Upload an image (simulated), the amount, and the sender's name; the status becomes "Pending review".

**SPAY-05 — Success, failure, and receipt** · P1 · `#/s/checkout/result?status=...` and `#/s/receipt/:id`

---

## 22. Demo Tools (DEMO)

**DEMO-01 — Demo hub** · P1 · `#/demo`  
As the presenter, I want a page with the demo steps and links to every experience, so that I can present in 5–10 minutes.

- Numbered Demo Flow steps, with direct links.
- Switch the current student (Mohamed / Sara / Youssef / Menna) to show the different payment states.
- "Reset demo data".

**DEMO-02 — Language** · P1

- Arabic (RTL) by default, and English (LTR) from any screen.

**DEMO-03 — States** · P1

- Empty, Loading, Error, Success, and Disabled states shown on the appropriate screens.

---

## 23. Out of Scope

Backend, real multi-tenancy, DNS, real payments, real OTP, SMS, and WhatsApp, DRM, Device Fingerprinting, file storage, real QR scanning, and the Super Admin dashboard.
