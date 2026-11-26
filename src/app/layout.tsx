import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://paturugajapathi.com"),
  title: "Paturu Gajapathi — CSE Student & Developer",
  description: "Portfolio of Paturu Gajapathi, a Computer Science and Engineering student interested in Artificial Intelligence, Machine Learning, and Web Development.",
  openGraph: {
    title: "Paturu Gajapathi — Developer Portfolio",
    description: "AI, Machine Learning, and Web Development portfolio.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
