import "@fontsource/vazir/400.css";
import "@fontsource/vazir/500.css";
import "@fontsource/vazir/700.css";
import "@fontsource/vazir/900.css";
import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahdi Mahmoudi — Software Engineer",
  description: "Software Engineer focused on software architecture and backend engineering."
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
