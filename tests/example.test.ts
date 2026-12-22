import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readPublic = (path: string) => readFileSync(`public/${path}`, "utf8");
const readJson = (path: string) => JSON.parse(readPublic(path)) as Record<string, unknown>;

describe("static machine-readable surface", () => {
  it("publishes a coherent read-only agent manifest", () => {
    const manifest = readJson(".well-known/agent.json");

    expect(manifest.$schema).toBe("https://forge.warpgogol.com/schemas/agent-surface.schema.json");
    expect(manifest.baseUrl).toBe("https://forge.warpgogol.com");
    expect(manifest.access).toEqual({ authentication: "none", readOnly: true });
    expect(manifest.interfaces).toMatchObject({
      llms: "/llms.txt",
      openapi: "/.well-known/agent.openapi.json",
      apiCatalog: "/.well-known/api-catalog",
      agentSkills: "/.well-known/agent-skills/index.json",
    });
    expect(JSON.stringify(manifest)).not.toMatch(/"actions"\s*:/);
  });

  it("does not advertise server-backed interfaces a static host cannot provide", () => {
    const manifest = readJson(".well-known/agent.json");
    const serialized = JSON.stringify(manifest).toLowerCase();

    expect(manifest.absentInterfaces).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ interface: "MCP" }),
        expect.objectContaining({ interface: "A2A" }),
        expect.objectContaining({ interface: "actions" }),
      ]),
    );
    expect(serialized).not.toContain('"mcp":{"url"');
    expect(serialized).not.toContain('"a2a":{"url"');
    expect(serialized).not.toContain("authorization_endpoint");
  });

  it("keeps the Agent Skills digest aligned with the published skill bytes", () => {
    const index = readJson(".well-known/agent-skills/index.json") as {
      skills: Array<{ digest: { algorithm: string; value: string } }>;
    };
    const skill = readPublic(".well-known/agent-skills/use-forge/SKILL.md");
    const digest = createHash("sha256").update(skill, "utf8").digest("hex");

    expect(index.skills).toHaveLength(1);
    expect(index.skills[0]?.digest).toEqual({ algorithm: "sha256", value: digest });
  });

  it("describes only GET resources in the static OpenAPI document", () => {
    const openapi = readJson(".well-known/agent.openapi.json") as {
      openapi: string;
      paths: Record<string, Record<string, unknown>>;
    };

    expect(openapi.openapi).toBe("3.1.0");
    for (const [path, operations] of Object.entries(openapi.paths)) {
      expect(path).toMatch(/^\//);
      expect(Object.keys(operations)).toEqual(["get"]);
    }
    expect(Object.keys(openapi.paths)).toContain("/.well-known/agent.json");
  });

  it("keeps the RFC 9264 catalog anchored to real published artifacts", () => {
    const catalog = readJson(".well-known/api-catalog") as {
      linkset: Array<Record<string, unknown>>;
    };
    const root = catalog.linkset[0];
    const serialized = JSON.stringify(root);

    expect(root?.anchor).toBe("https://forge.warpgogol.com/");
    expect(serialized).toContain("/.well-known/agent.json");
    expect(serialized).toContain("/.well-known/agent.openapi.json");
    expect(serialized).toContain("/schemas/agent-surface.schema.json");
    expect(serialized).not.toContain("/api/agent/action");
  });

  it("states the static boundary plainly in llms.txt", () => {
    const llms = readPublic("llms.txt");

    expect(llms).toContain("/docs/machine-interfaces/");
    expect(llms).toContain("not a hosted HTTP service");
    expect(llms).toContain("intentionally absent");
  });
});

