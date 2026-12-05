# User stories

What the first version of Rise has to do. Each story has a code, the person's sentence and the criteria for calling it done. "Needs testing" marks something we have not yet confirmed works in Claude.

## Rules for every story

- Phone first. Everything has to work in the Claude app on the phone.
- Reading and summarizing is free. Changing something that belongs to the person is free, logged and reversible.
- Anything that reaches another person or deletes something only happens after confirmation.
- Data stays in the person's account. Nothing goes through us.
- Voice comes in through the keyboard microphone, in the keyboard's language.
- The app comes out in the language the person picks in the first question of the onboarding. English and Portuguese are reviewed by people; other languages are translated by the AI at install time, from a single table with every text. The layout handles text up to 40% longer and mirrors for right-to-left languages. The repository, docs and tickets are in English.

## Guided install

From the repository address to a working app, with no terminal and no outside help.

### I1. Start from my phone

As someone who already pays for Claude, I want to start Rise by pasting a prompt into the Claude app on my phone, so I need no computer, no plugin page and no terminal.

Done when:

- The site shows the prompt with a Copy button and says where to paste it.
- Claude reads the setup instructions from the repository and starts the onboarding in the same chat.
- It works in the phone app, on the web and in the desktop app.
- On the web and desktop, installing the plugin from the repository stays available as a second path.
- The phone app has no Plugins page, so the plugin path is never the only way in.

> Needs testing: On a clean account, from the phone app: Claude reading START.md from the repository and running the whole onboarding in the chat.

### I2. Start the onboarding

As a new user, I want to start with a single command, so I know where to begin.

Done when:

- One command, /rise, starts everything.
- The first message says in two lines what will happen and how many steps there are.
- Nothing is created or connected before the person says they want to go on.
- The first question is the language, asked in English: a short numbered list of languages, plus "or just type your language". The person answers with a number or by typing any language. The screen shows a preview of the app in that language right away. The onboarding, the app and the briefing all come out in the chosen language, and it can be changed later by asking in the chat.
- Right-to-left languages, such as Arabic, mirror the whole layout.

### I3. See which step I am on

As a new user, I want to see my progress in every message, so I do not get lost or give up halfway.

Done when:

- Each message starts with the current step, such as "Step 2 of 6".
- One question per message.
- If the person leaves, the same command picks up where they stopped.
- The person can go back one or more steps: with the Back button, by tapping a finished step on the bar, or by asking in the chat, such as "go back to the briefing".
- When going back, the answers already given are kept, and the AI only asks what the person wants to change.

### I4. Connect my tools

As a new user, I want to be guided to connect Calendar, Gmail and Notion one at a time, so I understand what I am authorizing.

Done when:

- Before each connection, the AI says what it is for and what it will read.
- The person can skip any of them, and the app works without it.
- The AI checks with a real read that the connection works before moving on.

> Needs testing: How the connection request looks on an account that does not have the connector yet.

### I5. Choose what the AI may do on its own

As a new user, I want to see the three permission levels in plain language, so I can trust what the AI will do for me.

Done when:

- The three levels appear with one example each.
- The default is the safe one: nothing goes out to other people without confirmation.
- The choice is saved and can be changed later.

### I8. Choose my habits

As a new user, I want to say which habits I want to track, so they appear in the app from the first day.

Done when:

- It is step 5 of 6, after the briefing and before the summary.
- The AI suggests a few common habits to tap, and the person can also write their own.
- The step can be skipped. Without habits, that part does not appear on the day screen.
- Habits can be changed later by asking in the chat (D9).

### I6. Receive my app

As a new user, I want to finish the onboarding with the app ready and a link, so I can start using it right away.

Done when:

- The day screen is created in the person's account, with the default design.
- It opens with today's calendar already in it, not empty.
- The last message has the link and says how to open it on the phone.

> Needs testing: Claude on a clean account creating the page with data, connectors and AI.

### I7. Understand what was installed

As a new user, I want a summary of what was created and to be able to ask my AI to change or undo any part, so I do not depend on reading a manual.

Done when:

- The summary lists the app, the scheduled task and the connections used.
- The person only has to ask in the chat, such as "turn off the briefing" or "remove everything", and the AI does it, confirming before deleting.
- The repository documentation is written for the AI to read: what each part is, where it lives, and the exact steps to change or remove it.
- A short summary for people explains what the product does and points out that the rest is done through the AI.

## Day screen

The app the person opens every day on the phone: what is on today and what is left to do.

### D1. See my day

As a user, I want to see today's calendar and my tasks on one screen, so I know what is ahead without opening three apps.

Done when:

- Default order: today's briefing, then events by time, then tasks.
- Once read, the briefing shrinks to one line and the tasks move up.
- In the onboarding, the person chooses what to see first. It can be changed later by asking in the chat.
- The screen shows when the data was last updated.
- It fits and works on a phone screen, with one hand.

### D2. Add tasks by speaking or typing

As a user, I want to write or dictate a loose sentence and see the AI turn it into tasks, so I do not fill in a form.

Done when:

- One text field, which accepts keyboard dictation.
- One sentence can become more than one task.
- The screen shows what was created and offers to undo.
- Tasks can also be added by asking in the chat with the AI, the same one where everything was created, and they appear on the screen.
- A task can have a time and a reminder, for example: "meeting at 3 pm, remind me half an hour before". The screen shows both under the task.
- The reminder becomes a Google Calendar event with an alert, and the calendar notification on the phone is what rings. The screen itself cannot ring an alarm.
- Answers the AI writes on the screen are shown formatted (headings, bold, lists), never as raw Markdown symbols such as `#` or `**`.

