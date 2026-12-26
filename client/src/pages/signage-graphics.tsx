import { Btn, CardGrid, Cta, Hero, Intro, Section, SiteLayout } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import signageImage from "@assets/site/signage.webp";

export default function SignageGraphics() {
  usePageMeta("Signage and Graphics", "Films and materials for wall, window and floor graphics and illuminated signs. For sign makers and printers.");
  return (
    <SiteLayout>
      <Hero
        title="Signage and graphics"
        body="Films and materials for wall, window and floor graphics and illuminated signs. For sign makers and printers."
        actions={<><Btn href={enquiryHref("distribution", "Signage and graphics")}>Enquire about signage materials</Btn><Btn href="/products#printed" kind="secondary">See printable films</Btn></>}
        image={signageImage}
        alt="Wide-format laminating machine in a print studio"
        stock
      />
      <Section>
        <Intro title="Choose by where it goes" />
        <CardGrid
          columns={2}
          items={[
            { title: "Wall graphics", body: "Printable films for murals, branding and interior walls." },
            { title: "Window graphics", body: "Films for storefronts, displays and glass partitions." },
            { title: "Floor graphics", body: "Materials for floor branding, directions and safety markings." },
            { title: "Illuminated signs", body: "Films for backlit and light-box signs." },
          ]}
        />
      </Section>
      <Cta title="Need material for a job?" body="Tell us the surface, the size and how long it needs to last." href={enquiryHref("distribution", "Signage and graphics")} label="Send an enquiry" />
    </SiteLayout>
  );
}
