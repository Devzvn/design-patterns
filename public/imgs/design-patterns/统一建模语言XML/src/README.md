# 配图源文件

UML 十三种图的图元与实例

每张图都是一份独立的 HTML（内联 SVG），由 Chrome headless 以 2 倍图渲染成 PNG。
连线、菱形、箭头、生命线都由脚本按元素的实际边界计算，改文字或挪位置后重新出图即可，不必手绘。

| 源文件 | 输出 | 画布（SVG viewBox） |
|---|---|---|
| `fig-1-uml-scope.html` | `../fig-1-uml-scope.png` | 880 × 340 |
| `fig-10-dependency.html` | `../fig-10-dependency.png` | 880 × 276 |
| `fig-11-generalization.html` | `../fig-11-generalization.png` | 880 × 296 |
| `fig-12-implementation.html` | `../fig-12-implementation.png` | 880 × 316 |
| `fig-13-note.html` | `../fig-13-note.png` | 880 × 316 |
| `fig-14-register-classdiagram.html` | `../fig-14-register-classdiagram.png` | 880 × 442 |
| `fig-15-sequence-elements.html` | `../fig-15-sequence-elements.png` | 880 × 460 |
| `fig-16-seq-require.html` | `../fig-16-seq-require.png` | 880 × 470 |
| `fig-17-seq-design.html` | `../fig-17-seq-design.png` | 880 × 470 |
| `fig-18-state-leave.html` | `../fig-18-state-leave.png` | 880 × 402 |
| `fig-19-transition-label.html` | `../fig-19-transition-label.png` | 880 × 318 |
| `fig-2-class-box.html` | `../fig-2-class-box.png` | 880 × 320 |
| `fig-20-composite-state.html` | `../fig-20-composite-state.png` | 880 × 340 |
| `fig-21-state-account.html` | `../fig-21-state-account.png` | 880 × 470 |
| `fig-3-assoc.html` | `../fig-3-assoc.png` | 880 × 286 |
| `fig-4-assoc-bidir.html` | `../fig-4-assoc-bidir.png` | 880 × 286 |
| `fig-5-assoc-unidir.html` | `../fig-5-assoc-unidir.png` | 880 × 276 |
| `fig-6-assoc-self.html` | `../fig-6-assoc-self.png` | 880 × 292 |
| `fig-7-assoc-multi.html` | `../fig-7-assoc-multi.png` | 880 × 286 |
| `fig-8-aggregation.html` | `../fig-8-aggregation.png` | 880 × 300 |
| `fig-9-composition.html` | `../fig-9-composition.png` | 880 × 300 |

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
