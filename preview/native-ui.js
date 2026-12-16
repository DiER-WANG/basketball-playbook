import "../miniprogram/utils/data.js";
import "../miniprogram/utils/engine.js";

// 视觉检查直接复用 WXML / WXSS，表达式仅支持当前模板使用的静态子集。
const params = new URLSearchParams(location.search);
const page = params.get("page") === "library" ? "library" : "play";
const { plays, categories, offenseCount, defenseCount } = window.CourtData;
const play = plays.find((item) => item.id === "zone-highpost");
const scope = {
  play,
  categories,
  side: "offense",
  offenseCount,
  defenseCount,
  category: "全部",
  players: page === "library" ? 0 : 5,
  numbers: page === "library" ? [0, 2, 3, 4, 5] : [2, 3, 4, 5],
  query: "",
  total: plays.length,
  favoritesOnly: false,
  favorites: ["spain"],
  mode: "half",
  defense: true,
  paths: true,
  playing: false,
  speed: 1,
  time: 0,
  stepIndex: 0,
  progress: 0,
  saved: params.get("saved") === "1",
  alternatives: plays.filter((item) => item.players === 5),
  selectedAlternative: 0,
  visible: ["zone-highpost", "spain", "slob-stack"].map((id) => {
    const item = plays.find((candidate) => candidate.id === id);
    return {
      ...item,
      saved: id === "spain",
      numberText: String(item.players).padStart(2, "0"),
    };
  }),
};
const escape = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
function value(expression, context) {
  const text = expression.trim();
  const conditional = text.match(/^(.*?)\?([^:]*):(.*)$/s);
  if (conditional)
    return value(conditional[1], context)
      ? value(conditional[2], context)
      : value(conditional[3], context);
  if (text.includes("&&"))
    return text.split("&&").every((part) => value(part, context));
  if (text.includes("===")) {
    const [left, right] = text.split("===");
    return value(left, context) === value(right, context);
  }
  if (text.startsWith("!")) return !value(text.slice(1), context);
  if (text.includes("+")) {
    const parts = text.split("+").map((part) => value(part, context));
    return parts.every((part) => typeof part === "number")
      ? parts.reduce((sum, part) => sum + part, 0)
      : parts.join("");
  }
  if (
    (text.startsWith("'") && text.endsWith("'")) ||
    (text.startsWith('"') && text.endsWith('"'))
  )
    return text.slice(1, -1);
  if (/^\d+$/.test(text)) return Number(text);
  if (text === "true" || text === "false") return text === "true";
  const path = text.replace(
    /\[(\w+)\]/g,
    (_, key) => "." + (context[key] ?? key),
  );
  return path.split(".").reduce((result, key) => result?.[key], context);
}
const interpolate = (text, context) =>
  text.replace(/{{(.*?)}}/gs, (_, expression) =>
    String(value(expression, context) ?? ""),
  );
function render(node, context, expanded = false) {
  if (node.nodeType === 3) return escape(interpolate(node.nodeValue, context));
  if (node.nodeType !== 1) return "";
  const loop = node.getAttribute("wx:for");
  if (loop && !expanded)
    return (value(loop.slice(2, -2), context) || [])
      .map((item, index) => render(node, { ...context, item, index }, true))
      .join("");
  const condition = node.getAttribute("wx:if");
  if (condition && !value(condition.slice(2, -2), context)) return "";
  const tag =
    {
      view: "div",
      text: "span",
      "scroll-view": "div",
      picker: "div",
      image: "img",
    }[node.tagName] || node.tagName;
  const attrs = [...node.attributes]
    .filter(
      (attr) =>
        !attr.name.startsWith("wx:") &&
        !attr.name.startsWith("bind") &&
        !attr.name.startsWith("catch"),
    )
    .map(
      (attr) =>
        ` ${attr.name}="${escape(tag === "img" && attr.name === "src" ? "/miniprogram" + interpolate(attr.value, context) : interpolate(attr.value, context))}"`,
    )
    .join("");
  if (tag === "input") return `<input${attrs} readonly>`;
  if (tag === "img") return `<img${attrs}>`;
  return `<${tag}${attrs}>${[...node.childNodes].map((child) => render(child, context)).join("")}</${tag}>`;
}
const prefix = "/miniprogram/";
const [appCss, pageCss, wxml] = await Promise.all([
  fetch(prefix + "app.wxss").then((response) => response.text()),
  fetch(prefix + `pages/${page}/index.wxss`).then((response) =>
    response.text(),
  ),
  fetch(prefix + `pages/${page}/index.wxml`).then((response) =>
    response.text(),
  ),
]);
document.querySelector("#native-styles").textContent = (appCss + "\n" + pageCss)
  .replace(/^page\s*{/m, "body {")
  .replace(/([> ])view(?=[\s:{>])/g, "$1div")
  .replace(/([> ])text(?=[\s:{>])/g, "$1span")
  .replace(/(-?\d+(?:\.\d+)?)rpx/g, "calc($1 * var(--phone-width) / 750)");
const template = wxml
  .replace(/\bscroll-x(?=[\s>])/g, 'scroll-x="true"')
  .replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;");
const xml = new DOMParser().parseFromString(
  `<preview xmlns:wx="urn:wechat">${template}</preview>`,
  "application/xml",
);
if (xml.querySelector("parsererror"))
  throw new Error("WXML preview parse failed");
document.querySelector("#native-preview").innerHTML = [
  ...xml.documentElement.childNodes,
]
  .map((node) => render(node, scope))
  .join("");
if (page === "play") {
  const canvas = document.querySelector("#court");
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const context = canvas.getContext("2d");
    context.scale(dpr, dpr);
    window.CourtEngine.draw(
      context,
      width,
      height,
      play,
      0,
      "half",
      true,
      true,
    );
  };
  new ResizeObserver(resize).observe(canvas);
}
