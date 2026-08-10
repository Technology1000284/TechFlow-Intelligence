import { createFileRoute } from "@tanstack/react-router";
import { subscribeEmail } from "~/lib/email";

/**
 * POST /api/subscribe — accepts { email } and sends the welcome email via the
 * shared subscribeEmail server function. Keeps the client-server boundary clean
 * (the landing page form could call the server fn directly; this route exists as
 * a plain REST surface for integrations and progressive enhancement).
 */
export const Route = createFileRoute("/api/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let email = "";
        try {
          const body = (await request.json().catch(() => ({}))) as {
            email?: unknown;
          };
          email = typeof body.email === "string" ? body.email : "";
        } catch {
          // fall through to the shared validator error
        }

        try {
          await subscribeEmail({ data: email });
          return Response.json({ ok: true });
        } catch (err) {
          const message =
            err instanceof Error ? err.message : "Something went wrong.";
          return Response.json({ ok: false, error: message }, { status: 400 });
        }
      },
    },
  },
});
