# Willem Berry · Mac

This is a standalone static website. No build, package installation, environment variables or server functions are required.

## Preview locally

From the directory containing the mac folder, run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/mac/ in a browser. Stop the server with Control-C.

## Add to an existing GitHub Pages site

1. Extract this ZIP. Keep the folder named `mac` and all of its contents together.
2. Place the entire folder inside the directory your existing Pages site publishes, alongside its current index.html. For a custom build, ensure the output contains mac/index.html and the other assets. Leave the existing homepage untouched.
3. Review the content before committing. All 19 photos, the Penn email address, and the source will be visible in a public repository. Commit only when ready to share them.
4. After deployment, append `mac/` to the site's base URL. Check `mac/#Photos`, `mac/#Travel` and `mac/#Mail`.

For a separate site served at the root, use the contents of mac as the publishing directory instead. Keep the photos folder, both license files, and the exact capitalization of all filenames.

## Maintenance

Edit app.js for personal information, links and contact details. The Photos list lives in photos.js. Each photo has a full-size WebP and a thumbnail prefixed with t. Mail opens a draft in the visitor's chosen email client. External projects, social profiles and Gmail require internet access.
