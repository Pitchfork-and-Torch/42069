import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import appCss from "../styles.css?url";

const THEME_COLOR = "#0a0a0b";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "42069  -  Official Registry of the Dual Sacred Number",
      },
      {
        name: "description",
        content:
          "The authoritative public registry for 42069. Nice. Blaze. Documented.",
      },
      { name: "theme-color", content: THEME_COLOR },
      { property: "og:title", content: "42069 Registry" },
      {
        property: "og:description",
        content: "Official headquarters of the dual sacred number.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://42069.grok.me/" },
      {
        property: "og:image",
        content: "https://42069.grok.me/assets/elon-blaze.jpg",
      },
      {
        property: "og:image:alt",
        content: "A familiar face emerges from the haze",
      },
      { property: "og:image:width", content: "1024" },
      { property: "og:image:height", content: "1024" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "42069 Registry" },
      {
        name: "twitter:description",
        content: "Official headquarters of the dual sacred number.",
      },
      {
        name: "twitter:image",
        content: "https://42069.grok.me/assets/elon-blaze.jpg",
      },
      {
        name: "twitter:image:alt",
        content: "A familiar face emerges from the haze",
      },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "canonical", href: "https://42069.grok.me/" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg antialiased">
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
