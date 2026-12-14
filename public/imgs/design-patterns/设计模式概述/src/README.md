# 配图源文件

软件模式的基础结构（问题描述 → 前提条件 → 解法 → 效果）

每张图都是一份独立的 HTML（内联 SVG），由 Chrome headless 以 2 倍图渲染成 PNG。
连线、菱形、箭头、生命线都由脚本按元素的实际边界计算，改文字或挪位置后重新出图即可，不必手绘。

| 源文件 | 输出 | 画布（SVG viewBox） |
|---|---|---|
| `fig-1-concept-structure.html` | `../fig-1-concept-structure.png` | 880 × 358 |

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
