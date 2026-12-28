# Aqil Imran Bin Norhidzam

Computer Science graduate from UiTM, based in Ipoh, Malaysia. I build developer tools and web applications, and I’m looking for junior software development or IT support roles.

[LinkedIn](https://www.linkedin.com/in/aqil-imran-bin-norhidzam-05b010280/) · [Email me](mailto:aqilimrannorhidzam@gmail.com) · [Try a live dashboard](https://qieyl345.github.io/aethergrid-logistics-os/) · [Browse my repositories](https://github.com/qieyl345?tab=repositories)

## OmniAI

**A Windows coding assistant for solo developers** · Python, Streamlit, SQLite and Git · Private, in development

I’m building OmniAI to plan code changes, review diffs and choose which edits to apply.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/XIqCQx02E1U9W/giphy_s.gif">
  <img align="right" width="136" alt="Kermit typing furiously" src="https://media.giphy.com/media/XIqCQx02E1U9W/giphy.gif">
</picture>

> “OmniAI, update this file for me.”<br>
> *Me two seconds later, editing the same file.*

In review mode, OmniAI checks the file again before saving. If I’ve already changed it, OmniAI blocks the outdated edit. After an interruption, I can check what changed before retrying the task.

![OmniAI Phase 1 offline results. Scenarios passed rose from 11 to 20 out of 20, acceptance checks from 98 to 110 out of 110, and all 241 automated tests passed.](./profile/omniai-evaluation.svg)

In Phase 1, **241 automated tests passed**. The offline evaluation ran **20 scenarios twice** using scripted model responses and temporary workspaces. Both runs passed all 110 checks, covering file edits, task recovery and model routing.

## Public projects

### [UiTM Book e-Marketplace](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm)

My final-year project lets students and staff find used textbooks by subject code, negotiate prices in real time and track returns during a seven-day warranty. I built eight Chart.js views for administrators and documented [54 test cases](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/file_md/documentation/Chapter5.md?plain=1#L25-L203).

In a regression test, RM5 in earned commission and RM3 from a failed payment appeared as RM8. I [corrected the calculation](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/commit/5c87e82c47690dca75c2609bf4c5ef97c9e3d328) so the dashboard reports RM5 and keeps both attempts in the transaction history. [Eleven automated tests](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/tests/admin-revenue.test.js) cover the charts, exports and reports.

**JavaScript, Firebase Authentication, Realtime Database, Chart.js** · [View the earlier demo](https://uitmbookmarketplace.pages.dev/pages/login) (UiTM sign-in required, simulated payments)

### [MyCost Tracker](https://github.com/qieyl345/MyCost-Tracker)

I built a dashboard that compares national and state consumer price indices with weekly fuel prices from three Malaysian public datasets. If one feed fails, the others still load. The dashboard flags cached data that may be out of date.

**TypeScript, Next.js, React, Recharts, Vitest** · [Dashboard preview](https://github.com/qieyl345/MyCost-Tracker/blob/main/docs/screenshots/dashboard.png) · [13 tests passed in CI](https://github.com/qieyl345/MyCost-Tracker/actions/runs/45282136038/job/138069042659)

### [AetherGrid Logistics OS](https://github.com/qieyl345/aethergrid-logistics-os)

Search **524 simulated shipments**, inspect routes and export filtered results to CSV. I built a weather panel that fetches readings for **10 hubs** in one Open-Meteo request and distinguishes a genuine 0°C reading from missing data.

**HTML, CSS, JavaScript, GitHub Pages** · [Launch the dashboard](https://qieyl345.github.io/aethergrid-logistics-os/) · [Weather validation change](https://github.com/qieyl345/aethergrid-logistics-os/commit/8f65a9036f7ffe660c9936aeb1b369bdbe08be01)

## IT experience

**IT intern, Lembaga Air Perak** · Ipoh, Malaysia · March to July 2026

- Helped migrate **23 workstations** across two branches without data loss.
- Audited **578 email accounts** and identified **26 discrepancies**.
- Wrote **six technical manuals** for the IT team.

**Education** · Bachelor of Computer Science (Honours), Universiti Teknologi MARA · CGPA 3.50/4.00

<details>
<summary>More projects and GitHub activity</summary>

- **DataJejak** is a private project for comparing revisions to Malaysian public datasets.
- I served as **Documentation Lead** for [Team VECNA](https://github.com/Bukhhh/uitm-devops-challenge_VECNA) in the Mobile SecOps Challenge, maintaining the deployment links and setup instructions.

I use AI coding tools in my projects, including Codex for OmniAI and Copilot for MyCost Tracker and AetherGrid.

![GitHub contribution streak](./profile/streak.svg)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/qieyl345/qieyl345/output/github-snake-dark.svg">
  <img alt="GitHub contribution activity" src="https://raw.githubusercontent.com/qieyl345/qieyl345/output/github-snake.svg" width="100%">
</picture>

</details>
