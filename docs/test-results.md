# Clean-account test results

Results of [the clean-account test](clean-account-test.md). Each run gets its own section. Open items are tracked in the issue they belong to.

## Run 1, December 2026

- **Device:** Android phone (Poco X7 Pro), Claude app.
- **Account:** a Claude account that had never used Rise.
- **Status:** partial. T4.4, T4.5, T6, T8 and the T7 checks are still to do.

| Test | Phone | Notes |
|---|---|---|
| T1. Prompt on the phone | Works | Claude read `START.md` from the public repository and ran the test in that chat. |
| T2. Plugin on the web | Not run | The phone has no Plugins page. |
| T3. Calendar | Works | Connected through the connector picker Claude offered in the chat. Today's events were read. |
| T3. Gmail | Works | Connected the same way. The latest email was read. |
| T3. Notion | Not recorded | |
| T4.1 Events on the page | Works | The page read today's events live through the connector. |
| T4.2 Save and reload | Works | The saved note was still there after a reload. |
| T4.3 Ask Claude | Works, with an issue | The answer showed raw Markdown (`#`, `**`). The real screen must format it: added to D2 and B7. |
| T4.4 Data between devices | Pending | Left for later. |
| T4.5 Dictation | Pending | Left for later. |
| T5. Chat writes to the page | Works | A task asked for in the chat appeared on the page after a reload. |
| T6. Scheduled briefing | Pending | |
| T7.1 Reminder rings | Pending | Two reminder events were created (03:25 and 03:28). Whether the phone rang is still to be confirmed. |
| T7.2 Email after confirm | Pending | Whether the test email arrived is still to be confirmed. |
| T8. Remove everything | Pending | It must remove both reminder events. |

### What this run settles

- The main install path works: a prompt pasted in the phone app is enough for Claude to read the instructions and run them (I1).
- Connecting Calendar and Gmail can be asked for from inside the chat on the phone (I4).
- A page in the person's account can read live data, keep its own saved data, and receive what the chat writes (I6, D2, D3).

## Run 2, December 2026

- **Where:** a Claude Code session in the cloud.
- **Account:** not a clean account. Calendar, Gmail and Notion were already connected, so this run does not show how Claude asks to connect them (run 1 covers that for Calendar and Gmail).
- **Status:** partial. T6 runs at 15:00; T7.1 and T8 are still to do.

| Test | Result | Notes |
|---|---|---|
| T1. Prompt | Works | Read `START.md`, answered in the person's language, waited for "go". This run used the old `START.md`, before the language question was added. |
| T2. Plugin on the web | Not run | |
| T3. Calendar, Gmail, Notion | Works (read) | Already connected. |
| T4.1 Events on the page | Works | No events that day. |
| T4.2 Save and reload | Works | |
| T4.3 Ask Claude | Works | |
| T4.4 Data between devices | Works | |
| T4.5 Dictation | Works | |
| T5. Chat writes to the page | Works | The request came as a comment on the page, which reached the chat, and Claude wrote the task. |
| T6. Task created | Partial | Created, but without connectors: adding them was refused for this organization. |
| T6. Runs with the computer closed | Pending | |
| T6. Reads Calendar and Gmail | Pending | Likely to fail, since the task has no connectors. |
| T6. Summary on the page | Pending | |
| T6. Phone notification | Pending | Push notifications are on. |
| T7.1 Reminder rings | Pending | |
| T7.2 Email after confirm | Works | |
| T8. Remove everything | Pending | Page, scheduled task and reminder event. |

### What this run settles

- Saved data shows on another device, and keyboard dictation works in the page's text box (D2, D3, I6).
- The page can send an email through Gmail, only after Confirm (B7).
- Open risk for B1, B4 and B5: a scheduled task may be created without access to connectors, depending on the account's settings. If it cannot read Calendar and Gmail, the briefing needs another way to be prepared.
