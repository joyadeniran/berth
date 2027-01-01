"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { sendGAEvent } from "./Analytics";
import { Award } from "./Award";
import { Reel } from "./Reel";

const slides = [
  {
    title: "Ideas in",
    accent: "motion.",
    label: "Technology & performance marketing",
    image: "motion",
    text: "From Lagos, we build brands, launch apps and run campaigns that win customers across Africa.",
    url: "#work",
  },
  {
    title: "12,500",
    accent: "installs.",
    label: "Bybit  /  App acquisition",
    image: "bybit",
    text: "A 32-day campaign in Nigeria put the Bybit app on thousands of phones.",
    url: "/work/bybit",
  },
  {
    title: "3,000",
    accent: "calls.",
    label: "Honey & Banana Connect  /  Paid media",
    image: "honey",
    text: "Four weeks of ads across Nigeria got people to pick up the phone.",
    url: "/work/honey-and-banana",
  },
];
export function Hero() {
  const [index, setIndex] = useState(0);
  const start = useRef<number[] | null>(null);
  function change(delta: number) {
    const next = (index + slides.length + delta) % slides.length;
    setIndex(next);
    sendGAEvent("event", "spotlight_view", { story: slides[next].image });
  }
  const slide = slides[index];
  return (
    <section
      className={"hero scene-" + slide.image}
      aria-label="Berth highlights"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.target instanceof Element && !e.target.closest("dialog")) {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
        }
      }}
      onTouchStart={(e) => {
        start.current =
          e.touches.length === 1 && !(e.target as Element).closest("dialog")
            ? [e.touches[0].clientX, e.touches[0].clientY]
            : null;
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const [x, y] = start.current,
          dx = x - e.changedTouches[0].clientX;
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > Math.abs(y - e.changedTouches[0].clientY) * 1.6
        )
          change(dx > 0 ? 1 : -1);
        start.current = null;
      }}
    >
      <div className="hero-art" key={slide.image}>
        <Image
          unoptimized
          src={"/studio/" + slide.image + ".webp"}
          fill
          alt=""
          {...(index === 0 ? { preload: true } : { loading: "eager" as const })}
        />
      </div>
      <div className="wrap hero-wrap">
        <div className="hero-content">
          <div aria-live="polite" aria-atomic="true">
            <div className="hero-lines" key={index}>
              <h1>
                <span className="eyebrow">
                  <span className="streaks" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  {slide.label}
                </span>{" "}
                {slide.title} <em>{slide.accent}</em>
              </h1>
              <p className="hero-text">{slide.text}</p>
            </div>
          </div>
          <div className="hero-actions">
            <Link className="pill" href={slide.url}>
              {index === 0 ? (
                <>
                  Our work <ArrowDown size={19} />
                </>
              ) : (
                <>
                  View project <ArrowUpRight size={18} />
                </>
              )}
            </Link>
            <Reel />
          </div>
        </div>
        <div className="hero-base spread">
          <Award />
          <div className="chooser">
            <div className="counter" aria-hidden="true">
              <b>0{index + 1}</b>
              <span>
                <i style={{ transform: "translateX(" + 100 * index + "%)" }} />
              </span>
              03
            </div>
            <button
              className="round"
              onClick={() => change(-1)}
              aria-label="Previous highlight"
            >
              <ArrowLeft size={22} />
            </button>
            <button
              className="round"
              onClick={() => change(1)}
              aria-label="Next highlight"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
