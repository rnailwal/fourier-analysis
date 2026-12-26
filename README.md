# Fourier Analysis — Lecture Notes

Open `_site/index.html` for a quick look at the included build. MathJax 3.2.2 (tex-svg-full.js, Apache 2.0, see mathjax/LICENSE.txt) is bundled locally for offline typesetting. Search works best over HTTP. From the extracted folder, run `python3 -m http.server 8000 --directory _site` and open http://localhost:8000/ for the complete preview.

## Publish on GitHub Pages

1. Sign in at https://github.com/new and create a **public** repository called `fourier-analysis` for free Pages hosting. Leave the README, license and .gitignore options empty.
2. Open Terminal, type `cd ` followed by a space, drag the extracted fourier-analysis folder into Terminal and press Return. Confirm `ls -a` shows both `_quarto.yml` and `.github`. Use the commands below after replacing YOUR-USERNAME. Git includes the hidden workflow automatically and ignores the generated _site directory.
3. After the first push, open the repository's **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Open **Actions → Publish Fourier notes → Run workflow**, select main and run it. If an earlier run failed because Pages was disabled, this new run replaces it. The successful deploy job displays the live address. The usual URL is https://YOUR-USERNAME.github.io/fourier-analysis/ unless a custom domain is configured.

```bash
git init -b main
git add .
git status --short
git commit -m "Add Fourier analysis lecture notes"
git remote add origin https://github.com/YOUR-USERNAME/fourier-analysis.git
git push -u origin main
```

If using GitHub Desktop instead, initialize the extracted folder with the first four commands, add the local repository to Desktop, publish it under the same name with private visibility unchecked, then follow steps 3 and 4. Use one upload method. A browser upload can omit the hidden workflow directory.

## Edit and extend

Install [Quarto](https://quarto.org/docs/get-started/) for live preview. The workflow uses Quarto 1.9.38. No R or Python computations are required.

```bash
quarto preview
# Stop the preview with Ctrl+C before the following commands
quarto render
git add .
git commit -m "Revise the notes"
git push
```

Every push to main rebuilds the site. Edit the source files, since rendering replaces _site. For small changes you can edit a .qmd file directly on GitHub and commit it to main. Pull remote changes before resuming local work.

- `_quarto.yml` sets the title, sidebar order, search, HTML format and MathJax.
- `index.qmd` introduces the notation and running example.
- `fourier-coefficients.qmd` is Chapter 1.
- `convergence.qmd` assembles Chapter 2 from `_lp-convergence.qmd`, `_fejer-theorem.qmd` and `_carleson-hunt.qmd`. The leading underscore marks each as an included section.
- `further-topics.qmd` is Chapter 3. Add a new chapter as a .qmd file beginning with one level-one heading and list it before references.qmd in the configuration.
- `references.qmd` holds the reading list. `styles.css` controls typography and spacing.
- `clean-html.ts` runs through Quarto after rendering to remove the external ES6 compatibility script for modern browsers.
- `.github/workflows/publish.yml` builds and publishes only _site.

Use unique labels beginning with thm-, lem-, prp-, def-, eq- or sec-. Copy an existing block and refer to it by its label, such as `@thm-parseval`. Quarto renumbers references on render. See [book cross-references](https://quarto.org/docs/books/book-crossrefs.html) and [GitHub Pages configuration](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
