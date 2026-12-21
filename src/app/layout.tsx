import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/caveat/latin-700.css";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import Buddy from "@/components/Buddy";
import { profileData as p } from "@/data/profile";
export const metadata: Metadata = {
  metadataBase: new URL("https://garvitarora.me"),
  title: {
    default: "Garvit Arora — AI Engineer & Software Developer",
    template: "%s | Garvit Arora",
  },
  description:
    "Explore Garvit Arora’s work in computer vision, machine learning and full-stack software, from research at DRDO to self-pruning neural networks.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              email: p.email,
              sameAs: [p.github, p.linkedin],
            }),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Buddy
          enabled={Boolean(
            process.env.RESEND_API_KEY && process.env.PORTFOLIO_FROM,
          )}
        />
      </body>
    </html>
  );
}
