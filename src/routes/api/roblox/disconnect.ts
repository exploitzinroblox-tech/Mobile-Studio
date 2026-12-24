import { createFileRoute } from "@tanstack/react-router";
import { handleEnd } from "@/lib/roblox/oauth.server";

export const Route = createFileRoute("/api/roblox/disconnect")({
  server: { handlers: { POST: ({ request }) => handleEnd(request, process.env, "disconnect") } },
});
