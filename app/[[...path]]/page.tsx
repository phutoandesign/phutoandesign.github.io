import { initial, base, published } from "../data";
import Studio from "../studio";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return [
    [],
    ["projects"],
    ["cum-do-an-phu"],
    ...initial.projects.map((p: any) => ["projects", p.id]),
  ].flatMap((path) => [{ path }, { path: ["en", ...path] }]);
}
async function get(params: any) {
  let { path = [] } = await params,
    en = path[0] === "en",
    url = "/" + path.slice(+en).join("/"),
    d = published(initial),
    p = d.projects.find((a: any) => url === "/projects/" + a.id);
  if (!p && !["/", "/projects", "/cum-do-an-phu"].includes(url)) notFound();
  return { url, d, p, en };
}
export async function generateMetadata({ params }: any) {
  let { url, d, p, en } = await get(params),
    a = d.profile[0],
    t = (o: any, k: string) => (en && o[k + "EN"]) || o[k],
    title = url === "/cum-do-an-phu" ? (en ? "Project collateral" : "Cụm đồ án phụ") + " | Gióng Alpha · T-Gra" : p
      ? t(p, "name") + " | T-Gra"
      : (url === "/projects" ? (en ? "Projects | " : "Dự án | ") : "") +
        t(a, "title"),
    description = url === "/cum-do-an-phu" ? (en ? "Gióng Alpha print and digital collection, including CD packaging, poster and character sheets." : "Bộ ấn phẩm Gióng Alpha gồm thiết kế đĩa CD, poster, banner, lót chuột và hồ sơ nhân vật.") : t(p || a, "description"),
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
      images: [new URL(url === "/cum-do-an-phu" ? "/prints/front.webp" : p?.image || a.banner || "/giong.webp", base).href],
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
