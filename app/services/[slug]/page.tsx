import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowDown, Plus } from "lucide-react";
import { AcquisitionPlanner } from "@/components/AcquisitionPlanner";
import { StartCampaignButton } from "@/components/CampaignModal";
import { StructuredData, agency } from "@/components/StructuredData";
import { services, servicePath, acquisition, media } from "@/lib/services";
import { origin, projects } from "@/lib/studio";
import "./services.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">,
): Promise<Metadata> {
  const service = await getService(props);
  const { title, description } = service;
  const url = servicePath(service);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Berth Tech Agency",
      url,
      images: [
        {
          url: "/studio/share.jpg",
          width: 1200,
          height: 630,
          alt: "Berth Tech Agency",
        },
      ],
    },
  };
}

export default async function ServicePage(
  props: PageProps<"/services/[slug]">,
) {
  const s = await getService(props);
  const app = s === acquisition;
  const url = origin + servicePath(s);
  const studies = s.cases.map(
    (slug) => projects.find((p) => p.slug === slug) ?? notFound(),
  );
  return (
    <main id="main" className="offering">
      <StructuredData
        entries={[
          agency,
          {
            "@type": "Service",
            "@id": url + "#service",
            name: s.title,
            description: s.intro,
            serviceType: s.name,
            url,
            provider: { "@id": agency["@id"] },
            areaServed: { "@type": "Country", name: "Nigeria" },
            subjectOf: studies.map((p) => ({
              "@type": "CreativeWork",
              url: origin + "/work/" + p.slug,
              name: p.name + " — " + p.line,
            })),
          },
        ]}
      />
      <section className="offer-lead" id="top">
        <Image
          unoptimized
          src={"/studio/" + s.artwork + ".webp"}
          fill
          alt=""
          preload
        />
        <div className="wrap">
          <Link className="back" href="/#services">
            <ArrowLeft size={18} /> All services
          </Link>
          <h1>
            {s.name} <em>in Nigeria.</em>
          </h1>
          <p>{s.intro}</p>
          <div className="offer-actions">
            <StartCampaignButton source={s.slug} goal={s.goal}>
              {s.cta}
              <ArrowUpRight size={19} />
            </StartCampaignButton>
            <a href={app ? "#calculator" : "#campaigns"} className="back">
              {app ? "Calculate target CPI" : "Explore the work"}
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="space paper" id="campaigns">
        <div className="wrap">
          <div className="eyebrow">Selected work</div>
          <h2>{s.evidence}</h2>
          <div className="study-pair">
            {studies.map((p) => (
              <Link className="study" href={"/work/" + p.slug} key={p.slug}>
                <h3>
                  {p.name}
                  <ArrowUpRight aria-hidden size={28} />
                </h3>
                <strong>{p.metric}</strong>
                <span>
                  {p.unit} · {p.detail}
                </span>
              </Link>
            ))}
          </div>
          <p className="study-note">{s.caption}</p>
        </div>
      </section>
      {app ? (
        <AcquisitionPlanner />
      ) : (
        <section className="space programmatic">
          <div className="wrap split">
            <div>
              <div className="eyebrow">Programmatic advertising</div>
              <h2>
                What happened <em>after the click?</em>
              </h2>
            </div>
            <div>
              <p>
                Berth ran programmatic ads for Binance to drive app installs.
                The campaign recorded 10,000+ installs in 25 days, an average of
                at least 400 a day.
              </p>
              <Link className="editorial-link" href="/work/binance">
                Read the Binance case study <ArrowUpRight size={18} />
              </Link>
              <Link className="editorial-link" href={servicePath(acquisition)}>
                Plan an app install campaign <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}
      <section className="space questions">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Working with Berth</div>
            <h2>
              Before you <em>spend.</em>
            </h2>
            <p>
              {app
                ? "Tell us about your app, the market, your launch date and the action you want new users to take."
                : "Share your audience, service area, dates and the result your team will use to judge the campaign."}
            </p>
            <StartCampaignButton source={s.slug + "-brief"} goal={s.goal}>
              Send a brief <ArrowUpRight size={19} />
            </StartCampaignButton>
            {app && (
              <Link className="editorial-link" href={servicePath(media)}>
                Explore media buying <ArrowUpRight size={18} />
              </Link>
            )}
          </div>
          <div>
            {s.questions.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  <h3>{q}</h3>
                  <Plus size={23} aria-hidden />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
