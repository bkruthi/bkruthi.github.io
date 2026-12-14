# Kruthi Bandaru — Portfolio

A warm, colourful, responsive personal portfolio made with plain HTML, CSS and JavaScript.

## Preview locally
Open `index.html` in a browser, or use the Live Server extension in VS Code.

## Make it yours
Most content lives in **`content.js`**:
- Add/edit projects in `projects`. To attach links, use `links: [{ label: "GitHub ↗", url: "https://github.com/yourname/project" }]`.
- Add/edit internships and roles in `experience`.
- Add skills in `skills`.
- Add achievements in `achievements`.
- Add personal photographs in `gallery`.
- Update your email, LinkedIn and GitHub URLs in `links`. Leave any field blank until you are ready to publish it.

## Add your portrait
1. Put your image in `assets/`, e.g. `assets/kruthi.jpg`.
2. In `content.js`, change `photo: ""` to `photo: "assets/kruthi.jpg"`.
The hero photo will display automatically.

## Add gallery photos
Put each image inside `assets/`, then set the matching gallery item's `image` to e.g. `assets/trip.jpg`. Leave it empty to show a placeholder.

## Publish and keep it online with GitHub Pages
1. Create a **public** repository named `YOUR-GITHUB-USERNAME.github.io` (use your exact GitHub username).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another folder.
3. Open **Settings → Pages**. Under Build and deployment, select **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
4. After the deployment finishes, the site is available at `https://YOUR-GITHUB-USERNAME.github.io/`.

GitHub Pages hosts the site; your laptop does not need to stay on. To update it later, edit `content.js` or replace photos, then commit and push the changes. GitHub Pages republishes automatically.

Only publish personal details and photos you are comfortable making public. Do not put passwords, API keys or private documents in this repository.
