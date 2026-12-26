import { Btn, CardGrid, Hero, Intro, Section, SiteLayout, ToAdd } from "@/components/site";
import { usePageMeta } from "@/lib/site";
import carInstallImage from "@assets/site/car-install.webp";

export default function About() {
  usePageMeta("About us", "Just Signs India distributes 3M films and signage solutions, and works with partners on film and coating manufacturing.");
  return (
    <SiteLayout>
      <Hero
        title="About Just Signs India"
        body="Just Signs India distributes 3M films and signage solutions, and works with partners on film and coating manufacturing."
        actions={<><Btn href="/distribution">Explore Distribution</Btn><Btn href="/manufacturing" kind="secondary">Explore Manufacturing</Btn></>}
        image={carInstallImage}
        alt="Installer working film around the edge of a car panel"
        stock
      />
      <Section>
        <div className="js-split">
          <div>
            <Intro title="Based in Bengaluru, serving cities across India" body="Our distribution business supplies dealers, installers, sign makers and printers. Our manufacturing business works with companies that need a film or coating developed for their own product." />
            <ToAdd>founding year, locations and leadership.</ToAdd>
          </div>
          <div className="js-numbers">
            <div><strong>10+</strong><span>Years in the industry</span></div>
            <div><strong>82+</strong><span>Cities served through distribution</span></div>
          </div>
        </div>
      </Section>
      <Section soft>
        <Intro title="How we work" />
        <CardGrid
          items={[
            { title: "Customer focus", body: "Understand the application and deliver against agreed requirements." },
            { title: "Technical credibility", body: "Use evidence, validation and continuous learning to guide decisions." },
            { title: "Long-term partnerships", body: "Build relationships based on trust, confidentiality and mutual commitments." },
          ]}
        />
      </Section>
    </SiteLayout>
  );
}
