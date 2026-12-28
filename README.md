[![Aqil Imran · Ipoh, Malaysia. A train passes the clock tower as a tree bursts into bloom. Open my interactive portfolio.](./profile/ipoh-in-bloom.svg)](https://qieyl345.github.io/qieyl345/)

<p align="center">
  <strong><a href="https://qieyl345.github.io/qieyl345/">Explore my interactive portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://qieyl345.github.io/qieyl345/#journey">Grow the tree 🌸</a>
  &nbsp; · &nbsp; <a href="https://qieyl345.github.io/qieyl345/#projects">Try five demos</a>
</p>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/WUlplcMpOCEmTGBtBW/giphy_s.gif">
  <img align="right" width="72" alt="A little black cat" src="https://media.giphy.com/media/WUlplcMpOCEmTGBtBW/giphy.gif">
</picture>

I’m **Aqil Imran Bin Norhidzam**, a Computer Science graduate from UiTM based in Ipoh, Malaysia. I build developer tools and web apps, and I’m looking for junior software development or IT support roles.

[LinkedIn](https://www.linkedin.com/in/aqil-imran-bin-norhidzam-05b010280/) · [Email me](mailto:aqilimrannorhidzam@gmail.com) · [Browse my repositories](https://github.com/qieyl345?tab=repositories)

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

**[▶ Replay the edit conflict](https://qieyl345.github.io/qieyl345/#omniai)**

![OmniAI Phase 1 offline results. Scenarios passed rose from 11 to 20 out of 20, acceptance checks from 98 to 110 out of 110, and all 241 automated tests passed.](./profile/omniai-evaluation.svg)

In Phase 1, **241 automated tests passed**. The offline evaluation ran **20 scenarios twice** using scripted model responses and temporary workspaces. Both runs passed all 110 checks, covering file edits, task recovery and model routing.

## Public projects

### [UiTM Book e-Marketplace](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm)

My final-year project lets students and staff find used textbooks by subject code, negotiate prices in real time and track returns during a seven-day warranty. I built eight Chart.js views for administrators and documented [54 test cases](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/file_md/documentation/Chapter5.md?plain=1#L25-L203).

**JavaScript, Firebase Authentication, Realtime Database, Chart.js** · [Replay the RM8 bug](https://qieyl345.github.io/qieyl345/#marketplace)

<details>
<summary>Why did RM5 in commission show up as RM8?</summary>

In a regression test, RM5 in earned commission and RM3 from a failed payment appeared as RM8. I [corrected the calculation](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/commit/5c87e82c47690dca75c2609bf4c5ef97c9e3d328) so the dashboard reports RM5 and keeps both attempts in the transaction history. [Eleven automated tests](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/tests/admin-revenue.test.js) cover the charts, exports and reports.

The [earlier marketplace demo](https://uitmbookmarketplace.pages.dev/pages/login) requires a UiTM sign-in and uses simulated payments.

</details>

### [MyCost Tracker](https://github.com/qieyl345/MyCost-Tracker)

I built a dashboard that compares national and state consumer price indices with weekly fuel prices from three Malaysian public datasets. If one feed fails, the others still load. The dashboard flags cached data that may be out of date.

**TypeScript, Next.js, React, Recharts, Vitest** · [Simulate an outage](https://qieyl345.github.io/qieyl345/#mycost) · [Dashboard preview](https://github.com/qieyl345/MyCost-Tracker/blob/main/docs/screenshots/dashboard.png) · [13 tests passed in CI](https://github.com/qieyl345/MyCost-Tracker/actions/runs/45282136038/job/138069042659)

### [AetherGrid Logistics OS](https://github.com/qieyl345/aethergrid-logistics-os)

Search **524 simulated shipments**, inspect routes and export filtered results to CSV. I built a weather panel that fetches readings for **10 hubs** in one Open-Meteo request and distinguishes a genuine 0°C reading from missing data.

**HTML, CSS, JavaScript, GitHub Pages** · [Launch the dashboard](https://qieyl345.github.io/aethergrid-logistics-os/) · [Try the weather example](https://qieyl345.github.io/qieyl345/#aethergrid) · [Validation fix](https://github.com/qieyl345/aethergrid-logistics-os/commit/8f65a9036f7ffe660c9936aeb1b369bdbe08be01)

### [DataJejak](https://github.com/qieyl345/DataJejak)

What changed between two releases of the same Malaysian statistics? DataJejak validates monthly data, saves snapshots and compares revisions across **three datasets** covering trade, labour and industrial production.

**Python, SQLite, Next.js, OpenDOSM** · [Compare two snapshots](https://qieyl345.github.io/qieyl345/#datajejak) · [Collection history](https://github.com/qieyl345/DataJejak/actions)

## Toolkit

<p align="center">
  <a href="https://qieyl345.github.io/qieyl345/#toolkit"><img width="334" src="https://skillicons.dev/icons?i=py,js,ts,react,nextjs,html,css,firebase,sqlite,git,githubactions,windows&amp;theme=dark&amp;perline=6" alt="Python, JavaScript, TypeScript, React, Next.js, HTML, CSS, Firebase, SQLite, Git, GitHub Actions and Windows"></a>
</p>

## IT experience

**IT intern, Lembaga Air Perak** · Ipoh, Malaysia · March to July 2026

- Helped migrate **23 workstations** across two branches without data loss.
- Audited **578 email accounts** and identified **26 discrepancies**.
- Wrote **six technical manuals** for the IT team.

**Education** · Bachelor of Computer Science (Honours), Universiti Teknologi MARA · CGPA 3.50/4.00

<details>
<summary>Team projects and how I use AI tools</summary>

I served as **Documentation Lead** for [Team VECNA](https://github.com/Bukhhh/uitm-devops-challenge_VECNA) in the Mobile SecOps Challenge, maintaining the deployment links and setup instructions.

I use AI coding tools in my projects, including Codex for OmniAI and Copilot for MyCost Tracker and AetherGrid.

</details>

## After hours

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy_s.gif">
  <img align="right" width="110" alt="A black cat typing at a laptop" src="https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif">
</picture>

> “I’ll just fix this one bug.”<br>
> *Three hours later, the night shift arrives.*

[Pet the cat ♡](https://qieyl345.github.io/qieyl345/#after-hours)

<br clear="right">

<details>
<summary>My GitHub streak</summary>

![GitHub contribution streak](./profile/streak.svg)

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/qieyl345/qieyl345/output/github-snake-dark.svg">
  <img alt="GitHub contribution activity" src="https://raw.githubusercontent.com/qieyl345/qieyl345/output/github-snake.svg" width="100%">
</picture>

<p align="center"><a href="https://qieyl345.github.io/qieyl345/#contact">Get in touch ↗</a> &nbsp; · &nbsp; <a href="https://github.com/qieyl345/qieyl345/tree/gh-pages">Portfolio source</a></p>
