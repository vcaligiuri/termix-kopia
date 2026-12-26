import { describe, expect, it } from "vitest";
import { renderWithApp } from "@termix-ssh/plugin-sdk/testing";
import type { PluginManifest } from "@termix-ssh/plugin-sdk/manifest";
import * as plugin from "../../src/frontend/index";
import manifest from "../../manifest.json";
import locales from "../../locales/en.json";

describe("kopia activate", () => {
  it("registers its tab", async () => {
    const app = await renderWithApp(plugin, {
      manifest: manifest as unknown as PluginManifest,
      locales,
    });
    expect(app.registered.tabs()).toEqual(["kopia"]);
    await app.deactivate();
  });
});
