import { describe, expect, it } from "vitest";

// Vitest skeleton — unit-testable logic belongs in src/ modules, not .astro files.
// For browser-level end-to-end tests, Playwright is the opt-in addition:
// install @playwright/test and wire a separate playwright.config.ts — it is
// deliberately NOT part of this scaffold's default surface.
describe("scaffold sanity", () => {
  it("the test runner is wired", () => {
    expect(true).toBe(true);
  });
});
