#!/usr/bin/env python3
"""
build.py, credential-stack-review v10 build (single-file)

Produces ONE dist/index.html with everything inlined:
  - Both EN + FR i18n JSON
  - Both EN + FR content (markdown -> HTML)
  - Runtime language switching via JS
  - Theme bootstrap: respects prefers-color-scheme, persisted via localStorage
  - Lang bootstrap: respects navigator.language, persisted via localStorage

Reads:
  src/content/en/*.md       English content (required)
  src/content/fr/*.md       French content (optional; falls back to EN per file)
  src/i18n/en.json          English UI strings
  src/i18n/fr.json          French UI strings
  src/data.js               Product data
  src/enrich.js             Product enrichment
  src/app.js                Rendering / interactivity
  src/index.html            Page template

Produces:
  dist/index.html           Single-file site
"""

import os, re, json, sys

try:
    import markdown
except ImportError:
    print("ERROR: 'markdown' not installed. Run: pip install markdown")
    sys.exit(1)

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
DIST = os.path.join(ROOT, 'dist')
CONTENT_DIR_EN = os.path.join(SRC, 'content', 'en')
CONTENT_DIR_FR = os.path.join(SRC, 'content', 'fr')
I18N_DIR = os.path.join(SRC, 'i18n')

os.makedirs(DIST, exist_ok=True)


def md_to_html(md_text):
    return markdown.markdown(md_text, extensions=['tables', 'fenced_code', 'attr_list', 'md_in_html'])


def split_first_h1(md_text):
    lines = md_text.split('\n')
    title = None
    body_start = 0
    for i, line in enumerate(lines):
        if line.startswith('# ') and title is None:
            title = line[2:].strip()
            body_start = i + 1
            break
    if title is None:
        return ('Untitled', md_text)
    return (title, '\n'.join(lines[body_start:]).strip())


def read_content_dir(content_dir, fallback_dir=None):
    out = {}
    files_in_dir = set(os.listdir(content_dir)) if os.path.isdir(content_dir) else set()
    fallback_files = set(os.listdir(fallback_dir)) if (fallback_dir and os.path.isdir(fallback_dir)) else set()

    def get_path(name):
        if name in files_in_dir:
            return os.path.join(content_dir, name)
        if fallback_dir and name in fallback_files:
            return os.path.join(fallback_dir, name)
        return None

    for key in ['intro', 'layers', 'methodology', 'personal_stack', 'framework_alignment', 'compliance_legend', 'weak_passwords']:
        # personal-stack.md (with hyphen) maps to personal_stack key
        # framework-alignment.md (with hyphen) maps to framework_alignment key
        # compliance-legend.md (with hyphen) maps to compliance_legend key
        fname = f'{key.replace("_", "-")}.md'
        fp = get_path(fname)
        if fp:
            _, body = split_first_h1(open(fp).read())
            out[key] = md_to_html(body)
        else:
            out[key] = ''

    deepdives = []
    all_dd = sorted(files_in_dir | fallback_files)
    for f in all_dd:
        m = re.match(r'deepdive-(\d+)\.md$', f)
        if not m: continue
        fp = get_path(f)
        if not fp: continue
        md = open(fp).read()
        title, body = split_first_h1(md)
        deepdives.append({'num': m.group(1), 'title': title, 'body': md_to_html(body)})
    out['deepdives'] = deepdives
    return out


def main():
    print("=" * 60)
    print("credential-stack-review v10 build (single-file)")
    print("=" * 60)

    content_en = read_content_dir(CONTENT_DIR_EN)
    content_fr = read_content_dir(CONTENT_DIR_FR, fallback_dir=CONTENT_DIR_EN)
    strings_en = json.load(open(os.path.join(I18N_DIR, 'en.json')))
    strings_fr = json.load(open(os.path.join(I18N_DIR, 'fr.json')))
    data_js = open(os.path.join(SRC, 'data.js')).read()
    enrich_js = open(os.path.join(SRC, 'enrich.js')).read()
    refs_js = open(os.path.join(SRC, 'refs.js')).read() if os.path.exists(os.path.join(SRC, 'refs.js')) else 'const REFERENCES = {};'
    app_js = open(os.path.join(SRC, 'app.js')).read()
    html_template = open(os.path.join(SRC, 'index.html')).read()

    print(f"\nLoaded:")
    print(f"  EN deepdives: {len(content_en['deepdives'])}")
    print(f"  FR deepdives: {len(content_fr['deepdives'])} (with EN fallback)")
    print(f"  i18n keys (EN): {sum(1 for _ in json.dumps(strings_en).split(':'))-1}")
    print(f"  index.html: {len(html_template):,} chars")
    print(f"  data.js:    {len(data_js):,} chars")
    print(f"  enrich.js:  {len(enrich_js):,} chars")
    print(f"  app.js:     {len(app_js):,} chars")

    # Build the inlined boot JS, must run BEFORE app.js so CONTENT exists at render time
    boot_js = (
        "// ============ Build-time inlined (loaded BEFORE app.js) ============\n"
        "const STRINGS_EN = " + json.dumps(strings_en, ensure_ascii=False) + ";\n"
        "const STRINGS_FR = " + json.dumps(strings_fr, ensure_ascii=False) + ";\n"
        "const CONTENT_EN = " + json.dumps(content_en, ensure_ascii=False) + ";\n"
        "const CONTENT_FR = " + json.dumps(content_fr, ensure_ascii=False) + ";\n"
        "// CONTENT is a plain mutable variable. Lang switch re-assigns + re-renders.\n"
        "let CONTENT = (function() {\n"
        "  const lang = localStorage.getItem('lang') || (navigator.language && navigator.language.startsWith('fr') ? 'fr' : 'en');\n"
        "  return lang === 'fr' ? CONTENT_FR : CONTENT_EN;\n"
        "})();\n"
    )

    old_scripts = (
        '<script src="content.js"></script>\n'
        '<script src="data.js"></script>\n'
        '<script src="enrich.js"></script>\n'
        '<script src="app.js"></script>'
    )

    # Order matters: data → enrich → boot (CONTENT) → app
    # boot must run BEFORE app so CONTENT exists when renderDeepDives() is called
    new_scripts = (
        f'<script>\n{data_js}\n</script>\n'
        f'<script>\n{enrich_js}\n</script>\n'
        f'<script>\n{refs_js}\n</script>\n'
        f'<script>\n{boot_js}\n</script>\n'
        f'<script>\n{app_js}\n</script>'
    )

    if old_scripts not in html_template:
        print("WARNING: expected script block not found in index.html template, output may be malformed")

    merged = html_template.replace(old_scripts, new_scripts)

    out_file = os.path.join(DIST, 'index.html')
    open(out_file, 'w').write(merged)

    print(f"\n✓ {out_file}")
    print(f"  Size: {os.path.getsize(out_file):,} bytes")
    print("=" * 60)


if __name__ == '__main__':
    main()
