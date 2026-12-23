# Cosmo Hacks 2026 — Devpost Submission Package (AidAtlas)

> **Division:** College+ (College / University)
> **Theme:** Tech for Student & Community Life
> **Target Prize Tracks:** College+ Division ($400 / $200 / $100) & **GradBuddy — Best Overall Project ($200)**
> **Deadline:** January 18, 2027 at 4:00 PM CST (January 19, 2027 at 06:00 UTC+8)

---

## 1. Ready-to-Paste Devpost Fields

### Project Name
**AidAtlas**

### Tagline (≤ 60–120 chars)
Decode college financial-aid letters, optimize work-vs-debt without burnout, and stress-test 10-year repayment.

### Built With (Tags)
`react`, `typescript`, `vite`, `tailwindcss`, `vitest`, `svg`, `financial-literacy`, `optimization`

---

### Inspiration
Every spring, millions of college and graduate students receive financial-aid award letters that look generous on the surface—often presenting a $48,000 "Total Award"—while quietly burying $12,000+ of loans and work-study inside the headline figure. Students rarely have a single, private, jargon-free tool to compare true multi-year net prices, decide how many hours per week they can safely work without risking GPA-linked scholarship renewal, or see what a 4-year borrowing plan actually feels like against their expected starting salary.

Inspired by Cosmo Hacks' theme (*Tech for Student & Community Life*) and GradBuddy's focus on helping students make informed decisions about paying for education as an optimization problem, we built **AidAtlas**.

### What it does
**AidAtlas** is a 100% client-side, privacy-first financial-aid decision studio with four integrated views and a one-click **Load Judge Demo Profile** button:

1. **Offer Comparator**: Compares 2–4 college or graduate offers side by side (6 realistic 2026–27 presets plus custom offer entry). Automatically separates **Gift Aid** (grants/scholarships) from **Self-Help** (work-study) and **Loans**, exposes **Hidden Aid Inflation %**, models multi-year tuition inflation and in-school unsubsidized loan interest accrual, and highlights GPA scholarship renewal risks.
2. **Funding Knapsack Optimizer**: Solves the student's annual funding gap as a constrained multi-objective optimization problem across three strategies (**Minimize Debt**, **Balanced Well-Being**, and **Protect GPA & Scholarship**). Coordinates work-study, off-campus work, 529 savings, summer internship income, diminishing-returns scholarship prep, and lowest-cost federal/private loan ordering—visualizing the exact tradeoff on an interactive **Work Hours vs. Graduation Debt Pareto Frontier** shaded by academic burnout risk.
3. **10-Year Repayment Simulator**: Stress-tests projected graduation debt across **Standard 10-Year**, **Graduated 10-Year**, and **Income-Driven (IDR)** plans with starting-salary presets by major, annual salary growth, extra monthly payments, a **Debt-to-Income (DTI) Safety Gauge** (<8% safe, 8–12% caution, >12% stretched), and an interactive 10-year remaining-balance chart.
4. **Decision Memo & Appeal Letter Builder**: Produces a transparent ranked comparison, auto-drafts a personalized **Financial Aid Appeal Letter** using exact competing net-cost figures (one-click copy), tracks a persistent **Pre-Commitment Verification Checklist**, and exports a JSON snapshot.

### How we built it
- **Frontend**: React 19, TypeScript 5.7 (strict mode, zero `any`), Vite 6, Tailwind CSS v4, and Lucide icons.
- **Custom SVG Visualizations**: Built four responsive, zero-dependency inline SVG charts—grouped cost-and-aid breakdown bars, burnout-zoned Pareto frontier curve, DTI safety meter, and 3-plan 10-year amortization curves—plus bespoke SVG campus card illustrations.
- **Pure Financial & Optimization Engine (`src/engine/`)**: Separated all financial math into pure, testable TypeScript modules (`offerAnalysis.ts`, `fundingOptimizer.ts`, `repayment.ts`, `appealLetter.ts`) backed by **63 passing Vitest unit and view tests**.
- **Extensible Data Layer**: Built an `InstitutionDataProvider` interface (`BuiltInDatasetProvider` for instant offline/zero-key demos plus an optional `GradBuddyApiProvider` adapter ready for live GradBuddy API data).
- **Privacy by Design**: All user inputs and checklists stay on the student's device via `localStorage`; zero personal financial data is sent to any server.

### Challenges we ran into
- **Modeling hidden multi-year traps accurately**: Unsubsidized and PLUS loans accrue simple interest while the student is still enrolled, and tuition inflation compounds annually while most institutional grants stay flat. Making those dynamics accurate yet immediately understandable in a single card required careful iteration.
- **Balancing debt minimization with student well-being**: A naive optimizer tells every student to work 24 hours/week to eliminate loans—which in reality causes burnout and lost GPA-renewable scholarships. Designing a smooth burnout risk curve and a Pareto-frontier visualization made the human tradeoff tangible.
- **Zero-dependency responsive charts**: Building legible, crisp inline SVG charts with proper scaling and risk-zone shading without heavy charting libraries kept the production bundle lean (83 kB gzipped).

### Accomplishments that we're proud of
- **63/63 automated Vitest tests** validating offer decomposition, in-school interest accrual, knapsack funding constraints, Pareto monotonicity, Standard/Graduated/IDR amortization, and appeal letter generation.
- **0 TypeScript errors, 0 console errors, and 0 uncaught runtime errors** verified in headless Chrome across all four views.
- Turning opaque financial-aid jargon into a calm, approachable, genuinely actionable tool that any college student can use in two minutes without creating an account.

