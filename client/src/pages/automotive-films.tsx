import { Btn, Cta, Hero, Intro, LinkCards, Section, SiteLayout, ToAdd } from "@/components/site";
import { enquiryHref, usePageMeta } from "@/lib/site";
import carPpfImage from "@assets/site/car-ppf.webp";
import carStylingImage from "@assets/site/car-styling.webp";
import carWindowImage from "@assets/site/car-window.webp";
import carWrapImage from "@assets/site/car-wrap.webp";
import carInstallImage from "@assets/site/car-install.webp";

export default function AutomotiveFilms() {
  usePageMeta("Automotive Films", "3M wrap films, paint protection films, window films and styling products for vehicles, distributed across India by Just Signs India.");
  return (
    <SiteLayout>
      <Hero
        title="Automotive films"
        body="3M films that change how a vehicle looks, protect its paint and keep the cabin cooler."
        actions={<Btn href={enquiryHref("distribution", "Automotive films")}>Enquire about automotive films</Btn>}
        image={carInstallImage}
        alt="Installer working film around the edge of a car panel"
        stock
      />
      <Section>
        <Intro title="Choose by what you want to do" />
        <LinkCards
          columns={2}
          items={[
            { title: "Wrap films", body: "Change the colour and finish of a vehicle.", href: "/products#wraps", label: "See wrap films", image: carWrapImage, alt: "Blue wrap film being applied to a car panel" },
            { title: "Paint protection films", body: "Help guard paint against chips and scratches.", href: "/products#ppf", label: "See paint protection films", image: carPpfImage, alt: "Installer trimming protection film around a car headlight", focus: "50% 60%" },
            { title: "Window films", body: "Reduce heat and UV and add privacy.", href: "/products#window", label: "See window films", image: carWindowImage, alt: "Car side windows reflecting the evening light" },
            { title: "Styling products", body: "Decals, stripes and trim details that finish the look.", href: "/products#styling", label: "See styling products", image: carStylingImage, alt: "Installer trimming orange film at a wheel arch" },
          ]}
        />
        <ToAdd>the exact styling products you carry. The current list comes from the existing website.</ToAdd>
      </Section>
      <Cta title="Ask about a film for your vehicle" body="Tell us the vehicle and the result you want." href={enquiryHref("distribution", "Automotive films")} label="Send an enquiry" />
    </SiteLayout>
  );
}
