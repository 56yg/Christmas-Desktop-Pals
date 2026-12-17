"""
生成应用图标（icon.png / icon.ico）。
依赖：Pillow（python -m pip install pillow）
用法：python build/make_icon.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent
S = 512
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# 背景圆盘与描边
d.ellipse([16, 16, 496, 496], fill="#0e5a3c")
d.ellipse([30, 30, 482, 482], outline="#f6e7c8", width=10)

# 雪花点缀
for x, y, r in [(76, 128, 11), (432, 108, 9), (88, 402, 10),
                (424, 396, 12), (256, 56, 8), (62, 262, 7), (450, 258, 7)]:
    d.line([x - r, y, x + r, y], fill="#ffffff", width=4)
    d.line([x, y - r, x, y + r], fill="#ffffff", width=4)
    k = r * 0.7
    d.line([x - k, y - k, x + k, y + k], fill="#ffffff", width=3)
    d.line([x - k, y + k, x + k, y - k], fill="#ffffff", width=3)

# 猫耳
d.polygon([(148, 236), (164, 138), (226, 192)], fill="#f6c177")
d.polygon([(364, 236), (348, 138), (286, 192)], fill="#f6c177")
d.polygon([(170, 222), (178, 166), (216, 200)], fill="#f3a7b3")
d.polygon([(342, 222), (334, 166), (296, 200)], fill="#f3a7b3")

# 脸
d.ellipse([140, 172, 372, 382], fill="#f6c177")

# 眼睛与高光
for ex in (208, 300):
    d.ellipse([ex - 14, 254, ex + 14, 292], fill="#2b2b2b")
    d.ellipse([ex - 7, 261, ex + 3, 273], fill="#ffffff")

# 腮红与鼻子
d.ellipse([174, 296, 206, 314], fill="#ef8fa3")
d.ellipse([306, 296, 338, 314], fill="#ef8fa3")
d.polygon([(245, 302), (267, 302), (256, 316)], fill="#d96d88")
d.arc([232, 306, 256, 332], 0, 180, fill="#7a4a3a", width=4)
d.arc([256, 306, 280, 332], 0, 180, fill="#7a4a3a", width=4)

# 圣诞帽
d.polygon([(148, 182), (256, 58), (372, 182)], fill="#d92d20")
d.rounded_rectangle([138, 166, 374, 198], radius=16, fill="#ffffff")
d.ellipse([238, 40, 288, 90], fill="#ffffff")

img.save(OUT / "icon.png")
img.save(OUT / "icon.ico", sizes=[(16, 16), (32, 32), (48, 48),
                                  (64, 64), (128, 128), (256, 256)])
print("图标已生成：", OUT / "icon.png", OUT / "icon.ico")
