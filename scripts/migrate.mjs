// One-time, mechanical HTML-to-JSX conversion. Never modifies the source site.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { parse, parseFragment } from "parse5";
import postcss from "postcss";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(process.argv[2] || "../varaprasad_website_files");
if (source === root) throw new Error("Source must be a separate directory");
const read = (file) => fs.readFile(path.join(source, file), "utf8");
async function write(file, text) {
  const dest = path.join(root, file);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, text);
}
const voids = new Set(
  "area base br col embed hr img input link meta param source track wbr".split(
    " ",
  ),
);
const bools = new Set(
  "allowfullscreen async autofocus autoplay checked controls default defer disabled formnovalidate hidden inert ismap loop multiple muted nomodule novalidate open playsinline readonly required reversed selected".split(
    " ",
  ),
);
const names = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  novalidate: "noValidate",
  allowfullscreen: "allowFullScreen",
  frameborder: "frameBorder",
  referrerpolicy: "referrerPolicy",
  fetchpriority: "fetchPriority",
  srcset: "srcSet",
  crossorigin: "crossOrigin",
  colspan: "colSpan",
  rowspan: "rowSpan",
  datetime: "dateTime",
  playsinline: "playsInline",
  "xlink:href": "xlinkHref",
  checked: "defaultChecked",
  value: "defaultValue",
};
function style(value) {
  const result = {};
  postcss.parse(`a{${value}}`).first.nodes.forEach((decl) => {
    if (decl.type !== "decl") return;
    if (decl.important)
      throw new Error("Inline !important needs manual review");
    const key = decl.prop.startsWith("--")
      ? decl.prop
      : decl.prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    result[key] = decl.value;
  });
  return result;
}
function jsx(node) {
  if (node.nodeName === "#comment") return "";
  if (node.nodeName === "#text")
    return node.value ? `{${JSON.stringify(node.value)}}` : "";
  if (!node.tagName) return (node.childNodes || []).map(jsx).join("");
  if (node.tagName === "script") return "";
  const attrs = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
  if (attrs.id === "nav-root") return "<Header />";
  if (attrs.id === "footer-root") return "<Footer />";
  const isSvg = node.namespaceURI === "http://www.w3.org/2000/svg";
  const props = node.attrs
    .map(({ name, value }) => {
      let key = names[name] || name;
      if (
        name === "value" &&
        !["input", "textarea", "select"].includes(node.tagName)
      )
        key = "value";
      if (isSvg && !name.startsWith("aria-") && !name.startsWith("data-"))
        key = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      if (name === "style") return ` style={${JSON.stringify(style(value))}}`;
      return bools.has(name)
        ? ` ${key}={true}`
        : ` ${key}={${JSON.stringify(value)}}`;
    })
    .join("");
  if (voids.has(node.tagName)) return `<${node.tagName}${props} />`;
  // CSS inside noscript must remain literal, not React's escaped text.
  if (node.tagName === "style")
    return `<style${props} dangerouslySetInnerHTML={{__html:${JSON.stringify(node.childNodes.map((n) => n.value || "").join(""))}}} />`;
  return `<${node.tagName}${props}>${(node.childNodes || []).map(jsx).join("")}</${node.tagName}>`;
}
function find(node, name) {
  if (node.tagName === name) return node;
  for (const child of node.childNodes || []) {
    const match = find(child, name);
    if (match) return match;
  }
}
for (const [file, component] of [
  ["navvp.js", "Header"],
  ["footerv.js", "Footer"],
]) {
  const sourceJs = await read(`js/${file}`);
  const template = sourceJs.match(/root\.outerHTML\s*=\s*`([\s\S]*?)`;/)?.[1];
  if (!template) throw new Error(`Template not found: ${file}`);
  const html = template.replaceAll("${base}", "/");
  if (html.includes("${")) throw new Error("Unresolved template expression");
  await write(
    `components/${component}.jsx`,
    `// Migrated from js/${file}; rendered on the server.\nexport default function ${component}() { return <>${jsx(parseFragment(html))}</>; }\n`,
  );
}
const pages = [
  "index.html",
  "about.html",
  "projects.html",
  "contact.html",
  "blog.html",
  "privacy-policy.html",
  "thank-you.html",
  "blog/post.html",
  "blog/banjara-hills-vs-jubilee-hills.html",
];
for (const file of pages) {
  const doc = parse(await read(file), { scriptingEnabled: false });
  const head = find(doc, "head"),
    body = find(doc, "body");
  const light = body.attrs.some(
    (a) => a.name === "class" && a.value.includes("page-light-header"),
  );
  const group = light ? "(light)" : "(standard)";
  const folder = `app/${group}/${file === "index.html" ? "" : file + "/"}`;
  const relative = path
    .relative(path.join(root, folder), path.join(root, "components"))
    .replaceAll("\\", "/");
  const title = find(head, "title")
    .childNodes.map((n) => n.value || "")
    .join("");
  const metadata = { title };
  for (const n of head.childNodes) {
    if (n.tagName !== "meta") continue;
    const a = Object.fromEntries(n.attrs.map((a) => [a.name, a.value]));
    if (a.name === "description") metadata.description = a.content;
    if (a.name === "robots") metadata.robots = a.content;
  }
  const extras = head.childNodes
    .filter(
      (n) =>
        n.tagName === "noscript" ||
        (n.tagName === "link" &&
          n.attrs.some(
            (a) => a.name === "rel" && ["preload", "icon"].includes(a.value),
          )),
    )
    .map(jsx)
    .join("");
  await write(
    `${folder}page.jsx`,
    `// Content, classes and DOM order preserved from ${file}.\nimport Header from '${relative}/Header';\nimport Footer from '${relative}/Footer';\nexport const metadata = ${JSON.stringify(metadata, null, 2)};\nexport default function Page() { return <>${extras}${body.childNodes.map(jsx).join("")}</>; }\n`,
  );
}
for (const dir of ["assets", "font", "css"])
  await fs.cp(path.join(source, dir), path.join(root, "public", dir), {
    recursive: true,
  });
