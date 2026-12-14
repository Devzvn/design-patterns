# 配图源文件

七条原则的类图：每条都给「重构前 / 重构后」两张

每张图都是一份独立的 HTML（内联 SVG），由 Chrome headless 以 2 倍图渲染成 PNG。
连线、菱形、箭头、生命线都由脚本按元素的实际边界计算，改文字或挪位置后重新出图即可，不必手绘。

| 源文件 | 输出 | 画布（SVG viewBox） |
|---|---|---|
| `fig-1-srp-bad.html` | `../fig-1-srp-bad.png` | 880 × 344 |
| `fig-10-isp-bad.html` | `../fig-10-isp-bad.png` | 880 × 372 |
| `fig-11-isp-good.html` | `../fig-11-isp-good.png` | 900 × 496 |
| `fig-12-crp-bad.html` | `../fig-12-crp-bad.png` | 880 × 344 |
| `fig-13-crp-good.html` | `../fig-13-crp-good.png` | 880 × 340 |
| `fig-14-lod-boundary.html` | `../fig-14-lod-boundary.png` | 880 × 402 |
| `fig-15-lod-bad.html` | `../fig-15-lod-bad.png` | 880 × 452 |
| `fig-16-lod-good.html` | `../fig-16-lod-good.png` | 880 × 440 |
| `fig-2-srp-good.html` | `../fig-2-srp-good.png` | 880 × 430 |
| `fig-3-ocp-bad.html` | `../fig-3-ocp-bad.png` | 860 × 306 |
| `fig-4-ocp-good.html` | `../fig-4-ocp-good.png` | 860 × 372 |
| `fig-5-lsp-bad.html` | `../fig-5-lsp-bad.png` | 880 × 340 |
| `fig-6-lsp-textbook.html` | `../fig-6-lsp-textbook.png` | 880 × 320 |
| `fig-7-lsp-good.html` | `../fig-7-lsp-good.png` | 880 × 396 |
| `fig-8-dip-bad.html` | `../fig-8-dip-bad.png` | 880 × 358 |
| `fig-9-dip-good.html` | `../fig-9-dip-good.png` | 900 × 446 |

重新生成（Git Bash）：

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
"$CH" --headless=new --disable-gpu --hide-scrollbars \
  --screenshot=../fig-1-srp-bad.png --window-size=880,344 \
  --force-device-scale-factor=2 "file:///D:/Study/basic/设计模式/image/设计模式概述/src/fig-1-srp-bad.html"
```

注意：

- `--window-size` 必须与上表的画布尺寸一致，否则底部文字会被裁掉。
- 2 倍图配合 Markdown 里的 `zoom:67%` 使用；想更清晰就调大 `--force-device-scale-factor`，同时按比例调小 `zoom`。
- 全部图的生成脚本在 `C:/Users/weixi/WorkBuddy/2026-12-13-09-22-22/figgen/`
  （`svgfig.py` 是图元库，`fig_intro.py` / `fig_principles.py` / `fig_uml.py` 是各章的绘制脚本）。
