const REPO = "CGG888/m3u-logos";
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/`;
const SOURCES = {
  raw: { label: "GitHub Raw", base: RAW_BASE },
  jsdelivr: { label: "gcore.jsdelivr.net", base: `https://gcore.jsdelivr.net/gh/${REPO}@main/` },
  proxy: { label: "gh-proxy.com", base: `https://gh-proxy.com/${RAW_BASE}` },
};
const PAGE_SIZES = [24, 36, 48, 72, 96];
const DEFAULT_PAGE_SIZE = 48;
const number = new Intl.NumberFormat("zh-CN");
const filenameOrder = new Intl.Collator("zh-CN-u-co-pinyin", { numeric: true, sensitivity: "base" });
const startsWithHan = /^\p{Script=Han}/u;

const search = document.querySelector("#search");
const grid = document.querySelector("#grid");
const results = document.querySelector("#results");
const message = document.querySelector("#message");
const pagination = document.querySelector("#pagination");
const prevPage = document.querySelector("#prev-page");
const nextPage = document.querySelector("#next-page");
const pageList = document.querySelector("#page-list");
const pageStatus = document.querySelector("#page-status");
const pageSize = document.querySelector("#page-size");
const tabs = document.querySelector(".tabs");
const panelGuide = document.querySelector("#panel-guide");
const panelIcons = document.querySelector("#panel-icons");
const tabIconsCount = document.querySelector("#tab-icons-count");
const template = document.querySelector("#card");
const categories = document.querySelector(".categories");
const sources = document.querySelector(".sources");
const detail = document.querySelector("#detail");
const detailRoute = document.querySelector("#detail-route");
const detailCopy = document.querySelector("#detail-copy");
const manual = document.querySelector("#manual");
const manualUrl = document.querySelector("#manual-url");
const copyStatus = document.querySelector("#copy-status");
const copyTimers = new WeakMap();

let entries = [];
let allByFilename = [];
let matches = [];
let category = "all";
let source = "raw";
let detailEntry = null;
let perPage = DEFAULT_PAGE_SIZE;
let page = 1;
let searchTimer;
let loaded = false;
let composing = false;

function normalize(value) {
  return value.normalize("NFKC").trim().toLowerCase().replaceAll("ß", "ss").replaceAll("ς", "σ");
}

function compact(value) {
  return value.replace(/[\p{P}\p{Z}\s]/gu, "");
}

function prepare(logo) {
  const segments = logo.path.replace(/^\/+/, "").split("/");
  const encoded = segments.map(encodeURIComponent).join("/");
  // Keep Han characters readable in copied URLs while escaping spaces and punctuation.
  const readable = segments.map(segment => segment.replace(/[^\p{Script=Han}]+/gu, encodeURIComponent)).join("/");
  const file = segments.at(-1);
  const terms = [logo.name, file, logo.category, ...logo.aliases].map(normalize);
  const urls = {};
  const links = {};
  for (const [id, item] of Object.entries(SOURCES)) {
    urls[id] = item.base + readable;
    links[id] = item.base + encoded;
  }
  return { logo, file, terms, compactTerms: terms.map(compact), local: "./" + encoded, urls, links };
}

function compareFilenames(a, b) {
  return Number(startsWithHan.test(a.file)) - Number(startsWithHan.test(b.file)) ||
    filenameOrder.compare(a.file, b.file);
}

function setImage(container, entry) {
  const image = container.querySelector("img");
  const placeholder = container.querySelector(".unavailable");
  image.hidden = false;
  placeholder.hidden = true;
  image.onerror = () => {
    image.hidden = true;
    placeholder.hidden = false;
  };
  image.src = entry.local;
}

async function copyUrl(url, button) {
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    manualUrl.value = url;
    if (!manual.open) manual.showModal();
    manualUrl.focus();
    manualUrl.select();
    manualUrl.setSelectionRange(0, url.length);
    return;
  }
  if (!button.isConnected || (button === detailCopy && detailCopy.dataset.url !== url)) return;
  clearTimeout(copyTimers.get(button));
  button.textContent = "Copied!";
  copyStatus.textContent = "已复制图片直链";
  copyTimers.set(button, setTimeout(() => {
    button.textContent = "Copy URL";
    copyStatus.textContent = "";
  }, 1800));
}

function detailField(field, value) {
  const element = document.querySelector("#detail-" + field);
  element.textContent = value;
  element.hidden = element.previousElementSibling.hidden = !value;
}

