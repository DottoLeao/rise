# Rise

Your day, planned by the Claude you already use.

Rise is a personal organization app that runs inside your own Claude account. It gives you a morning briefing, your calendar, tasks and habits on one screen. There is no server of ours: your email, calendar and tasks stay in your account.

## Status

First working version. The setup and the day screen are being tested; the work is tracked in the issues, one per user story. See [docs/user-stories.md](docs/user-stories.md) for the full list.

## How it works

1. **Start.** In the Claude app on your phone (or on the web), paste the Rise prompt into a new chat. Claude reads [START.md](START.md) and sets everything up in that chat. On a computer you can also install Rise as a plugin from this repository.
2. **Set up.** A six-step setup asks your language, connects Calendar, Gmail and Notion one at a time, and asks what the AI may do on its own, when your briefing runs, and which habits to track. Nothing is created or connected until you say so.
3. **Use it.** You get a day screen with today's briefing, events, tasks and habits. A scheduled task prepares the briefing every morning.

To change or remove anything later, ask your Claude. The docs in this repository are written so your AI can read them and make the change for you.

## Rules

- Phone first: everything works in the Claude app on the phone.
- Nothing that reaches another person, and nothing that deletes, happens without your confirmation.
- Your data stays in your Claude account.

## Start

Paste this into a new chat in the Claude app:

```
Set up Rise for me. Read https://raw.githubusercontent.com/DottoLeao/rise/main/START.md and follow its instructions in this chat.
```

- Claude on the web or desktop can also install the plugin: Customize, Plugins, Add, Add marketplace, then `DottoLeao/rise`, and type `/rise`.
- Claude Code: `/plugin install rise --marketplace DottoLeao/rise`

## What is in this repository

Written so your AI can read it and change Rise for you.

- [START.md](START.md): the setup, step by step, for the AI.
- [app/day.html](app/day.html): the day screen. Only its adapter block talks to Claude (saved data, connectors, AI).
- [app/briefing-task.md](app/briefing-task.md): the prompt of the daily briefing task.
- [docs/data.md](docs/data.md): the saved data the page, the chat and the task share.
- [docs/clean-account-test.md](docs/clean-account-test.md): the earlier clean-account test, with [its own instructions](docs/test-START.md) and [results](docs/test-results.md).

## Checking the screens

`tools/screentest.js` renders each mockup screen with its own logic, taps every control once, and fails if any visible text shows `undefined`, `[object Object]`, `NaN`, `null` or an unfilled `{{ }}`:

```
node tools/screentest.js <folder with .dc.html files>
```

Run it before every release.

## License

MIT. See [LICENSE](LICENSE).
