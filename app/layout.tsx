import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Fiky Putra Agus Risananta | Web & API",
    template: "%s | Fiky Putra Agus Risananta",
  },
  description:
    "Siswa Rekayasa Perangkat Lunak SMKN Pasirian. Membangun antarmuka web, API, dan perangkat pendukungnya.",
  authors: [{ name: "Fiky Putra Agus Risananta" }],
  creator: "Fiky Putra Agus Risananta",
  openGraph: {
    title: "Fiky Putra Agus Risananta",
    description:
      "Siswa Rekayasa Perangkat Lunak SMKN Pasirian. Membangun antarmuka web, API, dan perangkat pendukungnya.",
    type: "website",
    locale: "id_ID",
  },
  robots: { index: true, follow: true },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
