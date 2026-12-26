import { Btn, Section, SiteLayout } from "@/components/site";
import { usePageMeta } from "@/lib/site";

export default function NotFound() {
  usePageMeta("Page not found", "This page could not be found.");
  return (
    <SiteLayout>
      <Section>
        <h1>Page not found</h1>
        <p>The page may have moved. Start again from the home page or tell us what you were looking for.</p>
        <div className="js-actions"><Btn href="/">Go to home</Btn><Btn href="/contact" kind="secondary">Contact us</Btn></div>
      </Section>
    </SiteLayout>
  );
}
