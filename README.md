# 设计模式

一份中文设计模式笔记，按导引、创建型模式、结构型模式、行为型模式、索引与辨析五组组织。正文来自 `D:/study/basic/设计模式`，页面与构建基于 `notes-template`。

## 读法

每篇回答同一个问题：这个模式在防什么、怎么落地、代价是什么。建议先读「导引」建立地图，再按创建型、结构型、行为型逐组读；最后一组是按症状、框架落点和常见误区反查的索引。文章顶部的 EP 编号就是建议顺序。

## 结构

```
src/content/notes/*.md      正文，文件名即网址
public/imgs/design-patterns/ 正文配图
src/site.ts                 站名、作者、分组
```

分组名与文章 frontmatter 的 `section` 一一对应；`order` 从 1 连续递增。未写完的篇目设 `published: false`，首页显示为「即将发布」，不会生成正文页。

## 本地预览

需要 Node.js 22.12 或更高版本。

```bash
npm install
npm run dev
```

构建与预览：

```bash
npm run build
npm run preview
```

## 发布

GitHub 仓库设置里把 Pages 的 Source 选成 GitHub Actions，推到 `main` 即可。发布路径为 `https://<用户名>.github.io/<仓库名>/`，工作流会自动设置 `base`。
