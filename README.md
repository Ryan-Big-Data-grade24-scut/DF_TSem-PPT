# PPT 制作工程

> 答辩用 PPT，内容 + 生成脚本 + 规划文档全在这里。

---

## 目录结构

```
PPT/
├── build/                          # PPT 生成工程
│   ├── content.js                  # ← 文本内容（改文字改这里）
│   ├── build-ppt.js                # ← 生成脚本（改布局改这里）
│   ├── package.json
│   └── node_modules/
├── NEFT_Defense.pptx               # 生成的 PPT 文件
├── README.md                       # ← 本文件
└── plan/                           # 答辩规划文档
    ├── outline/                    # 大纲
    │   ├── STRATEGY.md
    │   └── OUTLINE.md
    └── guide/                      # 各层详解
        ├── 01-world-model.md
        ├── 02-decision-engine.md
        ├── 03-simulation-engine.md
        ├── 04-visualization.md
        ├── 05-presentation-science.md
        ├── 06-comparative-defense.md
        └── TOP_DOWN_ARCHITECTURE.md
```

---

## 怎么用

### 改文字内容

编辑 `build/content.js`，里面所有 PPT 文本都在这个文件里。改完运行：

```bash
cd build
node build-ppt.js
```

生成的文件在 `PPT/` 根目录下。

### 改布局/样式

编辑 `build/build-ppt.js`。这个文件基于 PptxGenJS 库，API 参考：

- [PptxGenJS 文档](https://github.com/gitbrent/PptxGenJS)
- 图标库：[react-icons/fa](https://react-icons.github.io/react-icons/)（Font Awesome）

### 新增/删除幻灯片

在 `build-ppt.js` 里按现有格式加或删 `pres.addSlide()` 的代码块。

---

## 技术栈

| 工具 | 用途 |
|------|------|
| [PptxGenJS](https://github.com/gitbrent/PptxGenJS) | JS 生成 PPTX 文件 |
| [react-icons](https://react-icons.github.io/react-icons/) | SVG 图标库（Font Awesome 集） |
| [sharp](https://sharp.pixelplumbing.com/) | 图标 SVG → PNG 转换 |

---

## 依赖安装

如果 `build/node_modules/` 丢失或要在新机器上用：

```bash
cd build
npm install
```

之后就能 `node build-ppt.js` 了。
