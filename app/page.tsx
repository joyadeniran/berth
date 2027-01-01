import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { StructuredData, agency } from "@/components/StructuredData";
import { services, servicePath } from "@/lib/services";
import { origin, projects, practices } from "@/lib/studio";
import { Hero } from "@/components/Hero";
import { StartCampaignButton } from "@/components/CampaignModal";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const clients = [
  ["bybit-white", "Bybit", 600, 206],
  ["binance", "Binance", 800, 160],
  ["salonpas-white", "Salonpas", 640, 161],
  ["msport", "MSport", 745, 169],
  ["prestmit", "Prestmit", 812, 197],
  ["22bet", "22Bet", 801, 350],
] as const;
const process = [
  [
    "Discover",
    "Tell us who you want to reach and what you need them to do. We agree on a target together.",
  ],
  [
    "Build",
    "Our strategists, designers and engineers build the campaign and the experience behind it.",
  ],
  [
    "Launch",
    "We put the work in front of customers and check that every step works, from first click to checkout.",
  ],
  [
    "Grow",
    "We show you what people did, what it cost and which change we’ll test next.",
  ],
];
export default function Home() {
  return (
    <div id="top">
      <StructuredData
        entries={[
          agency,
          {
            "@type": "WebSite",
            url: origin,
            name: "Berth Tech Agency",
            publisher: { "@id": agency["@id"] },
          },
        ]}
      />
      <main id="main">
        <Hero />
        <div className="clients">
          <div className="wrap clients-inner">
            <p>
              Brands we’ve <br />
              worked with
            </p>
            <div>
              {clients.map(([slug, name, width, height]) => (
                <Image
                  key={slug}
                  src={"/images/logos/" + slug + ".png"}
                  width={width}
                  height={height}
                  unoptimized
                  alt={name}
                />
              ))}
            </div>
          </div>
        </div>
        <section id="work" className="paper space">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Selected work</div>
              <h2>
                Impact in <em>market.</em>
              </h2>
            </div>
            <div className="projects">
              {projects.map((p) => (
                <Link key={p.slug} href={"/work/" + p.slug} className="project">
                  <div className="poster">
                    <Image
                      unoptimized
                      fill
                      src={"/studio/" + p.artwork + ".webp"}
                      style={{ objectPosition: p.crop + " center" }}
                      alt=""
                    />
                    <div className="poster-title">
                      <strong>{p.metric}</strong>
                      {p.unit}
                    </div>
                    <span className="round">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="project-caption">
                    <h3>{p.name}</h3>
                    <span>{p.service}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section id="services" className="space services">
          <div className="wrap split">
            <div>
              <div className="eyebrow">Our services</div>
              <h2>
                What we <em>do.</em>
              </h2>
              <p>
                Bring us in for one part of a launch, or work with one team from
                the first idea to the first sale.
              </p>
              <nav className="practice-links" aria-label="Campaign services">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    className="editorial-link"
                    href={servicePath(service)}
                  >
                    {service.title} <ArrowUpRight size={19} />
                  </Link>
                ))}
              </nav>
              <StartCampaignButton source="services">
                Discuss a project <ArrowUpRight size={19} />
              </StartCampaignButton>
            </div>
            <div className="service-list">
              {practices.map(([name, q, body, tags], i) => (
                <details key={name} name="service" open={i === 0}>
                  <summary>
                    <span>0{i + 1}</span>
                    <h3>{name}</h3>
                    <Plus size={27} strokeWidth={1.6} />
                  </summary>
                  <div className="answer">
                    <strong>{q}</strong>
                    <p>{body}</p>
                    <small>{tags}</small>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="paper space">
          <div id="why" className="wrap">
            <div className="split about">
              <div className="arch">
                <Image unoptimized fill alt="" src="/studio/space.webp" />
              </div>
              <div className="about-text">
                <div className="eyebrow">About Berth</div>
                <h2>
                  Born in <em>Lagos.</em>
                  <br />
                  Built for <em>Africa.</em>
                </h2>
                <p>
                  Berth Technologies is an independent technology and
                  performance marketing agency. From Lagos, Accra and Nairobi to
                  Johannesburg, we help founders and marketing teams reach new
                  customers.
                </p>
                <p id="industries">
                  For a fintech team, the work might start with an app install.
                  For a retailer, it might be the gap between a saved post and a
                  paid order. We bring the people who make the ads and the
                  people who build the product to the same table.
                </p>
              </div>
            </div>
            <div className="process">
              {process.map(([title, text], i) => (
                <div key={title}>
                  <div className="eyebrow">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
