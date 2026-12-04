# Wedding invitation website

Static bilingual (नेपाली / English) invitation with light and dark themes. No build step, no dependencies.

```
.github/workflows/pages.yml   deploys the site/ folder to GitHub Pages
site/                         the only public files (index.html, styles.css, app.js)
```

## Put it live on GitHub Pages

1. On github.com, click **New repository**. Name it (for example `wedding-invitation`), choose **Public**, and do not add a README. Free accounts can only use Pages from public repositories.
2. In a terminal, inside this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "Wedding invitation"
   git remote add origin https://github.com/YOUR-USERNAME/wedding-invitation.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy invitation to GitHub Pages" run finishes in about a minute. If it did not start, click it and use **Run workflow**.
5. The site is live at `https://YOUR-USERNAME.github.io/wedding-invitation/`.

Every later `git push` to `main` updates the live site.

## Edit content

- `site/app.js`: all Nepali and English text, and the three events (dates, times, venues, notes).
- `site/index.html`: the Devanagari names and page structure.
- `site/styles.css`: colors, fonts and layout, with dark-theme values in a separate block.

## Before sharing the link

- `site/index.html` contains `noindex`, so search engines are asked not to list the page. Delete that line if you want it searchable.
- The page still shows "preview only" notices and "needs confirmation" notes. Remove them from `app.js` and `index.html` once the family has confirmed spellings, times, venues and map links.
- Anyone with the link can open the page, and the repository is public. Do not commit phone numbers, addresses, photos of the printed card or guest lists.
