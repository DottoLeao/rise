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
