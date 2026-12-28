<p><a name="start"></a><a href="#projects"><picture>
  <source media="(max-width: 640px)" srcset="./profile/ipoh-mobile.svg">
  <img width="100%" src="./profile/ipoh-in-bloom.svg" alt="Aqil Imran · Ipoh, Malaysia · Building OmniAI. Jump to projects.">
</picture></a></p>

<p align="center">
  I’m <strong>Aqil Imran</strong>, a UiTM Computer Science graduate. I build web apps and developer tools.<br>
  I’m building OmniAI and have hands-on IT support experience.<br>
  I’m open to <strong>junior software development</strong> or <strong>IT support</strong> roles.
</p>

<p align="center">
  <a href="mailto:aqilimrannorhidzam@gmail.com"><img src="./profile/email.svg" width="110" alt="Email Aqil"></a>&nbsp;<a href="https://www.linkedin.com/in/aqil-imran-bin-norhidzam-05b010280/"><img src="./profile/linkedin.svg" width="110" alt="LinkedIn"></a>
  <a href="#experience"><img src="./profile/resume.svg" width="110" alt="Read my résumé on this profile"></a>&nbsp;<a href="https://qieyl345.github.io/qieyl345/#projects"><img src="./profile/demos.svg" width="110" alt="Try all five interactive project demos"></a>
</p>

<p align="center">
  <a href="#projects">Projects</a> ·
  <a href="#skills">Skills</a> ·
  <a href="#activity">Stats</a> ·
  <a href="#after-hours">Extras</a>
</p>

## Projects

<p><a href="https://qieyl345.github.io/qieyl345/#omniai"><picture>
  <source media="(max-width: 640px)" srcset="./profile/omni-mobile.svg">
  <img width="100%" src="./profile/omni.svg" alt="OmniAI · Windows coding assistant. Phase 1 offline results improved from 11 to 20 of 20 scenarios and 98 to 110 of 110 checks. All 241 automated tests passed. Open the sample review.">
</picture></a></p>

My private Windows coding assistant **OmniAI** lets me review proposed edits before saving.

<details>
<summary><strong>What if I edit the same file while OmniAI is working?</strong></summary>

| Stage | Review mode in <code>theme.py</code> |
| --- | --- |
| Plan | OmniAI reads `light` and proposes `auto`. |
| Conflict | I save `night` before accepting the proposal. |
| Result | OmniAI checks the file again, blocks the stale edit and keeps `night`. |

In Phase 1, **241 automated tests passed**. I ran 20 offline scenarios twice with scripted model replies and disposable workspaces. Both runs passed all 110 checks covering edits, task recovery and routing. Live model quality is a separate question.