function updateDetailUrl() {
  if (!detailEntry) return;
  const url = detailEntry.urls[source];
  detail.querySelector("#detail-url").value = url;
  detail.querySelector("#original").href = detailEntry.links[source];
  detailCopy.dataset.url = url;
  clearTimeout(copyTimers.get(detailCopy));
  detailCopy.textContent = "Copy URL";
}

function showDetails(entry) {
  const { logo, file, local } = entry;
  detailEntry = entry;
  setImage(detail.querySelector(".detail-image"), entry);
  detail.querySelector("#detail-title").textContent = logo.name;
  detailField("category", logo.category === "tv" ? "TV · 电视" : "Radio · 广播");
  detailField("file", file);
  detailField("size", logo.width + " × " + logo.height);
  detailField("source", logo.source);
  detailField("usage", logo.usage);
  detailRoute.value = source;

  const download = detail.querySelector("#download");
  download.href = local;
  download.download = file;
  updateDetailUrl();
  detail.showModal();
}

function makeCard(entry) {
  const card = template.content.firstElementChild.cloneNode(true);
  const preview = card.querySelector(".preview");
  preview.href = entry.links[source];
  preview.setAttribute("aria-label", "打开原图（新标签页） · " + entry.logo.name);
  setImage(preview, entry);
  const name = card.querySelector(".name");
  name.textContent = entry.logo.name;
  name.title = entry.logo.name;
  name.addEventListener("click", () => showDetails(entry));
  const copy = card.querySelector(".copy");
  copy.setAttribute("aria-label", "Copy URL · " + entry.logo.name);
  copy.addEventListener("click", () => copyUrl(entry.urls[source], copy));
  return card;
}

function pageNumbers(current, total) {
  const shown = new Set([1, total]);
  for (let i = current - 1; i <= current + 1; i++) {
    if (i >= 1 && i <= total) shown.add(i);
  }
  const sorted = [...shown].sort((a, b) => a - b);
  const items = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) items.push("…");
    items.push(sorted[i]);
  }
  return items;
}

function renderPagination() {
  const totalPages = Math.max(1, Math.ceil(matches.length / perPage));
  page = Math.min(Math.max(1, page), totalPages);
  const start = (page - 1) * perPage;
  const end = Math.min(start + perPage, matches.length);
  results.textContent = number.format(matches.length) + " 个台标";
  pageStatus.textContent = matches.length
    ? `第 ${number.format(page)} / ${number.format(totalPages)} 页 · 显示 ${number.format(start + 1)}–${number.format(end)} 个`
    : "暂无匹配台标";
  pagination.hidden = matches.length === 0;
  pageStatus.hidden = matches.length === 0;
  if (!matches.length) return;

  prevPage.disabled = page <= 1;
  nextPage.disabled = page >= totalPages;
  prevPage.setAttribute("aria-disabled", String(prevPage.disabled));
  nextPage.setAttribute("aria-disabled", String(nextPage.disabled));

  const fragment = document.createDocumentFragment();
  for (const item of pageNumbers(page, totalPages)) {
    const li = document.createElement("li");
    if (item === "…") {
      li.className = "page-ellipsis";
      li.textContent = "…";
    } else {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "action page-btn";
      button.textContent = number.format(item);
      button.dataset.page = String(item);
      button.setAttribute("aria-label", `第 ${item} 页`);
      if (item === page) button.setAttribute("aria-current", "page");
      li.append(button);
    }
    fragment.append(li);
  }
  pageList.replaceChildren(fragment);
}

