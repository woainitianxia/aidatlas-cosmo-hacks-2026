# AidAtlas — College Financial-Aid Decoder & Funding Knapsack Optimizer

**Built for Cosmo Hacks 2026** (*Tech for Student & Community Life* · **College+ Division** · **GradBuddy Best Overall Project** track).

AidAtlas is a 100% client-side, privacy-first web application that helps college and graduate students decode confusing financial-aid award letters, optimize their annual mix of work-study, savings, scholarships, and loans without triggering academic burnout, simulate 10-year post-graduation repayment, and draft data-backed financial aid appeal letters.

---

## Why AidAtlas?

College financial-aid letters are notoriously inconsistent: many institutions bundle grants, work-study, subsidized loans, unsubsidized loans, and Parent PLUS loans into a single headline "Award Total." Students comparing offers often underestimate 4-year net cost, miss in-school interest accrual on unsubsidized loans, overwork part-time jobs at the expense of GPA-linked scholarships, or commit without understanding post-graduation debt-to-income ratios.

AidAtlas solves this in four focused, interactive workflows — running completely in the browser with **zero API keys required** and automatic `localStorage` persistence:

1. **Compare Offers** — Side-by-side comparison of 2–4 offers (6 realistic 2026–27 presets across in-state public, out-of-state public, private research, liberal arts, 2+2 transfer, and 2-year master's programs, plus custom offer entry). Exposes **Hidden Aid Inflation %** (share of headline aid that is actually work-study or debt), models multi-year tuition inflation and in-school unsubsidized loan interest accrual, and flags GPA renewal thresholds.
2. **Funding Optimizer (Knapsack Solver)** — Treats paying for college as a constrained multi-objective optimization problem with three selectable strategies (**Minimize Debt**, **Balanced Well-Being**, and **Protect GPA & Scholarship**). Balances campus work-study, off-campus work, 529 savings, summer internship income, diminishing-returns scholarship prep, and lowest-cost federal/private loan ordering against an explicit **Academic Burnout Risk Score (0–100)**, plotted on an interactive **Work Hours vs. Graduation Debt Pareto Frontier**.
3. **Repayment Simulator** — Models 10-year post-graduation repayment across **Standard 10-Year**, **Graduated 10-Year**, and **Income-Driven (IDR)** plans with starting-salary presets by major, annual salary growth, extra monthly payments, a **Debt-to-Income (DTI) Safety Gauge** (<8% safe, 8–12% caution, >12% stretched), and a 3-plan remaining-balance curve.
4. **Decision Memo & Appeal Builder** — Ranks compared offers transparently, auto-generates a tailored **Financial Aid Appeal Letter** citing exact competing net-cost gaps (one-click copy), tracks a persistent **Pre-Commitment Verification Checklist**, and exports a JSON snapshot.

---

## Screenshots

| Compare Offers | Funding Optimizer & Pareto Frontier |
| --- | --- |
| ![Compare Offers](screenshots/01-offer-comparator.png) | ![Funding Optimizer](screenshots/02-funding-optimizer.png) |

| 10-Year Repayment Simulator | Decision Memo & Appeal Letter |
| --- | --- |
| ![Repayment Simulator](screenshots/03-repayment-simulator.png) | ![Decision Memo](screenshots/04-decision-memo.png) |

---

## Quick Start

```bash
npm install
npm run dev
```

Click **Load Judge Demo Profile** in the top bar to populate a 3-school comparison (Midwest State Flagship, Pacific Tech Institute, Great Lakes Engineering), balanced knapsack funding mix, and Industrial Engineering ($76,000) repayment scenario.

### Testing & Production Build

```bash
npm test       # 63 Vitest unit & view tests (100% passing)
npm run build  # Strict TypeScript check (tsc -b) + Vite production bundle
```

---

## Architecture & GradBuddy Extensibility

- **Frontend**: React 19, TypeScript 5.7 (strict mode, zero `any`), Vite 6, Tailwind CSS v4, Lucide icons, custom inline SVG charts (zero external charting dependencies).
- **Financial & Optimization Engine (`src/engine/`)**:
  - `offerAnalysis.ts` — Gift-aid vs. self-help vs. debt decomposition, hidden aid inflation, multi-year inflation & in-school interest accrual, composite ranking.
  - `fundingOptimizer.ts` — Constrained funding-mix solver, academic burnout risk curve, diminishing-returns scholarship yield model, and Pareto frontier generator.
  - `repayment.ts` — Monthly amortization engine for Standard 10-Year, Graduated 10-Year, and IDR (10% discretionary income above 150% poverty guideline, 20-year forgiveness cap).
  - `appealLetter.ts` — Data-backed financial aid reconsideration letter generator.
- **Data Provider Adapter (`src/data/institutions.ts`)**: Institution presets sit behind an `InstitutionDataProvider` interface (`BuiltInDatasetProvider` active by default for zero-config offline demos, plus an optional `GradBuddyApiProvider` adapter ready to hydrate live institution cost/aid data when configured with a GradBuddy API endpoint).

## AI-Tool Disclosure

In accordance with Cosmo Hacks 2026 rules, **OpenAI Codex CLI** was used as an AI coding assistant during the official build window to help scaffold components, financial-engine modules, and unit tests. All financial formulas, optimization constraints, UI workflows, and the 63 automated tests were reviewed, verified via `npm test`, `npm run build`, and live headless Chrome inspection.

## License

MIT License — see [LICENSE](LICENSE).
