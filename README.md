# Rise

Your day, planned by the Claude you already use.

Rise is a personal organization app that runs inside your own Claude account. It gives you a morning briefing, your calendar, tasks and habits on one screen. There is no server of ours: your email, calendar and tasks stay in your account.

## Status

The design is approved and the app is not built yet. The work is tracked in the issues, one per user story. See [docs/user-stories.md](docs/user-stories.md) for the full list.

## How it will work

1. **Start.** In the Claude app on your phone (or on the web), paste the Rise prompt into a new chat. Claude reads [START.md](START.md) and sets everything up in that chat. On a computer you can also install Rise as a plugin from this repository.
2. **Set up.** A six-step setup asks your language, connects Calendar, Gmail and Notion one at a time, and asks what the AI may do on its own, when your briefing runs, and which habits to track. Nothing is created or connected until you say so.
3. **Use it.** You get a day screen with today's briefing, events, tasks and habits. A scheduled task prepares the briefing every morning.

To change or remove anything later, ask your Claude. The docs in this repository are written so your AI can read them and make the change for you.

## Rules

- Phone first: everything works in the Claude app on the phone.
- Nothing that reaches another person, and nothing that deletes, happens without your confirmation.
- Your data stays in your Claude account.

## Testing on a clean account

`START.md` and the plugin in this repository are a test version. They check, on an account that has never used Rise, that each piece the app needs works. Follow [docs/clean-account-test.md](docs/clean-account-test.md).

- From the phone: paste the prompt in `docs/clean-account-test.md`, test T1.
- Claude on the web or desktop: Customize, Plugins, Add, Add marketplace, then `DottoLeao/rise`.
- Claude Code: `/plugin install rise --marketplace DottoLeao/rise`

## Checking the screens

`tools/screentest.js` renders each mockup screen with its own logic, taps every control once, and fails if any visible text shows `undefined`, `[object Object]`, `NaN`, `null` or an unfilled `{{ }}`:

```
node tools/screentest.js <folder with .dc.html files>
```

Run it before every release.

## License

MIT. See [LICENSE](LICENSE).
