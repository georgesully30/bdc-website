# Black Designers of Canada website: setup and admin guide

## What is in this folder

- `site/` is the website Netlify serves: the homepage, images and the `/admin` panel.
- `content/designers/` holds one small file per designer. The admin panel edits these for you.
- `scripts/build.mjs` gathers every designer file into the directory each time you publish.
- `netlify.toml` tells Netlify how to build the site.

## One-time setup (about 15 minutes)

1. **Put the site on GitHub.** Push this folder to a GitHub repository (Claude can do this for you once GitHub is connected).
2. **Connect it to Netlify.** In Netlify: Add new site > Import an existing project > GitHub > choose the repository. Netlify reads the build settings from `netlify.toml`, so just press Deploy.
3. **Turn on logins.** In your Netlify site: Project configuration > Identity > Enable Identity.
   - Under Registration, set it to **Invite only** so nobody else can sign up.
   - Under Services, select **Enable Git Gateway**.
4. **Invite yourself.** Identity > Invite users > enter your email. Open the email, set a password, and you land in the admin panel.
5. **Point your domain.** Domain management > Add a domain > blackdesignersofcanada.com, then follow Netlify's DNS steps.

## Adding a new designer

1. Vet the Google Form submission as usual.
2. Go to **blackdesignersofcanada.com/admin** and log in.
3. Click **New Designer**, fill in the fields and drag in the photos.
   - Card cover: portrait 3:4, about 900 x 1200 px, under 500 KB.
   - Profile photo: optional, under 800 KB.
4. Press **Publish**. The site rebuilds in about a minute and the designer appears in the shuffled directory, the featured tiles and search.

## Editing, hiding or removing a designer

- **Edit:** open them in /admin, change anything, press Publish.
- **Hide (for dead links):** untick **Published** and publish. The profile disappears but the file is kept, so you can bring it back later.
- **Delete:** use Delete in the entry menu only if you never want it back.

## Award winners

Pick the years under **Award of Excellence years** on a designer's entry and their profile shows the award badge.
The yearly class lists in the Recognition section live in `site/index.html` (search for `const AW=`). Ask Claude to add a new year's class.
