"use client";
import Prints from "./prints";
import { Software, ContactIcon } from "./profile";
import { Showcase, hasShowcase } from "./showcase";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  ArrowDown,
  MessageCircle,
  Menu,
  X,
  Plus,
  Globe,
  Share2,
} from "lucide-react";
import { motion } from "motion/react";
const Viewer = dynamic(() => import("./viewer"), {
  ssr: false,
  loading: () => (
    <img className="poster" src="/giong.webp" alt="Gióng cưỡi ngựa" />
  ),
});
function Reel({ p, en }: any) {
  const [index, select] = useState(0);
  const clip = p.clips[index];
  return (
    <div className="reel">
      <video
        key={clip.src}
        controls
        autoPlay
        muted
        loop
        playsInline
        poster={clip.poster}
        src={index === 0 ? p.video || clip.src : clip.src}
        aria-label={en ? clip.labelEN : clip.label}
      />
      <div className="takes">
        {p.clips.map((c: any, i: number) => (
          <button
            key={c.src}
            aria-pressed={index === i}
            onClick={(event) => {
              select(i);
              const player = event.currentTarget.closest(".reel");
              if (player && player.getBoundingClientRect().top < 74)
                player.scrollIntoView({ block: "start" });
            }}
          >
            <img loading="lazy" src={c.poster} alt="" />
            <span>{en ? c.labelEN : c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
function Lazy({ children }: any) {
  let r = useRef<any>(null),
    [show, S] = useState(false);
  useEffect(() => {
    let o = new IntersectionObserver(([a]) => S(a.isIntersecting), {
      rootMargin: "200px",
    });
    o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={r} style={{ minHeight: 400 }}>
      {show && children}
    </div>
  );
}
export default function Studio({ d, url, p, en }: any) {
  let [menu, U] = useState(false),
    [filter, L] = useState(""),
    [photo, H] = useState(""),
    [zoom, Z] = useState(false),
    [model, M] = useState(0),
    [slide, S] = useState(50),
    [tab, switchTab] = useState("");
  const show = p && hasShowcase(p.id);
  const category = (k: string) =>
    en
      ? ({ "Nhân vật": "Characters", "Công trình": "Architecture" } as any)[
          k
        ] || k
      : k;
  let t = (v: string, e: string) => (en ? e : v),
    f = (a: any, k: string) => (en && a[k + "EN"]) || a[k],
    a = d.profile[0],
    root = en ? "/en" : "",
    home = root + "/",
    projects = root + "/projects",
    models = d.projects.filter((x: any) => x.model),
    m = models[model],
    zalo = "https://zalo.me/" + a.Zalo,
    contact = [
      ["Email", "mailto:" + a.Email, a.Email],
      ["Behance", a.Behance, a.Behance.replace(/^https?:\/\//, "")],
      ["Facebook", a.Facebook, "Facebook"],
      ["Zalo", zalo, "Zalo · " + a.Zalo],
    ],
    nav = [
      home,
      projects,
      home + "#viewer",
      url === "/" ? "#prints" : root + "/cum-do-an-phu/",
      home + "#about",
      home + "#contact",
    ],
    names = t(
      "Trang chủ|Dự án|Mô hình 3D|Cụm đồ án phụ|Giới thiệu|Liên hệ",
      "Home|Projects|3D viewer|Collateral|About|Contact",
    ).split("|");
  useEffect(() => {
    function esc(e: any) {
      if (e.key === "Escape") {
        H("");
        U(false);
      }
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  function message(cls = "primary") {
    return (
      <a className={cls} href={zalo} target="_blank" rel="noopener noreferrer">
        {t("Gửi tin nhắn", "Send message")} <ArrowUpRight />
      </a>
    );
  }
  function gallery(list: any[]) {
    const places = list.filter((x) => x.category === "Công trình");
    if (places.length === 3 && list.length > 3)
      return (
        <>
          {gallery(list.filter((x) => x.category !== "Công trình"))}
          {gallery(places)}
        </>
      );
    return (
      <div className={places.length === 3 ? "gallery three-places" : "gallery"}>
        {list.map((x) => (
          <a
            className={
              "card " + (x.category === "Nhân vật" ? "figure" : "place")
            }
            key={x.id}
            href={projects + "/" + x.id + "/"}
            onMouseEnter={(e) =>
              e.currentTarget
                .querySelector("video")
                ?.play()
                .catch(() => {})
            }
            onMouseLeave={(e) =>
              e.currentTarget.querySelector("video")?.pause()
            }
          >
            <div>
              <img
                loading="lazy"
                src={x.thumbnail || x.image || "/4.webp"}
                alt={f(x, "name")}
              />
              {x.video && (
                <video muted loop playsInline preload="none" src={x.hoverVideo || x.video} />
              )}
              {x.sample && <small>{t("Mẫu", "Demo")}</small>}
            </div>
            <h3>
              {f(x, "name")}
              <ArrowUpRight />
            </h3>
            <p>
              {category(x.category)}{" "}
              {x.clips?.length ? " / 0" + x.clips.length + " VIDEO" : x.year}
            </p>
          </a>
        ))}
        {!list.length && <p>{t("Chưa có dự án.", "No projects yet.")}</p>}
      </div>
    );
  }
  let logo = (
    <a className="logo" href={home}>
      <img src={a.logo || "/logo.png"} alt="" />
      T-Gra
    </a>
  );
  return (
    <>
      <header>
        {logo}
        <nav className={menu ? "show" : ""}>
          {nav.map((x, i) => (
            <a
              className={i === (url === "/" ? 0 : url === "/cum-do-an-phu" ? 3 : 1) ? "active" : ""}
              key={x}
              href={x}
              onClick={() => U(false)}
            >
              {names[i]}
            </a>
          ))}
        </nav>
        <a className="lang" href={(en ? "" : "/en") + url + (url === "/" ? "" : "/")}>
          <Globe />
          {en ? "EN" : "VI"} <span>/ {en ? "VI" : "EN"}</span>
        </a>
        {message()}
        <button className="menu" aria-label="Menu" onClick={() => U(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        {url === "/cum-do-an-phu" ? <Prints en={en}/> : url === "/" ? (
          <>
            <section
              className="hero"
              id={m ? undefined : "viewer"}
              style={
                a.banner
                  ? {
                      backgroundImage:
                        "linear-gradient(90deg,#080808,transparent),url(" +
                        a.banner +
                        ")",
                    }
                  : {}
              }
            >
              <motion.div
                className="intro"
                initial={{ y: 12 }}
                animate={{ y: 0 }}
              >
                <small className="availability">
                  <i />
                  Nguyễn Phú Toàn
                </small>
                <h1>
                  T-GRA<span>3D Artist</span>
                </h1>
                <p>
                  {t(
                    "Kiến tạo thế giới, thổi hồn nhân vật.",
                    "Character design, architecture and 3D worlds for games.",
                  )}
                </p>
                <div className="line">
                  <a className="primary" href="#work">
                    {t("Khám phá dự án", "Explore projects")}
                    <ArrowDown />
                  </a>
                  {message("outline")}
                </div>
              </motion.div>
              <div className="art">
                <div className="dial" aria-hidden="true">
                  <div />
                </div>
                <Viewer
                  hero
                  en={en}
                  src={a.model || "/giong.glb"}
                  image={a.banner || "/giong.webp"}
                />
              </div>
              <a className="model-link" href={projects + "/giong-alpha/"}>
                Gióng Alpha <ArrowUpRight />
              </a>
              <a className="scroll" href="#work">
                <ArrowDown />
                {t("Cuộn xuống", "Scroll down")}
              </a>
            </section>
            <section id="work">
              <small className="index-label">01 / Gióng Alpha</small>
              <div className="heading">
                <h2>
                  {t("Dự án", "Projects")}
                  <b>.</b>
                </h2>
                <a href={projects + "/"}>
                  {t("Tất cả dự án", "All projects")}
                  <ArrowUpRight />
                </a>
              </div>
              <div className="filters line">
                {["", ...d.categories.map((x: any) => x.name)].map((k) => (
                  <button
                    key={k}
                    className={tab === k ? "active" : ""}
                    aria-pressed={tab === k}
                    onClick={() => switchTab(k)}
                  >
                    {category(k) || t("Tất cả", "All")}
                  </button>
                ))}
              </div>
              {gallery(
                d.projects.filter((x: any) =>
                  tab ? x.category === tab : x.featured,
                ),
              )}
            </section>
            {m && (
              <section id="viewer" data-project={m.id}>
                <small className="index-label">02 / Interactive</small>
                <h2>
                  {names[2]}
                  <b>.</b>
                </h2>
                <div className="line filters" role="group" aria-label={names[2]}>
                  {models.map((v: any, i: number) => (
                    <button
                      key={i}
                      className={i === model ? "active" : ""}
                      aria-pressed={i === model}
                      onClick={() => M(i)}
                    >
                      {f(v, "name")} {v.sample && t("· Mẫu", "· Demo")}
                    </button>
                  ))}
                </div>
                <Lazy>
                  <Viewer
                    key={model}
                    en={en}
                    src={m?.model || "orbit"}
                    image={m?.image || "/4.webp"}
                  />
                </Lazy>
                <p>{m && f(m, "description")}</p>
              </section>
            )}
            <Prints en={en} embedded />
            <section id="about" className="split">
              <img
                loading="lazy"
                src={a.avatar || "/3.webp"}
                alt="Nguyễn Phú Toàn"
              />
              <div>
                <h2>
                  Nguyễn Phú Toàn<b>.</b>
                </h2>
                {[
                  "bio",
                  "story",
                  "skills",
                  "experience",
                  "achievements",
                  "clients",
                ].map(
                  (k) =>
                    f(a, k) && (
                      <div key={k}>
                        {k === "skills" && <h3>{t("Kỹ năng", "Skills")}</h3>}
                        <p>{f(a, k)}</p>
                      </div>
                    ),
                )}
                {a.cv && (
                  <a className="outline" href={a.cv}>
                    CV / PDF ↓
                  </a>
                )}
              </div>
              <Software title={t("Phần mềm", "Software")} names={a.software} />
            </section>
            {d.reviews.length > 0 && (
              <section>
                {d.reviews.map((v: any, i: number) => (
                  <blockquote key={i}>
                    {f(v, "description")} — {v.name}
                  </blockquote>
                ))}
              </section>
            )}
          </>
        ) : p ? (
          <section className={show ? "project-detail" : ""} data-project={p.id}>
            <a href={projects + "/"}>← {names[1]}</a>
            {show ? (
              <Showcase
                p={p}
                en={en}
                model={
                  p.model && (
                    <Lazy>
                      <Viewer en={en} src={p.model} image={p.image} />
                    </Lazy>
                  )
                }
                reel={<Reel p={p} en={en} />}
                open={(src: string) => {
                  H(src);
                  Z(true);
                }}
              />
            ) : (
              <>
                <h2>
                  {f(p, "name")}
                  <b>.</b>
                </h2>
                <p>
                  {category(p.category)} {p.year}{" "}
                  {p.sample && t("· Dự án minh họa", "· Sample project")}
                </p>
                <p>{f(p, "description")}</p>
              </>
            )}
            <p>
              {f(p, "process")} {p.software} {f(p, "duration")}
            </p>
            <div className="line">
              {message()}
              <button
                className="outline"
                onClick={async () => {
                  if (navigator.share)
                    await navigator
                      .share({ url: location.href })
                      .catch(() => {});
                  else {
                    await navigator.clipboard.writeText(location.href);
                    alert(t("Đã sao chép", "Copied"));
                  }
                }}
              >
                <Share2 />
                {t("Chia sẻ", "Share")}
              </button>
            </div>
            {!show && p.clips?.length > 0 && <Reel p={p} en={en} />}
            {show && p.category === "Nhân vật" && (
              <details>
                <summary>{t("Thêm chuyển động", "More motion")}</summary>
                <Reel p={p} en={en} />
              </details>
            )}
            {[
              p.clips?.length ? null : p.image,
              ...(p.gallery || []).slice(show ? 1 : 0),
              p.wire,
              p.clay,
              p.final,
            ]
              .filter(Boolean)
              .map((src, i) => (
                <button
                  className="photo"
                  key={i}
                  onClick={() => {
                    H(src);
                    Z(false);
                  }}
                >
                  <img src={src} alt={p.name + " " + i} />
                </button>
              ))}
            {p.video && !p.clips?.length && <video controls src={p.video} />}
            {p.model && !show && (
              <Lazy>
                <Viewer en={en} src={p.model} image={p.image} />
              </Lazy>
            )}
            {(p.clay || p.wire) && (
              <>
                <div className="compare">
                  <img src={p.final || p.image} alt="Final" />
                  <img
                    style={{ clipPath: "inset(0 " + (100 - slide) + "% 0 0)" }}
                    src={p.clay || p.wire}
                    alt="Before"
                  />
                </div>
                <input
                  type="range"
                  aria-label="Before / After"
                  value={slide}
                  onChange={(e) => S(+e.target.value)}
                />
              </>
            )}
            <h2>{t("Dự án liên quan", "Related work")}</h2>
            {gallery(
              d.projects
                .filter((x: any) => x.id !== p.id)
                .sort(
                  (x: any, y: any) =>
                    +(y.category === p.category) - +(x.category === p.category),
                )
                .slice(0, 2),
            )}
          </section>
        ) : (
          <section>
            <h2>
              {names[1]}
              <b>.</b>
            </h2>
            <div className="line filters">
              {["", ...d.categories.map((x: any) => x.name)].map((k) => (
                <button
                  key={k}
                  className={filter === k ? "active" : ""}
                  onClick={() => L(k)}
                >
                  {category(k) || t("Tất cả", "All")}
                </button>
              ))}
            </div>
            {gallery(
              d.projects.filter((x: any) => !filter || x.category === filter),
            )}
          </section>
        )}
      </main>
      <footer id="contact">
        <h2>{t("Bạn có ý tưởng mới?", "Have a project in mind?")}</h2>
        <div className="line contact-links">
          {contact.map(([name, href, label]) => (
            <a key={name} href={href} target={name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer">
              <ContactIcon name={name} />
              <span>{label}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="heading">© T-Gra 3D Artist</div>
      </footer>
      {photo && (
        <div className="veil zoom">
          <button aria-label={t("Đóng", "Close")} onClick={() => H("")}>
            <X />
          </button>
          <img
            style={{
              width: zoom ? "max(150%, 1200px)" : "auto",
              maxWidth: zoom ? "none" : "100%",
              maxHeight: zoom ? "none" : "96vh",
            }}
            onClick={() => Z(!zoom)}
            src={photo}
            alt={p.name}
          />
        </div>
      )}
    </>
  );
}
