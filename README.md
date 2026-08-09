# Douglas Mo — Business Analyst Portfolio

A recruiter-focused portfolio positioning Douglas as a Business Analyst connecting operations, finance and data. The site leads with business problems, individual contribution, controlled workflows and decision-ready reporting rather than tool demonstrations.

## Portfolio structure

The two flagship cases are **Lightweight WMS & Aftersales Inventory Control** and **Commercial Performance & Revenue Risk Dashboard**. The former demonstrates business systems analysis, workflow redesign and a working browser-based prototype. The latter demonstrates Power Query specifications, star-schema modelling, DAX definitions, commercial KPI governance and report design. Inventory exception and management reporting evidence is integrated into the WMS case, while three supporting cases cover sales and customer retention, retail replenishment and loan decision support.

Every project opens with a one-minute snapshot and separates:

- business context and problem;
- Douglas's contribution;
- analysis, requirements and business rules;
- process or reporting prototype;
- planned validation;
- labelled prototype outcome or expected impact;
- supporting evidence in expandable sections.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Static case-study content
- Vercel deployment

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production checks:

```bash
npm run lint
npm run build
npm start
```

## Project structure

```text
app/          Pages and routes
components/   Reusable portfolio and case-study components
data/         Case-study content and synthetic demonstration data
lib/          Calculation and formatting helpers
docs/         Portfolio maintenance notes
```

## Deployment

The repository is connected to Vercel. Pull requests receive preview deployments; merges to `main` create production deployments.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment notes.

## Evidence and data status

Public examples use synthetic, anonymised or reformatted data. Dashboard visuals are labelled as reporting prototypes unless a genuine Power BI artefact is available. No production implementation, stakeholder interview, quantified saving or formal UAT outcome is claimed without supporting evidence.

The real operational Google Sheet that informed the WMS logic is not modified or published by this repository.
