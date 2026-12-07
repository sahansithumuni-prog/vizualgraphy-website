# Vizualgraphy V3 — Motion + Content Management

## Local preview
Requires Node.js 20+. Run `npm run build`, then open `dist/index.html` or serve `dist` with `python -m http.server 8000 --directory dist`. Existing external images need internet.

## Deploy on Vercel
1. Create a GitHub repository and upload all source files (including `.pages.yml`, `vercel.json`, and `media/uploads/.gitkeep`). Do not upload secrets.
2. Import the repository into Vercel. Select the Other framework preset, build command `npm run build`, output directory `dist` (already set in vercel.json). Deploy. Use a commercial-eligible plan for this business website.
3. Make sure the production branch matches the branch edited in Pages CMS (usually main).

## Configure Pages CMS
1. Open https://app.pagescms.org and sign in with GitHub. Grant access only to the intended repository.
2. Choose the repository and branch with `.pages.yml`. Open Portfolio projects.
3. Add an item, enter a title, category, subtitle/description, upload a cover, optionally select gallery images, and paste a video URL. Toggle Visible on website on when ready. Save.
4. Saving commits the JSON and media changes to GitHub. Vercel builds automatically if connected. Check deployment status and the published site.
5. To edit or remove content, open the same list, update the item or switch visibility off, then save. Unpublished entries are excluded from generated HTML but remain in the repository. Uploaded images can still be publicly accessible if their URL is known; never upload confidential assets.

Use uploaded JPG/PNG/WebP/AVIF/GIF images (8 MB limit; ideally under 500 KB). Use YouTube/Vimeo links or external HTTPS MP4/WebM links for video; do not store large video files in GitHub. Instagram/Facebook and unsupported video links open externally. Enable embedding on your video platform. Cover URL is optional and mainly used for existing projects.

The website remains static and animation code is retained. The CMS is a separate authenticated service, not a public site login. No localStorage or embedded tokens are used. CMS account, repository permissions, billing, and live deployment must be configured by the owner. Pages CMS hosted plan availability/limits may change.

Verify brand service list, permission to publish each project, founder photo, contact email and social URL before going live. Existing images (including hero and founder) are linked from the old portfolio; migrate them into media/uploads before retiring that site. The contact form still opens an email app; no backend submission or showreel is included.
