ENGINE — Chromebook Search Homepage
====================================

WHAT THIS IS
A lightweight custom search homepage named Engine. It uses Google Search for
results, but has its own interface. It is a static website: no account, API key,
server, Linux environment, or paid service is required.

FEATURES
- Google web search
- Google Images, News, and Videos search modes
- Quick links to YouTube, Gmail, Google Drive, and Google Classroom
- Responsive layout for Chromebook and mobile screens
- Keyboard shortcut: press / to focus the search box

OPEN IT ON YOUR CHROMEBOOK
1. Download Engine-Search.zip.
2. Open the Chromebook Files app.
3. Open Downloads, then double-click Engine-Search.zip.
4. Open the extracted Engine-Search folder.
5. Double-click index.html. If Chrome asks, choose Chrome.

If ChromeOS does not open the HTML file directly, right-click index.html,
choose Open with, then Chrome (wording may vary by ChromeOS version).

MAKE IT YOUR START PAGE (OPTIONAL)
Chrome may not allow a local file to be selected as the startup page. For a
persistent URL that works on any device, publish the folder using GitHub Pages
or Vercel, then set that published URL as your startup page in Chrome settings.

PUBLISH WITH GITHUB PAGES
1. Sign in at https://github.com and create a new public repository, e.g. engine-search.
2. Upload index.html, styles.css, script.js, and favicon.svg to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select the main branch and /(root), then Save.
6. Wait for GitHub Pages to publish. Your site URL will appear on that page.

PUBLISH WITH VERCEL
1. Sign in at https://vercel.com.
2. Create a new project and import the GitHub repository, or use the dashboard
   to deploy the project folder if that option is available.
3. Use the default static-site settings; no build command is needed.
4. Deploy and open the generated URL.

SET AS CHROME STARTUP PAGE
1. Open Chrome Settings.
2. Select On startup.
3. Choose Open a specific page or set of pages.
4. Add your published Engine URL.

CUSTOMIZE
- Change the page title and text in index.html.
- Change colors and layout in styles.css.
- Change search destinations or behavior in script.js.
- This project is not a search crawler or independent search index. Google
  supplies the actual search results. It is an independent-looking front end.

PRIVACY
Search terms are sent to Google when you submit a search. Quick links open the
named third-party websites. This project itself does not collect or store searches.
