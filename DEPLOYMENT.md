# Deployment guide

This project is configured for local development, GitHub version control, and automatic Vercel deployments.

## 1. Verify locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`, then confirm the production build:

```bash
npm run build
```

## 2. Push to GitHub

Create an empty repository in your GitHub account, then run from the project folder:

```bash
git init
git add .
git commit -m "Build Douglas Mo business analyst portfolio"
git branch -M main
git remote add origin https://github.com/DouglasMooooo/douglas-mo-ba-portfolio.git
git push -u origin main
```

If the folder is already a Git repository, skip `git init`. Replace the example remote with the URL of your repository.

## 3. Import into Vercel

1. Sign in to Vercel with GitHub.
2. Select **Add New → Project**.
3. Choose the GitHub repository containing this portfolio.
4. Confirm **Framework Preset: Next.js**.
5. Keep the install command as `npm install` and build command as `npm run build`.
6. No environment variables are required.
7. Select **Deploy**.

Production URL: `https://douglas-mo-ba-portfolio.vercel.app`.

## 4. How automatic deployment works

- A push to `main` triggers a new production build and deployment.
- A pull request creates a separate preview URL for review.
- Additional commits to the pull request update that preview.
- After review, merging the pull request into `main` triggers the production deployment.
- If a build fails, Vercel retains the last successful production deployment and shows the build logs for diagnosis.

This is the project's basic CI/CD workflow: GitHub manages version control and review; Vercel builds and deploys each approved change.

## 5. Add the final URL to the portfolio

After the first deployment:

1. Confirm `https://douglas-mo-ba-portfolio.vercel.app` is recorded in `README.md`.
2. Replace the Contact page's portfolio placeholder and all email, LinkedIn, and GitHub placeholders.
3. Commit and push the updates so Vercel publishes them automatically.

## 6. Add it to LinkedIn

1. Add the Vercel URL to the **Featured** section with a short description.
2. Add it to **Contact info → Website** and label it Portfolio.
3. Add the four case studies under **Projects** and link each one to its page.
4. Use the headline suggested in `README.md` if it matches the current job search.

## 7. Add it to the resume

Add the URL near the contact details:

```text
Portfolio: https://douglas-mo-ba-portfolio.vercel.app
```

Also add the portfolio project bullet from `README.md` under Projects or Professional Development.

## Pre-launch checklist

- [ ] Replace all contact and URL placeholders
- [ ] Test every navigation link on desktop and mobile
- [ ] Confirm every project page displays its synthetic-data notice
- [ ] Run `npm run build` successfully
- [ ] Review the preview deployment before merging to `main`
- [ ] Add the final URL to LinkedIn and the resume
