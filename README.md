# 项目展览馆 · 个人作品集

一个纯静态的个人作品展示站。访客可以搜索项目、按分类筛选，在网格和列表之间切换。每个项目都有独立的介绍页，保留自己的设计和交互。

## 本地浏览

用浏览器直接打开根目录的 [index.html](index.html)，无需安装依赖、构建或启动服务。同步项目菜单和压缩图片时需要 Node.js。

以「小小车库」为例，两种打开方式都可以直接刷新。

- `index.html#little-garage` 在展示站内通过全屏 iframe 打开，点击悬浮按钮返回首页。
- [projects/little-garage/index.html](projects/little-garage/index.html) 独立打开项目介绍页。

## 收录项目

1. 准备一个可公开展示的静态文件夹，使用简短、稳定的目录名作为项目标识。入口文件命名为 `index.html`，在 `<title>` 中填写展示名称。图片、样式和脚本放在项目目录内，使用相对路径引用。外链在新标签页打开。
2. 将文件夹原样复制到 `projects/<项目标识>/`。如有同名目录，先确认是否要更新已有项目。
3. 在仓库根目录运行以下命令，同步首页菜单。

   ```sh
   node scripts/sync-projects.mjs
   ```

   也可以运行 `npm run sync:projects`。脚本读取 `projects/` 下的非隐藏子目录，缺少入口文件时会报错。页面标题为空时，菜单使用目录名。

**公开范围**  
部署后，目录内未在菜单中列出的文件也可能被访问。只收录经授权的展示材料，截图先脱敏。请勿复制整个开发仓库、密钥或内部文档。项目无需提供源码链接或演示地址。

## 压缩项目图片（可选）

使用 Node.js 20.9 或更高版本，在仓库根目录首次运行 `npm ci` 安装维护工具。

```sh
npm run compress:images           # 预览每张图片的压缩比例和总节省量
npm run compress:images -- --write # 将压缩结果写回原文件
```

命令递归处理 `projects/` 下的 PNG、JPEG 和 WebP 静态图片，保留路径、格式和显示尺寸。采用有损压缩，单张至少节省 20% 才写回。请先保留原图，写回后重点检查截图小字和渐变背景。

## 维护首页

[同步脚本](scripts/sync-projects.mjs) 只更新根目录 `index.html` 中的 `nav#gallery`，保留现有顺序，新项目按目录名排序后追加到末尾。

- 新增、删除、重命名项目目录或修改页面标题后，重新同步菜单。删除或改名时，也要检查对应的卡片配置和旧链接。
- 调整展示顺序时，直接移动 `nav#gallery` 中的链接。
- 自定义项目卡片时，在 [assets/catalog.js](assets/catalog.js) 的 `catalog` 对象中以目录名为键添加配置。仅修改卡片配置时，刷新页面即可。

```js
'pink-cow': {
  name: '粉红牛牛',
  category: '应用',
  description: '随身计时、查看股票行情，管理照片和音乐。',
  cover: 'assets/cow.png',
  background: 'rose',
  width: '49%',
  returnStyle: 'blush'
}
```

`name` 可覆盖首页卡片标题。`cover` 相对于项目目录，上例对应 `projects/pink-cow/assets/cow.png`。省略配置时，卡片使用菜单标题、默认分类「其他」和编号封面。

## 接入后检查

在桌面和手机尺寸下分别检查以下项目。

- 首页卡片、搜索和分类筛选正常，点击后打开对应项目。
- 浏览器前进、后退、刷新直达和悬浮按钮返回首页均正常。
- 独立打开和嵌入展示时，图片、样式、脚本、外链和交互均正常。
- 返回按钮未遮挡重要内容。宽屏下按钮位于左侧居中位置（44 × 168 px），宽度不超过 1100 px 时位于顶部居中位置（168 × 44 px）。项目自带吸顶导航时，可在卡片配置中设置 `separateHeader: true`，为窄屏按钮单独留一行。

需要在其他项目中制作介绍页时，可使用 [AGENTS.md](AGENTS.md) 中的任务提示词和交付规范。

## 发布到 GitHub Pages

推送到 `main` 后，[发布工作流](https://github.com/feng-2/portfolio/actions/workflows/pages.yml) 会同步菜单并发布到[项目展览馆](https://feng-2.github.io/portfolio/)。菜单同步只影响发布副本，不会回写仓库。无需更新 `gh-pages` 分支。

- `projects/` 中已提交的文件全部发布，保留目录结构，包括隐藏文件和未在菜单中列出的文件。提交前请确认所有内容均可公开。
- 站点根目录只发布 `index.html` 和根级 `assets/` 中允许的样式、脚本、图片、字体和音视频。根级资源新增格式时，请更新工作流中的允许列表。

需要重新发布时，在工作流页面点击 **Run workflow**，选择 `main`。
