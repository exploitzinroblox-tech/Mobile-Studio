import { createFileRoute } from "@tanstack/react-router";
import { handleSession } from "@/lib/roblox/oauth.server";

export const Route = createFileRoute("/api/roblox/session")({
  server: { handlers: { GET: ({ request }) => handleSession(request, process.env) } },
});
