# Builds "Choco d'Or Menu.xlsx" from choco.github.io/Items/items.js.
# Run after editing items.js to regenerate the spreadsheet:
#   PYTHONPATH=.pylibs python3 build_excel.py

import importlib
import json
import re
from typing import Any

# Third-party libs are loaded dynamically and typed as Any so the editor's
# type checker can't produce false errors from stub/resolution quirks.
openpyxl: Any = importlib.import_module("openpyxl")
_styles: Any = importlib.import_module("openpyxl.styles")
_drawing_image: Any = importlib.import_module("openpyxl.drawing.image")
_pil: Any = importlib.import_module("PIL.Image")

Workbook = openpyxl.Workbook
XLImage = _drawing_image.Image
Alignment = _styles.Alignment
Font = _styles.Font
PatternFill = _styles.PatternFill
PILImage = _pil

SRC = "choco.github.io/Items/items.js"
OUT = "Choco d'Or Menu.xlsx"

# ---- parse items.js (a plain JS object literal) into Python data ----
with open(SRC, encoding="utf-8") as f:
    src = f.read()
body = src[src.index("["): src.rindex("]") + 1]
body = re.sub(r",(\s*[\]}])", r"\1", body)                      # drop trailing commas
body = re.sub(r'([{,]\s*)([A-Za-z_]\w*)\s*:', r'\1"\2":', body)  # quote bare keys
categories = json.loads(body)

# ---- build the workbook ----
wb = Workbook()
ws = wb.active
ws.title = "Chocolates"

headers = [
    "Category", "Image",
    "Name (EN)", "Ingredients (EN)", "Price (EN)",
    "Name (KA)", "Ingredients (KA)", "Price (KA)",
]
ws.append(headers)

header_fill = PatternFill("solid", fgColor="7A3145")
header_font = Font(bold=True, color="FFFFFF")
for col, _ in enumerate(headers, start=1):
    cell = ws.cell(row=1, column=col)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(vertical="center")

widths = [30, 42, 32, 52, 14, 32, 52, 14]
for i, w in enumerate(widths, start=1):
    ws.column_dimensions[chr(64 + i) if i <= 26 else "A"].width = w
ws.freeze_panes = "A2"

IMG_H = 100  # image height in pixels shown in the sheet
row = 2
for category in categories:
    cat_label = f"{category['name']['en']} / {category['name']['ka']}"
    for item in category["items"]:
        ws.cell(row=row, column=1, value=cat_label)
        ws.cell(row=row, column=3, value=item["name"]["en"])
        ws.cell(row=row, column=4, value=item["ingredients"]["en"])
        ws.cell(row=row, column=5, value=item["price"]["en"])
        ws.cell(row=row, column=6, value=item["name"]["ka"])
        ws.cell(row=row, column=7, value=item["ingredients"]["ka"])
        ws.cell(row=row, column=8, value=item["price"]["ka"])
        for col in range(1, 9):
            ws.cell(row=row, column=col).alignment = Alignment(vertical="center")

        img_path = "choco.github.io/" + item["image"]
        with PILImage.open(img_path) as pim:
            w0, h0 = pim.size
        scale = IMG_H / h0
        img = XLImage(img_path)
        img.width = int(w0 * scale)
        img.height = IMG_H
        ws.add_image(img, f"B{row}")
        ws.row_dimensions[row].height = IMG_H * 0.75  # pixels -> points

        row += 1

wb.save(OUT)
print(f"wrote {OUT}: {row - 2} items in {len(categories)} categories")