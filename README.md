# UniPathfinder

**Financial-first university matching for international master's students.**

UniPathfinder helps international students understand not just which universities they can get into — but which ones they can actually afford to live in.

## What it does

- Filters universities by your GPA (4.0 or 10.0 scale)
- Shows real monthly cost of living per city (rent, food, transport, insurance, fuel)
- Calculates three work scenarios:
  - **Scenario A** — On-campus only (F-1 visa max 20 hrs/wk)
  - **Scenario B** — Off-campus only
  - **Scenario C** — Hybrid: 20hr on-campus + off-campus top-up
- Shows scholarship eligibility per university
- Quality of Life Index: work-life balance, job security, financial ease, social time
- Direct links to university websites, admissions portals, and international student offices
- Post-graduation salary and loan repayment projections

## Financial model

| Assumption | Value |
|---|---|
| Food & groceries | $300/mo |
| Health insurance | $100/mo |
| Miscellaneous | $80/mo |
| Ride-share (2x/wk) | $80/mo |
| Used car (Facebook Marketplace avg) | $5,500 amortized over 18 months |
| Car insurance (under-25, first-time) | $200/mo |
| On-campus wage | Region-based ($12–$17/hr) |
| Off-campus wage | State minimum wage + margin |
| Savings target | $400/mo |
| Loan repayment window | 3 years post-graduation |

## Getting started

```bash
git clone https://github.com/YOUR_USERNAME/unipathfinder.git
cd unipathfinder
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Deploy

```bash
npm run build
```

Upload the `dist/` folder to Netlify, Vercel, or GitHub Pages.

## Data sources

- Tuition: university international graduate fee schedules
- Rent: Zillow / Apartments.com city averages for student housing
- On-campus wages: university HR / student employment pages (region-based averages)
- Off-campus wages: state minimum wage laws + BLS data
- Fuel: AAA state average gas prices
- Car insurance: ValuePenguin / Bankrate averages for under-25 first-time drivers
- Post-grad salaries: BLS Occupational Outlook Handbook + Glassdoor

## Contributing

Pull requests welcome. To add a university, add an entry to `src/data/universities.js` following the existing schema.

## Disclaimer

All financial figures are estimates based on publicly available data. Actual costs vary. This tool is for informational purposes only — always verify costs directly with universities.

---

Built for international students who deserve to know the full picture before they board a flight.