function renderPage(scroll = false) {
  const start = (page - 1) * perPage;
  grid.replaceChildren(...matches.slice(start, start + perPage).map(makeCard));
  message.textContent = "没有匹配的台标，请试试其他关键词或切换分类。";
  message.hidden = matches.length > 0;
  renderPagination();
  if (scroll && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(".gallery").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function goToPage(next) {
  const totalPages = Math.max(1, Math.ceil(matches.length / perPage));
  const target = Math.min(Math.max(1, next), totalPages);
  if (target === page) return;
  page = target;
  renderPage(true);
}

function readPageSize() {
  const value = Number(pageSize.value);
  return PAGE_SIZES.includes(value) ? value : DEFAULT_PAGE_SIZE;
}

function savePageSize() {
  try {
    localStorage.setItem("m3u-logos-page-size", String(perPage));
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

function filter() {
  clearTimeout(searchTimer);
  if (!loaded) return;
  page = 1;
  const tokens = normalize(search.value).split(/\s+/).filter(Boolean).map(value => [value, compact(value)]);
  const catalog = category === "all" ? allByFilename : entries;
  matches = catalog.filter(entry =>
    (category === "all" || category === entry.logo.category) &&
    tokens.every(([value, joined]) => entry.terms.some(term => term.includes(value)) ||
      (joined && entry.compactTerms.some(term => term.includes(joined))))
  );
  renderPage();
}

function selectSource(value) {
  if (!(value in SOURCES)) return;
  source = value;
  for (const button of sources.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.source === value));
  }
  detailRoute.value = value;
  updateDetailUrl();
  if (loaded) filter();
}

function updateCounts() {
  const total = entries.length;
  const tv = entries.filter(entry => entry.logo.category === "tv").length;
  const radio = total - tv;
  document.querySelector("#total-total").textContent = number.format(total);
  document.querySelector("#tv-total").textContent = number.format(tv);
  document.querySelector("#radio-total").textContent = number.format(radio);
  tabIconsCount.textContent = number.format(total);
}

function selectTab(name, updateHash = true) {
  const target = name === "icons" ? "icons" : "guide";
  for (const button of tabs.querySelectorAll('button[role="tab"]')) {
    const active = button.dataset.tab === target;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  }
  panelGuide.hidden = target !== "guide";
  panelIcons.hidden = target !== "icons";
  if (updateHash) history.replaceState(null, "", "#" + target);
}

function queueSearch() {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(filter, 140);
}

try {
  const saved = Number(localStorage.getItem("m3u-logos-page-size"));
  if (PAGE_SIZES.includes(saved)) pageSize.value = String(saved);
} catch {
  // Ignore unavailable storage.
}
perPage = readPageSize();
selectTab(location.hash === "#icons" ? "icons" : "guide", false);

tabs.addEventListener("click", event => {
  const button = event.target.closest('button[role="tab"]');
  if (button) selectTab(button.dataset.tab);
});
tabs.addEventListener("keydown", event => {
  const buttons = [...tabs.querySelectorAll('button[role="tab"]')];
  const current = buttons.findIndex(button => button.getAttribute("aria-selected") === "true");
  let next = current;
  if (event.key === "ArrowRight") next = (current + 1) % buttons.length;
  else if (event.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = buttons.length - 1;
  else return;
  event.preventDefault();
  selectTab(buttons[next].dataset.tab);
  buttons[next].focus();
});
window.addEventListener("hashchange", () => selectTab(location.hash === "#icons" ? "icons" : "guide", false));

search.addEventListener("compositionstart", () => {
  composing = true;
  clearTimeout(searchTimer);
});
search.addEventListener("compositionend", () => {
  composing = false;
  queueSearch();
});
search.addEventListener("input", () => {
  if (!composing) queueSearch();
});
categories.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button || category === button.dataset.category) return;
  category = button.dataset.category;
  for (const item of categories.querySelectorAll("button")) {
    item.setAttribute("aria-pressed", String(item === button));
  }
  filter();
});
sources.addEventListener("click", event => {
  const button = event.target.closest("button[data-source]");
  if (button) selectSource(button.dataset.source);
});
detailRoute.addEventListener("change", () => selectSource(detailRoute.value));
pageSize.addEventListener("change", () => {
  perPage = readPageSize();
  savePageSize();
  page = 1;
  renderPage();
});
prevPage.addEventListener("click", () => goToPage(page - 1));
nextPage.addEventListener("click", () => goToPage(page + 1));
pageList.addEventListener("click", event => {
  const button = event.target.closest("button[data-page]");
  if (button) goToPage(Number(button.dataset.page));
});

detailCopy.addEventListener("click", () => copyUrl(detailCopy.dataset.url, detailCopy));
detail.querySelector("#detail-url").addEventListener("focus", event => event.target.select());

async function loadCatalog() {
  try {
    const response = await fetch("./api/v1/logos.json");
    if (!response.ok) throw new Error("Catalog request failed: " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.logos)) throw new Error("Invalid catalog");
    entries = data.logos.map(prepare);
    allByFilename = [...entries].sort(compareFilenames);
    const tv = entries.filter(entry => entry.logo.category === "tv").length;
    updateCounts();
    loaded = true;
    filter();
  } catch (error) {
    console.error(error);
    results.textContent = "加载失败";
    message.textContent = "暂时无法加载台标，请刷新页面重试。";
    message.hidden = false;
  }
}

loadCatalog();
