import { Btn, Cta, Hero, Intro, LinkCards, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import rollersImage from "@assets/site/rollers.webp";

// Do not mention or show 3M on any Manufacturing page.
export default function Manufacturing() {
  usePageMeta("Film and Coating Manufacturing", "Films and coatings developed around your application: OEM, private label and toll coating with Just Signs India.");
  return (
    <SiteLayout>
      <Hero
        title="Films and coatings developed around your application"
        body="Tell us what the material has to do. We work with you from the first requirement through samples, pilot and production."
        actions={<><Btn href={enquiryHref("manufacturing")}>Send your requirement</Btn><Btn href="/manufacturing/capabilities" kind="secondary">See capabilities</Btn></>}
        image={rollersImage}
        alt="Material web running over rollers on a converting machine"
        stock
      />
      <Section>
        <Intro title="How we can work together" />
        <LinkCards
          columns={2}
          items={[
            { title: "Capabilities", body: "Films, coatings and specialty materials.", href: "/manufacturing/capabilities", label: "See capabilities" },
            { title: "OEM, private label and toll coating", body: "Made to your specification, sold under your brand, or coated on your material.", href: "/manufacturing/oem-private-label-toll-coating", label: "Compare the options" },
            { title: "Product development process", body: "Five steps, from your requirement to production.", href: "/manufacturing/product-development", label: "See the process" },
            { title: "Quality and testing", body: "Products checked against agreed specifications.", href: "/manufacturing/quality-and-testing", label: "See how we test" },
          ]}
        />
      </Section>
      <Cta title="Have a product to make or coat?" body="Share a non-confidential outline and we will review the fit." href={enquiryHref("manufacturing")} label="Send your requirement" />
    </SiteLayout>
  );
}
