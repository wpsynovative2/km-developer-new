import { About, Milestones } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Contact, Team, Testimonials } from "@/components/sections/people";
import { Landmarks, Presence, Projects, Services } from "@/components/sections/projects";
import { Approach, Innovation, Journey } from "@/components/sections/story";
import { siteUrl } from "@/lib/contact";
import { site } from "@/lib/site";

const organization = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  slogan: site.tagline,
  description: site.heroSubtitle,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/cover.jpg`,
  foundingDate: "2009",
  telephone: site.contact.phones[0],
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No 4&5, Raghuleela, opp Padmavati Nagar, Nr Maxus Mall, 150 Feet Rd",
    addressLocality: "Bhayandar West",
    addressRegion: "Maharashtra",
    postalCode: "401101",
    addressCountry: "IN",
  },
  areaServed: ["Boisar", "Naigaon", "Mira-Bhayandar", "Mumbai"],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Milestones />
      <Projects />
      <Landmarks />
      <Services />
      <Presence />
      <Journey />
      <Approach />
      <Innovation />
      <Team />
      <Testimonials />
      <Contact />
    </>
  );
}
