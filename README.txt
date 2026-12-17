SIMPLER STUDIOS WEBSITE
=======================

This is a static website. It does not require a paid website builder or a database.
The site includes Home, Games, About, Development, and Contact pages.

BEFORE PUBLISHING
1. Replace the placeholder Roblox game link in games.html.
2. Replace the placeholder Discord and Roblox group links in contact.html.
3. Confirm whether Pets vs Magma is released or still in development, then update its status text in games.html.
4. Add any studio email/contact details you want displayed.

FREE HOSTING OPTION: GITHUB PAGES
1. Create/sign in to a GitHub account.
2. Create a new public repository, for example: simpler-studios-website.
3. Upload all files and the assets folder from this package. Keep index.html at the repository root.
4. In the repository, open Settings -> Pages.
5. Under Build and deployment, choose Deploy from a branch, select main and / (root), then Save.
6. GitHub will provide a free *.github.io address once published.

CONNECT YOUR GODADDY DOMAIN
1. In GitHub Pages settings, enter your domain (for example www.yourdomain.com) under Custom domain and save.
2. In GoDaddy, open your domain's DNS management.
3. Add the DNS records GitHub Pages currently specifies for your account/domain. Commonly this is a CNAME for www pointing to your GitHub username's *.github.io hostname, plus GitHub's listed A records for the apex/root domain.
4. Return to GitHub Pages and enable Enforce HTTPS after DNS verification finishes.

IMPORTANT
- Keep your domain registered at GoDaddy; you do not need to transfer it.
- GitHub Pages hosting is free for public repositories, subject to GitHub's current plan terms.
- DNS changes can take time to propagate.
- Never share your GoDaddy password or account recovery codes. You only need to edit DNS records yourself.

FAVICON: favicon.svg is the Simpler Studios browser-tab icon. It is linked from every HTML page. Keep it in the main website folder alongside index.html.
