# 郁珊珊个人作品集

React + Vite 搭建的新媒体运营个人作品集基础版。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端输出的本地地址，默认是 `http://localhost:5173`。

依赖安装完成后，也可以直接双击 `start.cmd` 启动并自动打开预览。

## 内容替换

姓名、联系方式、经历、数据与项目信息集中在 `src/content.js`。

- 首页视频：`public/media/hero-motionsites.mp4`
- 视频封面：`public/images/hero-motionsites-poster.jpg`
- 人物照片：`public/images/portrait.jpg`
- 视频作品：`public/works/videos/*.mp4`
- 视频封面：`public/works/posters/*-poster.jpg`
- 平面海报：`public/works/posters/*.jpg`

8 支视频均已转为浏览器兼容的 H.264 预览版，并支持站内弹窗播放；8 组视觉设计支持大图预览，其中包含 2 张 AI 美妆产品概念海报。当前个人信息与经历仍为版式示例，后续可继续根据简历替换。

图片作品使用本地化的 CurvedCarousel 弧形轮播，支持自动流动、拖拽、惯性、方向键切换和空格暂停。
