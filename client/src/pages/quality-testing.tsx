import { Btn, Cta, Hero, Intro, Section, SiteLayout, ToAdd } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import labImage from "@assets/site/lab.webp";

export default function QualityTesting() {
  usePageMeta("Quality and Testing", "Each product is checked against agreed specifications.");
  return (
    <SiteLayout>
      <Hero
        title="Quality and testing"
        body="Each product is checked against agreed specifications."
        actions={<Btn href={enquiryHref("manufacturing", "Quality and testing")}>Ask about testing</Btn>}
        image={labImage}
        alt="Technicians running material tests in a laboratory"
        focus="12% 50%"
        stock
      />
      <Section>
        <Intro title="What we agree with you first" />
        <ul className="js-checklist">
          <li>The performance the application needs</li>
          <li>The test methods used to measure it</li>
          <li>The acceptance limits for each result</li>
          <li>The documents supplied with the product</li>
        </ul>
        <ToAdd>actual tests, equipment and certifications.</ToAdd>
      </Section>
      <Cta title="Have a specification already?" body="Tell us the standard or test methods you work to." href={enquiryHref("manufacturing", "Quality and testing")} label="Send your requirement" />
    </SiteLayout>
  );
}
