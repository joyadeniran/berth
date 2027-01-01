import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Share } from "@/components/Share";
import { StructuredData, agency } from "@/components/StructuredData";
import { acquisition, media, servicePath } from "@/lib/services";
import { origin, projects } from "@/lib/studio";
import { StartCampaignButton } from "@/components/CampaignModal";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: PageProps<"/work/[slug]">) {
  const p = await getProject(props);
  const url = "/work/" + p.slug;
  const title =
    p.slug === "bybit"
      ? "Bybit Nigeria app acquisition — " + p.line
      : p.slug === "binance"
        ? "Binance programmatic ads — " + p.line
        : p.name + " — " + p.line;
  return {
    title,
    description: p.intro,
    alternates: { canonical: url },
    openGraph: {
      siteName: "Berth Tech Agency",
      type: "website",
      title,
      description: p.intro,
      url,
      images: [
        {
          url: "/studio/share-" + p.artwork + ".jpg",
          width: 1200,
          height: 630,
          alt: p.name + " — " + p.line,
        },
      ],
    },
  };
}

export default async function Campaign(props: PageProps<"/work/[slug]">) {
  const p = await getProject(props);
  const service = p.goal === "Grow an app" ? acquisition : media;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main id="main" className="case">
      <StructuredData
        entries={[
          agency,
          {
            "@type": "CreativeWork",
            name: p.name + " — " + p.line,
            description: p.intro,
            url: origin + "/work/" + p.slug,
            image: origin + "/studio/share-" + p.artwork + ".jpg",
            creator: { "@id": agency["@id"] },
            about: {
              "@type": "Service",
              name: service.name,
              url: origin + servicePath(service),
            },
          },
        ]}
      />
      <div id="top" className="case-lead wrap">
        <div className="spread case-tools">
          <Link href="/#work" className="back">
            <ArrowLeft size={18} /> All work
          </Link>
          <Share slug={p.slug} title={p.name + " — " + p.line} />
        </div>
        <div className="eyebrow">
          {p.service} &nbsp; / &nbsp; {p.detail}
        </div>
        <h1>{p.name}</h1>
        <p>{p.intro}</p>
      </div>
      <div className="case-banner">
        <Image
          unoptimized
          fill
          preload
          src={"/studio/" + p.artwork + ".webp"}
          style={{
            objectPosition:
              p.crop + (p.artwork === "salonpas" ? " top" : " center"),
          }}
          alt=""
        />
        <div className="wrap">
          <strong>{p.metric}</strong>
          <em>{p.unit}</em>
        </div>
      </div>
      <div className="paper space">
        <div className="wrap split case-body">
          <div>
            <div className="eyebrow">The brief</div>
            <h2>{p.brief}</h2>
          </div>
          <div>
            <h3>Campaign focus</h3>
            <p>{p.approach}</p>
            <div className="facts">
              {p.facts.map(([number, label]) => (
                <div key={number}>
                  <b>{number}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <h3>What the numbers tell us</h3>
            <p>{p.reading}</p>
            <div className="next-step">
              <h3>Planning a similar campaign?</h3>
              <p>{p.measurement}</p>
              <Link href={servicePath(service)} className="editorial-link">
                {service.title} <ArrowRight size={18} />
              </Link>
              {p.slug === "binance" && (
                <Link className="editorial-link" href={servicePath(media)}>
                  How we plan a media buy <ArrowRight size={18} />
                </Link>
              )}
            </div>
            <StartCampaignButton
              source={p.slug}
              goal={p.goal}
              className="black"
            />
          </div>
        </div>
      </div>
      <Link className="wrap next-case spread" href={"/work/" + next.slug}>
        <div>
          <div className="eyebrow">Next project</div>
          <h2>{next.name}</h2>
        </div>
        <ArrowRight size={56} />
      </Link>
    </main>
  );
}
