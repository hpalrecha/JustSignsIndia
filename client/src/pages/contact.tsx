import { useMemo } from "react";
import { Link, useSearch } from "wouter";
import { EnquiryForm, type FormFieldDef } from "@/components/EnquiryForm";
import { PageHero, Section, SiteLayout } from "@/components/site";
import { usePageMeta } from "@/lib/site";

const DIVISIONS = ["Distribution", "Manufacturing", "Something else"];

const fields: FormFieldDef[] = [
  { name: "division", label: "Who should this reach?", required: true, type: "choice", options: DIVISIONS },
  { name: "name", label: "Name", required: true, autoComplete: "name" },
  { name: "company", label: "Company", autoComplete: "organization" },
  { name: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", required: true, type: "email", autoComplete: "email" },
  { name: "city", label: "City", required: true, wide: true, autoComplete: "address-level2" },
  { name: "message", label: "Requirement", required: true, type: "textarea" },
];

export default function Contact() {
  usePageMeta("Contact", "Contact the Just Signs India distribution or manufacturing team in Bengaluru.");
  const params = new URLSearchParams(useSearch());
  const topic = params.get("topic") ?? undefined;
  const asked = params.get("division") ?? "";
  // Arriving with a topic but no side (Careers) is neither Distribution nor Manufacturing.
  const division = DIVISIONS.includes(asked) ? asked : topic ? "Something else" : "";
  const defaults = useMemo(() => ({ division }), [division]);

  return (
    <SiteLayout>
      <PageHero title="Contact" body="Choose Distribution or Manufacturing so your enquiry reaches the right team." testId="contact" />
      <Section>
        <div className="js-contactgrid">
          <div className="js-panel">
            <h2 className="js-h3">Just Signs India Pvt. Ltd.</h2>
            <p>75, 1st Floor, Vanivilas Rd<br />Gandhi Bazaar, Basavanagudi<br />Bengaluru, Karnataka 560004</p>
            <p>
              <a href="tel:+918043365954">080 4336 5954</a><br />
              <a href="mailto:hp@justsigns.co.in">hp@justsigns.co.in</a><br />
              <a href="mailto:sales@justsigns.co.in">sales@justsigns.co.in</a>
            </p>
            <hr />
            <h2 className="js-h3">Quicker routes</h2>
            <p><Link href="/manufacturing/enquiry" className="js-textlink">Send a manufacturing requirement</Link></p>
            <p><Link href="/distribution/become-a-dealer" className="js-textlink">Apply to become a dealer</Link></p>
            <p><Link href="/distribution/warranty-and-portal" className="js-textlink">Warranty and partner portal</Link></p>
          </div>
          <EnquiryForm kind={{ field: "division" }} topic={topic} fields={fields} defaults={defaults} submitLabel="Send enquiry" />
        </div>
      </Section>
    </SiteLayout>
  );
}
