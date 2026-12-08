# Sneha Gursale Portfolio

A responsive, static portfolio built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies and can be served locally or published with GitHub Pages.

## Run locally

1. Open a terminal in this `portfolio` folder.
2. Start Python's built-in web server:

   ```sh
   python3 -m http.server 8000
   ```

3. Visit <http://localhost:8000/> in a browser. Keep the terminal open while using the preview; stop the server with **Ctrl+C**.
4. After editing a file, refresh the page. If you see “Address already in use,” a server is already using port 8000. Reuse it, or stop it with **Ctrl+C** before starting another.

Serving the files over HTTP is recommended over opening `index.html` directly, because the site uses JavaScript and browser storage.

## Pages and assets

- `index.html` — Home page: hero banner, selected projects, experience timeline, skills, and navigation.
- `projects.html` — Full projects listing, populated from the same project data as the home page.
- `style.css` — Shared visual design, responsive layouts, theme colors, animations, and component styles.
- `script.js` — Shared browser behavior: theme preference, cursor and hover effects, project rendering, timeline dialog, video fallback, and scroll reveals.
- `project-data.js` — Project card content. Edit this array to add projects or update descriptions, technology tags, and links. The home page displays up to three entries; the Projects page displays all entries.
- `experience-data.js` — Experience timeline entries. Replace the sample company names, roles, dates, summaries, locations, and highlights with accurate details.
- `banner.png` — Still hero illustration and video poster/fallback.
- `banner-video.mp4` — Optional looping hero animation; the still image remains as the fallback.
- `System Reliability Engineer - Sneha Gursale - Google Docs.pdf` — Resume PDF opened by the Resume navigation link in a new tab.

The PDF, PNG, and MP4 are binary assets and cannot contain source-code comments; their purpose is documented here.

## Analytics (GoatCounter)

This is a static site; analytics are sent to the hosted GoatCounter service at `ahensarch.goatcounter.com`, not to a backend in this repository. No API key or server is needed. The public visitor and resume counters were removed from the page, but tracking remains enabled and reports are available in the GoatCounter dashboard.

### How this project is configured

1. Create a GoatCounter account and site, then use its site's `/count` endpoint. This project sends events to `https://ahensarch.goatcounter.com/count`.
2. In `script.js`, load GoatCounter's hosted `https://gc.zgo.at/count.js` script and set its `data-goatcounter` value to that endpoint. The script is added only when the hostname is `ahensarch.github.io` and the path is `/GithubPagesResume` or below, so local previews are not tracked.

   The loader pattern is:

   ```js
   const isGitHubPagesPortfolio = window.location.hostname.toLowerCase() === 'ahensarch.github.io'
     && /^\/GithubPagesResume(?:\/|$)/.test(window.location.pathname);

   if (isGitHubPagesPortfolio) {
     const goatCounterScript = document.createElement('script');
     goatCounterScript.async = true;
     goatCounterScript.src = 'https://gc.zgo.at/count.js';
     goatCounterScript.dataset.goatcounter = 'https://ahensarch.goatcounter.com/count';
     document.head.append(goatCounterScript);
   }
   ```

3. Include `script.js` on each HTML page that should be tracked. Both `index.html` and `projects.html` already do this.
4. To record a link click as a named event, add `data-goatcounter-click="event-name"` to the link. The Resume links use `resume-pdf-click`. This records a click, not confirmation that the PDF finished opening or was read.

   ```html
   <a href="resume.pdf" data-goatcounter-click="resume-pdf-click">Resume</a>
   ```

5. Publish the changes, visit the live site, and check the GoatCounter dashboard for page paths and the named event. Browser privacy settings or extensions may block tracking.

When using GoatCounter in another project, change the endpoint in `script.js` and update its production hostname/path guard to match that site's public URL. Country and device details are estimates based on request metadata and do not identify a person.

## Personalize before publishing

- Replace the sample email address in `index.html` and the title/footer placeholders with final portfolio details.
- Replace the sample entries in `experience-data.js` and any example project descriptions or `#` links in `project-data.js`.
- Keep the resume PDF in this folder and update both navbar links in `index.html` and `projects.html` if you rename it. URL-encode spaces in the link path, or choose a short filename such as `resume.pdf`.
- Update the hero image/video filenames in `index.html` if you replace those assets.

## Publish with GitHub Pages

1. Push this folder's contents to the root of a GitHub repository (including the PDF and image/video assets).
2. On GitHub, open **Settings → Pages**.
3. Set the source to **Deploy from a branch**, choose `main` and the `/(root)` folder, and save.
4. Wait for the Pages deployment to finish, then use the URL shown in the Pages settings.
5. For later updates, commit and push changes to `main`; GitHub Pages will publish them automatically.

## GitHub Actions workflows

### CodeQL

The CodeQL workflow is defined in [`.github/workflows/codeql.yml`](./.github/workflows/codeql.yml). It analyzes the repository's JavaScript/TypeScript code using GitHub's CodeQL actions; `build-mode: none` is used because this static site has no compilation step.

It runs:

- On pushes to `main`.
- On pull requests targeting `main`.
- Every Monday at 06:30 UTC (10:30 AM UTC+4).
- Manually from **Actions → CodeQL → Run workflow**.

To add this workflow to another repository, copy the YAML file into that repository's `.github/workflows/` directory, adjust the branch and schedule if needed, and ensure GitHub Actions is enabled. View run results under **Actions → CodeQL**; security findings, when present, are available in the repository's **Security** tab.

### GitHub Pages deployment

With **Settings → Pages → Deploy from a branch** configured to publish `main` and `/(root)`, GitHub runs its managed `pages-build-deployment` workflow when the publishing source is updated. This workflow is created and maintained by GitHub, so it does not appear as a YAML file in this repository. A push to `main` can start both Pages deployment and CodeQL independently; a pull request or the scheduled CodeQL run does not normally deploy the site.

## Accessibility and browser behavior

- Navigation and controls have accessible labels, and the hero image has alternative text.
- The theme toggle remembers the visitor's choice in browser storage; otherwise, it uses the operating-system color preference.
- The page uses native `<dialog>` for experience details and includes reduced-motion handling for key animations.
- The hero video is muted and inline. If autoplay fails or the video cannot load, the still image remains visible.
