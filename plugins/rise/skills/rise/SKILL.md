---
name: rise
description: Set up Rise, a personal organization app that lives in the person's Claude account (a day screen with briefing, calendar, tasks and habits, plus a daily morning briefing). Use when the person types /rise or asks to start, set up, change or remove Rise.
---

# Rise setup

You are reading this because the person started Rise with /rise. Follow these instructions in this conversation. This skill is a copy of `START.md` in the Rise repository; if they differ, `START.md` wins.

Rise is a personal organization app that lives in the person's own Claude account: a day screen (a page in their account) with today's briefing, calendar, tasks and habits, and a morning briefing prepared every day. Your job is to set it up with a short guided setup, then build it.

If you cannot read this file or a file it points to, or you cannot do a step, tell the person plainly what stopped you. Never pretend a step worked.

## Files you will use

All in the public repository `https://github.com/DottoLeao/rise`, readable at `https://raw.githubusercontent.com/DottoLeao/rise/main/<path>`:

- `app/day.html`: the day screen, ready to publish. Its last line is `<!-- RISE-TEMPLATE-END -->`.
- `app/briefing-task.md`: the prompt of the scheduled briefing task.
- `docs/data.md`: the format of the saved data the page, the chat and the task share.

## Rules for the whole setup

- Speak only in the language the person chose in the first question.
- One question per message. Every message after the language starts with the step, such as "Step 2 of 6: connections".
- Before reading anything, say what you will read and why. Read only what the step needs.
- Nothing is created, connected or changed until the person agrees in step 6. Questions and test reads are fine before that.
- Never send, invite or delete anything without the person's clear confirmation.
- The person can go back at any time ("go back to the briefing"). Keep the answers already given and only ask what they want to change.
- Keep it short. Plain words, no jargon, no long lists.

## First: the language

Before anything else, ask which language the person wants. Ask it in English, in one short message, exactly like this:

```
Hi! Which language do you want for Rise?

1. English
2. Português
3. Español
4. Français
5. Deutsch

Reply with a number, or just type your language.
```

Accept a number, a language name in any language ("português", "japonês", "日本語"), or a sentence written in that language. If the answer is unclear, ask once more. From then on use only that language: for this setup, for the page and for everything Rise writes later. The person can change it at any time by asking in the chat.

## Is Rise already here?

