# GONZO Home — organised source

No build process, packages, or external libraries are needed.

## Files

- index.html — page structure, labels, card order and branding.
- styles.css — colours, typography, layout, buttons and mobile rules.
- config.js — default display name, theme, search engine, apps and bookmarks.
- icons.js — SVG icon definitions.
- app.js — clock, search, notes, shortcuts, settings and browser storage.
- weather.js — weather lookup, town selection and refresh.

## Make changes

Open the extracted folder in Visual Studio Code (or your preferred editor).
Start with config.js. Each application has an ID, name, icon, colour and URL.
Use unique IDs when adding entries. The available icons are listed in icons.js.

Change theme colours at the top of styles.css. Change visible headings or the
order of whole cards in index.html.

Existing preferences are preserved with the same browser storage key. Editing
defaults in config.js does NOT overwrite stored settings. To apply new defaults
without resetting personal settings, use Manage to make the relevant change.
Settings > Reset homepage restores all defaults, but also clears local notes and
shortcuts, so copy any important information first.

Never add passwords, keys or private service addresses to public source files.
Set private URLs in the application editor. Those URLs still require your
normal local network, Tailscale or other secure access.

## Test and publish

1. Extract the ZIP completely, keeping all the files together.
2. Double-click index.html to preview it. Browser local-file restrictions can
   affect storage and network widgets; hosted HTTPS is recommended for testing.
3. In the Cloudflare dashboard, open your Pages project.
4. For a Direct Upload project, create a new deployment and upload the ZIP
   (or its extracted folder). If you are using Git integration instead, commit
   the files to the repository deploying your site.
5. Check that the deployment loads and the widgets work.

The ZIP has index.html at its root. No npm install or build command is required.
Keep the same Cloudflare Pages origin/domain to retain browser preferences.
