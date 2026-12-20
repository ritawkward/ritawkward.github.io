# Rita Wang’s website
The repository root contains the live static site served by GitHub Pages. This directory holds the Astro source. Edit the introduction in src/pages/index.astro, research in src/projects.json and publications in src/papers.json. The public assets, stylesheet, browser scripts, robots.txt and public CV live at the repository root. Keep private files out of this repository.

Run these commands in _source with Node 24.
```sh
npm ci
npm run dev
```
To rebuild and copy the generated pages into the repository root, stop the dev server and run
```sh
npm run build
cp -R dist/. ../
```
Remove obsolete generated routes if a project slug changes. Check the local changes before committing. A push to main updates the public site.
