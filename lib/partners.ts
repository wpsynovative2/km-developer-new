import { site } from "./site";

export type Partner = {
  slug: string;
  name: string;
  /** The shorter name people search for. */
  knownAs: string;
  role: string;
  image: string;
  /** One sentence in plain words: the profile's lead line and its search description. */
  summary: string;
  /** Profile text as supplied by KM Developers. */
  bio: string[];
  /** A line written about the partner, not said by them. */
  quote?: string;
};

// In order of rank.
export const partners: Partner[] = [
  {
    slug: "ramakant-kadam",
    name: "Ramakant Mahadev Kadam",
    knownAs: "Ramakant Kadam",
    role: "Legacy Partner",
    image: "/images/partners/ramakant-kadam.webp",
    summary:
      "Ramakant Mahadev Kadam (Ramakant Kadam) is a Legacy Partner of KM Developers, real estate developers in Mira-Bhayandar, Naigaon and Boisar since 2009.",
    bio: [
      "He didn't just build a real estate business; he built it from nothing, brick by brick, with vision, courage, hard work and unwavering determination. From humble beginnings to creating an identity, from taking risks to building trust, he transformed a dream into an empire. His greatest achievement is not merely the business he created, but the legacy he leaves behind — one that will inspire generations to come.",
    ],
    quote:
      "Some people build businesses for success, some build empires for wealth, but very few build a legacy that outlives them. He is one of those rare individuals who turned nothing into something extraordinary, leaving behind not just a business, but a name, a vision and a foundation for generations.",
  },
  {
    slug: "ganeshlal-mehta",
    name: "Ganeshlal V. Mehta",
    knownAs: "Ganeshlal Mehta",
    role: "Legacy Partner",
    image: "/images/partners/ganeshlal-mehta.webp",
    summary:
      "Ganeshlal V. Mehta (Ganeshlal Mehta) is a Legacy Partner of KM Developers, real estate developers in Mira-Bhayandar, Naigaon and Boisar since 2009.",
    bio: [
      "A true visionary who started from zero and, through sheer hard work, determination, honesty and goodwill, built not just a successful real estate business but a legacy that commands respect.",
      "His journey is a testament to the fact that success is not built overnight; it is built through years of dedication, sacrifices, strong values and unwavering commitment.",
      "He didn't just build projects and properties; he built relationships, earned people's trust and created a name that will stand tall for generations.",
      "A journey built on hard work, a legacy strengthened by goodwill, and a name earned through respect.",
    ],
    quote:
      "He started with a vision, built with determination, earned with goodwill, and created a legacy that speaks louder than success itself.",
  },
  {
    slug: "ashish-kadam",
    name: "Ashish Ramakant Kadam",
    knownAs: "Ashish Kadam",
    role: "Core Partner",
    image: "/images/partners/ashish-kadam.webp",
    summary:
      "Ashish Ramakant Kadam (Ashish Kadam) is a Core Partner of KM Developers, real estate developers in Mira-Bhayandar, Naigaon and Boisar since 2009.",
    bio: [
      "A young and dynamic partner who is carrying forward the legacy of our real estate business with immense dedication, commitment and hard work. His passion to learn, courage to take responsibilities, and determination to move ahead are truly admirable. He is not just continuing a legacy built over years, but adding his own vision, energy and strength to take it to greater heights. The future of our legacy is in capable hands, built on the foundation of hard work, values and trust.",
    ],
    quote:
      "A legacy is not just inherited; it is carried forward through dedication, strengthened by hard work, and elevated by the vision of the next generation.",
  },
  {
    slug: "sunilkumar-mehta",
    name: "Sunilkumar Mehta",
    knownAs: "Sunil Mehta",
    role: "Managing & Core Partner",
    image: "/images/partners/sunilkumar-mehta.webp",
    summary:
      "Sunilkumar Mehta (Sunil Mehta) is the Managing & Core Partner of KM Developers and a MahaRERA Conciliator, with over three decades in real estate.",
    bio: [
      "Some people don't just build buildings; they build reputations, relationships and legacies.",
      "For over three decades, his journey in the real estate industry has been a remarkable example of dedication, discipline, commitment and integrity. As a core pillar of the company, he has been instrumental in managing day-to-day operations with unmatched sincerity, ensuring that every responsibility is fulfilled with precision and every project moves forward with the highest standards of quality.",
      "His punctuality, professional ethics, commitment to timely project delivery and attention to even the smallest details have earned him immense respect and goodwill in the industry. His contribution goes far beyond business operations; he has helped build a name that stands for trust, reliability and excellence.",
      "Adding another feather to his cap, his recognition and achievement as a MahaRERA Conciliator reflect his professional knowledge, credibility and contribution towards the real estate sector.",
      "His journey teaches us that true success is not measured merely by the number of projects delivered, but by the trust earned, promises honored and values upheld over the years.",
      "He is not just a partner in the company; he is one of the strongest pillars behind its reputation, its achievements and its legacy.",
    ],
  },
];

export function getPartner(slug: string) {
  return partners.find((p) => p.slug === slug);
}

export function partnerAlt(p: Partner) {
  return `${p.name}, ${p.role} of ${site.name}`;
}

/** "Sunil Mehta KM Developers", "Sunil Mehta partner of KM Developers" and so on. */
export function partnerKeywords(p: Partner) {
  const names = [...new Set([p.name, p.knownAs])];
  return names.flatMap((n) => [n, `${n} ${site.name}`, `${n} partner of ${site.name}`]);
}
