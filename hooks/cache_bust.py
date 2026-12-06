"""MkDocs build hook that appends content-hash query strings to local CSS/JS assets.

Ensures HTML updates on GitHub Pages never pair with stale browser/CDN-cached
custom stylesheets or scripts (matching MkDocs Material's own hashed core assets).
"""

from __future__ import annotations

import hashlib
import re
from pathlib import Path

_ASSET_HASHES: dict[str, str] = {}

_ASSET_ATTR_RE = re.compile(
    r"""\b(href|src)=(["'])((?:\./|\.\./)*)((?:stylesheets|javascripts)/[^"'?#\s]+\.(?:css|js))\2"""
)
_MODULE_FROM_RE = re.compile(
    r"""\bfrom\s+(["'])((?:\./|\.\./)*)((?:stylesheets|javascripts)/[^"'?#\s]+\.js)\1"""
)


def _compute_hashes(docs_dir: Path) -> dict[str, str]:
    hashes: dict[str, str] = {}
    for folder, ext in (("stylesheets", "*.css"), ("javascripts", "*.js")):
        base = docs_dir / folder
        if not base.is_dir():
            continue
        for file_path in sorted(base.rglob(ext)):
            if file_path.is_file():
                rel = file_path.relative_to(docs_dir).as_posix()
                digest = hashlib.sha256(file_path.read_bytes()).hexdigest()[:8]
                hashes[rel] = digest
    return hashes


def on_config(config):
    global _ASSET_HASHES
    _ASSET_HASHES = _compute_hashes(Path(config.docs_dir))
    return config


def _replace_attr(match: re.Match[str]) -> str:
    attr, quote, prefix, rel = match.group(1), match.group(2), match.group(3), match.group(4)
    digest = _ASSET_HASHES.get(rel)
    if not digest:
        return match.group(0)
    return f"{attr}={quote}{prefix}{rel}?v={digest}{quote}"


def _replace_from(match: re.Match[str]) -> str:
    quote, prefix, rel = match.group(1), match.group(2), match.group(3)
    digest = _ASSET_HASHES.get(rel)
    if not digest:
        return match.group(0)
    return f"from {quote}{prefix}{rel}?v={digest}{quote}"


def on_post_page(output: str, page, config) -> str:
    if not _ASSET_HASHES:
        return output
    output = _ASSET_ATTR_RE.sub(_replace_attr, output)
    output = _MODULE_FROM_RE.sub(_replace_from, output)
    return output
