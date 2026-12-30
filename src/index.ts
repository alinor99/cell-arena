export default {
	fetch(request: Request): Response {
		const url = new URL(request.url);
		if (url.pathname === "/api/health") {
			return Response.json({ status: "ok", app: "cell-arena" });
		}
		return new Response("Not Found", { status: 404 });
	},
} satisfies ExportedHandler;
