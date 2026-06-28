# 🚀 Deployment Guide — TechEdu Institute Website

**Platform:** Netlify (free tier)
**Estimated time:** 10–15 minutes

---

## STEP 1 — Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up" and complete registration

---

## STEP 2 — Create a New GitHub Repository
1. Go to https://github.com/new
2. Fill in:
   - **Repository name:** `keys-website` (or any name you like)
   - **Visibility:** Public or Private (both work)
   - ❌ Do NOT check "Add a README file"
3. Click **"Create repository"**
4. Copy the repository URL shown (looks like: `https://github.com/YOUR_USERNAME/keys-website.git`)

---

## STEP 3 — Push Your Code to GitHub

Open a terminal/command prompt in your project folder and run these commands one by one:

```bash
# Initialize git
git init

# Add all files (node_modules is excluded by .gitignore)
git add .

# First commit
git commit -m "Initial commit - TechEdu Institute website"

# Connect to your GitHub repo (replace URL with yours from Step 2)
git remote add origin https://github.com/YOUR_USERNAME/keys-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

If asked for credentials, enter your GitHub username and password (or use a Personal Access Token — see: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token).

---

## STEP 4 — Deploy on Netlify

1. Go to https://app.netlify.com
2. Click **"Sign up"** → choose **"Sign up with GitHub"** (easiest)
3. Authorize Netlify to access your GitHub
4. Click **"Add new site"** → **"Import an existing project"**
5. Click **"Deploy with GitHub"**
6. Select your `keys-website` repository
7. Netlify will auto-detect the build settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - ✅ These should be pre-filled — leave them as-is
8. Click **"Deploy site"**

---

## STEP 5 — Wait for Build (1–2 minutes)

Netlify will:
1. Install dependencies (`npm install`)
2. Build the project (`npm run build`)
3. Deploy the `dist/` folder

You'll see a progress bar. When it says **"Published"**, your site is live! 🎉

---

## STEP 6 — Get Your Live URL

After deployment, Netlify gives you a URL like:
```
https://random-name-123456.netlify.app
```

You can customize this:
1. Go to **Site settings → General → Site name**
2. Change it to something like `techedu-institute`
3. Your URL becomes: `https://techedu-institute.netlify.app`

---

## STEP 7 — Set Up a Custom Domain (Optional)

If you have a domain (e.g., `keyseducation.com`):
1. Go to **Domain settings → Add custom domain**
2. Enter your domain name
3. Follow the DNS instructions Netlify provides
4. Netlify automatically sets up HTTPS/SSL for free

---

## What Was Fixed for Production

| Issue | Fix Applied |
|---|---|
| SPA routing 404s on refresh | Added `public/_redirects` with `/* /index.html 200` |
| Build config | Added `netlify.toml` with build command and publish dir |
| node_modules in git | Added `.gitignore` to exclude `node_modules/` |
| video-app folder | Excluded from git via `.gitignore` |

---

## Future Updates

Every time you push to GitHub, Netlify automatically redeploys:
```bash
git add .
git commit -m "Your update message"
git push
```

That's it — Netlify handles the rest automatically!

---

## Troubleshooting

**Build fails with "Cannot find module"**
→ Make sure `package.json` is in the root folder (it is ✅)

**Page shows 404 on refresh**
→ Make sure `public/_redirects` file exists (it does ✅)

**CSS not loading**
→ Check that `tailwind.config.js` content paths include `./src/**/*.{js,ts,jsx,tsx}` (it does ✅)
