"""Render a public, conceptual product diagram; no strategy or runtime inputs."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
image = Image.new("RGB", (1600, 640), "#171b1c")
draw = ImageDraw.Draw(image)
font_path = "/System/Library/Fonts/Supplemental/Arial.ttf"
title = ImageFont.truetype(font_path, 48)
label = ImageFont.truetype(font_path, 29)
small = ImageFont.truetype(font_path, 24)
draw.text((72, 56), "A financial idea needs an evidence trail", font=title, fill="#f1f3ee")
steps = [("Observe", "Read-only sources"), ("Validate", "Dates and quality"),
         ("Record", "Decisions and comparisons"), ("Review", "Human judgment")]
for i, (heading, text) in enumerate(steps):
    x = 72 + i * 384
    draw.text((x, 202), str(i + 1).zfill(2), font=small, fill="#91b7a2")
    draw.text((x, 250), heading, font=title, fill="#f1f3ee")
    # Each phrase is explicitly sized to its track.
    words = text.split()
    lines, line = [], ""
    for word in words:
        proposed = (line + " " + word).strip()
        if draw.textlength(proposed, font=small) > 310:
            lines.append(line)
            line = word
        else:
            line = proposed
    lines.append(line)
    for j, line in enumerate(lines):
        draw.text((x, 320 + 32 * j), line, font=small, fill="#b9c1bd")
    if i < 3:
        draw.line((x + 305, 273, x + 350, 273), fill="#c4a96c", width=3)
        draw.polygon([(x + 350, 273), (x + 338, 266), (x + 338, 280)], fill="#c4a96c")
draw.line((72, 449, 1528, 449), fill="#4c5952", width=2)
draw.text((72, 490), "Software validation", font=label, fill="#91b7a2")
draw.text((72, 539), "Can we trust the measurement?", font=small, fill="#f1f3ee")
draw.text((850, 490), "Economic validation", font=label, fill="#c4a96c")
draw.text((850, 539), "Does the idea survive a fair test?", font=small, fill="#f1f3ee")
target = root / "public/asymmetry/stonk-lab/evidence-flow.png"
target.parent.mkdir(parents=True, exist_ok=True)
image.save(target, optimize=True)
print(target)
mobile = Image.new("RGB", (700, 1120), "#171b1c")
md = ImageDraw.Draw(mobile)
md.text((48, 45), "From idea to evidence", font=ImageFont.truetype(font_path, 42), fill="#f1f3ee")
for i, (heading, text) in enumerate(steps):
    y = 145 + i * 185
    md.text((48, y), str(i + 1).zfill(2), font=small, fill="#91b7a2")
    md.text((108, y - 5), heading, font=title, fill="#f1f3ee")
    md.text((108, y + 65), text, font=ImageFont.truetype(font_path, 28), fill="#b9c1bd")
    if i < 3:
        md.line((126, y + 112, 126, y + 155), fill="#c4a96c", width=3)
        md.polygon([(126,y+155),(119,y+143),(133,y+143)], fill="#c4a96c")
md.line((48, 900, 652, 900), fill="#4c5952", width=2)
md.text((48, 935), "Trust the measurement.", font=label, fill="#91b7a2")
md.text((48, 995), "Then judge the idea.", font=label, fill="#c4a96c")
mobile.save(target.with_name("evidence-flow-mobile.png"), optimize=True)
