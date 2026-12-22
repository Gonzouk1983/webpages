# GONZO Home — fixed dashboard

A simple static homepage for Cloudflare Pages. No build process required.

## Edit the website

- config.js: all applications, bookmarks, display name and weather location.
- styles.css: fixed dark theme and responsive layout.
- index.html: headings, layout, native Google search form.
- icons.js: application icons.
- app.js: fixed links, clock, fullscreen and notes.
- weather.js: Peterborough forecast through Open-Meteo.

## Links

Edit the url field in config.js for each shortcut. All links are read from that
file, not from browser settings. No on-page editing menus are included.
Empty URLs produce disabled tiles. The six application URLs are configured. Cockpit and Portainer use HTTPS on
the supplied local addresses. Check all service links on your own network.
To add Home Storage, Gonzo Home or Downloads later, add entries to config.js.

Important: URLs in config.js are readable by anybody who can access the site.
Do not include passwords, tokens or secret URLs. The prefilled local and
Tailscale addresses do not grant access to those services. Remove any private
network details you do not wish to disclose before public deployment, or
protect the deployed homepage with access controls.

## Weather and notes

Weather automatically uses approximate Peterborough city centre coordinates
and refreshes every 20 minutes. Google is the only search engine.
Previously stored notes are retained when deployed to the same origin.
Old saved theme, app URL and weather preferences are ignored.

## Cloudflare Pages

Extract this folder for editing, or upload the complete ZIP for a direct-upload
deployment. Keep all files together with index.html at the root. When updating
an existing Pages project, deploy to the same project and domain. No build
command or npm installation is needed.
