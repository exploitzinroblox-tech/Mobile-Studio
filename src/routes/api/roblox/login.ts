import { createFileRoute } from "@tanstack/react-router";
import { handleLogin } from "@/lib/roblox/oauth.server";

export const Route = createFileRoute("/api/roblox/login")({
  server: { handlers: { GET: ({ request }) => handleLogin(request, process.env) } },
});
