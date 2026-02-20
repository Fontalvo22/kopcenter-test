import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import M3Imports from "@/components/M3Imports";

export const metadata: Metadata = {
  title: "Mi Carro | Car Manager",
  description: "Manage your car information — view, create, and edit your vehicle details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body>
        <M3Imports />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
