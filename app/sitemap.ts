import { initial, base, published } from "./data";
export const dynamic = "force-static";
export default async function sitemap() {
  return [
    "",
    "/projects",
    "/cum-do-an-phu",
    ...published(initial).projects.map((p: any) => "/projects/" + p.id),
  ].flatMap((path) => ["", "/en"].map((l) => ({ url: base + l + path + "/" })));
}
