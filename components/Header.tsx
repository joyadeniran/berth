"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowDownRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { StartCampaignButton } from "./CampaignModal";
import { CONTACT_EMAIL } from "@/lib/contact";

const links = [
  ["Work", "work"],
  ["Services", "services"],
  ["About", "about"],
  ["Contact", "contact"],
];
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const track = () => setScrolled(window.scrollY > 42);
    track();
    window.addEventListener("scroll", track, { passive: true });
    const wide = matchMedia("(min-width: 761px)");
    const closeWide = () => {
      if (wide.matches) menu.current?.close();
    };
    wide.addEventListener("change", closeWide);
    return () => {
      window.removeEventListener("scroll", track);
      wide.removeEventListener("change", closeWide);
    };
  }, []);
  return (
    <header className={"masthead" + (scrolled ? " pinned" : "")}>
      <div className="wrap mast">
        <Link
          className="brand"
          href={pathname === "/" ? "#top" : "/"}
          aria-label="Berth home"
        >
          <Logo height={36} />
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([label, id]) => (
            <Link href={"/#" + id} key={id}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="head-actions">
          <StartCampaignButton className="header-cta" source="header">
            Start a project <ArrowUpRight size={18} />
          </StartCampaignButton>
          <button
            className="menu-toggle icon"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <Menu size={26} />
          </button>
        </div>
      </div>
      <dialog className="menu" ref={menu} aria-label="Navigation">
        <div className="spread">
          <Logo height={28} />
          <button
            className="icon"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(([label, id]) => (
            <Link
              href={"/#" + id}
              key={id}
              onClick={() => menu.current?.close()}
            >
              {label}
              <ArrowDownRight />
            </Link>
          ))}
        </nav>
        <a
          onClick={() => menu.current?.close()}
          href={"mailto:" + CONTACT_EMAIL}
        >
          {CONTACT_EMAIL}
        </a>
      </dialog>
    </header>
  );
}