[Replay the review with sample data ↗](https://qieyl345.github.io/qieyl345/#omniai)

</details>

<p><a href="https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm"><picture>
  <source media="(max-width: 640px)" srcset="./profile/book-mobile.svg">
  <img width="100%" src="./profile/book.svg" alt="UiTM Book e-Marketplace · Final-year project · JavaScript, Firebase and Chart.js · Open the repository">
</picture></a></p>

I built subject-code search, real-time offers, seven-day returns and **eight admin charts**.

<details>
<summary><strong>Why did RM5 in commission show up as RM8?</strong></summary>

In my regression test, a simulated RM3 payment failed. The report added it to RM5 in earned commission. I changed the calculation to count completed payments while keeping both attempts in the history.

I documented [54 functional and access-control cases](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/file_md/documentation/Chapter5.md?plain=1#L25-L203). A separate set of [11 automated regression tests](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/blob/main/tests/admin-revenue.test.js) checks charts, exports and reports.

[Source](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm) · [Reporting fix](https://github.com/qieyl345/Web-Based_Book_E-Marketplace_with_Data_Visualization_for_Uitm/commit/5c87e82c47690dca75c2609bf4c5ef97c9e3d328) · [Replay the fix ↗](https://qieyl345.github.io/qieyl345/#marketplace)

</details>

<p><a href="https://github.com/qieyl345/MyCost-Tracker"><picture>
  <source media="(max-width: 640px)" srcset="./profile/cost-mobile.svg">
  <img width="100%" src="./profile/cost.svg" alt="MyCost Tracker · Malaysian prices · TypeScript, Next.js and Vitest · Open the repository">
</picture></a></p>

I combined national and state price indices with weekly fuel prices from **three datasets**.

<details>
<summary><strong>What stays online when the fuel price feed fails?</strong></summary>

The two consumer price indices still load independently. If a saved fuel price exists, I label it as cached so people can tell it may be out of date. [All 13 tests passed](https://github.com/qieyl345/MyCost-Tracker/actions/runs/45282136038/job/138069042659) in the linked build.

[Source](https://github.com/qieyl345/MyCost-Tracker) · [Preview](https://github.com/qieyl345/MyCost-Tracker/blob/main/docs/screenshots/dashboard.png) · [Try an outage ↗](https://qieyl345.github.io/qieyl345/#mycost)

</details>

<p><a href="https://github.com/qieyl345/aethergrid-logistics-os"><picture>
  <source media="(max-width: 640px)" srcset="./profile/grid-mobile.svg">
  <img width="100%" src="./profile/grid.svg" alt="AetherGrid Logistics OS · JavaScript, HTML and CSS · Open the repository">
</picture></a></p>

My [live dashboard](https://qieyl345.github.io/aethergrid-logistics-os/) combines **524 simulated shipments**, CSV exports and weather for 10 hubs.

<details>
<summary><strong>Was it really 0°C, or was the reading missing?</strong></summary>

I added route filters and a weather panel. The panel used to turn an empty reading into zero. I now validate each value before formatting it. A real zero stays at 0°C and a missing reading shows as unavailable. One Open-Meteo request covers all 10 hubs.

[Source](https://github.com/qieyl345/aethergrid-logistics-os) · [Validation fix](https://github.com/qieyl345/aethergrid-logistics-os/commit/8f65a9036f7ffe660c9936aeb1b369bdbe08be01) · [Compare readings ↗](https://qieyl345.github.io/qieyl345/#aethergrid)

</details>

<p><a href="https://github.com/qieyl345/DataJejak"><picture>
  <source media="(max-width: 640px)" srcset="./profile/data-mobile.svg">
  <img width="100%" src="./profile/data.svg" alt="DataJejak · Open data revisions · Python, SQLite and Next.js · Open the repository">
</picture></a></p>

I track revisions to trade, labour and industrial production across **three OpenDOSM datasets**.

<details>
<summary><strong>How can two releases disagree about the same month?</strong></summary>

Statistical releases can revise earlier figures. I validate dates, fields, duplicate keys and values before saving each new snapshot. If a sample index changes from 105.2 to 105.6, DataJejak shows the revision as +0.4.

[Source](https://github.com/qieyl345/DataJejak) · [Collection history](https://github.com/qieyl345/DataJejak/actions) · [See an example ↗](https://qieyl345.github.io/qieyl345/#datajejak)

</details>

## Experience

<a href="https://qieyl345.github.io/qieyl345/#journey"><img width="100%" src="./profile/journey.svg" alt="My path from UiTM to the book marketplace, IT support, Malaysian data projects and OmniAI. Grow the tree on GitHub Pages."></a>

**IT intern, Lembaga Air Perak** · Ipoh, Malaysia · March to July 2026

- Helped migrate **23 workstations** across two branches without data loss.
- Audited **578 email accounts** and identified **26 discrepancies**.
- Wrote **six technical manuals** for the IT team.

**Education** · Bachelor of Computer Science (Honours), Universiti Teknologi MARA · CGPA 3.50/4.00

<details>
<summary><strong>Team VECNA · Documentation Lead</strong></summary>

For the Mobile SecOps Challenge, I maintained the [team’s setup instructions and deployment links](https://github.com/Bukhhh/uitm-devops-challenge_VECNA). My contribution focused on helping someone else run the project.

</details>

[Grow the tree through five milestones ↗](https://qieyl345.github.io/qieyl345/#journey) · [Request my résumé](mailto:aqilimrannorhidzam@gmail.com?subject=Resume%20request)

## Skills

| Area | What I use |
| :--- | :--- |
| <img src="./profile/skill-code.svg" width="21" alt=""> **Languages** | Python, JavaScript, TypeScript, SQL |
| <img src="./profile/skill-window.svg" width="21" alt=""> **Interfaces** | React, Next.js, Streamlit, HTML, CSS |
| <img src="./profile/skill-data.svg" width="21" alt=""> **Data** | Firebase, SQLite, REST APIs, Chart.js, Recharts |
| <img src="./profile/skill-bulb.svg" width="21" alt=""> **Testing** | Vitest, Node.js tests, Git, GitHub Actions |
| <img src="./profile/skill-support.svg" width="21" alt=""> **IT support** | Windows, workstation migration, account audits, technical guides |

<details>
<summary><strong>From vibe coding to tested changes · Codex and Copilot</strong></summary>

I prototype with AI, review the changes and try to break the result. I use Codex on OmniAI and worked with Copilot on MyCost and AetherGrid. For the weather panel, I checked how the display handled both an empty reading and a real zero.

</details>

**Learning now** · How OmniAI can choose a suitable model and recover from a failed request.<br>
**Next experiment** · Can a review survive a restart and still spot a change to the file?

## Activity

<a href="https://github.com/qieyl345?tab=repositories"><img width="100%" src="./profile/activity.svg" alt="GitHub contributions over the last 28 complete days, with active days and daily peak. Browse my repositories."></a>

<details>
<summary><strong>View my streak and animated contribution calendar</strong></summary>

<p align="center"><img src="./profile/streak.svg" alt="Total contributions, current streak and longest streak" width="495"></p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./profile/contributions-dark.svg">
  <img alt="Animated GitHub contribution grid" src="./profile/contributions-light.svg" width="100%">
</picture>

</details>

## After hours

<details>
<summary><strong>“I’ll just fix one bug.”</strong> &nbsp; Meet the night shift</summary>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/XIqCQx02E1U9W/giphy_s.gif"><img width="146" alt="Kermit typing furiously" src="https://media.giphy.com/media/XIqCQx02E1U9W/giphy.gif"></picture>
  &nbsp;
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy_s.gif"><img width="82" alt="A cat typing at a laptop" src="https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif"></picture>
</p>

<p align="center">Me, five minutes into debugging. &nbsp; My replacement, three hours later.<br>
  <a href="https://qieyl345.github.io/qieyl345/#after-hours">Pet the cat ♡</a>
</p>
</details>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="https://media.giphy.com/media/WUlplcMpOCEmTGBtBW/giphy_s.gif"><img width="64" alt="A small black cat at a laptop" src="https://media.giphy.com/media/WUlplcMpOCEmTGBtBW/giphy.gif"></picture><br>
  <strong>Let’s talk about software or IT support.</strong><br>
  <a href="mailto:aqilimrannorhidzam@gmail.com">Email me</a> · <a href="https://www.linkedin.com/in/aqil-imran-bin-norhidzam-05b010280/">LinkedIn</a> · <a href="https://qieyl345.github.io/qieyl345/">Interactive portfolio</a> · <a href="#start">Back to top ↑</a>
</p>
