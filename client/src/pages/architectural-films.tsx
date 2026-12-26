import { Btn, CardGrid, Cta, Hero, Intro, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import glassDoorImage from "@assets/site/glass-door.webp";
import glassOfficeImage from "@assets/site/glass-office.webp";

export default function ArchitecturalFilms() {
  usePageMeta("Architectural Films", "Glass and surface films for homes, offices and retail spaces: solar control, privacy and decor. For architects and interior designers.");
  return (
    <SiteLayout>
      <Hero
        title="Architectural films"
        body="Glass and surface films for homes, offices and retail spaces, for solar control, privacy and decor."
        actions={<><Btn href={enquiryHref("distribution", "Architectural films")}>Enquire about architectural films</Btn><Btn href="/products#window" kind="secondary">See window films</Btn></>}
        image={glassOfficeImage}
        alt="Office corridor with patterned film on the glass wall"
        focus="75% 50%"
        stock
      />
      <Section>
        <Intro title="What the films do" />
        <CardGrid
          items={[
            { title: "Solar control", body: "Cut heat and glare coming through glass." },
            { title: "Privacy", body: "Screen meeting rooms, cabins and street-facing windows." },
            { title: "Decor", body: "Give glass and interior surfaces a frosted, patterned or finished look." },
          ]}
        />
      </Section>
      <Section soft>
        <div className="js-split">
          <figure><img src={glassDoorImage} alt="Frosted, patterned film on an office glass door" /></figure>
          <div>
            <Intro title="For architects and interior designers" body="Share your drawings, surface details or the look you have in mind. We will suggest suitable films for the project." />
            <Btn href={enquiryHref("distribution", "Architectural films: project")}>Discuss a project</Btn>
          </div>
        </div>
      </Section>
      <Cta title="Have a building in mind?" body="Tell us the location, the glass area and what you want to improve." href={enquiryHref("distribution", "Architectural films")} label="Send an enquiry" />
    </SiteLayout>
  );
}