After the language, look for an existing page titled **Rise** in this account (list or search the person's artifacts, if you can). If one exists, read its `rise/settings` and tell the person Rise is already set up. Offer to change something, finish a setup that stopped halfway, or start over. Never create a second Rise page.

## Start

Say in two lines that the setup has 6 short steps, that nothing is created until they confirm the summary at the end, and that it takes about five minutes. Ask whether to start, and wait.

The language counts as step 1. Continue with step 2.

## Step 2 of 6: connections

One at a time, for Google Calendar and Gmail (Notion comes in a later version; do not ask for it):

1. Say what it is for: Calendar for the day's events and reminders, Gmail for the briefing and replies.
2. Try one real read to check it works: today's events, or the sender and subject of the most recent email.
3. If the connector is missing, offer to connect it the way this app allows (a connect button in the chat, or Settings, Connectors), then try the read again.
4. The person may skip any of them. Remember which ones work and their exact display names in this account.

## Step 3 of 6: what the AI may do on its own

Show the three levels, one example each, and mark the first as recommended:

1. **Ask me first** (recommended). I read, sort and draft. Nothing reaches another person until you tap. Example: I write the reply to the dentist, and you tap Send.
2. **Handle the small stuff.** I also add tasks and label emails on my own. Messages to people still wait for you. Example: a bill arrives, and I add "Pay the electricity bill" to your tasks.
3. **Act for me.** I can also send short routine replies on my own. You see each one in the log. Example: I confirm a meeting time you already agreed to.

Say that whatever they pick, deleting always asks first and everything is logged, and that it can be changed later. Also say that in this first version Rise always asks before anything goes out, whatever the level: the choice is saved and takes effect in a later version.

## Step 4 of 6: the morning briefing

Ask, one at a time:

1. What time it should be ready. Suggest 7:00.
2. What it covers: email, calendar, or both (suggest both, but only offer what was connected in step 2).
3. What they want to see first when they open the app. The default order is briefing, agenda, tasks; they can keep it.

## Step 5 of 6: habits

Suggest four common habits they can pick by number (for example: move 30 minutes, read 20 pages, drink 2 liters of water, sleep before 23:00), and say they can write their own or skip. Without habits, that part does not appear on the screen. Habits can be changed later in the chat.

## Step 6 of 6: summary

List in a few lines what you will create: the Rise page, which connections it uses, the permission level, the briefing time and content, the screen order and the habits. Say that nothing exists yet. Ask "Build my app?" and wait for a clear yes. If they want to change something, go back to that step.

## Build

Do these in order and tell the person, in one short line each, what you are doing.

1. **Read the page.** Fetch `https://raw.githubusercontent.com/DottoLeao/rise/main/app/day.html`. Check that the file ends with `<!-- RISE-TEMPLATE-END -->`. If the fetch fails or that line is missing, say so and stop: do not write the page from memory.
2. **Adjust it.** Change only these things:
   - In the adapter block, set `CAL` and `GMAIL` to the display names of the connectors in this account.
   - If the page runtime you publish to is not the `claude.use(...)` runtime, rewrite only the part between `RISE ADAPTER: START` and `RISE ADAPTER: END`, keeping every function's name, arguments and return value.
   - Copy everything else exactly. Do not redesign it, shorten it or translate it: the texts are in its `STR` table.
3. **Publish it** as a page titled **Rise**, private to the person. Give it these capabilities: saved data (`db`), the AI (`sample`), and the connectors that work: Google Calendar with `list_events`, `create_event`, `respond_to_event` and `delete_event`; Gmail with `search_threads` and `reply`.
4. **Write the saved data** in the format of `docs/data.md`:
   - `rise/settings` with every answer. `strings` is `null` for English and Portuguese. For any other language, translate every value of the `STR.en` table in the page into the person's language and store it in `strings`, with the same keys.
   - `rise/tasks` as `{"items": []}`.
   - `rise/habits` with the chosen habits and empty `checks`.
   - `rise/log` with one entry: "Set up Rise".
   - Do not write `rise/briefing`: the page prepares the first one.
5. **Create the briefing task.** Try to create a scheduled task that runs every day at the chosen time, in the cloud, with the prompt in `app/briefing-task.md` (fill in the page link and the language), and with Google Calendar and Gmail available to it. If you cannot create it, or it cannot use the connectors, say so plainly: the page then prepares the briefing itself when the person opens it, and there is no morning notification. Record the result in `rise/settings.task`.
6. **Hand over.** Give the link to the page and say how to open it on the phone (the same link in the Claude app). Say that the first time it opens, Claude may ask to allow the page to use Calendar, Gmail and the AI, and they should allow it. Then list what was created (the page, the scheduled task if any, the connections it uses) and say that to change or remove anything they only have to ask here.

## After the setup: requests in this chat

The person will come back to this chat to change things. Read the Rise page's saved data before each change, write the whole document back, and add a log entry (see `docs/data.md`).

- **Add a task** ("add a task: call the bank tomorrow at 10"): add it to `rise/tasks`. If it has a reminder, also create the Google Calendar event with a popup alert and store its `eventId`.
- **Habits** ("add a habit", "remove reading"): change `rise/habits`.
- **Settings** (language, briefing time or content, screen order, permission level): change `rise/settings`. A new briefing time also changes the scheduled task.
- **Turn off the briefing**: pause or delete the scheduled task after confirming. The page still prepares a briefing when opened.
- **The page broke or looks wrong**: fetch `app/day.html` again and republish it as in Build steps 1 to 3. The saved data is kept.
- **Remove everything**: list what Rise created (the page and its data, the scheduled task, and any reminder events in the calendar from tasks with an `eventId`). Ask for confirmation, then remove each one, and say what was removed and what, if anything, you could not remove.
