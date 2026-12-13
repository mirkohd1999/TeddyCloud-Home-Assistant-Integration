# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Generate machine-translated README variants on GitHub Actions."""
import argparse
import hashlib
import html
import re
from functools import lru_cache
from pathlib import Path


LANGUAGES = {
    "de": "Deutsch", "en": "English", "fr": "Français", "es": "Español",
    "it": "Italiano", "nl": "Nederlands", "pl": "Polski", "pt": "Português",
    "cs": "Čeština", "da": "Dansk", "sv": "Svenska", "nb": "Norsk",
    "fi": "Suomi", "tr": "Türkçe",
}
START = "<!-- readme-languages:start -->"
END = "<!-- readme-languages:end -->"
NAV = START + "\n" + " · ".join(
    f"[{name}]({'README.md' if lang == 'de' else 'README.' + lang + '.md'})"
    for lang, name in LANGUAGES.items()
) + "\n" + END
PROTECTED = re.compile(
    r"(\[!\[[^\n]*?\]\([^\n]*?\)\]\([^\n]*?\)"
    r"|!\[[^\n]*?\]\([^\n]*?\)"
    r"|\]\([^\n]*?\)|\]\[[^\n]*?\]"
    r"|\x60+[^\x60\n]+\x60+|<[^>\n]+>|https?://[^\s<>]+"
    r"|(?:\*{1,3}|_{1,3}|~~|\[|\]|\|)"
    r"|\b(?:TeddyCloud|Home Assistant|Toniebox|Tonieboxen|Tonie|Tonies|MQTT|HACS|GPL-2\.0-only|MIT|mirkohd1999|GitHub|JSON|YAML|WebP|PNG|JPG|LED)\b"
    r"|\b[A-Za-z0-9]+(?:_[A-Za-z0-9]+)+\b)"
)
HEADING = re.compile(r"^(#{1,6})[ \t]+(.+)$")
FENCE = re.compile(r"^\s*(\x60{3,}|~{3,})")
PREFIX = re.compile(r"^(\s*(?:#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+|>[ \t]*)?)")
SEPARATOR = re.compile(r"^\s*[|:\- ]+\s*$")

def slug(text):
    return re.sub(r"[^\w\- ]", "", text.lower()).replace(" ", "-")

def escape_inserted(text):
    return re.sub(r"([\\\[\]|<>*_])", r"\\\1", text).replace(chr(96), "\\" + chr(96))

def split_nav(text):
    return re.sub(re.escape(START) + r"[\s\S]*?" + re.escape(END) + r"\n*", "", text, count=1)

@lru_cache(maxsize=24000)
def translated_piece(text, target):
    if not any(ch.isalpha() for ch in text):
        return text
    left = text[:len(text) - len(text.lstrip())]
    right = text[len(text.rstrip()):]
    middle = text.strip()
    from argostranslate import translate
    result = translate.translate(middle, "de", target)
    if not result or not result.strip():
        raise ValueError(f"Empty translation: {target}")
    return left + escape_inserted(" ".join(result.split())) + right

def translated_line(line, target):
    prefix = PREFIX.match(line).group(0)
    parts = PROTECTED.split(line[len(prefix):])
    return prefix + "".join(
        part if idx % 2 else translated_piece(part, target)
        for idx, part in enumerate(parts)
    )

def translate_document(source, target):
    result = []
    fence = None
    for line in source.splitlines():
        marker = FENCE.match(line)
        if marker:
            value = marker.group(1)
            if fence is None:
                fence = value
            elif value[0] == fence[0] and len(value) >= len(fence):
                fence = None
            result.append(line)
            continue
        if fence or not line.strip() or SEPARATOR.fullmatch(line) or line.lstrip().startswith("<!--"):
            result.append(line)
            continue
        translated = translated_line(line, target)
        original_heading = HEADING.match(line)
        new_heading = HEADING.match(translated)
        if original_heading and new_heading:
            old_anchor = slug(original_heading.group(2))
            if old_anchor and old_anchor != slug(new_heading.group(2)):
                result.extend([f'<a name="{html.escape(old_anchor, quote=True)}"></a>', ""])
        result.append(translated)
    if fence:
        raise ValueError("Unclosed source Markdown fence")
    return "\n".join(result) + "\n"

def fingerprint(source):
    digest = hashlib.sha256(source.encode()).hexdigest()
    generator = hashlib.sha256(Path(__file__).read_bytes()).hexdigest()
    return f"<!-- source-sha256: {digest}; generator-sha256: {generator} -->"


def generate(source, lang, output):
    from argostranslate import package
    marker = fingerprint(source)
    filename = f"README.{lang}.md"
    existing = Path(filename)
    output.mkdir(parents=True, exist_ok=True)
    if existing.exists() and existing.read_text(encoding="utf-8").startswith(marker):
        (output / filename).write_bytes(existing.read_bytes())
        return
    package.update_package_index()
    available = package.get_available_packages()
    pairs = [("de", "en")] + ([("en", lang)] if lang != "en" else [])
    installed = {(p.from_code, p.to_code) for p in package.get_installed_packages()}
    for src, dst in pairs:
        if (src, dst) in installed:
            continue
        matches = [p for p in available if p.from_code == src and p.to_code == dst]
        if not matches:
            raise RuntimeError(f"No translation model {src}->{dst}")
        package.install_from_path(matches[0].download())
    print(f"Translating {lang}", flush=True)
    text = (marker + "\n" + NAV + "\n\n"
            + "> Machine translation. [Original German README](README.md).\n\n"
            + translate_document(source, lang))
    (output / filename).write_text(text, encoding="utf-8")


def finalize(source, output):
    marker = fingerprint(source)
    generated = {}
    for lang in LANGUAGES:
        if lang == "de":
            continue
        path = Path(f"README.{lang}.md")
        content = (output / path.name).read_text(encoding="utf-8")
        if not content.startswith(marker + "\n"):
            raise RuntimeError(f"Stale translation {lang}; source or generator changed")
        generated[path] = content
    # Only update the canonical README once all 13 files are available.
    for path, content in generated.items():
        path.write_text(content, encoding="utf-8")
    Path("README.md").write_text(NAV + "\n\n" + source, encoding="utf-8")


def self_test():
    from unittest.mock import patch
    sample = "# Titel\n\n- [Link](#titel)\n\n| A | B |\n| --- | --- |\n"
    sample += chr(96) * 3 + "yaml\nentity: media_player.test\n" + chr(96) * 3 + "\n"
    sample += '<img src="docs/image.png">\n'
    with patch(__name__ + ".translated_piece", side_effect=lambda text, target: text.replace("Titel", "Title").replace("Link", "Reference")):
        result = translate_document(sample, "en")
    assert '<a name="titel"></a>' in result
    assert '[Reference](#titel)' in result
    assert '| --- | --- |' in result
    assert 'entity: media_player.test' in result
    assert '<img src="docs/image.png">' in result
    assert split_nav(NAV + "\n\n" + sample) == sample
    assert len(LANGUAGES) == 14
    print("README translation structure checks passed.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--lang", choices=[lang for lang in LANGUAGES if lang != "de"])
    parser.add_argument("--output", type=Path, default=Path("translated-readmes"))
    parser.add_argument("--finalize", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
        return
    source = split_nav(Path("README.md").read_text(encoding="utf-8"))
    if args.finalize:
        finalize(source, args.output)
    elif args.lang:
        generate(source, args.lang, args.output)
    else:
        parser.error("Choose --lang, --finalize or --self-test")


if __name__ == "__main__":
    main()
