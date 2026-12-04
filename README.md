# Aeries Customer Intelligence Hub: Prototype

A static, clickable prototype of the first Aeries screens: dashboard, customer profile, add intelligence form, and integrations.

## Important limits

- **Sample data only.** Every customer, score, and message is invented. Do not enter real customer information.
- **No sign-in.** The PRD requires Microsoft Entra ID sign-in with MFA. This prototype has none, so anyone with the link can view it.
- **Public hosting.** GitHub Pages serves a public repository to anyone who has the URL. The site is marked `noindex`, but that does not stop access. Keep the repository and site limited to sample content.
- **Nothing is saved.** Forms and buttons are for review only.

The production build (Phase 2) needs approved hosting, Entra ID sign-in, a secure backend, and an encrypted database, as described in the PRD.

## Files

- `index.html`: page shell and navigation
- `styles.css`: Aeries styling
- `data.js`: sample customers, profile, and integrations
- `app.js`: screen rendering and routing (hash-based, so no server is needed)

## Publish to GitHub Pages

1. Create a new repository on GitHub. Use a public repository, since Pages on a free plan requires it. Do not add real data.
2. Upload all files to the root of the repository's main branch.
3. In the repository, go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. After a minute or two, the site appears at `https://<your-username>.github.io/<repository-name>/`.

## Run locally

Open `index.html` in a browser. No install or build step is needed.
