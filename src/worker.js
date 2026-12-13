import { handleContact } from "./server/contacto";
import { buildSitemap } from "./server/sitemap";

// Static pages come from out/; only these two routes need code.
const worker = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contacto") return handleContact(request, env);
    if (pathname === "/sitemap.xml") {
      return new Response(buildSitemap(), {
        headers: { "Content-Type": "text/xml", "Cache-Control": "public, max-age=3600" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
