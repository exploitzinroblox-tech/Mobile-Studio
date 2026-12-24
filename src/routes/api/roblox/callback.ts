import { createFileRoute } from "@tanstack/react-router";
import { handleCallback } from "@/lib/roblox/oauth.server";

export const Route = createFileRoute("/api/roblox/callback")({
  server: { handlers: { GET: ({ request }) => handleCallback(request, process.env) } },
});
