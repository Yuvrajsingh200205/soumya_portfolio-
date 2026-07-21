import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Soumya Sindhu — Product Manager & AI Product Strategist",
  description: "Product manager building user-centric AI, EdTech, EMS and e-commerce experiences.",
  keywords: ["Product Manager", "AI Product Manager", "Product Strategy", "Technical Product Manager"],
  openGraph: { title: "Soumya Sindhu — Product Manager", description: "From complex problems to products people can use.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "Person", name: "Soumya Sindhu", jobTitle: "Product Manager", address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" }, sameAs: ["https://linkedin.com/in/soumyasindhu", "https://github.com/soumyasindhu"] };
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />{children}</body></html>;
}
