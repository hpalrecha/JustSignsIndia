import { Btn, CardGrid, Cta, Hero, Intro, Section, SiteLayout, ToAdd } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import cleanroomImage from "@assets/site/cleanroom.webp";

export default function Capabilities() {
  usePageMeta("Manufacturing Capabilities", "Films, coatings and specialty materials from Just Signs India's manufacturing business.");
  return (
    <SiteLayout>
      <Hero
        title="Capabilities"
        body="Films, coatings and specialty materials. Our capabilities are being developed, so supply depends on technical qualification and readiness."
        actions={<Btn href={enquiryHref("manufacturing", "Capabilities")}>Ask about a capability</Btn>}
        image={cleanroomImage}
        alt="Film roll machine in a cleanroom production area"
        focus="80% 50%"
        stock
      />
      <Section>
        <Intro title="What we work on" />
        <CardGrid
          items={[
            { title: "Films", body: "Polymer films for paint protection, surface protection, solar control and window use." },
            { title: "Coatings", body: "Functional surface coatings, protective layers and print-receptive coatings." },
            { title: "Specialty materials", body: "Technical films, laminates and emerging industrial applications." },
          ]}
        />
        <ToAdd>processes, maximum web width, materials and capacity, and which capabilities exist today and which are planned.</ToAdd>
      </Section>
      <Cta title="Need something that is not listed?" body="Describe the application and we will tell you whether we can help." href={enquiryHref("manufacturing", "Capabilities")} label="Send your requirement" />
    </SiteLayout>
  );
}
