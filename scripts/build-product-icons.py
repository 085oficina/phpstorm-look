"""Gera a fonte .woff e o JSON do product icon theme a partir de icons/product/svg.

Cada SVG (16x16, traço de 1px) vira um glifo:
  1. picosvg converte traços em contornos preenchidos;
  2. skia-pathops une tudo num contorno só (sem buracos em sobreposição);
  3. fontTools monta a fonte com as mesmas métricas da codicon
     (altura = unitsPerEm, descent 0, glifo quadrado).

O nome do arquivo SVG é o ID do ícone no VS Code (ex.: chevron-right.svg).

Uso (venv de desenvolvimento):
  python3 -m venv .venv && .venv/bin/pip install picosvg fonttools
  .venv/bin/python scripts/build-product-icons.py
"""

import json
from pathlib import Path

import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from picosvg.svg import SVG

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "icons" / "product" / "svg"
OUT = ROOT / "icons" / "product"
FONT_ID = "phpstorm-look-product"
FONT_FILE = "phpstorm-look-product-icons.woff"
GRID = 16
UPM = 1600
SCALE = UPM / GRID
FIRST_CODEPOINT = 0xE001


def glyph_from_svg(svg_path: Path):
    pico = SVG.parse(str(svg_path)).topicosvg()
    union_inputs = []
    for shape in pico.shapes():
        path = pathops.Path()
        parse_path(shape.as_path().d, path.getPen())
        union_inputs.append(path)

    merged = pathops.Path()
    pathops.union(union_inputs, merged.getPen())

    tt_pen = TTGlyphPen(None)
    # SVG tem y para baixo; fonte tem y para cima.
    flip = TransformPen(Cu2QuPen(tt_pen, max_err=1, reverse_direction=True), (SCALE, 0, 0, -SCALE, 0, UPM))
    merged.draw(flip)
    return tt_pen.glyph()


def main() -> None:
    svgs = sorted(SRC.glob("*.svg"))
    if not svgs:
        raise SystemExit(f"Nenhum SVG em {SRC}")

    names = [".notdef"]
    glyphs = {".notdef": TTGlyphPen(None).glyph()}
    cmap = {}
    icon_definitions = {}

    for index, svg_path in enumerate(svgs):
        icon_id = svg_path.stem
        glyph_name = "icon_" + icon_id.replace("-", "_")
        codepoint = FIRST_CODEPOINT + index
        names.append(glyph_name)
        glyphs[glyph_name] = glyph_from_svg(svg_path)
        cmap[codepoint] = glyph_name
        icon_definitions[icon_id] = {"fontCharacter": f"\\{codepoint:X}"}

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(names)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({name: (UPM, 0) for name in names})
    fb.setupHorizontalHeader(ascent=UPM, descent=0)
    fb.setupOS2(
        sTypoAscender=UPM,
        sTypoDescender=0,
        sTypoLineGap=0,
        usWinAscent=UPM,
        usWinDescent=0,
        achVendID="NONE",
    )
    fb.setupNameTable({"familyName": "PhpStorm Look Product Icons", "styleName": "Regular"})
    fb.setupPost()
    fb.font.flavor = "woff"
    fb.save(str(OUT / FONT_FILE))

    theme = {
        "fonts": [
            {
                "id": FONT_ID,
                "src": [{"path": f"./{FONT_FILE}", "format": "woff"}],
                "weight": "normal",
                "style": "normal",
            }
        ],
        "iconDefinitions": icon_definitions,
    }
    (OUT / "phpstorm-look-product-icon-theme.json").write_text(json.dumps(theme, indent=2) + "\n")
    print(f"icons/product: {len(icon_definitions)} glifos em {FONT_FILE}")


if __name__ == "__main__":
    main()
