import { createFileRoute } from "@tanstack/react-router";

/**
 * Mount this app's auth handler at `/api/auth/*` (sign-in, session, callback).
 * The handler import stays inside the request so the browser bundle does not
 * load the server auth module.
 */
async function handle({ request }: { request: Request }): Promise<Response> {
  const { auth } = await import("@/lib/auth/server");
  return auth.handler(request);
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: handle,
      POST: handle,
    },
  },
});
