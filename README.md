# PauseAI Slovensko — pauseai.sk

Source of [pauseai.sk](https://pauseai.sk): the website of PauseAI Slovensko, a volunteer
initiative. An Astro site: a campaign landing page with an evidence section drawn from public data.

**Found a mistake, or disagree with a claim?** [Open an issue](https://github.com/Matoo125/pauseai-sk/issues/new/choose)
(Slovak or English), or write to [info@pauseai.sk](mailto:info@pauseai.sk). Pull requests are
welcome; for anything bigger than a typo, open an issue first.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # → dist/
bun run data     # refresh the chart data from Epoch AI
```

## How the site is organised

The pages:

- **/** — the pitch in one scroll: hero (who we are and what we ask for), the founder's thesis, one section pointing to the
  evidence and the articles, event photos, sign-up.
- **/informacie/** — the evidence, as a list of *claims*. A claim is one sentence we assert, the chart
  or figure behind it, a few lines of context including what the data doesn't show, and its
  sources. The reading list closes the page.
- **/clanky/** — articles, one page each.
- **/spravy/** — short news with links to their sources, newest first.
- **/prezentacie/rizika/** — the risks article as a slide deck for talks, linked from the article.
- **/otazky/** — objections and answers.
- **/kto-sme/** — who is behind the site.
- **/spatna-vazba/** — a form for remarks about the site, for people without a GitHub account.
- **/en/** — the landing page in English. Only this page is translated; the rest of the site is in Slovak.

## Where things are

| To change… | Edit |
|---|---|
| Short text anywhere: headings, buttons, chart titles | `src/copy/sk.yaml` |
| Text of the English landing page | `src/copy/en.yaml` |
| A claim on `/informacie/` | its Markdown file in `src/content/tvrdenia/` |
| An article on `/clanky/` | its Markdown file in `src/content/clanky/`; a new file becomes a new article, `draft: true` hides one |
| The slide deck of the risks article | `public/prezentacie/rizika/index.html`, one plain HTML file with its fonts beside it; it is not built from the article, so change both |
| A question on `/otazky/` | its Markdown file in `src/content/otazky/` |
| The reading list | one Markdown file per book or report in `src/content/zdroje/` (covers in `covers/`) |
| The about page | `src/content/stranky/kto-sme.md` |
| Menu links, form endpoint, WhatsApp link, sister sites | `src/data/site.ts` |
| Short news | one Markdown file per item in `src/content/spravy/`, named by its date; the newest five are on the landing page; a source's icon is `src/assets/zdroje/<host>.png` (the link's host without `www.`, 64 px) |
| Events | `src/data/events.ts`; once an event is over it moves by itself into the closed list of past events |
| Videos on the landing page | the list in `src/data/videos.ts`; the first plays large when the page opens; the section's text is under `videos:` in `sk.yaml` and `en.yaml` |
| Event photos | `src/assets/akcie/`, listed in `src/components/Events.astro` |
| Portraits on the about page | `src/assets/ludia/`, placed in `src/content/stranky/kto-sme.md` |
| Colours, type, layout | `src/styles/global.css` |
| Chart data | don't edit `src/data/*.json` by hand — run `bun run data` |

In `sk.yaml`, `{name}` is a value the build fills in and `[text](url)` is a link. A typo in a
placeholder stops the build with a message naming it.

To add a claim, copy a file in `src/content/tvrdenia/`: `charts:` lists which charts it shows
(the names are in `src/content.config.ts`), `figures:` are headline numbers, `video:` is a YouTube
video shown as a still until someone presses play, and `sources:` are its links.
Restart `bun run dev` after adding a new folder of content.

## Sign-ups

The form posts name, e-mail, an optional phone number and an optional note to Formspree, which mails them to the coordinators.
The feedback form on `/spatna-vazba/` posts to the same Formspree form with a different subject.
It is a contact list, not a petition: the page sends people to pauseai.info to sign the movement's
statement.

## Charts

`scripts/update-data.ts` downloads the data and reduces it to small committed files in `src/data/`:

| File | From | Chart |
|---|---|---|
| `epoch.json` | Epoch AI, notable AI models | training compute; who publishes models |
| `horizon.json` | METR time horizons, via Epoch AI's benchmark archive | task length |
| `cybench.json` | Cybench, via the same archive | hacking tasks solved |
| `investment.json` | Our World in Data (AI Index) | private investment |

The script needs `unzip`. The charts are plain SVG written at build time. There are two chart
components, `ScatterChart.astro` and `ColumnChart.astro` in `src/components/charts/`; the files
beside them only prepare one dataset each. Headline numbers are computed from the data, so they
change when it does: after `bun run data`, read the diff and the page before committing.

All of the data is CC BY 4.0: keep the source line under each chart.

## Deploy

The server checks `main` every five minutes and, when it changed, builds the site and publishes
`dist/`. Whatever is merged into `main` goes live.

## Licence

Code: MIT (`LICENSE`). Texts and charts: CC BY 4.0. The rally and event photos, the thesis, the book
covers and the interview stills are not covered; see `LICENSE-content.md`.
