import { useSearch } from "wouter";
import { EnquiryForm, type FormFieldDef } from "@/components/EnquiryForm";
import { PageHero, Section, SiteLayout } from "@/components/site";
import { usePageMeta } from "@/lib/site";

const fields: FormFieldDef[] = [
  { name: "company", label: "Company", required: true, autoComplete: "organization" },
  { name: "name", label: "Contact name", required: true, autoComplete: "name" },
  { name: "email", label: "Email", required: true, type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  { name: "application", label: "Application", required: true, wide: true, placeholder: "What the material will be used for" },
  { name: "substrate", label: "Substrate", placeholder: "For example: PET, PVC, paper" },
  { name: "coating", label: "Coating or film needed", required: true },
  { name: "volume", label: "Expected volume", placeholder: "For example: square metres a month" },
  { name: "timeline", label: "Timeline", placeholder: "When you need it" },
];

export default function ManufacturingEnquiry() {
  usePageMeta("Manufacturing Enquiry", "Send your film or coating requirement to the Just Signs India manufacturing team.");
  const topic = new URLSearchParams(useSearch()).get("topic") ?? undefined;
  return (
    <SiteLayout>
      <PageHero title="Manufacturing enquiry" body="Tell us what you want made or coated. If you do not know a detail yet, leave it blank." testId="manufacturing-enquiry" />
      <Section>
        <div className="js-formcolumn">
          <EnquiryForm kind="Manufacturing" topic={topic} fields={fields} submitLabel="Send requirement" note="Please do not include confidential information at this stage." />
        </div>
      </Section>
    </SiteLayout>
  );
}
