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

Path rule: files are flat under `/tv/<filename>.png` or `/radio/<filename>.png`; the `path` field in `data/logos.json` is the resource path (e.g. `/tv/CCTV1.png`). URL-encode filenames with Chinese characters, spaces or other special characters (e.g. `/tv/1905%E7%94%B5%E5%BD%B1%E7%BD%91.png`).

| Route | URL prefix | Example |
| --- | --- | --- |
| GitHub Raw | `https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` |
| gcore.jsdelivr.net | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main` | `https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png` |
| gh-proxy.com | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main` | `https://gh-proxy.com/https://raw.githubusercontent.com/CGG888/m3u-logos/main/tv/CCTV1.png` |

Build a URL as `<URL prefix> + path from logos.json`, or replace `tv/CCTV1.png` in the examples. For radio logos, replace `tv/` with `radio/`.

M3U example:

```m3u
#EXTINF:-1 tvg-logo="https://gcore.jsdelivr.net/gh/CGG888/m3u-logos@main/tv/CCTV1.png",CCTV1
CHANNEL_STREAM_URL
```

## JSON indexes

| File | Contents |
| --- | --- |
| [logos.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/logos.json) | Logo IDs, names, aliases, categories, image paths and sources |
| [aliases.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/aliases.json) | Channel names and aliases mapped to logo IDs |
| [stats.json](https://raw.githubusercontent.com/CGG888/m3u-logos/main/data/stats.json) | Logo counts |

## Contributions

Use [Issues](https://github.com/CGG888/m3u-logos/issues) to report missing, outdated or incorrect logos; include channel name, region and file name, plus source details for new assets. See the [contribution guide](CONTRIBUTING.md) (Chinese) for the workflow.

## Related projects

- [OmniIPTV_Engine](https://github.com/CGG888/OmniIPTV_Engine)
- [SrcBox](https://github.com/CGG888/SrcBox)

## License

The scripts are licensed under GNU GPL v2.0 (GPL-2.0-only), copyright cachemiao. See [LICENSE](LICENSE). Image usage conditions are recorded separately in the [resource policy](RESOURCE_POLICY.md) (Chinese).
