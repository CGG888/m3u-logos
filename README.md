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

路径规则：图标平铺存放于 `/tv/<文件名>.png` 或 `/radio/<文件名>.png`；`data/logos.json` 的 `path` 字段即资源路径（如 `/tv/CCTV1.png`）。含中文、空格等字符的文件名需 URL 编码，如 `/tv/1905%E7%94%B5%E5%BD%B1%E7%BD%91.png`。

| 线路 | URL 前缀 | 示例 |
| --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png` |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` |

拼接方式：`<URL 前缀> + logos.json 的 path`，或直接替换示例中的 `tv/CCTV1.png`；广播台标把 `tv/` 改为 `radio/`。

M3U 示例：

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV1
频道播放地址
```

## JSON 索引

| 文件 | 内容 |
| --- | --- |
| [logos.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/logos.json) | 台标 ID、名称、别名、分类、图片路径与来源 |
| [aliases.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/aliases.json) | 频道名称及别名到 ID 的映射 |
| [stats.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/stats.json) | 台标数量统计 |

## 贡献

通过 [Issues](https://github.com/CGG888/m3u-logos/issues) 反馈缺失、过时或错误台标，请注明频道名称、地区与文件名；新增素材请附来源说明。入库与校验流程见 [贡献指南](CONTRIBUTING.md)。

## 相关项目

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## 授权

脚本代码采用 GNU GPL v2.0（GPL-2.0-only），版权署名 cachemiao，见 [LICENSE](LICENSE)。台标图片的使用条件见 [资源说明](RESOURCE_POLICY.md)。
