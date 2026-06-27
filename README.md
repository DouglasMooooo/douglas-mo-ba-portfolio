# Douglas Mo — Business Analyst Portfolio

A recruiter-friendly Business Analyst portfolio built with synthetic data. It demonstrates how Douglas frames business problems, writes SQL, defines KPIs, designs Power BI-style dashboards, maps processes, documents requirements, writes Jira-style user stories, and turns analysis into practical recommendations.

## Portfolio positioning

The portfolio supports applications for Business Analyst, Data Analyst, Commercial Analyst, Finance Analyst, Operations Analyst, and Supply Chain Analyst roles. Four end-to-end case studies cover warehouse inventory and dispatch, sales performance and customer retention, retail replenishment, and responsible loan decision support.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static synthetic data in TypeScript
- Reusable React components
- Vercel-ready, with no backend or paid services

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build with:

```bash
npm run build
npm start
```

## Project structure

```text
app/          Pages and routes
components/   Reusable interface and BA deliverable components
data/         Synthetic project datasets and case-study content
lib/          Calculation and formatting helpers
docs/         Portfolio maintenance notes
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the detected framework as Next.js and the build command as `npm run build`.
4. Deploy, then replace the placeholder portfolio URL in this README and the Contact page.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete GitHub, Vercel, and CI/CD instructions.

## GitHub-to-Vercel CI/CD

Connecting the GitHub repository to Vercel creates a simple deployment pipeline. Every push to `main` produces a production deployment. Pull requests receive isolated preview deployments for review, and merging an approved pull request into `main` promotes the new version through a fresh production build.

## How to use this portfolio on LinkedIn

1. Add the final Vercel URL to the LinkedIn **Featured** section.
2. Add the URL to the website field under **Contact info**.
3. Add selected work under LinkedIn **Projects** using these titles:
   - Warehouse Inventory & Dispatch Analysis
   - Sales Performance & Customer Retention Dashboard
   - Retail Replenishment Process Improvement
   - Loan Approval Decision Support Case Study
4. Suggested headline: **Business Analytics Graduate | Business Analyst Portfolio | SQL, Power BI, Process Mapping, Requirements & Data Insights**

## How to use this portfolio on resume

Add this line near the contact details:

> Portfolio: https://douglas-mo-ba-portfolio.vercel.app

Suggested project bullet:

> Built a Vercel-hosted Business Analyst portfolio using synthetic datasets to demonstrate SQL analysis, Power BI-style dashboard design, process mapping, requirements documentation, Jira user stories, acceptance criteria, stakeholder analysis, and business recommendations across warehouse operations, sales performance, retail replenishment, and loan approval scenarios.

## Synthetic data disclaimer

All datasets in this portfolio are synthetic and created for demonstration purposes only. They are designed to demonstrate business analysis methods, SQL logic, dashboard design, process mapping, requirements documentation, and Jira-style delivery thinking.

No confidential company, customer, employee, or applicant information is used.