await write("public/js/enquiry.js", await read("js/enquiry.js"));
let runtime = await read("js/scriptv.js");
runtime = runtime.replace(
  "document.addEventListener('DOMContentLoaded', () => {",
  "(() => {",
);
runtime = runtime.replace(/\}\);\s*$/, "})();\n");
runtime = runtime.replace(
  "// The header/menu/footer are injected by js/navvp.js and js/footerv.js,",
  "// The header/menu/footer are rendered by Next.js server components.\n// Initialise after hydration; the remaining interaction logic is unchanged.\n// Previously injected by js/navvp.js and js/footerv.js,",
);
await write("public/js/scriptv.js", runtime);

// Preserve credentials privately, without ever printing their values.
const config = await read("api/config.php");
const value = (key) =>
  config.match(new RegExp(`['"]${key}['"]\\s*=>\\s*['"]([^'"]*)['"]`))?.[1] ||
  "";
const env = {
  SHEETS_URL: value("sheets_url"),
  SHEETS_TOKEN: value("sheets_token"),
  LEADS_CSV_PATH: "./private/leads.csv",
  LEADS_TIMEZONE: value("timezone") || "Asia/Kolkata",
};
try {
  await fs.access(path.join(root, ".env.local"));
} catch {
  await write(
    ".env.local",
    Object.entries(env)
      .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
      .join("\n") + "\n",
  );
}
await fs.mkdir(path.join(root, "private"), { recursive: true });
await fs
  .copyFile(
    path.join(source, "api/data/leads.csv"),
    path.join(root, "private/leads.csv"),
    1,
  )
  .catch((e) => {
    if (e.code !== "EEXIST" && e.code !== "ENOENT") throw e;
  });

const vendors = {
  "bootstrap.min.css":
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  "gsap.min.js":
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
  "ScrollTrigger.min.js":
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
  "lenis.min.js": "https://unpkg.com/lenis@1.1.18/dist/lenis.min.js",
};
for (const [name, url] of Object.entries(vendors)) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Dependency download failed: ${name}`);
  await write(`public/vendor/${name}`, await response.text());
}
const hashes = {};
async function hashTree(dir, relative = "") {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const rel = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) await hashTree(path.join(dir, entry.name), rel);
    else
      hashes[rel] = createHash("sha256")
        .update(await fs.readFile(path.join(dir, entry.name)))
        .digest("hex");
  }
}
await hashTree(source);
await write("scripts/source-checksums.json", JSON.stringify(hashes, null, 2));
console.log(
  `Migrated ${pages.length} pages; original assets and private configuration preserved. Source untouched.`,
);
