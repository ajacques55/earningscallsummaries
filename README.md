# Earnings Call Library

A static website: no server, no database, no paid services.

## Preview on your computer
Open `index.html` in a browser. That's it.

## Add a company
1. Build its one-pager page and save it in `companies/`.
2. In `data/companies.js`, change its entry from `status: "planned"` to `"live"` and fill in `quarter`, `read`, `stats` and `href`.

## When a company reports a new quarter
1. Build the new one-pager in `companies/` (keep the old file; never overwrite it).
2. In `data/history.js`, add the company's old card (name, ticker, quarter, callDate, read, stats, href) plus `replacedBy` and `archived`.
3. In `data/companies.js`, point the company's entry at the new quarter.
The old page then shows under "Historical calls" at the bottom of the home page (or `index.html#history`).

## Upcoming calls
Edit `data/upcoming.js`. Mark a date `"Confirmed"` only when the company announced it; calendar estimates are `"Expected"`. Past dates hide themselves. Set `reported: true` for a call that happened after the close and is waiting on the next day's stock reaction.

## Publish with GitHub Pages (free)
1. Create a free GitHub account and a new **public** repository.
2. Upload everything in this folder (keep the folder structure).
3. Repo Settings -> Pages -> Build from branch -> `main` / root -> Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
5. To update, edit a file on GitHub and commit. The site refreshes on its own.

## Before you send it
- Check every number on every page against its source.
