# Week 8 Evidence

Israel time unless marked UTC (the clinic is 7 hours behind). **Masking rule for every pack:** the domain and site addresses may show; mailbox names, the server login, keys, codes and tokens never do.

| # | Item | Proof |
|---|---|---|
| 1 | Reminders sent | Mon 23 Nov, **14:48:09** (7:48 clinic time, before 15:00): **1 sent, 0 bounced**; in the [run of show](https://github.com/eitan-dardik/northline-dental-website/blob/dev/docs/event/RUN-OF-SHOW.md) and on [#200](https://github.com/eitan-dardik/northline-dental-website/issues/200#issuecomment-7101764386); details: [see below](#row-1-reminders-sent) |
| 2 | Phone test | Mon 23 Nov, 15:03–15:18, mobile data: every link, the QR, confirm, check-in and the survey passed; [#201](https://github.com/eitan-dardik/northline-dental-website/issues/201#issuecomment-7102526024); the table and [img/51-phone-test-umami.png](img/51-phone-test-umami.png): [see below](#row-2-phone-test) |
| 3 | Go/no-go and freeze | [the go/no-go note](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7103072549) (GO, all eight rules pass) · [the freeze notice](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7103090834) (Mon 17:00 → Tue 19:00, live `57dd9a8`, revert steps); [img/53-live-deploy.png](img/53-live-deploy.png) |
| 4 | Run of show, filled in on the day | [RUN-OF-SHOW.md](https://github.com/eitan-dardik/northline-dental-website/blob/dev/docs/event/RUN-OF-SHOW.md): finished Mon 23 (task 55, [PR #219](https://github.com/eitan-dardik/northline-dental-website/pull/219)); filled in on Tue 24 ([PR #222](https://github.com/eitan-dardik/northline-dental-website/pull/222)): the final check (five lines, 16:29–16:35, task 56), a line every 15 minutes 17:00–19:00, and the five problems with heard / what I did / solved (task 57, [#207](https://github.com/eitan-dardik/northline-dental-website/issues/207)); details: [see below](#row-4-the-event) |
| 5 | Note to Denise | [the note on #114](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7138605472), posted before 19:30 (task 58, [#208](https://github.com/eitan-dardik/northline-dental-website/issues/208)) |
| 6 | Follow-ups with survey links, and promise log | Wed 25 Nov 16:00: **6 thank-you** (16:00:18–16:00:54) and **18 "sorry we missed you"** (16:00:59–16:02:58), **0 failed**, read back from `registration_emails`; tested first at 14:35 ([see below](#row-6-follow-ups)); [PROMISES.md](https://github.com/eitan-dardik/northline-dental-website/blob/dev/docs/event/PROMISES.md): every promise with its owner, send-by and when it was sent |
| 7 | Real numbers, the funnel report and what guests said | [REPORT.md](https://github.com/eitan-dardik/northline-dental-website/blob/dev/docs/event/REPORT.md) (task 61, PRs [#223](https://github.com/eitan-dardik/northline-dental-website/pull/223), [#228](https://github.com/eitan-dardik/northline-dental-website/pull/228), [#229](https://github.com/eitan-dardik/northline-dental-website/pull/229); the final version with Denise's bookings: [PR #238](https://github.com/eitan-dardik/northline-dental-website/pull/238), Sun 29): 108 invited, 66 opened, **24 registered**, 21 confirmed, **10 came** (6 sign-ups + 4 walk-ups), 7 visit requests for 11 people, **4 booked** (Denise, Sun 29); survey **4 of 24** answered (17 %), average 4.5 of 5, with their words and no names; test traffic separated per step (task 60); the report linked on [#114](https://github.com/eitan-dardik/northline-dental-website/issues/114) before the debrief (Wed 25), and Denise confirmed the 4 bookings there (Sun 29) |
| 8 | Registration closed, page archived, export sent | **Closed and archived:** event-v1.1.0 ([#227](https://github.com/eitan-dardik/northline-dental-website/pull/227), staging [#226](https://github.com/eitan-dardik/northline-dental-website/pull/226)), live Thu 26 Nov 16:45, checked on my phone 16:47 · **desk code removed** on both databases (production 16:33) · **export** to Denise (the CEO) by email Thu 16:43, the call-back list Thu 19:31, my copies deleted · **banner** gone since Tue 24, 10:00 Toronto · **API closed** ([#233](https://github.com/eitan-dardik/northline-dental-website/pull/233)): staging Sat 28, production Sun 29 17:21; a new registration sent straight to the API is refused on all four tables, `401` / `42501` (17:25) · **redirected** to the main site: staging [#234](https://github.com/eitan-dardik/northline-dental-website/pull/234) Sun 16:43, production event-v1.2.0 [#235](https://github.com/eitan-dardik/northline-dental-website/pull/235); every address `302`, checked with curl (staging Sun 16:43, production Sun 21:04) and on my phone (21:06); release [event-v1.2.0](https://github.com/eitan-dardik/northline-dental-website/releases/tag/event-v1.2.0); all on [#213](https://github.com/eitan-dardik/northline-dental-website/issues/213); pictures: [see below](#row-8-the-close-down) |
| 9 | Retirement note | [RETIREMENT.md](https://github.com/eitan-dardik/northline-dental-website/blob/dev/docs/event/RETIREMENT.md) (task 64, [PR #230](https://github.com/eitan-dardik/northline-dental-website/pull/230), with the inventory line; completed Sun 29 in [PR #238](https://github.com/eitan-dardik/northline-dental-website/pull/238)): every part of the event off, kept or redirected, with date and owner; closing steps 6–9 dated, with who and the undo, and until when the backups hold copies of the deleted data |
| 10 | Runbook section | [RUNBOOK.md, "Running an event for a client"](https://github.com/eitan-dardik/northline-dental-website/blob/dev/RUNBOOK.md#running-an-event-for-a-client) ([PR #230](https://github.com/eitan-dardik/northline-dental-website/pull/230)): the steps before (T−21 to T−1), on the day and after (T+1 to T+30, with who does each), and the three things that went wrong with the check that catches each |
| 11 | Retro | [retro.md](retro.md): five lines (goal, worked, did not work, estimates per week, next time) |

**Moved from earlier weeks:**

| Task | Item | Proof |
|---|---|---|
| W6 task 14 | Contact form limits | Done Sun 29 Nov: [PR #237](https://github.com/eitan-dardik/northline-dental-website/pull/237), approved by the CEO: one migration (`lead_field_limits`), the same limits in the form, documented in `docs/data/model.md`; each rule's refused insert with its code (locally), `דוד כהן` and `José Müller` accepted; on staging 21:30, one refused insert repeated (`23514`); [#35](https://github.com/eitan-dardik/northline-dental-website/issues/35), [#36](https://github.com/eitan-dardik/northline-dental-website/issues/36), [#128](https://github.com/eitan-dardik/northline-dental-website/issues/128) closed with the proof |
| W7 action 1 | Phone alarm for every check, before the event shift | [#184](https://github.com/eitan-dardik/northline-dental-website/issues/184): 12 alarms for Tue 24 Nov, 16:00–19:30, one per run-of-show time; tested in Do Not Disturb (Mon 23, 10:00) |
| W7 action 2 | Monitoring bot | [#182](https://github.com/eitan-dardik/northline-dental-website/issues/182): running on the VPS since Tue 24, 13:35 (cron, every 5 minutes; alerts and the status message on Telegram, times in UTC, Israel and Eastern); the code in `dev` ([PR #220](https://github.com/eitan-dardik/northline-dental-website/pull/220), `ops/monitor/`). Every status during the event: all checks pass. An event-day helper for the 15-minute counts, [#221](https://github.com/eitan-dardik/northline-dental-website/pull/221) and [#224](https://github.com/eitan-dardik/northline-dental-website/pull/224), merged; its cron line removed at 19:04. Since Sun 29 Nov 17:30 its messages go to me only (the CEO's request; line on [#140](https://github.com/eitan-dardik/northline-dental-website/issues/140)) |

**Actual (h)** is filled in on every finished card on the [Open Morning board](https://github.com/users/eitan-dardik/projects/7).

## Row 1: reminders sent

**Task 50 ([#200](https://github.com/eitan-dardik/northline-dental-website/issues/200)).** EMAILS.md email 3 ("See you tomorrow at Northline"), word for word as Denise approved it (#114, Tue 17 Nov), with the `reminder` link from MEASURE.md. Sent by a one-off script, `remind.mjs`, run inside the production mailer's container (`docker exec`), so it uses the mailer's own sender and settings, like the invitations. It holds no personal data: it reads the recipients from the database, never from a file.

- **Who:** every registered guest of the event (not walk-ups), confirmed or not, once each.
- **Claim-first, like the mailer:** a `reminder` row in `registration_emails` is inserted before sending; the primary key stops a second send, even if the script runs twice. A failed send removes its claim, so it can be retried.
- **The log:** the registration id's first 8 characters and the mail server's reply, never a name or an address.

| Step | Time | Result |
|---|---|---|
| Dry run | before 09:35 | `1 registered, 0 already reminded, 1 to send` |
| Test reminder to my own `+og` address (no database row) | 09:35 | `done: 1 sent, 0 failed`; Inbox on my phone; the time, address, parking line and phone number right |
| "Open Morning details" pressed, phone on mobile data | 09:36 | the event page opened; Umami (production): 1 view, `utm_source=reminder` (a test visit, task 60) |
| **The send** | **14:48:09** | `sent: reminder 7f08e4a2: 250 2.0.0 OK` · `done: 1 sent, 0 failed, 0 skipped, of 1` |
| Arrived | 14:48 | `+og006`, Inbox: **0 bounced** |
| `registration_emails` | — | 1 row, `kind = reminder`, `sent_at` 12:48:09 UTC |

**Why only 1:** the invitations went to my own address with guest tags, and nobody registered from them, so the only registration on production was my `+og006` test from the release check (Thu 19 Nov). The same script sends to every registered guest, however many.

| The test reminder (09:35) | Its button: the event page (09:36) | The real send, arrived (14:48) |
|---|---|---|
| <img width="250" alt="phone: the test reminder in Gmail, address masked" src="img/50-reminder-test-email.jpg" /> | <img width="250" alt="phone: the event page opened from the reminder" src="img/50-reminder-test-page.jpg" /> | <img width="350" alt="Gmail: the reminder to +og006, 14:48" src="img/50-reminder-og006.png" /> |

## Row 2: phone test

**Task 51 ([#201](https://github.com/eitan-dardik/northline-dental-website/issues/201)).** Mon 23 Nov, 15:03–15:18: my phone (Xiaomi, Chrome), mobile data, Wi-Fi off; production (`event.holistech.tech`). A new test address for each registration.

| Link | Opens | UTM in Umami | Row read back | Email (min) |
|---|---|---|---|---|
| Invitation link (from an invitation in Gmail) | ✅ 15:03 | `invitation` | `+og2301`, 15:03:03, `invitation` | confirmation < 1 (3 s) |
| Reminder link (today's reminder) | ✅ 15:05 | `reminder` | `+og2302`, 15:05:02, `reminder` | < 1 (5 s) |
| Poster QR (`poster-qr.png` on the PC screen, phone camera → Google Lens → Chrome) | ✅ 15:10 | `poster` | `+2303`, 15:11:20, `poster` (typed without "og": still a test row) | < 1 |
| Website banner (northline.holistech.tech) | ✅ 15:12 | `website` | `+og2304`, 15:12:59, `website` | < 1 (11 s) |
| Check-in step (production desk code) | ✅ | — | `+og2301` arrived 15:15:42 | — |
| Confirm link (in `+og2301`'s confirmation) | ✅ 15:13 | `confirmation` | `verified_at` 15:13:53 | — |
| Survey link (`+og2301`'s token, query 9) | ✅ 15:17 | `thank-you` | answer stored 15:18 (`event_feedback`: 1) | — |

The read-back on the server (tags only, no addresses). First, by tag (`where r.email like '%+og23%'`):

```
   tag   | registered | utm_source | confirmation | verified | arrived
---------+------------+------------+--------------+----------+----------
 +og2301 | 15:03:03   | invitation | 15:03:06     | 15:13:53 | 15:15:42
 +og2302 | 15:05:02   | reminder   | 15:05:07     |          |
 +og2304 | 15:12:59   | website    | 15:13:10     |          |
(3 rows)
```

Then by time (`where created_at > now() - interval '1 hour'`):

```
   tag   | registered | utm_source
---------+------------+------------
 +og2301 | 15:03:03   | invitation
 +og2302 | 15:05:02   | reminder
 +2303   | 15:11:20   | poster
 +og2304 | 15:12:59   | website
(4 rows)
```

`event_feedback`: `count 1` (the survey answer, 15:18).

**Found:** the first read-back missed the poster row, because I typed its tag without "og". The second read-back, by time, found it; its confirmation arrived in Gmail at 15:11. Lesson for Wednesday's cleanup (task 60): find test rows by time as well as by tag.

**Test visits to take out on Wednesday (task 60):** 09:36 (the reminder test), 15:03–15:18 (the rows above); test registrations `+og006`, `+og2301`, `+og2302`, `+2303`, `+og2304`.

<img width="700" alt="Umami, Open Morning – production, UTM report: invitation, reminder, poster, website, confirmation, thank-you" src="img/51-phone-test-umami.png" />

## Row 4: the event

**Final check (task 56, [#206](https://github.com/eitan-dardik/northline-dental-website/issues/206#issuecomment-7134777786)):** the page on my phone on mobile data (16:29:58); a test registration (`+2401`, typed without "og") stored 16:31:15, confirmed 16:32 and checked in 16:35:09; one visitor in Umami with every step (16:29–16:35, test visits for task 60), then tracking off; today's backup `nightly-prod-2026-11-24-0230.dump`, 232K, log `ok`. Late registrations (16:00): 0 after Monday's list; Denise told [on #114](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7133652099) at 15:59. All five passed; the lines with times are in the run of show.

**The counts (task 57, [#207](https://github.com/eitan-dardik/northline-dental-website/issues/207#issuecomment-7138767090)).** From the event-count message on Telegram, every 15 minutes; my six test registrations are left out.

| Time | Registered | Check-ins (tablet) | Visitors on the page (last 15 min) | Servers |
|---|---|---|---|---|
| 17:00 | 24 | 0 | 0 | all checks pass |
| 17:15 | 24 | 5 | 5 | all checks pass |
| 17:30 | 24 | 5 | 0 | all checks pass |
| 17:45 | 24 | 5 | 0 | all checks pass |
| 18:00 | 24 | 5 | 0 | all checks pass |
| 18:15 | 24 | 5 | 0 | all checks pass |
| 18:30 | 24 | 5 | 0 | all checks pass |
| 18:45 | 24 | 5 | 0 | all checks pass |
| 19:00 | 24 | 5 | 0 (5 since 17:00) | all checks pass |

| The last count on Telegram (19:00) | The page at 19:00 |
|---|---|
| <img width="350" alt="Telegram: the event count at 19:00, registered 24, check-ins 5, my tests left out" src="img/57-event-count-1900.png" /> | <img width="350" alt="the event page at 19:00: The Open Morning has ended" src="img/57-page-ended.png" /> |

**The tablet** has the first five check-ins (all at 17:05); no other sign-up arrived after that. When it got busy, Maria put the walk-ins on paper (Denise, #114, Tue evening). Umami's events on the check-in page show no activity 17:18–18:33 and no form errors, so it wasn't a page fault. **From Denise's paper list: 5 people:** the two neighbours (2), the guest with the email typo (1, a sign-up), the dad and son (2). **10 people came: 6 of the 24 sign-ups and 4 walk-ups in 2 groups.** The funnel report (row 7) starts from these numbers.

**Problems (heard → solved):** 16:33 → 16:35 (my test check-in: a typo in my own test address); 17:21 → 17:21 ([two walk-ins](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7135899651)); 17:35 → by 18:00 ([a guest with no emails](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7136271413): a typo in her address, [my answer](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7137164141); the right address confirmed by Denise on Telegram); 18:15 → 18:33 (walk-ups not in the database: the walk-ins on paper); 18:25 → 18:28 ([a dad and son](https://github.com/eitan-dardik/northline-dental-website/issues/114#issuecomment-7137715436)). Each with what I did, in the run of show. Nothing broke on the servers; no revert, nothing changed during the freeze.

**After the freeze (19:14):** the guest with the typo: her address corrected and her registration marked arrived (18:00), in one transaction, dry run first (`ROLLBACK`), then `COMMIT` (`UPDATE 1`) and a read-back; the address confirmed by Denise (Telegram), the time from the CEO (Telegram). So she gets the thank-you on Wednesday, and she's counted once. Check-ins on the system: 6.

## Row 6: follow-ups

**Task 59 ([#209](https://github.com/eitan-dardik/northline-dental-website/issues/209)).** EMAILS.md emails 4 ("Thank you for coming") and 5 ("We missed you at the Open Morning"), word for word as Denise approved them, with the offer she confirmed (#114, Mon 23): a free check-up in the first two weeks of December. Sent by a one-off script, `followup.mjs`, run inside the production mailer's container like `remind.mjs`: the same sender and settings, claim-first on `registration_emails` (`thank_you` or `missed_you`; the primary key stops a second send), my test registrations left out, and a log with the registration id's first 8 characters and the mail server's reply only (never a name, an address or a token).

- **Who gets which (query 9):** signed up and checked in → the thank-you; signed up and not checked in → "sorry we missed you". Walk-ups gave no email, so they get none.
- **Each guest's own survey link:** `feedback/?t=<token>` (with `&k=missed` for "missed you"), and **Book a visit** → `book/`; both tagged `utm_source=thank-you` or `missed-you`, `utm_medium=email`, `utm_campaign=2026-11-open-morning`.

| Step | Time | Result |
|---|---|---|
| Dry run | 14:3x | `30 registered, 6 test rows skipped, 24 guests (6 came, 18 missed), 0 already sent; to send: 6 thank_you, 18 missed_you` |
| Test thank-you, to my test registration `+og2301` (checked in), with its own token; no database row | 14:35:16 | `250 2.0.0 OK` · `done: 1 sent, 0 failed, of 1` |
| Test "missed you", to `+og2302` (not checked in) | 14:35:17 | `250 2.0.0 OK` · `done: 1 sent, 0 failed, of 1` |
| Both on my phone, mobile data | 14:36–14:39 | the texts as approved; **Book a visit** opens `book/` with its tags; the thank-you survey answered "We already have your answers" (`+og2301` answered it in the phone test, Mon 15:18: one answer per guest holds on production); the "missed you" survey shows only "What kept you away?" |
| Umami (production), UTM | 14:4x | source `thank-you` 2 views (booking + survey), `missed-you` 1; medium `email`; campaign `2026-11-open-morning` |
| **The send** | 16:00:18–16:02:58 | 6 `thank_you` (16:00:18–16:00:54) and 18 `missed_you` (16:00:59–16:02:58), **0 failed** |
| `registration_emails`, read back | 16:05 | `thank_you` 6, `missed_you` 18, my test rows left out |

| The thank-you (test) | Its survey: one answer per guest | "Missed you" (test) | Its survey: one question |
|---|---|---|---|
| <img width="200" alt="Gmail: the test thank-you, address masked" src="img/59-test-thank-you.jpg" /> | <img width="200" alt="the survey: We already have your answers" src="img/59-test-survey-thanks.jpg" /> | <img width="200" alt="Gmail: the test missed-you, address masked" src="img/59-test-missed-you.jpg" /> | <img width="200" alt="the survey: What kept you away?" src="img/59-test-survey-missed.jpg" /> |

| Book a visit | Umami: the two sources |
|---|---|
| <img width="200" alt="the booking page from the email" src="img/59-booking.jpg" /> | <img width="500" alt="Umami UTM: thank-you 2, missed-you 1" src="img/59-umami-utm.png" /> |

## Row 8: the close-down

**Task 63 ([#213](https://github.com/eitan-dardik/northline-dental-website/issues/213)).** Registration closed as a release (event-v1.1.0: `registration: 'closed'`, staging [#226](https://github.com/eitan-dardik/northline-dental-website/pull/226) first, then production [#227](https://github.com/eitan-dardik/northline-dental-website/pull/227), approved by the CEO), the page archived ("The Open Morning has ended", **Book your visit**, no form), the main site's banner gone. Then the API closed ([#233](https://github.com/eitan-dardik/northline-dental-website/pull/233)) and every event address redirected to the main site ([#234](https://github.com/eitan-dardik/northline-dental-website/pull/234), [#235](https://github.com/eitan-dardik/northline-dental-website/pull/235)).

| Production before event-v1.1.0 (Thu 26) | Production after, on my phone (Thu 16:47) | Staging after ([#226](https://github.com/eitan-dardik/northline-dental-website/pull/226)) | The main site: no Open Morning banner |
|---|---|---|---|
| <img width="250" alt="event.holistech.tech before event-v1.1.0: The Open Morning has ended" src="img/63-prod-before.png" /> | <img width="200" alt="phone, event.holistech.tech: The Open Morning has ended, Book your visit, no form" src="img/63-prod-closed.jpg" /> | <img width="250" alt="event-stage: The Open Morning has ended, no form" src="img/63-staging-closed.png" /> | <img width="300" alt="northline.holistech.tech with no Open Morning line" src="img/63-main-no-banner.png" /> |

