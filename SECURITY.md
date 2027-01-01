# Security

## What protects you

- **No server and no accounts.** There's no central database of anyone's contacts to break into.
- **Locked-down network access.** A Content Security Policy lets the app contact only its own files and `api.anthropic.com`. The demo can contact only its own files.
- **No third-party code at runtime.** React and the font are bundled at fixed versions.
- **Untrusted content is treated as text.** AI replies, search results, spreadsheets and backups are checked field by field, and only ordinary web links are allowed. Claude is told to treat notes, imports and web pages as information, never as instructions.
- **Your API key** is sent only to Anthropic and is never included in backups. You can choose not to save it.

## What it doesn't protect against

- **Text written to trick Claude.** Someone could hide instructions in a profile or a file you import. The app tells Claude to ignore them and doesn't make links in the Coach's replies clickable, but no AI is certain to spot every trick.
- **Someone using your device.** Contacts and a saved API key are stored unencrypted in your browser. Use a device password, and untick "Remember it on this device" on shared computers.
- **Browser extensions and malware** that can read web pages can read this app too.
- **Other projects at the same web address.** They share browser storage. That's why the app won't run on `github.io`.
- **Other web pages saved on your computer.** If you open the app by double-clicking `index.html`, some browsers, including Safari and Chrome, may let other local web pages read the same storage. Don't open web pages you don't trust from your downloads, or run the app from its own web address instead.
- **Backup files.** They're plain text. Store them carefully.
- **What Anthropic does with requests.** See Anthropic's own privacy terms.
- **Changed copies.** Only download it from a source you trust.

If your key may have been exposed, delete it at [console.anthropic.com](https://console.anthropic.com/settings/keys) straight away.

## Reporting a problem

Please don't open a public issue. Use **Security → Report a vulnerability** on this project's GitHub page. Never include real contacts or an API key.
