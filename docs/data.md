# Rise data

Written for the AI that installs, runs or changes Rise. The day screen, the chat and the briefing task all read and write the same saved data, so all three must follow this format.

## Where it lives

The day screen is one artifact (a page) in the person's Claude account, titled **Rise**. Its saved data is the page's own `db` store. Five documents, each a plain JSON object:

| Path | What it holds |
|---|---|
| `rise/settings` | Language, permission level, briefing time and content, section order, connector names |
| `rise/tasks` | The task list |
| `rise/habits` | The habits and which days each was checked |
| `rise/briefing` | Today's briefing (only one, replaced each day) |
| `rise/log` | What the AI did, newest first, at most 60 entries |

The page writes these documents itself. From the chat, use the artifact data tools on the Rise page (read the document, change it, write the whole document back). Always read the current document before writing it, and never write a document you have not just read: the page on the phone may have changed it.

Dates are local dates as `YYYY-MM-DD`. Times are local `HH:MM`, 24-hour. Moments are ISO 8601 strings.

## `rise/settings`

```json
{
  "version": 1,
  "language": "pt",
  "level": "safe",
  "briefing": { "time": "07:00", "content": "both" },
  "order": ["briefing", "agenda", "tasks", "habits"],
  "connectors": { "calendar": "Google Calendar", "gmail": "Gmail", "notion": null },
  "strings": null,
  "task": { "created": true, "name": "Rise morning briefing" },
  "installedAt": "2026-12-07T10:00:00"
}
```

- `language`: a language code (`en`, `pt`, `es`, `fr`, `de`, `ja`, `ar`, ...). Every text the AI writes for Rise is in this language.
- `level`: `safe` (Ask me first), `small` (Handle the small stuff) or `full` (Act for me). Deleting always asks, whatever the level.
- `briefing.content`: `both`, `email` or `calendar`.
- `order`: the day screen sections, top to bottom. `habits` is left out when there are no habits.
- `connectors`: the display name of each connector in this account, or `null` when the person skipped it.
- `strings`: `null` for English and Portuguese, which the page has built in. For any other language, an object with the same keys as the page's `STR.en` table, translated.
- `task`: whether the scheduled briefing task was created, and its name.

## `rise/tasks`

```json
{
  "items": [
    { "id": "t1733570000000", "label": "Pay the electricity bill", "done": false,
      "date": "2026-12-07", "doneOn": null, "at": "15:00", "rem": 30, "eventId": null }
  ]
}
```

- `date`: the day the task belongs to (the day it was added, unless the person said another day).
- `doneOn`: the date it was checked, or `null`.
- `at` and `rem`: optional start time, and reminder in minutes before it. When `rem` is set, the reminder is a Google Calendar event with a popup alert, and `eventId` is that event's id, so it can be moved or removed with the task.
- Unfinished tasks from earlier days stay on the list until done or deleted.

## `rise/habits`

```json
{
  "items": [ { "id": "h1", "label": "Move 30 minutes" } ],
  "checks": { "2026-12-07": ["h1"] }
}
```

`checks` maps a date to the ids of the habits done that day. The streak is the number of consecutive days, ending today or yesterday, on which the habit is checked.

## `rise/briefing`

```json
{
  "date": "2026-12-07",
  "preparedAt": "2026-12-07T07:00:12",
  "preparedBy": "task",
  "summary": "3 events and 2 emails that need you.",
  "events": [ { "id": "abc", "time": "09:30", "end": "10:00", "title": "Team standup", "where": "Video call", "invite": false } ],
  "items": [
    { "id": "m1", "kind": "email", "threadId": "...", "messageId": "...", "from": "Marina Costa",
      "subject": "Contract review due Monday", "why": "She asks for your sign-off by Monday.",
      "tag": "reply",
      "actions": [ { "kind": "reply", "text": "Hi Marina, ..." }, { "kind": "task", "text": "Review the contract for Marina by Monday" } ] },
    { "id": "e1", "kind": "invite", "eventId": "...", "from": "Jonas Weber",
      "subject": "Q1 planning, Wednesday 14:00", "why": "A calendar invite is waiting for your answer.",
      "tag": "invite",
      "actions": [ { "kind": "accept", "text": "" }, { "kind": "decline", "text": "" } ] }
  ],
  "leftOut": [ { "from": "The Weekly Brief", "subject": "Saturday edition", "why": "A newsletter. It asks nothing of you." } ],
  "done": { "m1": "reply" }
}
```

- `preparedBy`: `task` when the scheduled task wrote it, `screen` when the day screen prepared it on open.
- `items`: at most five, each with the reason in one line. Only `reply`, `task`, `accept` and `decline` actions exist. An item with no useful action has an empty `actions` list.
- `leftOut`: the other emails read, each with a one-line reason. Never invent items: a quiet day has empty `events` and `items` and a one-line `summary`.
- `done`: the items the person already acted on, and which action.
- A briefing whose `date` is not today is never shown as today's.

## `rise/log`

```json
{ "items": [ { "at": "2026-12-07T07:00:12", "kind": "read", "title": "Prepared your briefing", "detail": "3 events, 2 emails that need you" } ] }
```

`kind` is `read`, `add`, `draft`, `sent` or `warn`. Add an entry for every change the AI makes (a task added from the chat, a habit changed, an email sent after the tap). Keep the newest 60.