describe("progressive-enhancement source contract", () => {
  it("ships meaningful terminal, chat, and statistics content before JavaScript runs", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).toContain("forge flow.integrate");
    expect(index).toContain("integrated — develop is green");
    expect(index).toContain("Installing @warpgogol/forge");
    expect(index).toContain("1,500+");
    expect(index).not.toContain('data-count="1500" data-suffix="+">\n            0');
  });

  it("uses semantically valid rotating-word markup", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).not.toContain('class="swap-window swap-agents" aria-label');
    expect(index).not.toContain('class="swap-window swap-models" aria-label');
    expect(index).toContain('<span class="visually-hidden">Agents</span>');
    expect(index).toContain('<span class="visually-hidden">Models</span>');
  });

  it("uses pnpm rather than the npm CLI in user-facing commands", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).not.toContain("npm install @warpgogol/forge");
    expect(index).toContain("pnpm add -D @warpgogol/forge");
    expect(index).toContain("pnpm exec forge init");
  });

  it("keeps problem display lines wrappable until JavaScript activates fitting", () => {
    const css = readFileSync("src/styles/home.css", "utf8");
    const baseProblemLine = css.match(/\.problem-line\s*\{[^}]+\}/)?.[0] ?? "";

    expect(baseProblemLine).not.toContain("white-space: nowrap");
    expect(css).toMatch(/\.problem-pin-active \.problem-line\s*\{[^}]*white-space:\s*nowrap/);
  });

  it("links the research baseline with its historical-version boundary", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).toContain("research/integration-refusals/");
    expect(index).toContain("A green integration is not yet a verified fix.");
    expect(index).toContain("9.6.3");
    expect(index).toContain("not validation of the current");
    expect(index).toContain("{npmMajorVersion}.x line");
  });

  it("ships the versioned conceptual-history milestones as static content", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).toContain("The questions Forge learned to answer.");
    expect(index).toContain("Can project governance become portable?");
    expect(index).toContain("0.1.4–0.x");
    expect(index).toContain("Who has the authority to decide?");
    expect(index).toContain("Can the evidence itself be trusted?");
    expect(index).toContain("What proves a defect was actually remediated?");
    expect(index).toContain("evolutionMilestones.map");
    expect(index).not.toContain("dateLabel");
    expect(index).not.toContain("<time");
  });

  it("pins current npm fallbacks instead of the superseded v10 line", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).toContain('let npmVersion = "12.0.1";');
    expect(index).toContain("let npmDownloads = 19186;");
    expect(index).not.toContain('let npmVersion = "10.15.0";');
  });

  it("bails out of typing choreography before mutating the complete static DOM under reduced motion", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");

    expect(index).toMatch(/runTerminal = async \(\) => \{\s*if \(reducedMotion\)/);
    expect(index).toMatch(/playChat = async \(\) => \{\s*if \(reducedMotion\)/);
    expect(index).toMatch(/if \(reducedMotion\) \{\s*el\.textContent = target/);
  });

  it("keeps keyboard focus visible and skip navigation present", () => {
    const base = readFileSync("src/styles/base.css", "utf8");
    const layout = readFileSync("src/layouts/Base.astro", "utf8");

    expect(base).toMatch(/:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--color-spark\)/);
    expect(layout).toContain('class="skip-link"');
    expect(layout).toContain('href="#content"');
  });
});

function hexLuminance(hex: string): number {
  const channels = hex
    .replace("#", "")
    .match(/../g)!
    .map((part) => parseInt(part, 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)));
  const [red = 0, green = 0, blue = 0] = channels;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(foreground: string, background: string): number {
  const values = [hexLuminance(foreground), hexLuminance(background)].sort((a, b) => b - a);
  const [high = 0, low = 0] = values;
  return (high + 0.05) / (low + 0.05);
}

