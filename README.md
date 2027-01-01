# Perigee

Building relationships is one of the most useful things you can do early in a career. It's also the first thing to slip when work gets busy. By the time you think of someone, it's been six months and you don't know what to say.

Perigee works that part out for you. It reads the short notes you keep about people and, each day, suggests up to three to contact, why now, and what to say.

**[Try the demo](https://aditya-o2.github.io/perigee/demo.html)**. It uses made-up people and prepared replies, and there's nothing to sign up for.

![Today's list: three people, each with a reason and a next step](docs/today.jpg)

## How it helps

1. **You say what you're working towards.** For example, getting to know more in-house lawyers.
2. **After you speak to someone, you write a line or two.** AI picks out what you promised and what to ask next time.
3. **Each day it chooses who matters most now.** It weighs up your goals, your notes, what you owe people and how long it's been.
4. **Before you speak, it briefs you.** What you last talked about, what's still open and what's worth asking.

You can also ask it questions, such as who you've been neglecting, and have it look back over your month.

The AI is Claude, and you use your own key. When it's on, the details it needs go to Anthropic, the company behind it. Without a key, Perigee still suggests people using simpler rules, but not what to say, and nothing is sent to Anthropic. There's no login, and your contacts are saved in your own browser.

**It's not for** confidential client information, sales teams, or anyone who needs their phone and laptop to sync. It doesn't send notifications either: you open it when you want to see who's next.

| One person, with a brief | On a phone |
|---|---|
| ![A contact page showing when they were due and a short brief](docs/contact.jpg) | <img src="docs/mobile.jpg" alt="Today's list on a phone" width="240"> |

## Get your own copy

You'll need a computer. On a phone, use the demo.

1. Near the top of this page, click the green **Code** button, then **Download ZIP**.
2. Unzip it and move the folder somewhere you'll keep it, such as Documents.
3. Double-click `index.html`. It opens in your browser. Bookmark it.
4. Answer two questions, then add someone.

There's nothing to install. It starts empty, with none of the demo's made-up people. You can add people one at a time, or import them from a spreadsheet, Outlook, Google Contacts or LinkedIn. LinkedIn's own export now has only names, profile links and the date you connected.

**Use the same browser each time, and leave the folder where it is.** Your contacts are saved in that browser, so they won't appear in another one.

**Turn on the AI.** Perigee works without it, but the suggestions are simpler and there are no briefs. Create a key at [console.anthropic.com](https://console.anthropic.com/settings/keys), set a low monthly spending limit there, and paste it into **Settings**. You pay Anthropic directly for what you use.

**Keep a backup.** Browsers can clear saved data. The app asks you to save a backup once a month. A backup is also how you move to another device. Backups aren't encrypted, so keep them somewhere safe.

**To update,** save a backup first. Download the ZIP again and put the new files in your existing folder, in place of the old ones. If it opens empty, choose **A backup** under "Or start with".

## What it does

With the AI on, it:

- Chooses who to suggest using your goals and past notes, and says what to do next
- Picks out promises and useful questions from your notes
- Writes a short brief before you speak to someone, and drafts follow-ups in your style
- Answers questions about the people you know, looks back over your month, and searches the web for new people to meet

With or without it, Perigee:

- Suggests people based on how often you want to speak, your goals and what you've promised
- Keeps your notes, and a list of things you said you'd do
- Opens a text, call, email or LinkedIn profile from the suggestion
- Gives everyone a new date if you've been away for a while, without changing your history

The AI can be wrong. Check anything important, especially people it finds on the web.

## What gets sent, and when

Without a key, nothing is sent to Anthropic. With one, almost every feature sends what you wrote under "About you", and most also send what you wrote under "What Claude should know". On top of that:

| When you | It sends |
|---|---|
| Log a conversation, or ask for a brief or a draft | That person, with your notes and past conversations. A brief adds what you've promised them, and a draft adds your writing examples |
| Open Today, once a day | Up to 24 people it might suggest, with parts of your notes, your last conversation and what you promised, and the names of anyone you spoke to recently |
| Set or change your goal, or add people | One line on each new or affected contact: name, role, organisation, groups, tags and your goal with them |
| Ask the Coach | Your question and the earlier messages in the chat, an overview of everyone, parts of up to 150 conversations and up to 60 open actions |
| Write a monthly review | Your last 30 days of conversations, and who has gone quiet |
| Search for new people | Your search and your contacts' names |
| Use a "Fill in" button | The text you typed or pasted, plus your list of groups when adding a person |

Phone numbers, email addresses and LinkedIn links saved on a contact aren't included, unless they're in your notes, including notes you imported.

If you dictate, your browser may send the audio to its own speech service. The app asks before the first time.

You're responsible for following your employer's policies, professional rules and data protection law when you store notes about people. [SECURITY.md](SECURITY.md) says what is and isn't protected.

## For developers

Plain JavaScript and React with no build step. Edit a file and reload.

| File | What it is |
|---|---|
| `index.html`, `demo.html` | The app and the demo |
| `app.js`, `styles.css` | What it does and how it looks |
| `sample.js` | The made-up people and prepared replies |
| `sw.js` | Offline support |
| `vendor/` | React 18.3.1 and the font, so nothing loads from other sites |

The model is set by `MODEL` near the top of `app.js`.

Made by Aditya Ashok, an associate solicitor in London. [MIT licence](LICENSE). React is MIT licensed. The font, Public Sans, uses the SIL Open Font License. Both licences are in `vendor/`.
