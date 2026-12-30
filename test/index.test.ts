import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("responds to /api/health", async () => {
	const response = await exports.default.fetch("https://example.com/api/health");
	expect(response.status).toBe(200);
	expect(await response.json()).toEqual({ status: "ok", app: "cell-arena" });
});
