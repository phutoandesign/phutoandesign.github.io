import { initial, base, published } from "../data";
import Studio from "../studio";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return [
    [],
    ["projects"],
    ...initial.projects.map((p: any) => ["projects", p.id]),
  ].flatMap((path) => [{ path }, { path: ["en", ...path] }]);
}
async function get(params: any) {
  let { path = [] } = await params,
    en = path[0] === "en",
    url = "/" + path.slice(+en).join("/"),
    d = published(initial),
    p = d.projects.find((a: any) => url === "/projects/" + a.id);
  if (!p && !["/", "/projects"].includes(url)) notFound();
  return { url, d, p, en };
}
export async function generateMetadata({ params }: any) {
  let { url, d, p, en } = await get(params),
    a = d.profile[0],
    t = (o: any, k: string) => (en && o[k + "EN"]) || o[k],
    title = p
      ? t(p, "name") + " | T-Gra"
      : (url === "/projects" ? (en ? "Projects | " : "Dự án | ") : "") +
        t(a, "title"),
    description = t(p || a, "description"),
    vi = base + url + (url === "/" ? "" : "/"),
    eng = base + "/en" + (url === "/" ? "" : url) + "/",
    canonical = en ? eng : vi;
  return {
    title,
    description,
    robots: url === "/admin" ? "noindex,nofollow" : undefined,
    verification: { google: process.env.GOOGLE_VERIFICATION },
    alternates: { canonical, languages: { vi, en: eng } },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [new URL(p?.image || a.banner || "/giong.webp", base).href],
    },
  };
}
export default async function Page({ params }: any) {
  let data = await get(params);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": data.p ? "CreativeWork" : "WebSite",
            name: data.p?.name || "T-Gra 3D Artist",
            alternateName: !data.p && data.url === "/" ? "phutoandesign" : undefined,
            author: {"@type":"Person",name:"Nguyễn Phú Toàn",alternateName:"phutoandesign",url:base+"/"},
            url: base + (data.en ? "/en" : "") + data.url + (data.url === "/" ? "" : "/"),
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <Studio {...data} />
    </>
  );
}
