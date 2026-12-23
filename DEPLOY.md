# Publishing qllmsoft.com

## The one command

In VS Code, open a terminal (**Terminal > New Terminal**) and type:

```
npm run deploy
```

It does everything:

1. Gets your teammates' latest changes from GitHub. If you changed files, it asks for a short description and saves them to git.
2. Builds the site. If nothing changed since the last build, it skips this.
3. Checks SEO. If a title, heading or URL changed, or one of the protected ranking pages changed a lot, it stops and asks before going on.
4. Works out which files changed since the last upload.
5. Asks "Upload to qllmsoft.com now?". Press Enter. It uploads only the changed files, scripts first and pages second. Then it removes deleted pages and old source maps from the server.
6. Checks the live site, adds the release to `RELEASE-LOG.md` and pushes to GitHub.

The first time, it asks for the FTP details. It can read them from FileZilla. It saves them on this computer only, with the password encrypted for your Windows account. They are never put in git.

## Rules until 1 March 2027

- **New blog posts and new pages can go live any day.**
- **Edits to existing pages wait for the Monday release.**
- **Leave the protected pages alone.** Their list is in `scripts/seo-protected.json`. Typo and broken-link fixes are fine.
- **Never rename or delete a URL** without a 301 redirect in `public/web.config`.
- **Only one person runs the deploy.**

If you want the release log to explain why you made a change, write a line under "Next release" in `RELEASE-LOG.md` before you deploy.

## If something goes wrong

| Situation | Type |
|---|---|
| The FTP password changed | `npm run deploy -- --setup` |
| You want to see what would upload, without uploading | `npm run deploy -- --dry-run` |
| Someone uploaded with FileZilla by hand | `npm run deploy -- --compare-live` |
| The build was interrupted | `npm run deploy -- --rebuild` |

If an upload stops half-way, run `npm run deploy` again. It only records an upload once it has finished, so the next run sends anything missing.

To upload by hand in FileZilla instead, run `npm run deploy:package` and follow the steps in `deploy-upload/HOW-TO-UPLOAD.txt`.
