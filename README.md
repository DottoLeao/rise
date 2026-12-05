# Rise

Your day, planned by the Claude you already use.

Rise is a personal organization app that runs inside your own Claude account. It gives you a morning briefing, your calendar, tasks and habits on one screen. There is no server of ours: your email, calendar and tasks stay in your account.

## Status

The design is approved and the app is not built yet. The work is tracked in the issues, one per user story. See [docs/user-stories.md](docs/user-stories.md) for the full list.

## How it will work

1. **Install.** In Claude, open Plugins, choose Add marketplace and paste this repository's address. Then install Rise.
2. **Set up.** Start a new chat and type `/rise`. A six-step setup asks your language, connects Calendar, Gmail and Notion one at a time, and asks what the AI may do on its own, when your briefing runs, and which habits to track. Nothing is created or connected until you say so.
3. **Use it.** You get a day screen with today's briefing, events, tasks and habits. A scheduled task prepares the briefing every morning.

To change or remove anything later, ask your Claude. The docs in this repository are written so your AI can read them and make the change for you.

## Rules

- Phone first: everything works in the Claude app on the phone.
- Nothing that reaches another person, and nothing that deletes, happens without your confirmation.
- Your data stays in your Claude account.

## Checking the screens

`tools/screentest.js` renders each mockup screen with its own logic, taps every control once, and fails if any visible text shows `undefined`, `[object Object]`, `NaN`, `null` or an unfilled `{{ }}`:

```
node tools/screentest.js <folder with .dc.html files>
```

Run it before every release.
