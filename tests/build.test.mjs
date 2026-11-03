// Checks the CSS that `npm run build` writes to site/assets/app.css.
// `npm test` runs the build first, so these tests always see fresh output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const css = readFileSync(new URL("../site/assets/app.css", import.meta.url), "utf8");
const siteDir = new URL("../site/", import.meta.url);
const pages = readdirSync(siteDir).filter((f) => f.endsWith(".html"));

// Turn a class name into the selector Tailwind writes: "md:p-4" -> ".md\:p-4"
const selector = (cls) => "." + cls.replace(/[:/[\]=@'.()&>~+*,%#!]/g, (c) => "\\" + c);
const has = (cls) => css.includes(selector(cls));

test("every page links the compiled stylesheet", () => {
  assert.ok(pages.length >= 3, "expected index, layout and states pages");
  for (const page of pages) {
    const html = readFileSync(new URL(page, siteDir), "utf8");
    assert.match(html, /<link rel="stylesheet" href="assets\/app\.css" \/>/, page);
  }
});

test("stage 1: utilities used in the HTML are generated", () => {
  for (const cls of ["flex", "p-6", "rounded-lg", "text-sm/relaxed", "size-12", "max-w-sm"]) {
    assert.ok(has(cls), `missing ${cls}`);
  }
});

test("stage 1: classes nobody uses are not generated", () => {
  for (const cls of ["bg-red-900", "skew-y-12", "columns-7"]) {
    assert.ok(!has(cls), `${cls} should not be in the bundle`);
  }
});

test("stage 1: README and tests are not scanned, thanks to source(none)", () => {
  // README.md mentions these classes; the pages do not.
  for (const cls of ["bg-slate-950/75", "backdrop-blur-xl", "animate-ping"]) {
    assert.ok(!has(cls), `${cls} leaked in from a file outside site/`);
  }
});

test("stage 1: @theme tokens become variables and utilities", () => {
  assert.match(css, /--color-brand-600:\s*oklch\(/);
  assert.ok(has("bg-brand-600"));
  assert.match(css, /\.bg-brand-600\{background-color:var\(--color-brand-600\)\}/);
});

test("stage 1: the custom @utility is emitted, with its dark override", () => {
  assert.match(css, /\.surface\{background-color:var\(--color-white\)/);
  assert.match(css, /prefers-color-scheme:dark\)\{\.surface\{/);
});

test("stage 2: breakpoint variants sit inside min-width media queries", () => {
  const md = css.indexOf("@media (min-width:48rem)");
  assert.ok(md >= 0, "no md media query");
  assert.ok(css.indexOf(selector("md:grid-cols-3"), md) > md);
  assert.ok(has("sm:grid-cols-2") && has("xl:grid-cols-4"));
});

test("stage 2: arbitrary values and subgrid compile", () => {
  assert.match(css, /\.lg\\:grid-cols-\\\[16rem_1fr\\\]\{grid-template-columns:16rem 1fr\}/);
  assert.match(css, /\.grid-rows-subgrid\{grid-template-rows:subgrid\}/);
});

test("stage 2: opacity modifiers use color-mix", () => {
  assert.ok(has("bg-status-warn/10"));
  assert.match(css, /color-mix\(in oklab,\s*var\(--color-status-warn\) 10%,\s*transparent\)/);
});

test("stage 3: hover variants are wrapped in @media (hover: hover)", () => {
  const idx = css.indexOf(selector("hover:bg-brand-700"));
  assert.ok(idx > 0);
  const before = css.lastIndexOf("@media (hover:hover)", idx);
  assert.ok(before >= 0 && before > css.lastIndexOf("}}", idx), "hover rule is not inside the hover media query");
});

test("stage 3: group, peer and has variants compile to relational selectors", () => {
  assert.ok(css.includes(selector("group-hover:translate-x-1") + ":is(:where(.group):hover *)"));
  assert.ok(css.includes(selector("peer-checked:bg-brand-600") + ":is(:where(.peer):checked~*)"));
  assert.ok(css.includes(selector("has-checked:bg-brand-50") + ":has(:checked)"));
});

test("stage 3: aria and data attribute variants compile", () => {
  assert.ok(css.includes(selector("group-aria-expanded:rotate-180") + ":is(:where(.group)[aria-expanded=true] *)"));
  assert.ok(css.includes(selector("data-[state=closed]:hidden") + "[data-state=closed]"));
});

test("stage 3: container query variants use @container", () => {
  assert.match(css, /\.\\@container\{container-type:inline-size\}/);
  const cq = css.indexOf("@container (min-width:28rem)");
  assert.ok(cq >= 0 && css.indexOf(selector("@md:flex-row"), cq) > cq);
});

test("stage 3: @source inline() generates classes that never appear in a page", () => {
  for (const page of pages) {
    const html = readFileSync(new URL(page, siteDir), "utf8");
    assert.ok(!html.includes("text-status-ok"), `${page} should not mention text-status-ok`);
  }
  assert.ok(has("text-status-ok") && has("text-status-warn"));
});
