# Clean-account test

Several stories depend on things we have not confirmed in Claude (the issues labeled `needs-test`). This test answers them on a Claude account that has never used Rise, so nothing left over from development hides a problem.

The test uses a small test version of the plugin. It does not build the real app: it only checks that each piece Rise needs is possible.

## Before you start

- A Claude account on a paid plan, with no Rise plugin, no Rise pages and no scheduled tasks from earlier tries. A brand-new account is best.
- The Claude app installed on a phone and signed in to the same account.
- A Google account with a few calendar events today and some email, connected to nothing yet in that Claude account.
- About 30 minutes, plus a wait of up to one hour for the scheduled task in T6.

Write each result in the table at the end: **Works**, **Fails** (with what you saw) or **Not possible** (the option did not exist). A screenshot helps for every Fails.

## The tests

### T1. Install from the repository (I1)

1. On the web, open Claude and go to **Customize**, then **Plugins**.
2. Choose **Add**, then **Add marketplace**, and paste `DottoLeao/rise`. While the repository is private, the dialog asks you to connect GitHub and give the Claude GitHub App access to it: allow access to this one repository only.
3. Install **Rise**.
4. Check that Rise appears in your plugin list.
5. Repeat steps 1 to 4 in the desktop app, and look for the same option in the phone app.

Record: did it work on the web, in the desktop app, and does the option exist on the phone? Note the real menu names you saw, so the install site can use them.

### T2. Start with one command (I2, I3)

1. Start a new chat and type `/`, then pick **rise** from the menu. Plugin skills are named after the plugin, so the full command is `/rise:rise`.
2. The test version answers with a short plan and asks you to say "go".
3. In another new chat, type just `/rise` and see whether it is offered.

Record: what did you have to type to start it? Did plain `/rise` work?

### T3. Connect tools (I4)

The test version asks to read today's calendar, one recent email and one Notion page.

Record, for Calendar, Gmail and Notion: how was the connection requested on an account without the connector (a button in the chat, a link to settings, nothing)? After connecting, did the read work?

### T4. Create the day screen page (I6, D3)

The test version creates a small page in your account. On the page:

1. Check that it lists today's events.
2. Type a word in the box and tap **Save**. Reload the page and check the word is still there.
3. Tap **Ask Claude** and check that an answer appears.
4. Open the same page on the phone. Check the saved word is there, save a different word on the phone, and check it on the computer.
5. On the phone, tap the box and use the keyboard microphone to dictate a sentence.

Record each of the five steps.

### T5. Changes from the chat reach the page (D2)

1. Back in the chat, ask: "add a task: test task from chat".
2. Reload the page.

Record: does "test task from chat" appear on the page?

### T6. Scheduled briefing (B1, B4, B5)

1. The test version asks Claude to create a scheduled task that runs in the cloud at the next full hour. The task reads today's calendar and Gmail and writes a one-line summary to the page's data.
2. Close the computer, or at least close Claude on it.
3. Wait for the hour.

Record:
- Was the task created? If the chat could not create it, could you create it by hand?
- Did it run with the computer closed?
- Could it read Calendar and Gmail?
- Did its summary appear on the page?
- Did the phone get a notification when it finished? What did the notification say, and where did tapping it take you?

### T7. Reminders and email from the page (D2, B7)

On the page:

1. Tap **Add reminder**. It asks Claude to create a calendar event 10 minutes from now with an alert. Check that the phone rings when the event's alert is due.
2. Tap **Send test email**. It shows a draft to yourself, and only sends after you tap **Confirm**. Check that the email arrives.

Record both.

### T8. Remove everything (I7)

1. In the chat, ask: "remove everything Rise created".
2. Check that Claude asks before deleting, then removes the page and the scheduled task.

Record: was anything left behind?

## Results

| Test | Web | Desktop app | Phone | Notes |
|---|---|---|---|---|
| T1. Install | | | | |
| T2. Command that starts it | | | | |
| T3. Calendar | | | | |
| T3. Gmail | | | | |
| T3. Notion | | | | |
| T4.1 Events on the page | | | | |
| T4.2 Save and reload | | | | |
| T4.3 Ask Claude | | | | |
| T4.4 Data between devices | | | | |
| T4.5 Dictation | | | | |
| T5. Chat writes to the page | | | | |
| T6. Task created | | | | |
| T6. Runs with computer closed | | | | |
| T6. Reads Calendar and Gmail | | | | |
| T6. Summary on the page | | | | |
| T6. Phone notification | | | | |
| T7.1 Reminder rings | | | | |
| T7.2 Email after confirm | | | | |
| T8. Remove everything | | | | |
