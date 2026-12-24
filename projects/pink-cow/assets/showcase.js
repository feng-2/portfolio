"use strict";

// 每个模块依次提供短名称、标题、介绍、界面图片、图标颜色和路径。示意图单独标明。
const modules = [
  ["提醒", "定时提醒", "工作 40 分钟，休息 5 分钟。时长、工作时段和每周提醒日都可以自己定。", ["interval", "timer"], "#ed5784", "M9 2h6M12 2v3m6 2 2-2M12 10v4l3 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0"],
  ["周格", "人生周格", "一格代表一周。输入出生日期，看看走过的时间，以及余下的周数和占比。", ["life"], "#8662da", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  ["热榜", "股票热榜", "切换平台和榜单周期，对照热股排名、成交额和涨跌幅，点开个股查看走势。", ["rank"], "#ec7943", "M3 18 10 11l4 4 7-9M14 6h7v7", "模拟行情"],
  ["隐私", "隐私媒体", "用密码保护照片和视频，按目录浏览。离开应用超时后，需重新验证密码。", ["privacy", "gallery"], "#209c87", "M12 2 3.5 5.5V11q0 7 8.5 11 8.5-4 8.5-11V5.5ZM8.5 12l2.3 2.3 4.7-5", "界面示意"],
  ["下载", "下载管理", "支持<strong style='color:#bf1649'>小红书</strong>、<strong style='color:#34294e'>抖音</strong>、<strong style='color:#ad3220'>今日头条</strong>、<strong style='color:#a34a00'>快手</strong>和 <strong style='color:#a32278'>B 站</strong>的分享链接。粘贴链接即可添加任务，查看进度、暂停或重试。", ["downloads", "add"], "#4683e9", "M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4", "示例数据"],
  ["音乐", "音乐搜索", "输入歌名或歌手，同时搜索<strong style='color:#b91d32'>网易云音乐</strong>、<strong style='color:#00704e'>QQ 音乐</strong>、<strong style='color:#1659ae'>酷狗音乐</strong>和<strong style='color:#80400a'>酷我音乐</strong>。选中歌曲后可试听或下载。", ["music"], "#c45aca", "M9 18V6l11-3v12M9 18a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0", "示例数据"],
  ["设置", "个性化设置", "选择浅色、深色或跟随系统。把常用页面设为启动页，打开应用就能直达。", ["settings"], "#727b99", "M4 7h3m6 0h7M4 17h7m6 0h3M13 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M17 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0"],
];
const get = selector => document.querySelector(selector);
const viewer = get("dialog");
let current = 0;
let photo = 0;

const buttons = modules.map(([name, title, , , color, path], index) => {
  const button = document.createElement("button");
  button.style.setProperty("--ink", color);
  button.setAttribute("aria-label", title);
  button.innerHTML = `<i><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg></i>${name}`;
  button.onclick = () => select(index);
  get(".modules").append(button);
  return button;
});

function select(index) {
  // 首尾循环，点击和键盘共用同一份选中状态。
  current = (index + modules.length) % modules.length;
  const [, title, text, images, , , note] = modules[current];
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
  get("h2").textContent = title;
  // 仅渲染本地固定文案，保留站点名称的配色。
  get("#description").innerHTML = text;
  get("#counter").textContent = `0${current + 1} / 0${modules.length}`;
  get("#expand span").textContent = note ? `放大查看 · ${note}${images.length > 1 ? " · " + images.length + " 张" : ""}` : `查看截图 · ${images.length} 张`;
  get("#screen").src = `assets/${images[0]}.png`;
  get("#screen").alt = title + (note || "截图");
}

function showPhoto(index) {
  const [, title, , images, , , note] = modules[current];
  photo = (index + images.length) % images.length;
  get("#large").src = `assets/${images[photo]}.png`;
  get("#large").alt = title + (note || "截图");
  get(".viewer span").textContent = `${title} · ${images.length > 1 ? (photo + 1) + " / " + images.length : note || "截图"}`;
  get("#back").hidden = get("#forward").hidden = images.length === 1;
}

get("#prev").onclick = () => select(current - 1);
get("#next").onclick = () => select(current + 1);
get("#expand").onclick = get(".phone").onclick = () => {
  showPhoto(0);
  viewer.showModal();
};
get("#close").onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
get("#back").onclick = () => showPhoto(photo - 1);
get("#forward").onclick = () => showPhoto(photo + 1);
document.addEventListener("keydown", event => {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
  if (!step) return;
  if (viewer.open) showPhoto(photo + step);
  else {
    select(current + step);
    if (buttons.includes(document.activeElement)) buttons[current].focus();
  }
});
select(0);
