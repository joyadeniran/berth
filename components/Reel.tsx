"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { Logo } from "./Logo";

const beats = [
  {
    at: 0,
    image: "motion",
    title: "Ideas in",
    line: "motion.",
    label: "Berth Tech Agency",
    position: "100%",
  },
  {
    at: 2,
    image: "space",
    title: "Built in",
    line: "Africa.",
    label: "Strategy   /   Technology   /   Media",
    position: "73%",
  },
  {
    at: 4,
    image: "bybit",
    title: "12,500",
    line: "app installs",
    label: "Bybit   /   32 days",
    position: "83%",
  },
  {
    at: 7,
    image: "salonpas",
    title: "116,000",
    line: "ad clicks",
    label: "Salonpas   /   Nigeria",
    position: "75%",
  },
  {
    at: 10,
    image: "honey",
    title: "3,000",
    line: "phone calls",
    label: "Honey & Banana Connect   /   28 days",
    position: "87%",
  },
  {
    at: 13,
    image: "binance",
    title: "10,000+",
    line: "app installs",
    label: "Binance   /   25 days",
    position: "70%",
  },
  {
    at: 16,
    image: "motion",
    title: "Impact in",
    line: "market.",
    label: "Technology + performance marketing",
    position: "100%",
  },
  {
    at: 18,
    image: "curve",
    title: "",
    line: "",
    label: "berth.agency",
    position: "70%",
  },
];
function time(t: number) {
  return "0:" + Math.floor(t).toString().padStart(2, "0");
}

export function Reel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLAudioElement>(null);
  const [opened, setOpened] = useState(false);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ended, setEnded] = useState(false);
  const beat = beats.filter((b) => current >= b.at).at(-1)!;
  function toggle() {
    const sound = track.current!;
    if (!sound.paused) {
      sound.pause();
      return;
    }
    setFailed(false);
    if (sound.ended) sound.currentTime = 0;
    setEnded(false);
    sound.play().catch((err) => {
      if (err.name !== "AbortError") setFailed(true);
    });
  }
  function open() {
    setOpened(true);
    setCurrent(0);
    track.current!.currentTime = 0;
    dialog.current?.showModal();
    toggle();
    sendGAEvent("event", "reel_start");
  }
  return (
    <>
      <button className="watch" onClick={open} aria-haspopup="dialog">
        <span className="round">
          <Play size={15} fill="currentColor" />
        </span>
        Play showreel
      </button>
      <dialog
        className="reel"
        aria-label="Berth showreel"
        ref={dialog}
        onClose={() => {
          track.current?.pause();
          setOpened(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === " " && e.target === dialog.current) {
            e.preventDefault();
            toggle();
          }
        }}
      >
        <audio
          preload="none"
          ref={track}
          src="/studio/stride.mp3"
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setEnded(true);
            sendGAEvent("event", "reel_complete");
          }}
        />
        {opened && (
          <div className={"player" + (playing ? " running" : "")}>
            <div className="footage" onClick={toggle}>
              {beats.map((b, i) => (
                <div key={i} className={"still" + (b === beat ? " live" : "")}>
                  <Image
                    fill
                    unoptimized
                    loading="eager"
                    alt=""
                    src={"/studio/" + b.image + ".webp"}
                    style={{ objectPosition: b.position + " center" }}
                  />
                </div>
              ))}
              <div key={beat.at} className="kinetic">
                {beat.title ? (
                  <>
                    <span>{beat.title}</span>
                    <em>{beat.line}</em>
                  </>
                ) : (
                  <Logo height={86} />
                )}
                <small>{beat.label}</small>
              </div>
              {failed && (
                <p className="track-error" role="alert">
                  Playback paused. Press play to retry.
                </p>
              )}
            </div>
            <button
              aria-label="Close showreel"
              className="icon exit"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <div className="controls">
              <button
                className="icon"
                aria-label={playing ? "Pause" : ended ? "Replay" : "Play"}
                onClick={toggle}
              >
                {playing ? <Pause /> : ended ? <RotateCcw /> : <Play />}
              </button>
              <span>{time(current)}</span>
              <input
                aria-label="Showreel position"
                type="range"
                min="0"
                max="20"
                step=".1"
                value={Math.min(current, 20)}
                onChange={(e) => {
                  setEnded(false);
                  track.current!.currentTime = Number(e.target.value);
                  setCurrent(Number(e.target.value));
                }}
              />
              <span>0:20</span>
              <button
                className="icon"
                aria-label={muted ? "Unmute" : "Mute"}
                onClick={() => {
                  track.current!.muted = !muted;
                  setMuted(!muted);
                }}
              >
                {muted ? <VolumeX /> : <Volume2 />}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
