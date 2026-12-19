import { useState } from "react";

const stories: Record<string, string[]> = {
  "giong-alpha": [
    "Chiến binh cơ khí của Việt Nam",
    "Vietnam’s mechanical warrior",
    "Gióng Alpha mang theo vũ khí hiện đại và tinh thần bảo vệ chủ quyền của người dân Việt Nam.",
    "Sứ mệnh của Gióng là lật đổ ách thống trị của Đế Xà và khôi phục hòa bình cho đất nước.",
  ],
  "ngua-mecha": [
    "Chiến mã cơ khí của Việt Nam trong tương lai",
    "A mechanical steed from a future Vietnam",
    "Dưới lớp giáp kiên cố, động cơ phản lực giúp Ngựa Mech bứt tốc trên chiến trường. Sức bền và lòng trung thành của nó gợi nhớ những chiến mã trong lịch sử Việt Nam.",
    "Ngựa Mech sát cánh cùng Gióng Alpha trong cuộc chiến chống Đế Xà, bảo vệ quê hương và giành lại hòa bình.",
  ],
  "de-xa": [
    "Hoàng đế xảo quyệt",
    "The cunning emperor",
    "Ám ảnh bởi quyền lực, Đế Xà sao chép công nghệ của Gióng Alpha để tạo ra bộ giáp Empereur Serpent.",
    "Với những vũ khí có sức tàn phá khủng khiếp, hắn đã xâm lược và chinh phục Việt Nam. Giờ đây, Gióng Alpha đã trở lại và trở thành mối đe dọa lớn nhất của hắn.",
  ],
  "huyen-giao": [
    "Hộ vệ cơ khí",
    "Mechanical guardian",
    "Huyền Giao là một con rắn cơ khí được chế tạo để làm thú cưỡi cho Đế Xà. Các đốt giáp linh hoạt giúp nó lướt nhanh vào chiến trường và che chắn cho chủ nhân trước những đòn tấn công.",
    "Huyền Giao cũng là lớp phòng thủ cuối cùng của Đế Xà, sẵn sàng tiêu diệt bất cứ kẻ nào đe dọa chủ nhân.",
  ],
};
const environments: Record<string, number> = {
  "kinh-thanh": 5,
  "cau-rong": 6,
  "thanh-pho-hoang-tan": 7,
};
export function hasShowcase(id: string) {
  return Object.hasOwn(stories, id) || Object.hasOwn(environments, id);
}

function Actions({ knight, en }: { knight: boolean; en: boolean }) {
  const [active, set] = useState(0);
  const list = knight
    ? [
        [21, "Cả ba động tác", "All three"],
        [6, "Tung vó", "Rearing"],
        [4, "Tấn công 01", "Attack 01"],
        [5, "Tấn công 02", "Attack 02"],
      ]
    : [
        [28, "Cưỡi rắn", "Riding"],
        [1, "Bay 360°", "Flight 360°"],
        [0, "Biến hình", "Transformation"],
      ];
  const src = "/folio/" + list[active][0];
  const label = String(list[active][en ? 2 : 1]);
  return (
    <>
      <h3 className="ribbon">
        <small>{en ? "Special actions" : "Hành động đặc biệt"}</small>
        {knight
          ? en
            ? "Knight mode"
            : "Chế độ kỵ sĩ"
          : en
            ? "Serpent rider"
            : "Chế độ cưỡi rắn"}
      </h3>
      <div className="action-stage">
        {active === 0 ? (
          <img loading="lazy" src={src + ".gif"} alt={label} />
        ) : (
          <video
            key={src}
            src={src + ".webm"}
            poster={src + ".webp"}
            aria-label={label}
            muted
            autoPlay
            loop
            playsInline
            controls
          />
        )}
      </div>
      <div className="line filters">
        {list.map(([id, vi, eng], i) => (
          <button
            key={id}
            aria-pressed={active === i}
            className={active === i ? "active" : ""}
            onClick={() => set(i)}
          >
            {en ? eng : vi}
          </button>
        ))}
      </div>
    </>
  );
}

export function Showcase({ p, en, open, model, reel }: any) {
  const story = stories[p.id],
    scene = environments[p.id],
    name = en ? p.nameEN || p.name : p.name;
  function board(src: string, alt: string) {
    return (
      <button
        className="artboard"
        onClick={() => open(src)}
        aria-label={(en ? "Enlarge " : "Phóng to ") + alt}
      >
        <img src={src} alt={alt} />
      </button>
    );
  }
  return (
    <div className="showcase">
      {story ? (
        <>
          <div className={"turn " + p.id}>
            <div className="bio">
              <h1>{name}</h1>
              <strong>{story[en ? 1 : 0]}</strong>
              {(en ? [p.descriptionEN] : story.slice(2)).map((v, i) => (
                <p key={i}>{v}</p>
              ))}
            </div>
            <button
              className="spin"
              aria-label={
                en ? "Play or pause 360°" : "Phát hoặc dừng xoay 360°"
              }
              onClick={(event) => {
                const video = event.currentTarget.querySelector("video")!;
                if (video.paused) void video.play();
                else video.pause();
              }}
            >
              <video
                muted
                autoPlay
                loop
                playsInline
                aria-label={name + " 360°"}
                poster={p.clips[0].poster}
                src={p.video || p.clips[0].src}
              />
              <span>360°</span>
            </button>
          </div>
          <h3 className="ribbon">Moodboard</h3>
          {board(p.gallery[0], name + " · Moodboard")}
          <Actions
            en={en}
            knight={["giong-alpha", "ngua-mecha"].includes(p.id)}
          />
          {model && (
            <>
              <h3 className="ribbon">
                {en ? "Interactive model" : "Mô hình tương tác"} 360°
              </h3>
              {model}
            </>
          )}
        </>
      ) : (
        <>
          <div className={en ? "scene-copy" : "scene-copy vi"}>
            <h1>{name}</h1>
            <p>{en ? p.descriptionEN : p.description}</p>
          </div>
          {scene !== 5 && (
            <h3 className="ribbon">
              {en ? "Environments" : "Hệ thống môi trường"}
            </h3>
          )}
          {board(
            "/folio/sheet" + scene + ".webp",
            name + " · " + (en ? p.descriptionEN : p.description),
          )}
          <h3 className="ribbon">{en ? "Camera views" : "Góc quay"}</h3>
          {reel}
          {board(p.gallery[0], name + " · UV Mapping & Wireframe")}
          {model || (
            <div className="model-slot">
              <strong>360°</strong>
              {en
                ? "Interactive model coming soon"
                : "Mô hình tương tác đang được cập nhật"}
            </div>
          )}
        </>
      )}
    </div>
  );
}
