# 配图源文件

这三张图是 HTML + 内联脚本（连线按元素实际边缘动态计算），由 Chrome headless 渲染成 2 倍图，
改文字后重新出图即可，不必手绘。

| 源文件 | 输出 | 画布（window-size） |
|---|---|---|
| `fig-1-motivation.html` | `../fig-1-motivation.png` | 860,420 |
| `fig-2-structure.html` | `../fig-2-structure.png` | 800,600 |
| `fig-3-db-template.html` | `../fig-3-db-template.png` | 800,566 |

重新生成（Git Bash）：

```bash
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
"$CH" --headless=new --disable-gpu --hide-scrollbars \
  --screenshot=../fig-2-structure.png --window-size=800,600 \
  --force-device-scale-factor=2 "file:///D:/Study/basic/设计模式/image/模板方法模式/src/fig-2-structure.html"
```

注意：

- 画布尺寸写死在 `body` 的 `width/height` 上，改内容后如果高度不够，文字会被裁掉，需要同步调 `window-size`。
- 连线由脚本在页面加载时生成，因此无法直接把 `.html` 当静态图用，必须走渲染这一步。
- 想要 3 倍图改 `--force-device-scale-factor=3`，同时把 Markdown 里 `zoom` 调小到 2/3。
