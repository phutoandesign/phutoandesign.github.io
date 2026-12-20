/* Each viewBox isolates one logo from the artist's original CV artwork. */
const regions: Record<string, string> = {
  "Substance 3D Painter": "131 15 99 98",
  "Marmoset Toolbag": "250 14 100 104",
  Unity: "368 14 90 99",
  ZBrush: "133 135 96 93",
  Blender: "239 134 116 96",
  Maya: "365 132 95 100",
  RizomUV: "477 130 112 104",
  "Unreal Engine": "610 131 87 86",
};

export function Software({ title, names }: { title: string; names: string }) {
  return (
    <div className="software">
      <h3>{title}</h3>
      <div
        className="software-scroll"
        tabIndex={0}
        role="region"
        aria-label={title}
      >
        <ul>
          {names.split(" · ").map((name) => (
            <li key={name}>
              <svg viewBox={regions[name]} aria-hidden="true" overflow="hidden">
                <image href="/software.png" width="858" height="307" />
              </svg>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ContactIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="currentColor"
      aria-hidden="true"
    >
      {name === "Email" && (
        <path d="M1 26V7a3 3 0 0 1 4.8-2.4L16 12.3l10.2-7.7A3 3 0 0 1 31 7v19a2 2 0 0 1-2 2h-4V13L16 20 7 13v15H3a2 2 0 0 1-2-2Z" />
      )}
      {name === "Facebook" && (
        <path d="M31 16a15 15 0 1 0-17.4 14.81V20.3h-3.8V16h3.8v-3.3c0-3.8 2.25-5.9 5.7-5.9 1.65 0 3.4.3 3.4.3v3.75h-1.91c-1.88 0-2.46 1.17-2.46 2.34V16h4.2l-.67 4.3h-3.53v10.51A15 15 0 0 0 31 16Z" />
      )}
      {name === "Behance" && (
        <g>
          <text
            x=".4"
            y="24"
            fontFamily="Arial,sans-serif"
            fontWeight="bold"
            fontSize="22"
            letterSpacing="-.9"
          >
            Bē
          </text>
        </g>
      )}
      {name === "Zalo" && (
        <g>
          <path d="M16 2C7 2 1 7.6 1 15.1c0 4 1.6 7.3 5 9.8L4 30l7.7-2.7c1.4.4 2.8.6 4.3.6 8.8 0 15-5.5 15-13S24.8 2 16 2Z" />
          <text
            x="16"
            y="18.8"
            textAnchor="middle"
            fill="white"
            fontFamily="Arial,sans-serif"
            fontWeight="bold"
            fontSize="11.8"
            letterSpacing="-.6"
          >
            Zalo
          </text>
        </g>
      )}
    </svg>
  );
}
