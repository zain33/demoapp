# Publishing qllmsoft.com

## Rules until 1 March 2027

Google's December 2026 core update ran 2 to 18 December, and another core update is expected in January 2027. During core updates, a site whose pages change every day looks unsettled, and its rankings take longer to recover. Follow these rules until 1 March 2027:

1. **New blog posts and new pages can go live any day.** Adding content is safe.
2. **Edits to existing pages wait for one weekly release** (every Monday). Collect them during the week and upload them together.
3. **Do not touch the protected pages.** Don't change their title, H1, meta description, URL or main text. The list is in `scripts/seo-protected.json`. Fixing a typo or a broken link is fine.
4. **Never change or delete a URL.** If a page really has to go, add a 301 redirect in `public/web.config` to the closest page, in the same release.
5. **Write every release in `RELEASE-LOG.md`.** Give the date, what changed and which URLs. When rankings move, this log shows which change caused it.
6. **Only one person uploads.**

## Every release, step by step

1. `git pull` to get everyone's changes.
2. `npm run build`. At the end, the **SEO guard** compares the new build with the last approved version (`seo-baseline.json`).
   - If it ends with "Safe to upload", carry on.
   - If it lists "changes need a decision", undo the changes you did not mean to make. If they are intended, write them in `RELEASE-LOG.md` and run `npm run seo:accept`.
3. `npm run deploy:package`. This creates the `deploy-upload` folder, which holds **only the files that changed** since the last upload.
4. In FileZilla:
   1. On the right, open the site's root folder on the server, the one that holds `index.html` and `web.config`.
   2. On the left, open `deploy-upload/1-upload-first`, select everything inside it, and upload. If FileZilla asks, choose **Overwrite**.
   3. Then do the same with `deploy-upload/2-upload-second`. The order matters: pages must never point to scripts that are not on the server yet.
   4. `deploy-upload/HOW-TO-UPLOAD.txt` lists anything that should be deleted from the server.
5. Open the site and press Ctrl+F5 to check the homepage and whatever you changed.
6. `npm run deploy:done`. This records what is now live, so the next package contains only newer changes.
7. Commit and push, including `seo-baseline.json` if it changed.

If someone uploaded without these steps, run `npm run deploy:package -- --compare-live`. This compares each file with the live site instead of the record.

## What a new blog post uploads

Every build changes the main script's file name, and every page links to that script. So a new post still changes all about 106 HTML pages, plus the new post's images and a few scripts. That is about 8 to 10 MB, instead of the whole 55 MB build. Re-uploading pages whose text did not change does not hurt rankings. Google judges what a page says, not when its file was uploaded.
