export const cats = ["Nhân vật", "Công trình"];
const track = (n: number, label: string, labelEN: string) => ({
  n,
  label,
  labelEN,
  src: "/folio/" + n + (n < 9 || n >= 21 ? ".webm" : ".mp4"),
  poster: "/folio/" + n + ".webp",
});
function project(
  id: string,
  name: string,
  nameEN: string,
  cover: number,
  description: string,
  descriptionEN: string,
  clips: ReturnType<typeof track>[],
  gallery: string[],
  model = "",
  hoverClip?: number,
) {
  return {
    id,
    name,
    nameEN,
    category: cats[+(cover >= 9)],
    thumbnail: cover >= 9 ? "/folio/" + id + ".webp" : undefined,
    image: "/folio/cover" + cover + ".webp",
    video: clips[0].src,
    hoverVideo: clips.find((clip) => clip.n === hoverClip)?.src,
    featured: true,
    description,
    descriptionEN,
    clips,
    gallery: gallery.map((url) => "/folio/" + url),
    model,
  };
}
function angles(ns: number[]) {
  return ns.map((n, i) =>
    track(n, "Góc quay 0" + (i + 1), "Camera 0" + (i + 1)),
  );
}
export const initial: any = {
  profile: [
    {
      title: "T-Gra 3D Artist | Nguyễn Phú Toàn (phutoandesign)",
      titleEN: "T-Gra 3D Artist | Nguyễn Phú Toàn (phutoandesign)",
      description:
        "Portfolio 3D của Nguyễn Phú Toàn (phutoandesign) tại T-Gra 3D Artist. Xoay mô hình Gióng Alpha, Đế Xà và Cầu Rồng 360°, xem hoạt ảnh và quá trình thiết kế.",
      descriptionEN:
        "Explore interactive 3D characters, architecture and animation by Nguyễn Phú Toàn (phutoandesign), the artist behind T-Gra.",

      bio: "Mình là Nguyễn Phú Toàn (phutoandesign), sinh viên ngành Thiết kế Đồ họa tại Đại học Duy Tân. Mình yêu thích thiết kế nhân vật 3D, xây dựng thế giới và kể chuyện bằng hình ảnh. Mình mong muốn được học hỏi và đóng góp nhiều hơn cho lĩnh vực game 3D.",
      bioEN:
        "I’m Nguyễn Phú Toàn (phutoandesign), a Graphic Design student at Duy Tan University. I love creating 3D characters, building worlds and telling stories through images. I want to keep learning and contribute to the world of 3D games.",
      skills:
        "Modeling · Sculpting · Texturing · Rigging · Game engine · VFX · Lighting · Render",
      software:
        "Substance 3D Painter · Marmoset Toolbag · Unity · ZBrush · Blender · Maya · RizomUV · Unreal Engine",

      Zalo: "0822702356",
      Facebook: "https://www.facebook.com/high.du.7",
      Email: "phutoandesign@gmail.com",
      Behance: "https://behance.net/toannguyenphu",
      avatar: "/toan.webp",

      logo: "/logo.png",
    },
  ],
  categories: cats.map((name) => ({ name })),
  projects: [
    project(
      "giong-alpha",
      "Gióng Alpha",
      "Gióng Alpha",
      3,
      "Tạo hình Gióng trong bộ giáp cơ khí và chuyển động đi bộ ở góc nhìn 360°.",
      "A 360° study of Gióng’s mechanical armor and walk cycle.",
      [
        track(3, "Tạo hình 360°", "Turntable"),
        track(29, "Bước đi", "Walk"),
        track(21, "Ba tư thế", "Three poses"),
      ],
      ["sheet1.webp"],
      "/giong-alpha.glb",
    ),
    project(
      "de-xa",
      "Đế Xà",
      "Đế Xà",
      2,
      "Từ bước đi đến biến hình, hiệu ứng đỏ bao quanh nhân vật trong từng pha chuyển động.",
      "A walk cycle and transformation with red effects surrounding the character.",
      [
        track(2, "Bước đi 360°", "Walk 360°"),
        track(0, "Biến hình 360°", "Transformation"),
        track(27, "Chuyển động", "Motion"),
        track(26, "Hiệu ứng", "Effects"),
      ],
      ["sheet3.webp"],
      "/de-xa.glb",
    ),
    project(
      "ngua-mecha",
      "Ngựa Mech",
      "Mecha Horse",
      7,
      "Chu kỳ chạy và các khớp chuyển động của chiến mã cơ khí.",
      "The mechanical horse’s running cycle and articulated joints.",
      [track(7, "Chạy 360°", "Run 360°"), track(30, "Chuyển động", "Motion")],
      ["sheet2.webp"],
      "/ngua-mecha.glb",
    ),
    project(
      "huyen-giao",
      "Huyền Giao",
      "Huyền Giao",
      8,
      "Chuyển động bay của Huyền Giao khi độc lập và khi đồng hành cùng Đế Xà.",
      "Flight studies of Huyền Giao alone and with Đế Xà.",
      [
        track(8, "Bay 360°", "Flight 360°"),
        track(1, "Đế Xà cưỡi rắn", "Mounted flight"),
        track(31, "Bay", "Flight"),
        track(28, "Phối hợp", "Riding"),
      ],
      ["sheet4.webp"],
      "/huyen-giao.glb",
    ),
    project(
      "kinh-thanh",
      "Kinh thành Đế Xà",
      "Đế Xà Citadel",
      17,
      "Toàn cảnh kinh thành giữa núi đá và mặt nước, từ cổng chính đến các lớp sân trong.",
      "A lakeside citadel framed by mountains, from the gate to the inner courtyards.",
      angles([20, 17, 18, 19]),
      ["sheet8.webp"],
      "/kinh-thanh.glb",
    ),
    project(
      "cau-rong",
      "Cầu Rồng",
      "Dragon Bridge",
      11,
      "Hình rồng uốn dọc theo nhịp cầu, nối hai bờ giữa thung lũng.",
      "The silhouette of a dragon follows the span of a bridge across the valley.",
      angles([9, 10, 11, 12]),
      ["sheet9.webp"],
      "/cau-rong.glb",
      12,
    ),
    project(
      "thanh-pho-hoang-tan",
      "Thành phố hoang tàn",
      "Ruined City",
      14,
      "Những khối nhà đổ nát nhìn từ trên cao và dọc theo các mặt đứng.",
      "Ruined towers viewed from above and along their facades.",
      angles([13, 14, 15, 16]),
      ["sheet10.webp"],
      "/thanh-pho-hoang-tan.glb",
      14,
    ),
  ],
  reviews: [],
};
export function published(d: any) {
  return Object.fromEntries(
    Object.entries(d).map(([k, v]: any) => [k, v.filter((a: any) => !a.draft)]),
  ) as any;
}
export const base = process.env.SITE_URL || "https://phutoandesign.github.io";