> Needs testing: The chat writing to the data the screen reads, and the AI creating a Calendar event with a reminder from the phone.

### D3. Complete and adjust tasks

As a user, I want to mark a task as done with one tap, so the list stays up to date.

Done when:

- One tap completes, another undoes.
- Task text can be edited, and tasks can be deleted.
- Changes appear on another device of the same account.

> Needs testing: Data between the phone and the computer.

### D5. Confirm before anything goes to another person

As a user, I want the AI to only prepare drafts of emails and invites, so nothing is sent in my name by mistake.

Done when:

- Send, invite and delete always show the draft and ask for confirmation.
- Without confirmation, nothing happens.
- Everything waiting for confirmation is gathered in one place on the screen, with a count, to confirm each in one tap.
- The screen keeps a log of what the AI did.

### D6. Keep working when something fails

As a user, I want the screen to stay useful if a connection drops, so I am not left with nothing.

Done when:

- Only the affected part shows the warning, and the rest keeps working.
- The warning says which connection failed and how to reconnect.
- The latest data stays visible, marked as old.

### D8. See the month and mark past days

As a user, I want to open the month and mark what I forgot yesterday, so my list and my progress are right.

Done when:

- Tapping the day ruler opens the month in place, and tapping again closes it.
- Each past day shows a small bar with how much was done. Future days show dots for events.
- Tapping a day shows its calendar. For past days and today, it also shows tasks and habits, which can be checked and unchecked.
- The top of the month shows how much has been done so far.

### D9. Track habits

As a user, I want to check my habits every day and see which ones are going well, so I keep the rhythm.

Done when:

- The person sets habits in the onboarding (I8) or by asking in the chat.
- Each habit shows its streak of consecutive days, such as "4-day streak", from two days on.
- Checking a habit on a past day corrects the streak.

## Morning briefing

A summary that arrives on its own every day, without the person asking and with the computer off.

### B1. Get the briefing without asking

As a user, I want a daily summary of my calendar and the emails that need attention, so I start the day knowing what matters.

Done when:

- It runs at the chosen time, with the computer off.
- It brings today's events and the emails that need a reply.
- It runs once a day.
- If the scheduled task cannot run, or cannot read Calendar and Gmail, the briefing is prepared when the person opens the day screen: the screen reads Calendar and Gmail itself and keeps that briefing for the rest of the day, so it is not read again on every visit.
- The screen says which way the briefing was prepared, so a failing scheduled task does not go unnoticed.

> Needs testing: The cloud scheduled task reading Gmail and Calendar.

### B2. Choose time and content

As a user, I want to choose the time and what goes into the briefing during the onboarding, so it fits my routine.

Done when:

- The onboarding asks for the time and suggests 7 am.
- The person chooses email, calendar or both.
- In the same step, they choose what appears first on the day screen. The default is already selected: briefing, calendar, tasks (D1).
- It can be changed later by asking in the chat.

### B3. Know why each email is there

As a user, I want to see at most five emails, each with its reason in one line, so I trust the triage.

Done when:

- Each email shows the sender, the subject and why it is on the list.
- The briefing does not send, archive or delete anything on its own.
- If there are more than five, it says how many were left out and offers a button to show the others.
- The AI only analyzes the left-out emails, with a reason and suggested actions, when the person taps that button.

### B4. See the briefing on the day screen

As a user, I want to find today's briefing at the top of the day screen, so I do not search old chats.

Done when:

- The latest briefing appears on the day screen, with date and time. By default it is at the top, and the person can change the order (D1).
- Yesterday's briefing never appears as if it were today's.
- If no briefing for today exists when the screen opens, the screen prepares one then (fallback in B1) and shows a short "preparing" state while it reads.

> Needs testing: The scheduled task writing to the data the screen reads.

### B5. Get notified when it arrives

As a user, I want a phone notification when the briefing is ready, so I remember to look.

Done when:

- The notification comes through the Claude app.
- It says how many replies are waiting for confirmation and links to the day screen.
- Without a notification, the briefing is still on the day screen.
- With the fallback in B1 there is no notification: the briefing only exists once the person opens the screen.

> Needs testing: Whether Claude notifies on the phone when a scheduled task finishes.

### B6. A day with nothing new

As a user, I want a short briefing when nothing important is happening, so I do not read filler.

Done when:

- With no events and no relevant emails, the briefing says so in one line.
- It never makes up items to look useful.

### B7. Act on each item with one tap

As a user, I want each email and event in the briefing to come with the actions the AI can take for me, so I only review and tap.

Done when:

- The briefing AI decides what fits each item and shows one button per suggested action. Items with no useful action have no button.
- In the first version there are three actions: reply to the email, turn the item into a task, and accept or decline an invite.
- Each button expands to show exactly what will be done: the reply text, the task, or the answer to the invite.
- The person can edit that content before confirming.
- Nothing goes to another person without the confirming tap. Afterwards the screen shows what was done and keeps the log.
- Text the AI writes on the screen, such as a reply draft, is shown formatted, never as raw Markdown symbols such as `#` or `**`.

> Needs testing: The page sending an email through Gmail and answering a Calendar invite on the phone.

## Later (second version)

### D7. Make it my own

As a user, I want to ask the AI to change the look and be able to go back to the default, so the app feels like mine.

Done when:

- The person asks for the change in the chat, and the screen changes.
- There is a documented way to go back to the default design.
- Earlier versions are kept by Claude itself.
