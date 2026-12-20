import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import "./prints.css";

const prints = [
  ["front", "Hộp đĩa CD", "CD jewel case", "Đế Xà"],
  ["poster", "Poster phim", "Film poster", "40 × 60 cm"],
  ["desktop", "Hình nền máy tính", "Desktop wallpaper", "16 ∶ 9"],
  ["banner", "Banner", "Banner", "Gióng Alpha"],
  ["pad", "Lót chuột", "Desk mat", "G10-56"],
  ["giong", "Hồ sơ nhân vật", "Character sheet", "Gióng Alpha"],
  ["dexa", "Hồ sơ nhân vật", "Character sheet", "Đế Xà"],
  ["back", "Bìa sau hộp CD", "CD back cover", "Đế Xà"],
  ["disc", "Mặt đĩa CD", "Disc label", "Đế Xà"],
  ["board", "Bảng tổng quan", "Presentation board", "Gióng Alpha"],
];
const count = prints.length;
const src = (id: string) => "/prints/" + id + ".webp";
const num = (n: number) => String(n).padStart(2, "0");

function Mockup({ id }: { id: string }) {
  return (
    <div className={"sample print-" + id}>
      {id === "front" && (
        <div className="record">
          <img loading="lazy" src={src("disc")} alt="" />
        </div>
      )}
      <div className="product">
        <img loading="lazy" src={src(id)} alt="" />
        <i />
      </div>
      {id === "pad" && <div className="mouse" />}
    </div>
  );
}

export default function Prints({ en, embedded = false }: { en: boolean; embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const wheel = useRef(0);
  const move = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const item = prints[index],
    title = item[en ? 2 : 1] + " · " + item[3];
  const next = en ? "Next item" : "Ấn phẩm tiếp theo",
    prev = en ? "Previous item" : "Ấn phẩm trước",
    expand = en ? "View artwork" : "Xem thiết kế";
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (embedded && !dialog.current?.closest("section")?.contains(document.activeElement)) return;
      if (dialog.current?.open || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(e.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [embedded]);
  function open() {
    setZoom(false);
    dialog.current?.showModal();
  }
  return (
    <section
      id="prints"
      aria-label={en ? "Project collateral" : "Cụm đồ án phụ"}
    >
      <div className="print-title">
        <div>
          <small className={embedded ? "index-label" : undefined}>
            {embedded ? "03 / Gióng Alpha" : en ? "Gióng Alpha / The Return" : "Gióng Alpha / Ngày trở về"}
          </small>
          <Heading>
            {en ? "Project collateral" : "Cụm đồ án phụ"}
            <b>.</b>
          </Heading>
        </div>
        <div className="print-arrows">
          <button aria-label={prev} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={next} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="print-strip"
        tabIndex={0}
        role="group"
        aria-label={
          en ? "Swipe right for next item" : "Vuốt sang phải để xem tiếp"
        }
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => (start.current = null)}
        onPointerUp={(e) => {
          const s = start.current;
          if (!s || s.id !== e.pointerId) return;
          start.current = null;
          const dx = e.clientX - s.x,
            dy = e.clientY - s.y;
          if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
            move(dx > 0 ? 1 : -1);
            return;
          }
          if (Math.hypot(dx, dy) > 9) return;
          const tile = document
            .elementFromPoint(e.clientX, e.clientY)
            ?.closest("[data-step]");
          if (tile) {
            const step = Number(tile.getAttribute("data-step"));
            if (step) move(step);
            else open();
          }
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.max(8, Math.abs(e.deltaY))) {
            if (e.timeStamp - wheel.current > 220) move(Math.sign(e.deltaX));
            wheel.current = e.timeStamp;
          }
        }}
      >
        {[-1, 0, 1].map((step) => {
          const id = prints[(index + step + count) % count][0];
          return (
            <div
              key={id}
              className="print-tile"
              data-step={step}
              aria-hidden="true"
            >
              <Mockup id={id} />
            </div>
          );
        })}
      </div>
      <div className="print-info">
        <div aria-live="polite">
          <strong>
            {num(index + 1)} <em>/ {count}</em>
          </strong>
          <span>{title}</span>
        </div>
        <button onClick={open}>
          <Maximize2 />
          {expand}
        </button>
      </div>
      <div className="print-steps">
        {prints.map((p, i) => (
          <button
            key={p[0]}
            aria-label={num(i + 1) + " " + p[en ? 2 : 1] + " · " + p[3]}
            aria-current={index === i}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <p>
        {en
          ? "Swipe right or use the arrows to browse"
          : "Vuốt sang phải hoặc dùng phím mũi tên để xem tiếp"}
      </p>
      <dialog
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          aria-label={en ? "Close" : "Đóng"}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img
          className={zoom ? "enlarged" : ""}
          src={src(item[0])}
          alt={title}
          onClick={() => setZoom(!zoom)}
        />
      </dialog>
    </section>
  );
}
