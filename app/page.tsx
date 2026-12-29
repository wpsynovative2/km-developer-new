import { About, Milestones, Profile } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Contact, Team, Testimonials } from "@/components/sections/people";
import { Landmarks, Presence, Projects, Services } from "@/components/sections/projects";
import { Approach, Innovation, Journey } from "@/components/sections/story";
import { JsonLd } from "@/components/json-ld";
import { siteUrl } from "@/lib/contact";
import { partners } from "@/lib/partners";
import { organizationId, personSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const organization = {
  "@type": "RealEstateAgent",
  "@id": organizationId,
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
  member: partners.map(personSchema),
};

const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: site.name,
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, website] }} />
      <Hero />
      <About />
      <Profile />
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
