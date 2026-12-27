<p align="center">
  <img src="docs/images/logo.svg" width="96" height="96" alt="M3U Logos">
</p>

<h1 align="center">M3U Logos</h1>
<p align="center">电视与广播台标资源库 · 300×180 PNG · JSON 索引</p>

<p align="center">
  <a href="https://github.com/CGG888/m3u-logos"><img src="https://img.shields.io/badge/GitHub-CGG888%2Fm3u--logos-6d5dfc" alt="GitHub 仓库"></a>
  <a href="tv"><img src="https://img.shields.io/badge/PNG-300%C3%97180-4ecdc4" alt="PNG 300×180"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-GPL--2.0--only-orange" alt="GPL-2.0-only"></a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a></p>

> 供 IPTV 播放器、频道编辑器及 M3U 工具使用的台标库。`tv/` 为电视台标，`radio/` 为广播台标，统一 **300×180 PNG**，附带公开 **JSON 索引**。

<p align="center">
  <a href="https://cgg888.github.io/m3u-logos/"><strong>在线浏览台标</strong></a>
  · <a href="https://github.com/CGG888/m3u-logos/archive/refs/heads/main.zip">下载完整资源库</a>
  · <a href="https://github.com/CGG888/m3u-logos/issues">问题反馈</a>
</p>

---

## 三条直链线路

| 线路 | 访问入口（URL 前缀） | 使用场景 | 关键参数 / 字段 |
| --- | --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | 源站直链、实时更新；适合校验与取最新版本 | 分支 `main`；`path` 需 URL 编码 |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | jsDelivr Gcore CDN 加速；适合播放器与前端批量加载 | `@main` 可换 commit/tag 锁版本；CDN 缓存可能延迟 |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | GitHub 加速代理；适合直连源站受限的网络 | 代理前缀后接完整 Raw URL；可用性依赖代理服务 |

**拼接公式**：`<URL 前缀> + logos.json 的 path`（`path` 已含开头 `/`）。三条线路均支持图标与 JSON 索引。

### 同一图标的三种调取示例

```text
# GitHub Raw
https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png
# gcore.jsdelivr.net
https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png
# gh-proxy.com
https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png
```

## 图标资源与调取说明

### 路径规则

- 图片平铺在 `tv/`（电视）或 `radio/`（广播）目录下，不设子目录；文件名区分大小写，统一 `.png`、300×180。
- `data/logos.json` 中每条记录的 `path` 即资源路径，例如 `/tv/CCTV1.png`、`/radio/文艺之声.png`。
- 含中文、空格或特殊字符的文件名须 URL 编码，例如 `文艺之声.png` → `%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`；广播台标编码后调取示例：`https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/radio/%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`。

### 关键字段与访问入口

| 文件 | 关键字段 / 内容 | 访问入口 |
| --- | --- | --- |
| `logos.json` | `id`、`name`、`aliases`、`category`、`path`、`source`、`usage`、`width`、`height`、`transparent`、`sha256` | `data/logos.json`（站点：`api/v1/logos.json`） |
| `aliases.json` | 频道名称及别名到 ID 的映射 | `data/aliases.json`（站点：`api/v1/aliases.json`） |
| `stats.json` | `total`、`tv`、`radio`、`built_at` 数量统计 | `data/stats.json`（站点：`api/v1/stats.json`） |

三个文件均可拼接到上表任一 URL 前缀后访问，例如 `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/data/logos.json`。

### 展示规则

- 台标统一 300×180 PNG，透明背景优先（非透明素材会提示人工确认）。
- 站点缩略图从本地 `./<编码后 path>` 加载；卡片「Copy URL」与详情「打开原图」使用当前所选线路。
- 站点通过「说明 / 图标」标签切换分别展示调取说明与台标列表；列表支持按分类筛选、关键词搜索、每页数量设置与页码切换。

### M3U 与程序化示例

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV-1 综合
频道播放地址
#EXTINF:-1 tvg-logo="https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/radio/1FM.png",1FM
频道播放地址
```

```js
const BASE = "https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main";
const url = BASE + "/" + logo.path.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
```

## 贡献

通过 [Issues](https://github.com/CGG888/m3u-logos/issues) 反馈缺失、过时或错误台标，请注明频道名称、地区与文件名；新增素材请附来源说明。入库与校验流程见 [贡献指南](CONTRIBUTING.md)。

## 致谢

感谢 **cachemiao** 整理并开源原始电视与广播台标素材及配套脚本（原项目 `cachemiao/m3u-logos`）。本仓库在其基础上继续维护与分发，完整保留原作者版权署名与许可证声明。

## 相关项目

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## 授权

脚本代码采用 GNU GPL v2.0（GPL-2.0-only），版权署名 cachemiao，见 [LICENSE](LICENSE)；基于原脚本的修改同样遵循该许可证并保留原署名。台标图片权利归各频道、广播机构或其权利人所有，GPL-2.0-only 不自动适用于图片，具体使用条件见 [资源说明](RESOURCE_POLICY.md)。