### What we learned
- Presenting financial-aid tradeoffs visually—especially *Hidden Aid Inflation* and the *Work Hours vs. Graduation Debt Pareto knee*—clarifies decisions far faster than spreadsheets.
- Designing pure, deterministic financial engines first makes both automated testing and UI iteration dramatically faster and more reliable.

### What's next
- Live **GradBuddy API** integration through our existing `GradBuddyApiProvider` adapter so students can pull real institution COA and aid benchmarks by school name.
- Client-side PDF/OCR award-letter parser so students can drop in a financial-aid PDF and populate AidAtlas automatically.
- Side-by-side **Graduate School vs. Industry Opportunity-Cost** calculator for College+ students weighing Master's/PhD offers.

### AI-Tool Disclosure
We used **OpenAI Codex CLI** during the official Cosmo Hacks 2026 build window to assist with scaffolding React components, financial-engine modules, and Vitest unit tests. All financial formulas, optimization logic, visual design decisions, and the 63 automated tests were reviewed, verified locally, and tested end-to-end in the browser.

---

## 2. Mandatory 2–3 Minute Demo Video Script (Target: ~2:35)

> **CRITICAL COSMO HACKS RULE:** *"State your division (Middle/High School or College/University) at the start of your demo video. Projects that omit this are ineligible for prizes."*

- **[0:00 – 0:12] Mandatory Division Statement & Hook**
  > *"Hi everyone! I'm competing in the **College / University (College+) division** for Cosmo Hacks 2026, and this is **AidAtlas**—a privacy-first financial-aid decoder, funding-mix optimizer, and 10-year repayment simulator built to help students make informed decisions about paying for college."*
- **[0:12 – 0:35] The Problem**
  > *"College financial-aid letters are notoriously confusing. A school might advertise a $48,000 'financial aid award' while burying loans and work-study inside that number—hiding both true net price and in-school interest accrual. AidAtlas runs 100% in the browser with zero sign-up so students can compare offers privately."*
- **[0:35 – 1:10] Live Demo — Tab 1: Offer Comparator**
  > *(Click **Load Judge Demo Profile**)*
  > *"Here we're comparing three realistic offers: Midwest State Flagship, Pacific Tech Institute, and Great Lakes Engineering. AidAtlas immediately separates true Gift Aid from Work-Study and Loans, flags **Hidden Aid Inflation**—48.7% at Great Lakes Engineering—and computes 4-year net cost with tuition inflation plus in-school interest accrual. Students can also toggle 6 built-in presets or add their own custom aid letter."*
- **[1:10 – 1:45] Live Demo — Tab 2: Funding Knapsack Optimizer**
  > *(Switch to **Funding Optimizer**, toggle **Balanced Well-Being** vs **Protect GPA & Scholarship**)*
  > *"Paying for college is a constrained optimization problem. Instead of telling students to work 24 hours a week and burn out, AidAtlas lets you choose between Minimize Debt, Balanced Well-Being, or Protect GPA. The optimizer allocates campus work-study first, layers 529 savings, summer internships, and diminishing-returns scholarship prep, and plots the **Work Hours vs. Graduation Debt Pareto Frontier** with green, amber, and red burnout zones—cutting projected graduation debt on our demo offer from $23,306 down to $9,215 at a sustainable 11 hours per week."*
- **[1:45 – 2:10] Live Demo — Tab 3: 10-Year Repayment Simulator**
  > *(Switch to **Repayment Simulator**, pick Industrial Engineering $76k, nudge Extra Monthly Payment)*
  > *"Next, AidAtlas carries that optimized debt straight into a 10-year repayment stress test comparing Standard 10-Year, Graduated, and Income-Driven Repayment. The DTI safety gauge shows a healthy 1.7% debt-to-income ratio, and students can test different majors or extra monthly payments in real time."*
- **[2:10 – 2:30] Live Demo — Tab 4: Decision Memo & Appeal Letter**
  > *(Switch to **Decision Memo**, show Ranked Recommendations, Appeal Letter, and Checklist)*
  > *"Finally, Decision Memo ranks every offer transparently, auto-generates a polite, data-backed **Financial Aid Appeal Letter** citing the exact $33,000 first-year net-price gap with one-click copy, and includes a persistent pre-commitment checklist and JSON export."*
- **[2:30 – 2:40] Tech Stack & Wrap-Up**
  > *"AidAtlas is built with React 19, strict TypeScript, Tailwind CSS v4, custom inline SVG charts, and 63 passing Vitest tests—with an adapter ready for GradBuddy's API. Thanks for watching!"*

---

## 3. Pre-Submission Checklist for the User
- [ ] Join the Cosmo Hacks Discord (`https://discord.gg/Xu6UKtPYjB`) and confirm **College+ division** + **Country** are updated in Devpost registration questions.
- [ ] Push `/workspace/hackathons/cosmo-hacks-2026` to a **public GitHub repository** (verify commit history is intact).
- [ ] Deploy static live demo (optional bonus — e.g., GitHub Pages / Vercel / Cloudflare Pages via `dist/`).
- [ ] Record 2–3 minute demo video **explicitly stating "College/University (College+) division" in the first 10 seconds** and upload to YouTube/Vimeo.
- [ ] Optional high-ROI boost: Watch Cosmo Hacks workshop recordings on `https://www.youtube.com/@cosmohacks2026` and submit short takeaways via the attendance form before **Jan 18, 2027 4:00 PM CST** (+3 bonus points per workshop, up to +21 pts!).
- [ ] Submit on `https://cosmohacks.devpost.com/` selecting **College+ Division** and **GradBuddy — Best Overall Project**.
