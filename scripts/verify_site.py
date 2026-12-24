#!/usr/bin/env python3
"""Automated quality and Mainland China network optimization gate for mmWave Insight.

Checks:
1. Single GitHub Pages deploy workflow under .github/workflows/
2. Zero broken relative links or images in docs/**/*.md
3. Zero unrendered Markdown buttons/links inside HTML in built site/ (if site/ exists)
4. Zero obsolete JS bundles in docs/javascripts/libs/
5. .cache/ ignored in .gitignore and not tracked by git
6. Mermaid securityLevel is not 'loose'
7. README.md has no MkDocs-only admonitions ('!!! ') or stale MathJax CDN warning
8. Built site/ has zero external third-party CDN resource loads (China network guarantee)
"""

from __future__ import annotations

import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

errors: list[str] = []


def check_workflows() -> None:
    workflows = sorted(glob.glob(".github/workflows/*.yml") + glob.glob(".github/workflows/*.yaml"))
    deploy_wfs = []
    for wf in workflows:
        with open(wf, encoding="utf-8") as f:
            if "gh-deploy" in f.read():
                deploy_wfs.append(wf)
    if len(deploy_wfs) != 1:
        errors.append(f"[CI] Expected exactly 1 gh-deploy workflow, found {len(deploy_wfs)}: {deploy_wfs}")


def check_markdown_links() -> None:
    for md in sorted(glob.glob("docs/**/*.md", recursive=True)):
        with open(md, encoding="utf-8") as f:
            txt = f.read()
        txt_nocode = re.sub(r"```.*?```", "", txt, flags=re.S)
        for m in re.finditer(r"(!?)\[([^\]]*)\]\(([^)]+)\)", txt_nocode):
            target = m.group(3).strip().split()[0].strip("<>")
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            path_part = target.split("#")[0]
            if not path_part:
                continue
            if path_part.startswith("/"):
                errors.append(f"[Link] {md}: site-root absolute link '{target}' (use relative path)")
            else:
                abs_p = os.path.normpath(os.path.join(os.path.dirname(md), path_part))
                if not os.path.exists(abs_p):
                    errors.append(f"[Link] {md}: broken relative target '{target}'")


def check_obsolete_libs() -> None:
    obsolete = [
        "docs/javascripts/libs/tex-mml-chtml.js",
        "docs/javascripts/libs/polyfill.min.js",
    ]
    for path in obsolete:
        if os.path.exists(path):
            errors.append(f"[Asset] Obsolete JS bundle still present: {path}")


def check_cache_hygiene() -> None:
    with open(".gitignore", encoding="utf-8") as f:
        gi = f.read()
    if ".cache/" not in gi:
        errors.append("[Git] .gitignore does not ignore '.cache/'")
    tracked = subprocess.run(
        ["git", "ls-files", ".cache"],
        capture_output=True,
        text=True,
        check=False,
    ).stdout.strip()
    if tracked:
        errors.append(f"[Git] .cache files are still tracked by git: {tracked.splitlines()}")


def check_mermaid_security() -> None:
    with open("docs/javascripts/mermaid-init.js", encoding="utf-8") as f:
        txt = f.read()
    if re.search(r'securityLevel\s*:\s*["\']loose["\']', txt):
        errors.append("[Security] docs/javascripts/mermaid-init.js uses securityLevel: 'loose'")


def check_readme() -> None:
    with open("README.md", encoding="utf-8") as f:
        rd = f.read()
    if re.search(r"^!!!\s+", rd, flags=re.M):
        errors.append("[Docs] README.md contains MkDocs-only '!!!' admonition syntax (breaks on GitHub)")
    if "MathJax CDN" in rd:
        errors.append("[Docs] README.md still contains stale 'MathJax CDN' warning")


def check_built_site() -> None:
    if not os.path.isdir("site"):
        return
    # 1. Check for unrendered markdown button syntax in HTML
    for html_path in sorted(glob.glob("site/**/*.html", recursive=True)):
        with open(html_path, encoding="utf-8", errors="ignore") as f:
            html = f.read()
        if "{ .md-button" in html:
            errors.append(f"[Build] Unrendered Markdown button syntax in {html_path}")
        # 2. Mainland China zero-CDN check (non-<a> resource loads)
        for m in re.finditer(r'(?:src|href)=["\'](https?://[^"\']+)["\']', html):
            url = m.group(1)
            dom = re.match(r"https?://([^/]+)", url).group(1)
            if dom == "matreshka15.github.io":
                continue
            tag_ctx = html[max(0, m.start() - 40) : m.start()]
            if not re.search(r"<a\s", tag_ctx):
                errors.append(f"[ChinaNet] External resource loaded in {html_path}: {url}")


    # 3. Interactive playground (6 widgets) & exercises (7 quizzes) regression gate
    pg_html = os.path.join("site", "interactive-playground", "index.html")
    if os.path.exists(pg_html):
        with open(pg_html, encoding="utf-8", errors="ignore") as f:
            w_cnt = len(re.findall(r'data-mm-widget="', f.read()))
        if w_cnt < 6:
            errors.append(f"[Interactive] Expected >=6 playground widgets, found {w_cnt}")
    ex_html = os.path.join("site", "exercises", "index.html")
    if os.path.exists(ex_html):
        with open(ex_html, encoding="utf-8", errors="ignore") as f:
            q_cnt = len(re.findall(r'class="mm-quiz"', f.read()))
        if q_cnt < 7:
            errors.append(f"[Interactive] Expected >=7 quiz blocks, found {q_cnt}")


def main() -> int:
    check_workflows()
    check_markdown_links()
    check_obsolete_libs()
    check_cache_hygiene()
    check_mermaid_security()
    check_readme()
    check_built_site()

    if errors:
        print(f"FAILED: {len(errors)} issue(s) detected:")
        for e in errors:
            print(f"  - {e}")
        return 1

    print("PASSED: All quality and Mainland China network checks succeeded.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
