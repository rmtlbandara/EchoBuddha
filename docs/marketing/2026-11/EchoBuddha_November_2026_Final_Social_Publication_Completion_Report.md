# Echo Buddha, November 2026: final social publication report

Checked live on Nov 30, 2026, 19:46–21:00 Asia/Colombo.

## A. Verdict

**`PARTIAL_RECOVERY_WITH_DOCUMENTED_BLOCKERS`**

- **Complete:** Facebook, YouTube, Medium and Pinterest. Everything due through Nov 30 is public and verified, including Pinterest Pin 3, which was published tonight.
- **Blocked:** Instagram. @echobuddha appears to be suspended, and nothing can be published to it by any route until the owner completes Instagram's identity check.

## B. Platform summary, Nov 18–30

| Platform | Due | Already public | Newly published | Not verified | Externally blocked | Result |
|---|---:|---:|---:|---:|---:|---|
| Facebook | 9 | 9 | 0 | 0 | 0 | Complete |
| Instagram | 13 | 0 | 0 | 9 | 4 | Blocked: account unavailable |
| YouTube | 5 | 5 | 0 | 0 | 0 | Complete |
| Pinterest | 1 (Pin 3) | 0 | 1 | 0 | 0 | Complete: all 3 campaign Pins verified |
| Medium | 1 | 1 | 0 | 0 | 0 | Complete |

## C. Publication register

All times are Colombo. Every Facebook item was verified in Meta Business Suite, on the Echo Buddha Page's Published list.

| Planned | Platform | Item | Actual time | Status | Evidence |
|---|---|---|---|---|---|
| Nov 18 | Facebook | Your Old Login Still Works | Nov 18, 19:30 | Published, verified | Business Suite Published list |
| Nov 18 | Instagram | Five Precepts, One Phone carousel | Unknown | Verification unavailable | Account unavailable |
| Nov 19 | YouTube | Karma Is Not a Scoreboard | Nov 19, 19:30:15 | Published, verified | https://www.youtube.com/shorts/MUXEpWk0lGY |
| Nov 19 | Facebook | Karma Reel | Nov 19, 19:30 | Published, verified | Business Suite Published list |
| Nov 19 | Instagram | Karma Reel | Not published | External action required | Account suspended; no token |
| Nov 20 | Facebook | What Lay Buddhist Practice Mostly Looks Like | Nov 20, 19:30 | Published, verified | Business Suite Published list |
| Nov 20 | Instagram | Choose One Act of Care Story | Unknown | Verification unavailable | Account unavailable |
| Nov 21 | Instagram | Is That Really a Buddha Quote carousel | Unknown | Verification unavailable | Account unavailable |
| Nov 22 | Medium | What a Buddhist Handbook Is Actually For | Nov 22, 19:41 | Published, verified | https://medium.com/@EchoBuddha/what-a-buddhist-handbook-is-actually-for-4097ccbb1771 |
| Nov 22 | Facebook | Read One Chapter. Then Try One Thing. | Nov 22, 19:30 | Published, verified | Business Suite Published list |
| Nov 22 | Instagram | Handbook Story | Unknown | Verification unavailable | Account unavailable |
| Nov 23 | YouTube | Five Minutes, No Pressure | Nov 23, 19:30:12 | Published, verified | https://www.youtube.com/shorts/W3SKyMT9W9o |
| Nov 23 | Facebook | Five Minutes Reel | Nov 23, 19:30 | Published, verified | Business Suite Published list |
| Nov 23 | Instagram | Five Minutes Reel | Not published | External action required | Account suspended; no token |
| Nov 24 | Instagram | When Two Minutes Is All You Have Story | Unknown | Verification unavailable | Account unavailable |
| Nov 25 | Facebook | You Cannot Order Yourself Not to Be Annoyed | Nov 25, 19:30 | Published, verified | Business Suite Published list |
| Nov 25 | Instagram | Notice, Name, Choose carousel | Unknown | Verification unavailable | Account unavailable |
| Nov 26 | YouTube | Gratitude Without Forcing It | Nov 26, 19:30:05 | Published, verified | https://www.youtube.com/shorts/drKxaKaEd2w |
| Nov 26 | Facebook | Gratitude Reel | Nov 26, 19:30 | Published, verified | Business Suite Published list |
| Nov 26 | Instagram | Gratitude Reel | Not published | External action required | Account suspended; no token |
| Nov 27 | Facebook | First Sentence | Nov 27, 19:30 | Published, verified | Business Suite Published list |
| Nov 27 | Instagram | One Thoughtful Sentence Story | Unknown | Verification unavailable | Account unavailable |
| Nov 28 | YouTube | A Five-Minute Meditation for a Busy Day | Nov 28, 19:30:23 | Published, verified | https://www.youtube.com/watch?v=R-J2QM0oJcw |
| Nov 28 | Instagram | Five Minutes for Busy Days Story | Unknown | Verification unavailable | Account unavailable |
| Nov 29 | Instagram | Month-End Journal Prompt Story | Unknown | Verification unavailable | Account unavailable |
| Nov 30 | YouTube | One Mindful Step Into December | Nov 30, 19:30:17 | Published, verified | https://www.youtube.com/shorts/EtnrJdlUyHI |
| Nov 30 | Facebook | December Reel | Nov 30, 19:30 | Published, verified | Business Suite Published list |
| Nov 30 | Instagram | December Reel | Not published | External action required | Account suspended; no token |
| Nov 9–23 plan | Pinterest | Pin 3: A Five-Minute Meditation for a Busy Day, No Cushion Needed | Nov 30, 20:44:48 | Published, verified | https://www.pinterest.com/pin/995717798892599423/ |

