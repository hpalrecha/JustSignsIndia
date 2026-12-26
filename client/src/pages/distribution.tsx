import { Btn, Cta, Hero, Intro, LinkCards, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import carPpfImage from "@assets/site/car-ppf.webp";
import carWrapImage from "@assets/site/car-wrap.webp";
import glassDoorImage from "@assets/site/glass-door.webp";
import signageImage from "@assets/site/signage.webp";

export default function Distribution() {
  usePageMeta("Building India’s Next-Generation Specialty Films Manufacturing Ecosystem", "Building India’s Next-Generation Specialty Films Manufacturing Ecosystem. Wrap films, paint protection films, window films and signage solutions across 82+ cities in India.");
  return (
    <SiteLayout>
      <Hero
        title="Building India’s Next-Generation Specialty Films Manufacturing Ecosystem"
        body="Wrap films, paint protection films, window films and signage solutions, available across 82+ cities in India."
        actions={<><Btn href="#ranges">See the ranges</Btn><Btn href={enquiryHref("distribution")} kind="secondary">Distribution enquiry</Btn></>}
        image={carPpfImage}
        alt="Installer trimming protection film around a car headlight"
        focus="85% 50%"
        stock
      />
      <Section id="ranges">
        <Intro title="Choose a range" />
        <LinkCards
          items={[
            { title: "Automotive films", body: "Wrap films, paint protection films, window films and styling products.", href: "/distribution/automotive-films", label: "See automotive films", image: carWrapImage, alt: "Blue wrap film being applied to a car panel" },
            { title: "Architectural films", body: "Glass and surface films for homes, offices and retail spaces.", href: "/distribution/architectural-films", label: "See architectural films", image: glassDoorImage, alt: "Frosted, patterned film on an office glass door" },
            { title: "Signage and graphics", body: "Films and materials for wall, window and floor graphics and illuminated signs.", href: "/distribution/signage-and-graphics", label: "See signage materials", image: signageImage, alt: "Wide-format laminating machine in a print studio" },
          ]}
        />
      </Section>
      <Section soft>
        <Intro title="Dealers, partners and customers" />
        <LinkCards
          items={[
            { title: "Become a dealer", body: "Partner with us to supply 3M films in your city.", href: "/distribution/become-a-dealer", label: "Become a dealer" },
            { title: "Warranty and partner portal", body: "Raise a warranty request or sign in as a partner.", href: "/distribution/warranty-and-portal", label: "Go to warranty and portal" },
            { title: "Full product list", body: "Browse every series and finish we list, range by range.", href: "/products", label: "Browse all products" },
          ]}
        />
      </Section>
      <Cta title="Not sure which film you need?" body="Tell us about the vehicle, building or sign, and our distribution team will help." href={enquiryHref("distribution")} label="Distribution enquiry" />
    </SiteLayout>
  );
}
