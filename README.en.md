<p align="center">
  <img src="docs/images/logo.svg" width="96" height="96" alt="M3U Logos">
</p>

<h1 align="center">M3U Logos</h1>
<p align="center">TV &amp; Radio Channel Logo Library · 300×180 PNG · JSON indexes</p>

<p align="center">
  <a href="https://github.com/CGG888/m3u-logos"><img src="https://img.shields.io/badge/GitHub-CGG888%2Fm3u--logos-6d5dfc" alt="GitHub repository"></a>
  <a href="tv"><img src="https://img.shields.io/badge/PNG-300%C3%97180-4ecdc4" alt="PNG 300×180"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-GPL--2.0--only-orange" alt="GPL-2.0-only"></a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong></p>

> A **TV and radio channel logo library** for IPTV players, playlist editors and M3U tools. `tv/` holds TV logos, `radio/` holds radio logos, all as **300×180 PNG** with public **JSON indexes**.

<p align="center">
  <a href="https://cgg888.github.io/m3u-logos/"><strong>Browse Logos Online</strong></a>
  · <a href="https://github.com/CGG888/m3u-logos/archive/refs/heads/main.zip">Download full library</a>
  · <a href="https://github.com/CGG888/m3u-logos/issues">Report an issue</a>
</p>

---

## Three Direct-Link Routes

| Route | Access Entry (URL prefix) | Best for | Key Parameters / Fields |
| --- | --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | Origin source, always up to date; validation or latest version | Branch `main`; `path` must be URL-encoded |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | jsDelivr Gcore CDN; players and bulk frontend loading | `@main` can be replaced with a commit/tag to pin a version; CDN cache may lag |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | Acceleration proxy when direct Raw access is restricted | Proxy prefix followed by full Raw URL; availability depends on the proxy |

**Formula**: `<URL prefix> + path from logos.json` (`path` starts with `/`). All three routes serve both logos and JSON indexes.

### Same Logo via Three Routes

```text
# GitHub Raw
https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png
# gcore.jsdelivr.net
https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png
# gh-proxy.com
https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png
```

## Logo Resources and Retrieval

### Path rules

- Files are flat under `tv/` (TV) or `radio/` (radio), with no subdirectories. File names are case-sensitive and always `.png` (300×180).
- Each record in `data/logos.json` has a `path` field, e.g. `/tv/CCTV1.png` or `/radio/文艺之声.png`.
- URL-encode Chinese characters, spaces or special characters, e.g. `文艺之声.png` → `%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`; encoded radio example: `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/radio/%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`.

### Key Fields and Access Entries

| File | Key Fields / Contents | Access Entry |
| --- | --- | --- |
| `logos.json` | `id`, `name`, `aliases`, `category`, `path`, `source`, `usage`, `width`, `height`, `transparent`, `sha256` | `data/logos.json` (site: `api/v1/logos.json`) |
| `aliases.json` | Channel names and aliases mapped to logo IDs | `data/aliases.json` (site: `api/v1/aliases.json`) |
| `stats.json` | `total`, `tv`, `radio`, `built_at` | `data/stats.json` (site: `api/v1/stats.json`) |

Append any of the three prefixes above to access these files, e.g. `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/data/logos.json`.

### Display rules

- Logos are 300×180 PNG; transparent backgrounds are preferred (non-transparent assets trigger a manual check notice).
- The site loads thumbnails locally from `./<encoded path>`; card "Copy URL" and dialog "打开原图" use the currently selected route.
- The site uses "说明 / 图标" (Guide / Icons) tabs to separate the retrieval guide from the logo gallery; the gallery supports category filters, keyword search, configurable page size and page navigation.

### M3U and programmatic examples

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV-1
CHANNEL_STREAM_URL
#EXTINF:-1 tvg-logo="https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/radio/1FM.png",1FM
CHANNEL_STREAM_URL
```

```js
const BASE = "https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main";
const url = BASE + "/" + logo.path.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
```

## Contributions

Use [Issues](https://github.com/CGG888/m3u-logos/issues) to report missing, outdated or incorrect logos; include channel name, region and file name, plus source details for new assets. See the [contribution guide](CONTRIBUTING.md) (Chinese) for the workflow.

## Credits

Thanks to **cachemiao** for curating and open-sourcing the original TV/radio logo collection and scripts (original project `cachemiao/m3u-logos`). This repository continues maintenance and distribution on that basis, preserving the original author's copyright notice and license.

## Related projects

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## License

The scripts are licensed under GNU GPL v2.0 (GPL-2.0-only), copyright cachemiao. See [LICENSE](LICENSE); modifications to the original scripts remain under the same license with the original attribution preserved. Logo images belong to their respective channels, broadcasters or rights holders; GPL-2.0-only does not automatically apply to them. See the [resource policy](RESOURCE_POLICY.md) (Chinese).