**Notes:**

- **YouTube:** each video's public oEmbed returns HTTP 200 with author Echo Buddha, and its watch-page `publishDate` matches the 19:30 slot. The replaced Nov 28 upload, PSewPrBQB18, is still private.
- **Facebook:** nothing is left in Meta's Scheduled list.
- **Earlier gap, unchanged:** the Nov 15 Story is still unverified. Archiving was off at the time, and no new proof exists.

## D. Published during this run

Only **Pinterest Pin 3**. Everything else in the register was already public. It was verified tonight and not reposted.

## E. Duplicate prevention

- **No reposts:** every Facebook, YouTube and Medium item was found already public and left as it was.
- **Pin 3:** before publishing, the board held only Pin 2 and an earlier Pin, so there was no existing copy. It was published once.
- **Instagram Reels:** all four were disabled in the private publisher's queue before any other action. The change was confirmed on the remote `main`, so the API can never post them.

## F. Authentication and API

| Check | Finding |
|---|---|
| Meta token | `META_IG_SYSTEM_USER_TOKEN` was never set. The publisher made no Meta calls, and its scheduled runs failed with `BLOCKED_AUTHENTICATION` |
| Alert cleanup | PR #3 (`21492ba`) stops that alert while no Reel is enabled. Issue #2 is closed with the reason |
| Instagram account | @echobuddha (17841416162016850) is no longer in the Echo Buddha business portfolio, and the Page shows "Connect an Instagram profile". Signed out, the profile shows "Profile isn't available". The browser session lands on Instagram's suspended-account selfie verification. That identity check belongs to the account holder; nothing was submitted |
| Pinterest | The OAuth login had expired (refresh 401). A read-only reconnect ran unintentionally while I was inspecting the tool's `auth` command. Write access was then re-granted with the owner's explicit yes, verified as the EchoBuddha Business account. An abandoned credential lock from the interrupted run was removed after confirming its process no longer existed. Hold on, worker off |

## G. Pinterest

`PINTEREST_THREE_PIN_CAMPAIGN_COMPLETE_VERIFIED`

| Pin | ID | Published (Colombo) | Native approval | Verified |
|---|---|---|---|---|
| 1 | 995717798892136932 | Nov 15, 13:23 | Owner | Readback and signed-out page |
| 2 | 995717798892201022 | Nov 17, 19:25 | Owner | Readback and signed-out page |
| 3 | 995717798892599423 | Nov 30, 20:44 | Owner | Readback (all 7 fields) and signed-out page (HTTP 200, canonical URL, title, destination, image) |

## H. GitHub

| Repo | Change | CI | Commit |
|---|---|---|---|
| echobuddha-reel-publisher | Disabled all 4 queue items | Not run (data change) | Pushed to `main` |
| echobuddha-reel-publisher | PR #3: no alert while the queue is inactive | Test: pass | `21492ba` |
| EchoBuddha | Ledger (29 appended rows) and this report | This PR | Recorded in the PR |

**Publisher queue state:** all four Reels have `enabled: false`, and there is no state file.

**Monitoring:** Publication Watch will keep flagging the 13 Instagram items as unverified until the account is restored. That's accurate, and it expires on Dec 2.

The dependency PRs (#9, #14, #55, #56, #79, #95) were not touched.

## I. Remaining external action

| Platform | Blocker | Smallest action | After it's resolved |
|---|---|---|---|
| Instagram | @echobuddha appears suspended, pending identity verification | The owner completes Instagram's verification in the Instagram app or at instagram.com | Reconnect the account to the Echo Buddha portfolio and Page. Check the profile grid and Story archive for the 9 Meta-scheduled items. Publish the 4 Reels natively, late, with the AI label, and record their true times |
| Meta API | No token | Optional, only once Instagram is restored | Re-enable queue items only for future campaigns |
| YouTube | The Nov 28 final cut has had no human listening review | A person listens to it | None |

## J. Production status

Facebook, YouTube, Medium and Pinterest are complete and verified. Instagram is not: 4 Reels are unpublished, and 9 scheduled items can't be verified, all because the account is unavailable.