function compositeHex(foreground: string, background: string, alpha: number): string {
  const fg = foreground
    .replace("#", "")
    .match(/../g)!
    .map((part) => parseInt(part, 16));
  const bg = background
    .replace("#", "")
    .match(/../g)!
    .map((part) => parseInt(part, 16));
  const mixed = fg.map((channel, i) => Math.round(channel * alpha + (bg[i] ?? 0) * (1 - alpha)));
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function tokenColor(source: string, name: string): string {
  const match = source.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`));
  if (!match) throw new Error(`missing color token: ${name}`);
  return match[1] as string;
}

describe("accessible color source contract", () => {
  it("keeps secondary text tokens at WCAG AA contrast on product surfaces", () => {
    const tokens = readFileSync("src/styles/tokens.css", "utf8");

    for (const textToken of ["muted", "faint"]) {
      for (const surfaceToken of ["bg", "bg-raise", "bg-inset"]) {
        expect(contrastRatio(tokenColor(tokens, textToken), tokenColor(tokens, surfaceToken))).toBeGreaterThanOrEqual(
          4.5,
        );
      }
    }
  });

  it("does not dim persistent topology copy below readable opacity", () => {
    const home = readFileSync("src/styles/home.css", "utf8");

    expect(home).toMatch(/\.structure-step\s*\{[^}]*opacity:\s*0\.85/);
    expect(home).toMatch(/\.tree-note\s*\{[^}]*opacity:\s*1/);
  });

  it("keeps even the dimmed kinetic resting state at WCAG AA once opacity composites", () => {
    const tokens = readFileSync("src/styles/tokens.css", "utf8");

    // Worst-case structure surface: both ember overlays composited at full
    // strength over the base surface, then the inactive step copy composited
    // at its resting 0.85 opacity on top of it.
    const ember = tokenColor(tokens, "ember");
    const surface = compositeHex(ember, compositeHex(ember, tokenColor(tokens, "bg"), 0.055), 0.018);
    for (const textToken of ["faint", "muted", "fg-dim"]) {
      const dimmed = compositeHex(tokenColor(tokens, textToken), surface, 0.85);
      expect(contrastRatio(dimmed, surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("restores full step opacity and emphasis in the static baseline when pinning never activates", () => {
    const home = readFileSync("src/styles/home.css", "utf8");

    expect(home).toMatch(/\.structure:not\(\.structure-pin-active\) \.structure-step\s*\{[^}]*opacity:\s*1/);
  });
});

describe("syntax-highlighting contrast source contract", () => {
  it("pins a shiki theme whose documented comment token passes WCAG AA", () => {
    const config = readFileSync("astro.config.ts", "utf8");

    expect(config).toContain('theme: "github-dark-default"');
    expect(config).not.toMatch(/theme:\s*"github-dark"/);
  });

  it("audits every prose foreground of the configured shiki theme against its own background", async () => {
    const config = readFileSync("astro.config.ts", "utf8");
    const themeName = config.match(/theme:\s*"([\w-]+)"/)?.[1];
    expect(themeName).toBeTruthy();

    // Resolve the theme through astro's own dependency chain so the audited
    // palette is exactly the one the build embeds into rendered pages.
    const { createRequire } = await import("node:module");
    const { readFileSync: read } = await import("node:fs");
    const requireFromTests = createRequire(import.meta.url);
    const astroPkg = requireFromTests.resolve("astro/package.json");
    const requireFromAstro = createRequire(astroPkg);
    const shikiPkg = requireFromAstro.resolve("shiki/package.json");
    const requireFromShiki = createRequire(shikiPkg);
    const themePath = requireFromShiki.resolve(`@shikijs/themes/${themeName}`);
    const themeModule = read(themePath, "utf8");
    const blobMatch = themeModule.match(/JSON\.parse\(("(?:[^"\\]|\\.)*")\)/s);
    expect(blobMatch, `theme ${themeName} embeds a parseable palette`).toBeTruthy();
    const theme = JSON.parse(JSON.parse(blobMatch![1]!)) as {
      bg?: string;
      fg?: string;
      colors?: Record<string, string>;
      tokenColors: Array<{ scope?: string | string[]; settings?: { foreground?: string } }>;
    };
    const background = (theme.bg ?? theme.colors?.["editor.background"])?.toLowerCase();
    expect(background).toMatch(/^#[0-9a-f]{6}$/);

    // Meta scopes that never render as prose: the invisible carriage-return
    // glyph and git-meta de-emphasis scopes (ignored/untracked markup), which
    // are intentionally near-invisible in every GitHub theme variant.
    const isMetaScope = (scope: string) => /carriage-return|markup\.(ignored|untracked)/.test(scope);
    const failures: string[] = [];
    for (const entry of theme.tokenColors) {
      const foreground = entry.settings?.foreground?.toLowerCase();
      if (!foreground || !/^#[0-9a-f]{6}$/.test(foreground)) continue;
      const scopes = Array.isArray(entry.scope) ? entry.scope : [entry.scope ?? ""];
      if (scopes.length > 0 && scopes.every((scope) => isMetaScope(scope))) continue;
      const ratio = contrastRatio(foreground, background!);
      if (ratio < 4.5) failures.push(`${foreground} (${scopes.join(",")}) at ${ratio.toFixed(2)}:1`);
    }
    expect(failures, `sub-AA prose colors in ${themeName} on ${background}`).toEqual([]);
    if (theme.fg) {
      expect(contrastRatio(theme.fg.toLowerCase(), background!)).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("SEO and structured-data source contract", () => {
  it("keeps the base metadata contract explicit and crawlable", () => {
    const layout = readFileSync("src/layouts/Base.astro", "utf8");

    expect(layout).toContain('name="description"');
    expect(layout).toContain('name="robots" content="index,follow,max-image-preview:large"');
    expect(layout).toContain('rel="canonical"');
    expect(layout).toContain('property="og:image"');
    expect(layout).toContain('name="twitter:card" content="summary_large_image"');
    expect(layout).toContain('type="application/ld+json"');
  });

  it("pins homepage, docs, and research schema.org types to real page entities", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");
    const docs = readFileSync("src/pages/docs/[...id].astro", "utf8");
    const research = readFileSync("src/pages/research/[...id].astro", "utf8");

    expect(index).toContain('"@type": "WebSite"');
    expect(index).toContain('"@type": "SoftwareApplication"');
    expect(index).toContain("softwareVersion: npmVersion");
    expect(index).toContain('runtimePlatform: "Node.js 24+"');
    expect(index).not.toContain('operatingSystem: "Node.js 24+"');
    expect(index).not.toContain("codeRepository:");
    expect(docs).toContain('"@type": "TechArticle"');
    expect(research).toContain('"@type": "ScholarlyArticle"');
    expect(research).toContain('propertyID: "DOI"');
    expect(research).toContain("license: entry.data.licenseUrl");
  });

  it("keeps crawler entry points published", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    const sitemapIndex = readFileSync("src/pages/sitemap-index.xml.ts", "utf8");

    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://forge.warpgogol.com/sitemap-index.xml");
    expect(sitemapIndex).toContain("sitemap-0.xml");
  });
});

describe("research source contract", () => {
  it("keeps the scholarly artifact versioned and redirects internal artifact links to the archive note", () => {
    const paper = readFileSync("src/content/research/integration-refusals.md", "utf8");

    expect(paper).toContain('doi: "10.5281/zenodo.25458043"');
    expect(paper).toContain("## Abstract");
    expect(paper).toContain("## References");
    expect(paper).not.toContain("](appendix/");
    expect(paper).not.toContain("](data/");
    expect(paper).toContain("](#artifact)");
  });

  it("keeps the scrollable citation block keyboard-accessible and prose links underlined", () => {
    const route = readFileSync("src/pages/research/[...id].astro", "utf8");
    const docsCss = readFileSync("src/styles/docs.css", "utf8");

    expect(route).toContain('<pre tabindex="0"><code>{entry.data.bibtex}</code></pre>');
    expect(docsCss).toMatch(/\.docs-content a\s*\{[^}]*text-decoration:\s*underline/);
  });

  it("keeps prose artifact links underlined and does not attach unsupported labels to generic containers", () => {
    const index = readFileSync("src/pages/index.astro", "utf8");
    const researchCss = readFileSync("src/styles/research.css", "utf8");

    expect(researchCss).toMatch(
      /\.research-artifact-note a,\s*\.research-citation a\s*\{\s*text-decoration:\s*underline/,
    );
    expect(index).not.toContain('aria-label="Animated terminal session"');
    expect(index).not.toMatch(/class="file-tree"\s+aria-label=/);
    expect(index).not.toContain('class="research-numbers" aria-label="Study scale"');
  });

  it("keeps paper-specific evidence and citation data in entry metadata rather than the generic route", () => {
    const paper = readFileSync("src/content/research/integration-refusals.md", "utf8");
    const route = readFileSync("src/pages/research/[...id].astro", "utf8");

    expect(paper).toContain("studiedSoftware:");
    expect(paper).toContain('licenseUrl: "https://creativecommons.org/licenses/by/4.0/"');
    expect(paper).toContain('version: "9.6.3"');
    expect(paper).toContain("@misc{syrokomskyi2026integrationrefusals");
    expect(route).not.toContain("syrokomskyi2026integrationrefusals");
    expect(route).toContain("entry.data.studiedSoftware.version");
    expect(route).toContain("entry.data.bibtex");
  });
});
