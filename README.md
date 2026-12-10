# LiquidHome · 暮雨修改版演示站

基于 [XiGuaOhh/LiquidHome](https://github.com/XiGuaOhh/LiquidHome) 修改的 Liquid Glass 个人主页演示站，**纯静态**，没有任何后端。

- 在线演示：<https://muyunyaaaa.github.io>
- 上游项目：<https://github.com/XiGuaOhh/LiquidHome>
- 协议：MIT（见 [LICENSE](LICENSE)）

## 这是什么

演示站由真实站点构建而来，但：

- 所有 `admin/*.php` 请求都由 `demo-mock.js` 在浏览器里拦截，返回演示数据
- 后台的增删改只写浏览器 `localStorage`，刷新仍在，点后台「重置演示数据」还原
- 不携带任何 API Key、数据库或真实用户数据

## 本地运行

```bash
node serve.mjs
# 打开 http://127.0.0.1:4173/index.html
```

Windows 也可以双击 `start-sandbox.bat`。

后台入口：`/admin/dashboard.html`（无需登录）。

## 目录

```
├─ index.html / posts.html / photowall.html ...   前台页面
├─ admin/dashboard.html                            后台演示页（mock）
├─ demo-mock.js                                    拦截 API 的 mock 层
├─ demo-data/*.json                                演示种子数据
├─ assets/ js/ style/                              前端资源
└─ serve.mjs / start-sandbox.bat                   本地静态服务器
```

## 修改说明（相对上游）

- 首页固定天气卡片（佛山市示例）
- 相册「查看前确认」与未确认封面毛玻璃
- 播放器音量滑条
- 后台「AI 翻译」分类（演示站不接 Key，显示未接入）
- 标签页标题 / 分享标题可后台自定义
- 顶部公告、关于我、联系我、在别处找到我 均已本地化

## 许可

上游代码版权归 XiGua_Ohh，MIT License；本仓库的修改部分同样以 MIT 发布。
