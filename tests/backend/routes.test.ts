import http from "node:http";
import type { AddressInfo } from "node:net";
import express from "express";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { registerRoutes } from "../../src/backend/routes.js";

const settings: Record<string, unknown> = {
  kopiaRepo1Url: "http://192.168.1.5:51515",
  kopiaRepo1Pass: "s3cret-value",
  kopiaRepo1ReadOnly: true,
};
const fetchMock = vi.fn(async () => {
  throw new Error("offline");
});
let server: http.Server;
let base: string;

beforeAll(async () => {
  const router = express.Router();
  const ctx = {
    settings: { get: async (key: string) => settings[key] },
    fetch: fetchMock,
    log: { warn: () => {} },
    rbac: {
      require:
        (name: string) =>
        (_req: unknown, res: express.Response, next: () => void) =>
          name !== "download"
            ? next()
            : res.status(403).json({ error: "denied" }),
    },
  };
  registerRoutes(router, ctx as never);
  server = http.createServer(express().use(express.json(), router));
  await new Promise<void>((done) => server.listen(0, done));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(() => {
  server.close();
});

describe("kopia routes", () => {
  it("never sends passwords to the browser", async () => {
    const text = await (await fetch(`${base}/repos`)).text();
    expect(text).not.toContain("s3cret-value");
  });

  it("refuses changes to a read-only repository", async () => {
    const res = await fetch(`${base}/mounts?repo=1`, { method: "POST" });
    expect(res.status).toBe(403);
  });

  it("needs the download permission to read files", async () => {
    const res = await fetch(`${base}/objects/abc/download?repo=1`);
    expect(res.status).toBe(403);
  });

  it("allows only the configured private host", async () => {
    await fetch(`${base}/status?repo=1`);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://192.168.1.5:51515/",
      expect.objectContaining({ allowPrivateHosts: ["192.168.1.5"] }),
    );
  });
});
