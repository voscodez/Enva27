import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "../theme/envaTheme.css";
import AppShell from "../Components/AppShell";

export const metadata: Metadata = {
  title: "ENVA '27 - Prakriti MSIT",
  icons: {
    icon: [
      {
        url: "/prakriti_logo.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
