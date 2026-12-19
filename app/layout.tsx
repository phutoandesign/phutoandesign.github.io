import "@fontsource/space-grotesk/700.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "./style.css";
export default async function Layout({ children }: any) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
