// 入口样式可选 race、blush、keyframe、trail、lantern、pixel，省略时根据目录名稳定分配。
// 可选展示资料，以 projects 下的文件夹名为键。cover 相对于项目目录，背景可选 blue、rose、violet、landscape。
const catalog = {
  'little-garage': {
    returnStyle: 'race',
    category: '游戏', description: '跟着语音认零件，亲手拼出一辆能跑的小汽车。',
    cover: 'assets/hero.webp', background: 'blue', width: '69%'
  },
  'pink-cow': {
    returnStyle: 'blush',
    name: '粉红牛牛', category: '应用', description: '随身计时、查看股票行情，管理照片和音乐。',
    cover: 'assets/cow.png', background: 'rose', width: '49%'
  },
  'spine-resource-preview': {
    returnStyle: 'keyframe',
    // 项目自带吸顶导航，窄屏为返回入口单独留一行。
    separateHeader: true,
    name: 'Spine Resource Preview', category: '开发工具', description: '在浏览器或 VS Code 中预览本地 Spine 动画。',
    cover: 'assets/preview-en-ClWnmdKV.jpg', background: 'violet', width: '83%', screenshot: true
  },
  'wild-haven': {
    returnStyle: 'trail',
    category: '游戏', description: '独自穿越林地，沿河采集物资，在入夜前点燃营火。',
    cover: 'assets/sky0.webp', background: 'landscape', width: '100%'
  },
  'seeking-the-light': {
    returnStyle: 'lantern',
    category: '游戏', description: '收集宝石补充灯能，用灯闪击退影兽，穿越六章洞窟。',
    cover: 'assets/chapter1.jpg', background: 'landscape', width: '100%'
  }
}
