export const dynamic="force-static";
import { base } from "./data";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api", "/admin", "/en/admin"],
    },
    sitemap: base + "/sitemap.xml",
  };
}
