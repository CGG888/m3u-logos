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

供 IPTV 播放器、频道编辑器及 M3U 工具使用的台标库：`tv/` 为电视台标，`radio/` 为广播台标，统一 **300×180 PNG**，附带公开 **JSON 索引**。

**[在线浏览台标](https://cgg888.github.io/m3u-logos/)** · [下载完整资源库](https://github.com/CGG888/m3u-logos/archive/refs/heads/main.zip) · [问题反馈](https://github.com/CGG888/m3u-logos/issues)

## 引用台标

### 路径规则

- 图片平铺在 `tv/` 或 `radio/` 目录下，不设子目录，文件名区分大小写，统一 `.png`、300×180。
- `data/logos.json` 中每条记录的 `path` 即资源路径，例如 `/tv/CCTV1.png`、`/radio/文艺之声.png`。
- 含中文、空格或特殊字符的文件名须 URL 编码，例如 `文艺之声.png` → `%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`。

### 三条直链线路

| 线路 | URL 前缀 | 示例（CCTV1） | 适用场景 |
| --- | --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` | 源站直链，内容实时，适合校验或直接取最新版本 |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png` | jsDelivr 的 Gcore CDN 加速，适合播放器与前端批量加载；`@main` 可替换为固定 commit/tag 以锁定版本 |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` | GitHub 加速代理，转发 Raw 请求，适合直连源站受限的网络环境 |

拼接公式：`<URL 前缀> + logos.json 的 path`（`path` 已含开头 `/`）。JSON 索引同样支持三条线路，如 `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/data/logos.json`。CDN 存在缓存同步延迟，代理线路可用性依赖第三方服务。

### 示例

广播台标（中文文件名，URL 编码后经 gcore.jsdelivr.net 调取）：

```text
https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/radio/%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png
```

M3U 播放列表（电视台标用 gcore.jsdelivr.net，广播台标用 gh-proxy.com）：

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV-1 综合
频道播放地址
#EXTINF:-1 tvg-logo="https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/radio/1FM.png",1FM
频道播放地址
```

程序化拼接（以 `logos.json` 为准，自动处理编码）：

```js
const BASE = "https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main";
const url = BASE + "/" + logo.path.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
```

## JSON 索引

| 文件 | 内容 |
| --- | --- |
| [logos.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/logos.json) | 台标 ID、名称、别名、分类、图片路径与来源 |
| [aliases.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/aliases.json) | 频道名称及别名到 ID 的映射 |
| [stats.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/stats.json) | 台标数量统计 |

## 贡献

通过 [Issues](https://github.com/CGG888/m3u-logos/issues) 反馈缺失、过时或错误台标，请注明频道名称、地区与文件名；新增素材请附来源说明。入库与校验流程见 [贡献指南](CONTRIBUTING.md)。

## 致谢

感谢 **cachemiao** 整理并开源原始电视与广播台标素材及配套脚本（原项目 `cachemiao/m3u-logos`）。本仓库在其基础上继续维护与分发，完整保留原作者版权署名与许可证声明。

## 相关项目

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## 授权

脚本代码采用 GNU GPL v2.0（GPL-2.0-only），版权署名 cachemiao，见 [LICENSE](LICENSE)；基于原脚本的修改同样遵循该许可证并保留原署名。台标图片权利归各频道、广播机构或其权利人所有，GPL-2.0-only 不自动适用于图片，具体使用条件见 [资源说明](RESOURCE_POLICY.md)。
