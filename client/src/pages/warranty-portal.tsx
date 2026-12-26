import { Btn, PageHero, Section, SiteLayout, ToAdd } from "@/components/site";
import { PARTNER_PORTAL_URL, enquiryHref, usePageMeta } from "@/lib/site";

export default function WarrantyPortal() {
  usePageMeta("Warranty and Partner Portal", "Submit a warranty claim for a film supplied through Just Signs India, or sign in to the partner portal.");
  return (
    <SiteLayout>
      <PageHero title="Warranty and partner portal" body="Submit a warranty claim, or sign in as a partner." testId="warranty-portal" />
      <Section>
        <div className="js-grid2">
          <article className="js-card">
            <h2 className="js-h3">Warranty</h2>
            <p>Keep your invoice, lot number and photos of the film ready. The form asks for all three.</p>
            <Btn href="/warranty-claim">Start a warranty claim</Btn>
          </article>
          <article className="js-card">
            <h2 className="js-h3">Partner portal</h2>
            <p>Place orders and manage your partner account. The portal opens in a new tab at erp.justsigns.co.in.</p>
            <Btn href={PARTNER_PORTAL_URL}>Sign in on erp.justsigns.co.in</Btn>
          </article>
        </div>
        <ToAdd>a link for warranty registration. The existing site only has a warranty claim form.</ToAdd>
        <p className="js-after">Need help with either? <a className="js-textlink" href={enquiryHref("distribution", "Warranty and partner portal")}>Contact the distribution team</a></p>
      </Section>
    </SiteLayout>
  );
}
