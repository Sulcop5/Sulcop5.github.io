"""Outline plain Excalidraw labels for use in standalone SVG images.

Run after exporting, before Astro builds. Requires fonttools[woff] and
the dist/prod/fonts directory of @excalidraw/excalidraw 0.18.1.
python outline_excalidraw.py FONT_DIR input.svg [more.svg ...]
Only replaces simple, left-aligned labels from the notes exporter.
"""
from argparse import ArgumentParser
from pathlib import Path
import xml.etree.ElementTree as ET

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

SVG = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", SVG[1:-1])


def load_glyphs(directory, needed):
    # Family 5 in the vault uses Excalifont with Xiaolai for CJK.
    glyphs = {}
    for family in ("Excalifont", "Xiaolai"):
        for file in sorted((directory / family).glob("*.woff2")):
            with TTFont(file, lazy=True) as font:
                cmap = font.getBestCmap()
                matches = needed.intersection(cmap)
                if not matches:
                    continue
                shapes = font.getGlyphSet()
                for cp in matches:
                    name = cmap[cp]
                    pen = SVGPathPen(shapes)
                    shapes[name].draw(pen)
                    glyphs[cp] = (pen.getCommands(), font["hmtx"][name][0],
                                  font["head"].unitsPerEm)
                    needed.remove(cp)
            if not needed:
                return glyphs
    raise ValueError("Missing glyphs: " + "".join(map(chr, sorted(needed))))


def outline(svg, glyphs):
    defs = svg.find(SVG + "defs")
    if defs is None:
        defs = ET.SubElement(svg, SVG + "defs")
    defined = set()
    for label in svg.findall(SVG + "text"):
        if len(label) or label.get("text-anchor", "start") != "start":
            raise ValueError("Unexpected complex text layout")
        text = label.text or ""
        if not text.strip():
            svg.remove(label)
            continue
        attrs = label.attrib
        x, y, size = (float(attrs.pop(k)) for k in ("x", "y", "font-size"))
        attrs.pop("font-family", None)
        attrs.pop("text-anchor", None)
        attrs["aria-label"] = text
        label.tag = SVG + "g"
        label.text = None
        for char in text:
            path, advance, units = glyphs[ord(char)]
            scale = size / units
            if path:
                key = f"glyph-{ord(char):x}"
                if key not in defined:
                    ET.SubElement(defs, SVG + "path", id=key, d=path)
                    defined.add(key)
                ET.SubElement(label, SVG + "use", href="#" + key,
                              transform=f"translate({x:.3f} {y:.3f}) scale({scale:.8g} {-scale:.8g})")
            x += advance * scale


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("fonts", type=Path)
    parser.add_argument("files", type=Path, nargs="+")
    args = parser.parse_args()
    docs = {f: ET.parse(f) for f in args.files}
    chars = {ord(c) for doc in docs.values() for label in doc.findall(SVG + "text")
             for c in (label.text or "")}
    if chars:
        glyphs = load_glyphs(args.fonts, chars)
        for f, doc in docs.items():
            if doc.find(SVG + "text") is not None:
                outline(doc.getroot(), glyphs)
                ET.indent(doc)
                f.write_bytes(ET.tostring(doc.getroot(), encoding="utf-8") + b"\n")
