// Render the site's typography at Open Graph size. Both public paths serve the same card.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { hero, site } from "../src/data/site.ts";

const [role, focus] = hero.headline.split(", ");
const fonts = ["fraunces", "inter", "jetbrains-mono"].map((family) => {
  const file = `node_modules/@fontsource-variable/${family}/files/${family}-latin-wght-normal.woff2`;
  return `@font-face { font-family: ${family}; font-weight: 100 900;
    src: url(data:font/woff2;base64,${readFileSync(file).toString("base64")}) format("woff2"); }`;
});

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="en"><style>
    ${fonts.join("\n")}
    ${readFileSync("src/styles/tokens.css", "utf8")}
    body { margin: 0; padding: 52px 72px; height: 630px; box-sizing: border-box;
      border-top: 8px solid var(--accent); background: var(--bg); color: var(--ink);
      display: grid; grid-template-rows: auto 1fr auto; }
    header, footer { display: flex; justify-content: space-between; color: var(--muted);
      font: 500 18px jetbrains-mono; }
    header { padding-bottom: 22px; border-bottom: 1px solid var(--rule);
      text-transform: uppercase; letter-spacing: .13em; }
    header span { color: var(--accent-2); }
    main { align-self: center; }
    h1 { margin: 0; font: 560 63px/1.13 fraunces; letter-spacing: -.02em; }
    h1 span { color: var(--accent); }
    p { margin: 32px 0 0; max-width: 1040px; font: 400 26px/1.45 inter; text-wrap: pretty; }
    footer { padding-top: 22px; border-top: 1px solid var(--rule); }
  </style><body>
    <header>${hero.name}<span>Vancouver, BC</span></header>
    <main><h1>${role},<br><span>${focus}</span></h1>
      <p>${hero.intro}</p>
    </main>
    <footer>${hero.languages.join(" · ")}<span>${new URL(site.url).hostname}</span></footer>
  </body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot();
  for (const path of [site.ogImage.split("?")[0], "/social-image.png"]) {
    writeFileSync(`public${path}`, png);
  }
} finally {
  await browser.close();
}
