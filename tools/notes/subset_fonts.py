"""Build the Notes WOFF2 files from the original desktop fonts, outside Astro."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "src"
OUTPUT = SRC / "styles/fonts"
# Source filename, output stem, include SIL OFL text in the font's license field.
FONTS = [
    ("仓耳明楷W04.ttf", "MingKai-W04", False),
    ("仓耳云黑-W03.ttf", "YunHei-W03", False),
    ("仓耳云黑-W05.ttf", "YunHei-W05", False),
    ("ChiuKongGothic-M-Regular.otf", "ChiuKong-Regular", True),
    ("ChiuKongGothic-M-Bold.otf", "ChiuKong-Bold", True),
    ("FiraCode-Medium-3.ttf", "FiraCode-Medium", True),
]


def codepoints():
    # ASCII includes dates, counters and code. Also keep common punctuation,
    # Greek letters, operators and full-width numbers for dynamic text.
    chars = set(range(0x20, 0x7F))
    for filename, _, _ in FONTS:
        chars.update(map(ord, filename))
    for start, end in [(0xA0, 0xFF), (0x391, 0x3C9), (0x2000, 0x206F),
                       (0x2190, 0x21BF), (0x2200, 0x22FF), (0x3000, 0x303F),
                       (0xFF01, 0xFF5E)]:
        chars.update(range(start, end + 1))
    for pattern in ("content/notes/**/*.md", "notes/**/*.js", "components/notes/**/*.astro",
                    "pages/Notes/**/*.astro", "layouts/NotesLayout.astro",
                    "styles/notes.css", "styles/topaz.css"):
        for file in SRC.glob(pattern):
            chars.update(map(ord, file.read_text(encoding="utf-8-sig")))
    return chars


def compress(source, chars, ofl):
    with TTFont(source, recalcTimestamp=False) as font:
        expected = chars.intersection(font.getBestCmap())
        options = subset.Options()
        options.name_IDs = ["*"]
        options.name_languages = ["*"]
        options.layout_features = ["*"]
        sub = subset.Subsetter(options=options)
        sub.populate(unicodes=expected)
        sub.subset(font)
        if ofl:
            # Ship the full license with every OFL font even after asset hashing.
            names = font["name"]
            license_text = names.getDebugName(13) + "\n\n" + ofl
            names.setName(license_text, 13, 3, 1, 0x409)
        font.flavor = "woff2"
        buf = BytesIO()
        font.save(buf)
    buf.seek(0)
    with TTFont(buf) as check:
        if expected != set(check.getBestCmap()):
            raise ValueError(f"Unexpected glyph coverage in {source.name}")
    return buf.getvalue()


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("font_dir", type=Path, help="Directory containing licensed originals")
    args = parser.parse_args()
    license_file = (ROOT / "public/home-fonts-OFL.txt").read_text(encoding="utf-8")
    ofl = license_file[license_file.index("SIL OPEN FONT LICENSE Version 1.1"):]
    chars = codepoints()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for filename, stem, is_ofl in FONTS:
        data = compress(args.font_dir / filename, chars, ofl if is_ofl else None)
        target = OUTPUT / f"{stem}.woff2"
        if not target.exists() or target.read_bytes() != data:
            target.write_bytes(data)
        print(f"{target.name}: {len(data):,} bytes")
