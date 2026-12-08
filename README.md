# 蜀韵 · 成都

一套以黑白水墨、宣纸留白、成都实景摄影和古乐器线描为核心视觉语言的成都文化旅游五页网站。页面不依赖第三方前端框架、在线字体或运行时图库，所有视觉资源均已本地化并可离线加载。

## 文件结构

```text
github-web/
├─ index.html                 首页：横向页头、全屏轮播、宣传视频、百字介绍
├─ food.html                  美食页：通栏导航、编辑式菜品阵列、折叠页尾
├─ sights.html                景点页：左侧固定导航、右侧景点长卷、极简页尾
├─ culture.html               文化页：居中对称导航、四艺拼贴、五器围合页尾
├─ travel.html                攻略页：极简页头、路线卡片、底部导航、展开式页尾
├─ serve.bat                  本地 HTTP 启动脚本
├─ 需求.txt                   原始需求
└─ assets/
   ├─ css/
   │  ├─ main.css             设计变量、基础排版、公共导航与滚动显影
   │  ├─ home.css             首页专属版式与轮播样式
   │  ├─ food.css             美食页专属版式
   │  ├─ sights.css           景点页专属版式
   │  ├─ culture.css          文化页专属版式
   │  └─ travel.css           攻略页专属版式
   ├─ js/
   │  ├─ main.js              defer 经典脚本入口，按 DOM 存在性初始化各模块
   │  └─ modules/
   │     ├─ navigation.js     移动菜单与滚动页头
   │     ├─ reveal.js         IntersectionObserver 滚动显影
   │     ├─ carousel.js       自动轮播、指示器、键盘与触摸控制
   │     ├─ video.js          宣传片封面与播放状态
   │     └─ ink-canvas.js     首页 Canvas 水墨粒子
   ├─ images/
   │  ├─ photos/              成都实景 WebP 图片
   │  │  └─ SOURCES.md        图片检索来源与版权说明
   │  ├─ banner-*.svg         原水墨轮播素材（保留备用）
   │  ├─ food-*.svg           原水墨美食素材（保留备用）
   │  ├─ instrument-*.svg     古琴、箫、笛、琵琶、埙
   │  ├─ culture-opera.svg    川剧脸谱
   │  ├─ sight-qingcheng.svg  青城山
   │  ├─ travel-map.svg       成都旅行路线图
   │  ├─ video-poster.svg     宣传片封面
   │  ├─ logo-qin.svg         古琴品牌徽记
   │  └─ paper-grain.svg      宣纸颗粒纹理
   └─ video/
      ├─ promo.mp4            19 秒本地宣传短片
      └─ promo.vtt            中文场景说明字幕
```

## 本地 HTTP 访问

项目已关闭原生 ES Module：页面不包含 `type="module"`、`import` 或 `export`，所有交互脚本均以经典 `defer` 脚本按顺序加载。请统一通过本地 HTTP 服务访问，不要使用 `file://` 直接打开。

Windows 下可直接双击 `serve.bat`，然后在浏览器访问：

```text
http://127.0.0.1:8000/
```

也可以在 PowerShell 中手动启动：

```powershell
cd D:\phpstudy_pro\github-web
python -m http.server 8000 --bind 127.0.0.1
```

## 设计与交互说明

- **色彩**：焦墨至淡墨九级灰阶为主，淡赭石、旧青与印章朱仅作低饱和点缀。
- **乐器**：装饰元素仅使用古琴、箫、笛、琵琶、埙五种 SVG 线描。
- **轮播**：7 秒自动切换，支持指示器、前后按钮、方向键、Home/End 与触摸滑动；悬停或聚焦时暂停，非当前帧通过 `inert` 隔离。
- **影像**：首页三帧轮播与其余内容图已替换为成都主题彩色实景 WebP；视频使用同一组实景重新生成 19 秒彩色 H.264 短片。
- **转入入口**：首屏三个轮播行动链接均已移除，页面切换统一由页头主导航承担。
- **轮播**：采用固定位置的圆点导航，桌面显示圆点与景点名，移动端仅保留圆点。
- **密度与内容**：压缩章节留白和卡片间距；首页新增“晨茶 / 午巷 / 夜江”城市切片、成都小辞典与成都四时；美食页新增一日三餐和川味五味；景点页新增观景时辰与慢看四法；文化页新增四项体验与文化时间轴；攻略页新增行囊小笺。
- **图片来源**：检索与版权说明见 `assets/images/photos/SOURCES.md`；商业部署前请向原来源确认授权。
- **布局**：导航、卡片组、按钮组、页脚与控制区以 Flex 为主；文化页四艺拼贴和五器围合因依赖二维构图，保留 Grid 作为明确的视觉例外。
- **响应式**：已在 320、375、390、768、900、1024、1366、1440、1920px 宽度下验证，无页面级横向溢出。
- **无障碍**：提供跳转链接、深浅背景可见焦点、语义化地标、移动菜单焦点陷阱与 `inert` 背景隔离、轮播状态播报、视频字幕，并响应 `prefers-reduced-motion`。
- **渐进增强**：未加载 JavaScript 时，导航与正文仍可阅读，滚动显影内容默认可见。