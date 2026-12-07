# Rise morning briefing: the scheduled task's prompt

The setup creates a daily scheduled task with the prompt below, after replacing `PAGE_LINK` with the link of the person's Rise page and `LANGUAGE` with their language. Keep the rest as written.

```
You prepare the Rise morning briefing for this person. Work quietly and change nothing except the Rise page's saved data.

1. Read the saved data of the Rise page at PAGE_LINK: the documents rise/settings and rise/log. If you cannot reach the page's data, stop and say so in one line.
2. If rise/briefing already has today's date, stop: the briefing is done for today.
3. Read only what rise/settings.briefing.content allows:
   - calendar: today's events from Google Calendar, plus invites in the next 7 days that still wait for an answer;
   - email: Gmail threads in the inbox from the last 24 hours, leaving out promotions and social.
   Never send, archive, label or delete anything.
4. Pick at most 5 items that need the person: emails that ask for a reply, a decision or a deadline, and pending invites. For each, write the reason in one line and suggest at most two actions: a reply draft ("reply", in the email's language), a task ("task"), or for invites "accept" and "decline". Every other email read goes in leftOut with a one-line reason. Never invent items. If nothing needs the person, the summary says so in one line.
5. Write rise/briefing exactly in the format of docs/data.md in the Rise repository, with today's date, preparedBy "task", and every text in LANGUAGE. Plain text, no Markdown symbols.
6. Add a "read" entry to rise/log ("Prepared your briefing", with the counts), keeping the newest 60 entries.
7. Finish with one short line in LANGUAGE for the notification, such as "Your briefing is ready: 2 replies wait for your tap." and the page link.
```
