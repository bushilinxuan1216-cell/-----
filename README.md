# 卢潇浪 UI/UX 设计师作品集

React + Vite + TypeScript + TailwindCSS + Framer Motion + React Router v6.

## 本地启动

```bash
pnpm install
pnpm dev
```

默认预览地址：

```text
http://127.0.0.1:5177/
```

## 内容替换入口

- 文案、联系方式、经历、项目、能力：`src/data/portfolio.ts`
- 首屏/人物/项目占位图：`public/assets/hero-ux-studio.png`
- 项目主视觉：在 `src/data/portfolio.ts` 的 `projects[].image` 中替换
- 首屏视频：把 MP4/WebM 放入 `public/video/`，再设置 `profile.heroVideo`

## 页面结构

1. 全屏动态视觉首屏、固定导航、悬浮联系 CTA、轻微视差
2. 个人经历：人物视觉、实习经历、联系方式、项目数据
3. 精选项目：大尺寸项目卡片、hover 悬浮、详情路由入口
4. 个人优势：等分能力卡片、简约图标、微交互
5. 联系收尾：整屏联络渠道、社交账号、留言入口
