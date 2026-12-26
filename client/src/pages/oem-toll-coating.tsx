import { Btn, Cta, LinkCards, PageHero, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";

export default function OemTollCoating() {
  usePageMeta("OEM, Private Label and Toll Coating", "Film products made to your specification, sold under your brand, or coated on your own material.");
  return (
    <SiteLayout>
      <PageHero title="OEM, private label and toll coating" body="Three ways to work with us, depending on who owns the specification, the brand and the material." testId="oem" />
      <Section>
        <LinkCards
          items={[
            { title: "OEM", body: "Products made to your specification.", href: enquiryHref("manufacturing", "OEM"), label: "Enquire about OEM" },
            { title: "Private label", body: "Products sold under your brand.", href: enquiryHref("manufacturing", "Private label"), label: "Enquire about private label" },
            { title: "Toll coating", body: "We coat your material to an agreed process.", href: enquiryHref("manufacturing", "Toll coating"), label: "Enquire about toll coating" },
          ]}
        />
        <p className="js-after"><Btn href="/manufacturing/product-development" kind="secondary">See how a project runs</Btn></p>
      </Section>
      <Cta title="Not sure which one fits?" body="Tell us what you have and what you need. We will suggest the right arrangement." href={enquiryHref("manufacturing", "OEM, private label or toll coating")} label="Send your requirement" />
    </SiteLayout>
  );
}
