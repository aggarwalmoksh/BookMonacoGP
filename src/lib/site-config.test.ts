import { describe, expect, it } from "vitest";
import { siteConfig } from "./site-config";

describe("site configuration", () => {
  it("identifies the independent Circuit Privé prototype", () => {
    expect(siteConfig.name).toBe("Circuit Privé");
    expect(siteConfig.disclaimer).toContain("Independent prototype");
    expect(siteConfig.description).toContain("independent concept");
  });
});
