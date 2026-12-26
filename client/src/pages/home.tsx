import { Link } from "wouter";
import { Btn, Intro, Section, SiteLayout } from "@/components/site";
import { usePageMeta } from "@/lib/site";
import carWrapImage from "@assets/site/car-wrap.webp";
import rollersImage from "@assets/site/rollers.webp";

const paths = [
  { side: "distribution", title: "Distribution", body: "Buy 3M films and signage materials.", image: carWrapImage, alt: "Blue wrap film being applied to a car panel", href: "/distribution" },
  { side: "manufacturing", title: "Manufacturing", body: "Develop or coat a product with us.", image: rollersImage, alt: "Material web running over rollers on a converting machine", href: "/manufacturing" },
];

const needs = [
  { need: "I want films for my vehicle", goes: "Automotive films", href: "/distribution/automotive-films" },
  { need: "I want films for a building", goes: "Architectural films", href: "/distribution/architectural-films" },
  { need: "I need signage or graphics material", goes: "Signage and graphics", href: "/distribution/signage-and-graphics" },
  { need: "I want to sell 3M products", goes: "Become a dealer", href: "/distribution/become-a-dealer" },
  { need: "I want a product made or coated", goes: "Manufacturing", href: "/manufacturing" },
];

export default function Home() {
  usePageMeta("Building India’s Next-Generation Specialty Films Manufacturing Ecosystem", "Building India’s Next-Generation Specialty Films Manufacturing Ecosystem. Buy 3M films and signage materials, or develop and coat a film product with us.");
  return (
    <SiteLayout>
      <section className="js-hero js-home">
        <div className="js-wrap">
          <h1>Specialty films, two ways to work with us</h1>
          <div className="js-grid2">
            {paths.map((p) => (
              <article className="js-division" key={p.title} data-side={p.side}>
                <img src={p.image} alt={p.alt} />
                <div className="js-division-copy">
                  <h2>{p.title}</h2>
                  <p>{p.body}</p>
                  <Btn href={p.href}>Explore {p.title}</Btn>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div className="js-needs">
          <Intro title="What do you need?" body="Choose one and go straight to the right page." />
          <ul>
            {needs.map((n) => (
              <li key={n.href}>
                <Link href={n.href}><strong>{n.need}</strong><span>{n.goes} <span aria-hidden="true">→</span></span></Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </SiteLayout>
  );
}
