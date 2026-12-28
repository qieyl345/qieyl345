"""Build the README chart from 28 complete days of GitHub contribution counts."""
from datetime import date, datetime, timedelta, timezone
from json import dumps, load
from os import environ
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree

PROFILE = Path(__file__).resolve().parents[1] / "profile"


def calendar():
    query = """query ($owner: String!) {
      user(login: $owner) {
        contributionsCollection {
          contributionCalendar { weeks { contributionDays { date contributionCount } } }
        }
      }
    }"""
    body = dumps({"query": query, "variables": {"owner": environ["GITHUB_REPOSITORY_OWNER"]}})
    request = Request("https://api.github.com/graphql", data=body.encode(), headers={
        "Authorization": "Bearer " + environ["GH_TOKEN"], "Content-Type": "application/json"
    })
    with urlopen(request, timeout=30) as response:
        result = load(response)
    if result.get("errors"):
        raise RuntimeError("Could not read the contribution calendar")
    weeks = result["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]
    return {date.fromisoformat(d["date"]): d["contributionCount"]
            for week in weeks for d in week["contributionDays"]}


def chart(days, today):
    dates = [today - timedelta(days=n) for n in range(28, 0, -1)]
    counts = [days[d] for d in dates]  # Incomplete responses must never become zero activity.
    if not all(type(c) is int and c >= 0 for c in counts):
        raise ValueError("Invalid contribution counts")
    peak, total, active = max(counts), sum(counts), sum(c > 0 for c in counts)
    first, last = dates[0].strftime("%d %b %Y"), dates[-1].strftime("%d %b %Y")
    desc = f"{first} to {last}. {total} contributions on {active} active days. Daily peak of {peak}."
    bars = []
    for i, count in enumerate(counts):
        h = round(75 * count / max(peak, 1), 2)
        ink = "#ff9cbb" if count == peak and peak else "#74e7ca" if count else "#475574"
        bars.append(f'<rect x="{25+25*i}" y="{151-max(h,3)}" width="15" height="{max(h,3)}" '
                    f'rx="3" fill="{ink}"><title>{dates[i]} · {count}</title></rect>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 205" width="740" height="205" role="img" aria-labelledby="label">
  <title id="label">{desc}</title>
  <rect width="740" height="205" fill="#111a31" rx="18"/>
  <g fill="#f7f9ff" font-family="Segoe UI,Arial,sans-serif">
    <text x="24" y="45" font-size="27" font-weight="700">{total} contributions</text>
    <text x="715" y="45" font-size="24" text-anchor="end" fill="#92f0da">{active} active days</text>
    <path d="M24 76H716 M24 113H716" stroke="#313d57" stroke-dasharray="4 5"/>
    {"".join(bars)}
    <g font-size="21" fill="#c9d5ed">
      <text x="24" y="185">{first}</text>
      <text x="370" y="185" text-anchor="middle" fill="#ffafcc">Daily peak · {peak}</text>
      <text x="716" y="185" text-anchor="end">{last}</text>
    </g>
  </g>
</svg>
"""


def check_snake(path):
    text = path.read_text(encoding="utf-8")
    root = ElementTree.fromstring(text)
    if not root.tag.endswith("}svg") or len(list(root.iter("{http://www.w3.org/2000/svg}rect"))) < 300:
        raise ValueError("Missing contribution grid")
    if "<script" in text.lower() or "javascript:" in text.lower():
        raise ValueError("Unexpected active content")
    # The static view keeps the contributions visible for reduced-motion readers.
    css = "<style>@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>"
    path.write_text(text.replace("</svg>", css + "</svg>"), encoding="utf-8")


if __name__ == "__main__":
    for mode in ("light", "dark"):
        check_snake(PROFILE / f"contributions-{mode}.svg")
    svg = chart(calendar(), datetime.now(timezone.utc).date())
    ElementTree.fromstring(svg)
    (PROFILE / "activity.svg").write_text(svg, encoding="utf-8")
