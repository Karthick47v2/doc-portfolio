import { ConceptBar } from "@/components/concept-bar";
import { SiteNav } from "@/components/site-nav";
import { CtaBanner } from "@/components/cta-banner";
import { SiteFooter } from "@/components/site-footer";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ConceptBar />
      <SiteNav />
      <main>{children}</main>
      <CtaBanner />
      <SiteFooter />
    </>
  );
}
