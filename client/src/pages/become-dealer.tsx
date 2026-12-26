import { EnquiryForm, type FormFieldDef } from "@/components/EnquiryForm";
import { PageHero, Section, SiteLayout } from "@/components/site";
import { PARTNER_APPLY_URL, PARTNER_PORTAL_URL, usePageMeta } from "@/lib/site";

const fields: FormFieldDef[] = [
  { name: "business", label: "Business name", required: true, autoComplete: "organization" },
  { name: "city", label: "City", required: true, autoComplete: "address-level2" },
  { name: "products", label: "Products of interest", required: true, type: "checks", options: ["Wrap films", "Paint protection films", "Window films", "Architectural films", "Signage and graphics"] },
  { name: "current", label: "Current business", required: true, wide: true, placeholder: "For example: car detailing studio, sign maker, film installer" },
  { name: "name", label: "Contact name", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", required: true, type: "email", wide: true, autoComplete: "email" },
];

export default function BecomeDealer() {
  usePageMeta("Become a Dealer", "Partner with Just Signs India to supply 3M films in your city.");
  return (
    <SiteLayout>
      <PageHero title="Become a dealer" body="Partner with us to supply 3M films in your city." testId="dealer" />
      <Section>
        <div className="js-contactgrid">
          <div className="js-panel">
            <h2 className="js-h3">What happens next</h2>
            <p>Our distribution team reviews your details and contacts you about supply in your city.</p>
            <hr />
            <h2 className="js-h3">3M Select Partner programme</h2>
            <p>Applications for this programme are made on our partner portal, which opens in a new tab.</p>
            <p><a className="js-textlink" href={PARTNER_APPLY_URL} target="_blank" rel="noopener noreferrer">Apply on erp.justsigns.co.in</a></p>
            <hr />
            <h2 className="js-h3">Already a partner?</h2>
            <p><a className="js-textlink" href={PARTNER_PORTAL_URL} target="_blank" rel="noopener noreferrer">Sign in on erp.justsigns.co.in</a></p>
          </div>
          <EnquiryForm kind="Dealer application" fields={fields} submitLabel="Apply" />
        </div>
      </Section>
    </SiteLayout>
  );
}
