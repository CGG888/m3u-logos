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

A **TV and radio channel logo library** for IPTV players, playlist editors and M3U tools. Logos live in `tv/` and `radio/` as **300×180 PNG** files, with public **JSON indexes**.

**[Browse Logos Online](https://cgg888.github.io/m3u-logos/)** · [Download full library](https://github.com/CGG888/m3u-logos/archive/refs/heads/main.zip) · [Report an issue](https://github.com/CGG888/m3u-logos/issues)

## Use a logo URL

### Path rules

- Files are flat under `tv/` or `radio/`, with no subdirectories. File names are case-sensitive and always `.png` (300×180).
- Each record in `data/logos.json` has a `path` field, e.g. `/tv/CCTV1.png` or `/radio/文艺之声.png`.
- URL-encode filenames containing Chinese characters, spaces or special characters, e.g. `文艺之声.png` → `%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png`.

### Three URL routes

| Route | URL prefix | Example (CCTV1) | Best for |
| --- | --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` | Origin source, always up to date; good for validation |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png` | jsDelivr Gcore CDN for players and bulk frontend loading; replace `@main` with a commit/tag to pin a version |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` | Acceleration proxy when direct Raw access is restricted |

Build a URL as `<URL prefix> + path from logos.json` (`path` starts with `/`). JSON indexes work on all three routes too, e.g. `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/data/logos.json`. CDN caches may lag behind updates, and proxy availability depends on the third-party service.

### Examples

Radio logo with a Chinese filename, encoded and served via gcore.jsdelivr.net:

```text
https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/radio/%E6%96%87%E8%89%BA%E4%B9%8B%E5%A3%B0.png
```

M3U playlist (TV via gcore.jsdelivr.net, radio via gh-proxy.com):

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV-1
CHANNEL_STREAM_URL
#EXTINF:-1 tvg-logo="https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/radio/1FM.png",1FM
CHANNEL_STREAM_URL
```

Programmatic URL construction:

```js
const BASE = "https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main";
const url = BASE + "/" + logo.path.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
```

## JSON indexes

| File | Contents |
| --- | --- |
| [logos.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/logos.json) | Logo IDs, names, aliases, categories, image paths and sources |
| [aliases.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/aliases.json) | Channel names and aliases mapped to logo IDs |
| [stats.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/stats.json) | Logo counts |

## Contributions

Use [Issues](https://github.com/CGG888/m3u-logos/issues) to report missing, outdated or incorrect logos; include channel name, region and file name, plus source details for new assets. See the [contribution guide](CONTRIBUTING.md) (Chinese) for the workflow.

## Credits

Thanks to **cachemiao** for curating and open-sourcing the original TV/radio logo collection and scripts (original project `cachemiao/m3u-logos`). This repository continues maintenance and distribution on that basis, preserving the original author's copyright notice and license.

## Related projects

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## License

The scripts are licensed under GNU GPL v2.0 (GPL-2.0-only), copyright cachemiao. See [LICENSE](LICENSE); modifications to the original scripts remain under the same license with the original attribution preserved. Logo images belong to their respective channels, broadcasters or rights holders; GPL-2.0-only does not automatically apply to them. See the [resource policy](RESOURCE_POLICY.md) (Chinese).
