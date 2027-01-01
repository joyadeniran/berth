import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactLink } from "./ContactLink";
import { CONTACT_EMAIL } from "@/lib/contact";
import { socials } from "@/lib/studio";
import { StartCampaignButton } from "./CampaignModal";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer id="contact">
      <div className="invitation">
        <div className="wrap spread">
          <div>
            <div className="eyebrow">Get in touch</div>
            <h2>
              What’s <em>next?</em>
            </h2>
          </div>
          <StartCampaignButton source="contact" className="black" />
        </div>
      </div>
      <div className="wrap">
        <div className="foot-top">
          <Link href="/" aria-label="Berth home">
            <Logo height={54} />
          </Link>
          <div>
            <ContactLink placement="footer">{CONTACT_EMAIL}</ContactLink>
            <ContactLink phone placement="footer">
              +234 816 580 7581
            </ContactLink>
          </div>
          <div className="socials">
            {socials.map(([label, href]) => (
              <a
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <a href="#top" className="round" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <div className="foot-bottom spread">
          <span>
            © {new Date().getFullYear()} Berth Technologies (BN 3084349)
          </span>
          <span>Lagos, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
