import { Btn, Cta, Hero, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import labImage from "@assets/site/lab.webp";

const steps = [
  { title: "Share your application and requirement", body: "Tell us the end use, the substrate and how the material needs to perform." },
  { title: "Check feasibility", body: "We review materials, coating approach and constraints against your requirement." },
  { title: "Make and test samples", body: "We agree the test methods, make samples and review the results with you." },
  { title: "Run a pilot", body: "We confirm that the result can be repeated on the agreed material." },
  { title: "Approve and produce", body: "You approve the specification, then we agree supply and delivery terms." },
];

export default function ProductDevelopment() {
  usePageMeta("Product Development Process", "How Just Signs India develops a film or coating with you, from requirement and samples to pilot and production.");
  return (
    <SiteLayout>
      <Hero
        title="Product development process"
        body="Five steps from your requirement to an approved product."
        actions={<Btn href={enquiryHref("manufacturing", "Product development")}>Start with step one</Btn>}
        image={labImage}
        alt="Technicians running material tests in a laboratory"
        focus="12% 50%"
        stock
      />
      <Section>
        <ol className="js-steps">
          {steps.map((s) => <li key={s.title}><div><h2 className="js-h3">{s.title}</h2><p>{s.body}</p></div></li>)}
        </ol>
      </Section>
      <Cta title="Start with a short outline" body="Please keep it non-confidential. Detailed specifications can follow under an agreed arrangement." href={enquiryHref("manufacturing", "Product development")} label="Send your requirement" />
    </SiteLayout>
  );
}
