"""Check the profile's local image variants and heading links without making network requests."""
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree


class Profile(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = set()
        self.targets = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.targets.add(attrs["href"][1:])
        if tag in ("img", "source"):
            for item in (attrs.get("src") or attrs.get("srcset") or "").split(","):
                if item.strip():
                    self.image(item.split()[0])

    def image(self, src):
        url = urlsplit(src)
        if not url.scheme and not url.netloc:
            self.files.add(unquote(url.path).removeprefix("./"))


def check(md, root):
    profile = Profile()
    profile.feed(md)
    for img in re.findall(r"!\[[^\]]*\]\(([^) ]+)", md):
        profile.image(img)
    # GitHub prefixes heading IDs in the profile overview.
    headings = {"top"}
    for title in re.findall(r"^#{1,6} (.+)$", md, re.M):
        slug = re.sub(r"[^\w -]", "", title.lower()).strip().replace(" ", "-")
        headings.add("user-content-" + slug)
    errors = [f"Unknown section #{name}" for name in profile.targets - headings]
    for name in sorted(profile.files):
        path = (root / name).resolve()
        if not path.is_relative_to(root) or not path.is_file() or not path.stat().st_size:
            errors.append(f"Missing profile image {name}")
        elif path.suffix.lower() == ".svg":
            try:
                if ElementTree.parse(path).getroot().tag != "{http://www.w3.org/2000/svg}svg":
                    errors.append(f"Expected SVG in {name}")
            except ElementTree.ParseError as exc:
                errors.append(f"Invalid SVG in {name} ({exc})")
    if errors:
        raise ValueError("\n".join(errors))
    print(f"Checked {len(profile.files)} local graphics and {len(profile.targets)} section targets.")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    check((root / "README.md").read_text(encoding="utf-8"), root)
