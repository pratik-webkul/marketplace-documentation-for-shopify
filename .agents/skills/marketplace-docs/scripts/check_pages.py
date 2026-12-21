"""Check the metadata and final demo block of newly authored guides."""
import argparse
from pathlib import Path

import yaml

FOOTER = """### SCHEDULE DEMO

[Click here to Schedule the demo of Multivendor marketplace App for Shopify ](https://egsma.io/shopify-multivendor-marketplace/)"""


def check(path):
    text = path.read_text(encoding="utf-8")
    header, delimiter, body = text.partition("\n---\n")
    if not delimiter or not header.startswith("---\n"):
        yield "missing YAML frontmatter"
        return
    data = yaml.safe_load(header[4:])
    if not isinstance(data, dict):
        yield "expected a YAML mapping"
        return
    for field in ("title", "description"):
        if not isinstance(data.get(field), str) or not data[field].strip():
            yield f"missing {field}"
    if data.get("author") != "Chirag Tyagi":
        yield "expected author Chirag Tyagi"
    if body.splitlines().count("### SCHEDULE DEMO") != 1 or not body.rstrip().endswith("\n" + FOOTER):
        yield "expected one SCHEDULE DEMO block at the end"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pages", nargs="+", type=Path)
    errors = []
    for page in parser.parse_args().pages:
        try:
            errors.extend(f"{page} - {issue}" for issue in check(page))
        except (OSError, yaml.YAMLError) as exc:
            errors.append(f"{page} - {exc}")
    if errors:
        raise SystemExit("\n".join(errors))
    print("Page metadata and demo footers verified.")
