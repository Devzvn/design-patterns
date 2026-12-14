# 配图源文件

三张图都是 HTML + 内联脚本（连线按元素实际边缘动态计算），由 Chrome headless 渲染成 2 倍图。
改文字或位置后重新出图即可，不必手绘。

| 源文件 | 输出 | 画布（window-size） | 内容 |
|---|---|---|---|
| `fig-1-motivation.html` | `../fig-1-motivation.png` | 860,470 | 痛点对比：三份重复分支 vs 一份 |
| `fig-2-structure.html` | `../fig-2-structure.png` | 800,320 | UML 结构：Factory / Product / ConcreteProduct |
| `fig-3-case.html` | `../fig-3-case.png` | 800,524 | 案例类图：电视机工厂 |

重新生成（Git Bash）：

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
"$CH" --headless=new --disable-gpu --hide-scrollbars \
  --screenshot=../fig-2-structure.png --window-size=800,320 \
  --force-device-scale-factor=2 "file:///D:/Study/basic/设计模式/image/简单工厂模式/src/fig-2-structure.html"
```

注意：

- 画布尺寸写死在 `body` 的 `width/height` 上，改内容后如果高度不够，文字会被裁掉，需要同步调 `window-size`。
- 连线由脚本在页面加载时按 `getBoundingClientRect()` 生成，所以 `.html` 不能当静态图用，必须走渲染这一步。
- 想把 3 倍图，改 `--force-device-scale-factor=3`，同时把 Markdown 里的 `zoom` 调小到 2/3。
