# CLAUDE.md

Static one-page résumé for Chia-Yang Lu, served by GitHub Pages from `main` at https://maxlu2002.github.io/Resume_Chia-Yang-Lu/. No build step: open `index.html` in a browser to preview.

## Start here (local, git-ignored)

`docs/` is git-ignored and never pushed. Before changing anything, read in this order:

1. `docs/notion-links.md`: the Notion parent card and the fix list (one small card per fix, numbered `RES-n`, status `Backlog → Ing → Pending → Closed`).
2. `docs/03-enhancement/review.md`: Max's decisions for every fix. It wins over any `plan.md`.
3. `docs/03-enhancement/README.md`: the index that maps Notion card ↔ E number ↔ branch ↔ PR, plus batches and dependencies.
4. The `plan.md` of the E you are working on.

Never copy Notion URLs into tracked files. They stay in `docs/`.

## Workflow

- One Notion card = one E = one branch `feature/eNN-<slug>` = one PR **into `stg`**, never into `main`.
- Within a batch, wait for the previous PR to merge, then branch from the latest `stg`.
- Do not merge PRs unless Max explicitly asks. Max reviews on GitHub.
- Release to `main` (GitHub Pages): once `stg` accumulates a ready release set, fast-forward `main` to `stg` (`git switch main && git merge --ff-only stg && git push origin main`) — do **not** open PRs into `main`.
- When an E is done: write `docs/04-test-reports/<YYYY-MM-DD>-eNN-<slug>.md`; set the Notion card to `Pending` while the PR is open and to `Closed` with 完成日 after merge; update the row in `docs/03-enhancement/README.md`.
- Commit messages follow this repo's own convention `YYMMDD-<lowercase english summary>` (e.g. `261207-split project cards into multiline markup`). Do **not** use Conventional Commits here.

## Content rules

- Chinese text lives in `index.html`. Its English twin is the same `data-i18n` key in `assets/js/i18n.js`. Always change both.
- Never invent facts, numbers or client names. Name clients by industry only ("a manufacturing client").
- The 「關於我」 paragraph is a word-highlight block: Chinese is split into phrases with half-width spaces, highlighted phrases go in `<span class="g">`, and the whole paragraph has exactly one `<strong>`. The English version needs neither the spaces nor `.g`.
- Copy style (tasteskill copy-lint): no exclamation marks, no empty claims like 「熱愛」「致力於」; state what was done.

## Layout

```
index.html              # markup + Chinese text; must stay at repo root (Pages entry)
assets/css/page.css     # page styles
assets/css/print.css    # print / PDF styles (PDF prints only each project's outcome, falls back to approach)
assets/js/i18n.js       # English strings
assets/js/page.js       # language switch (?lang=en)
assets/js/projects.js   # project side panel
assets/icons/, images/  # logos, portrait, cert badges; images/unused/ is not referenced
assets/system.*, ui/, motion/, layout/, moments/, backgrounds/
                        # tasteskill kit runtime: do not edit by hand
```

Project details are hidden until a card opens the side panel. This is Max's deliberate design: if the checker flags hidden content, add a waiver to `.taste-skill/waivers.json` stating it is Max's decision. Do not expand the details inline.

## Checks

Tools live in `.claude/skills/design-taste-frontend/scripts/` (git-ignored). Do not modify the skill itself.

- Text-only change: screenshot only.
  `node .claude/skills/design-taste-frontend/scripts/shoot.mjs --url index.html --w 1440 --out shots/<name>.png --profile .taste-skill/chrome-cli`
- Layout change: run the checker only at the affected width (`--widths 1440` or `390`).
- Once before commit: the full check (five widths + copy-lint + perf).
  `node .claude/skills/design-taste-frontend/scripts/consistency.mjs index.html --profile .taste-skill/chrome-check`
- On a FAIL, read that rule's source in `consistency.mjs` before fixing; do not retry blindly.

## Stop and ask Max when

- a fact you need is not on the current site;
- `git status` shows changes you did not make;
- a checker fix would change the design rather than tidy it;
- the change touches a section no plan mentions (Experience, Skills, the Certs grid itself, the nav).
