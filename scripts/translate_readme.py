"""Generate machine-translated README variants on GitHub Actions."""
import hashlib
import html
import re
from functools import lru_cache
from pathlib import Path

from argostranslate import package, translate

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

def main():
    readme = Path("README.md")
    source = split_nav(readme.read_text(encoding="utf-8"))
    digest = hashlib.sha256(source.encode()).hexdigest()
    targets = [lang for lang in LANGUAGES if lang != "de"]
    stale = [lang for lang in targets
             if not Path(f"README.{lang}.md").exists()
             or f"<!-- source-sha256: {digest} -->" not in
             Path(f"README.{lang}.md").read_text(encoding="utf-8")]
    if stale:
        package.update_package_index()
        available = package.get_available_packages()
        pairs = [("de", "en")] + [("en", lang) for lang in stale if lang != "en"]
        for src, dst in pairs:
            matches = [p for p in available if p.from_code == src and p.to_code == dst]
            if not matches:
                raise RuntimeError(f"No translation model {src}->{dst}")
            package.install_from_path(matches[0].download())
        generated = {}
        for lang in stale:
            print(f"Translating {lang}", flush=True)
            generated[lang] = (
                f"<!-- source-sha256: {digest} -->\n" + NAV + "\n\n"
                + "> Machine translation. [Original German README](README.md).\n\n"
                + translate_document(source, lang)
            )
        for lang, content in generated.items():
            Path(f"README.{lang}.md").write_text(content, encoding="utf-8")
    readme.write_text(NAV + "\n\n" + source, encoding="utf-8")

if __name__ == "__main__":
    main()
