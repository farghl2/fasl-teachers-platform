# Fasl (فَصْل) — Teachers Platform Prototype

Clickable UI/UX prototype for a multi-tenant SaaS that gives every Egyptian teacher (and tutoring center) their own branded teaching platform.

**Live demo:** <https://farghl2.github.io/fasl-teachers-platform/> (opens the demo hub)

> **Prototype only.** Mock data, no backend, no real payments, OTP, WhatsApp or DRM. All names, numbers and phone numbers are fictional.

## What's inside

| Path | What it is |
|---|---|
| `docs/brief-v1.1.md` | Product design brief (English). The Arabic original is `docs/brief-v1.1.ar.md`. |
| `docs/user-stories.md` | User stories with IDs, priorities, routes and acceptance criteria. |
| `prototype/` | The prototype: a static single-page app. No build step and no dependencies. |
| `prototype/CONTRACT.md` | Conventions for anyone adding screens. |

## Run locally

Any static server works:

```bash
python3 -m http.server 5178
```

Then open <http://localhost:5178/prototype/#/demo>.

## Experiences

| Experience | Start here |
|---|---|
| Demo hub (presenter home) | `#/demo` |
| Marketing site | `#/` |
| Teacher sign-up and onboarding | `#/signup` → `#/onboarding` |
| Teacher dashboard | `#/t/dashboard` |
| Assistant mobile mode | `#/t/assistant` |
| Center owner dashboard | `#/c/dashboard` |
| Public teacher site | `#/site/ahmed` (also `mona`, `tarek`, `nada`: four different themes) |
| Center site | `#/center/alnour` → a teacher inside the center: `#/center/alnour/mona` |
| Student app | `#/s/login` → `#/s/dashboard` |

- **Language:** Arabic (RTL) is the default; use the **EN / ع** button to switch.
- **Demo data:** saved in `localStorage`. Use **Reset demo data** in the demo hub to restore the original data.

## Suggested 10-minute demo

1. **Marketing:** open `#/` and walk through the main pitch.
2. **Teacher setup:** sign up and go through onboarding, picking a theme. The live preview updates as you choose.
3. **Public sites:** open the teacher site, then compare it with the other teachers' themes.
4. **Courses:** create a course and arrange lessons in the builder with drag & drop.
5. **Student learning:** open the student app as Mohamed Ali and watch a lesson. The player shows a moving watermark.
6. **Attendance:** back in the dashboard, record attendance. Then switch to assistant mode and simulate a QR scan; Youssef triggers a payment-due alert.
7. **Exams:** build an exam with math questions, then check results, grade the essay answers, and look at the leaderboard.
8. **Payments:** review Sara's pending InstaPay receipt and approve it. Then generate codes and redeem `FSL-DEMO-2026` as a student.
9. **WhatsApp:** preview the parent report on WhatsApp.
10. **Center:** open the center dashboard to see each teacher keeping their own theme, the rooms schedule conflict, and the settlement view.
11. **Devices:** finish with the devices page and the device-limit state.
