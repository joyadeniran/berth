"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { sendGAEvent } from "./Analytics";
import { ArrowUpRight, Check, X } from "lucide-react";
import { ContactLink } from "./ContactLink";
import { CONTACT_EMAIL, CONTACT_ENDPOINT } from "@/lib/contact";
import { usePathname } from "next/navigation";
import { goals } from "@/lib/studio";

type Brief = { source: string; goal?: string };
const BriefContext = createContext<(brief: Brief) => void>(() => {});
export function StartCampaignButton({
  children,
  source,
  goal,
  className = "",
}: Brief & { children?: ReactNode; className?: string }) {
  const open = useContext(BriefContext);
  const path = usePathname();
  const routeGoal =
    path === "/services/app-user-acquisition-nigeria"
      ? "Grow an app"
      : path === "/services/media-buying-nigeria"
        ? "Run a campaign"
        : undefined;
  return (
    <button
      className={"pill " + className}
      aria-haspopup="dialog"
      onClick={() => open({ source, goal: goal ?? routeGoal })}
    >
      {children || (
        <>
          Start a project <ArrowUpRight size={20} />
        </>
      )}
    </button>
  );
}

export function CampaignModalProvider({ children }: { children: ReactNode }) {
  const modal = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [state, update] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [brief, setBrief] = useState<Brief>({ source: "" });
  const pending = useRef(false);
  const goalEdited = useRef(false);

  function open(next: Brief) {
    if (state === "sent") {
      form.current?.reset();
      goalEdited.current = false;
      update("idle");
    }
    if (!pending.current) {
      setBrief(next);
      const goal = form.current?.elements.namedItem(
        "goal",
      ) as HTMLSelectElement | null;
      if (
        goal &&
        !goalEdited.current &&
        !form.current?.querySelector<HTMLTextAreaElement>("textarea")?.value
      )
        goal.value = next.goal || "";
    }
    modal.current?.showModal();
    if (modal.current) modal.current.scrollTop = 0;
    sendGAEvent("event", "project_open", { placement: next.source });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || state === "sent") return;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) || "").trim();
    if (get("_honey")) return;
    const payload = {
      name: get("name"),
      email: get("email"),
      company: get("company"),
      goal: get("goal"),
      budget: get("budget"),
      message: get("message"),
      source: brief.source,
      _template: "table",
      _captcha: "false",
      _honey: "",
      _subject: "New Berth enquiry — " + (get("goal") || "Project brief"),
    };
    pending.current = true;
    update("sending");
    try {
      const result = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      if (!result.ok || String((await result.json()).success) !== "true")
        throw new Error("Unconfirmed");
      update("sent");
      form.current?.reset();
      sendGAEvent("event", "generate_lead", { placement: brief.source });
    } catch {
      update("error");
      sendGAEvent("event", "brief_unconfirmed", { placement: brief.source });
    } finally {
      pending.current = false;
    }
  }

  return (
    <BriefContext.Provider value={open}>
      {children}
      <dialog
        ref={modal}
        className="brief"
        aria-labelledby="brief-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="brief-inside">
          <button
            className="icon exit"
            aria-label="Close project form"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <div className="eyebrow">New business</div>
          <h2 id="brief-title">
            {state === "sent" ? "Brief received." : "Start a project."}
          </h2>
          {state === "sent" && (
            <div role="status" className="success">
              <Check />
              Thanks for getting in touch. Our team will reply by email.
            </div>
          )}
          <form ref={form} hidden={state === "sent"} onSubmit={submit}>
            <input
              type="text"
              name="_honey"
              hidden
              autoComplete="off"
              tabIndex={-1}
            />
            <fieldset disabled={state === "sending"}>
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                  placeholder="Full name"
                />
              </label>
              <label>
                Work email
                <input
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  maxLength={254}
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Company <small>(optional)</small>
                <input
                  autoComplete="organization"
                  name="company"
                  maxLength={120}
                  placeholder="Company name"
                />
              </label>
              <label>
                Project goal
                <select
                  name="goal"
                  required
                  defaultValue=""
                  onChange={() => {
                    goalEdited.current = true;
                  }}
                >
                  <option value="" disabled>
                    Choose a goal
                  </option>
                  {goals.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <label className="span">
                Budget <small>(optional)</small>
                <input
                  name="budget"
                  maxLength={100}
                  placeholder="Amount and currency, or still deciding"
                />
              </label>
              <label className="span">
                Project brief
                <textarea
                  required
                  onChange={(e) =>
                    e.currentTarget.setCustomValidity(
                      e.currentTarget.value.trim()
                        ? ""
                        : "Please describe your project.",
                    )
                  }
                  name="message"
                  maxLength={3000}
                  rows={3}
                  placeholder="What do you want to achieve, where and by when?"
                />
              </label>
            </fieldset>
            {state === "error" && (
              <div className="failure" role="alert">
                We couldn’t confirm delivery. Your brief is still here. Please
                retry or email us directly.
              </div>
            )}
            <button className="pill black" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send brief"}{" "}
              <ArrowUpRight size={20} />
            </button>
          </form>
          <p className="direct">
            Email us directly at{" "}
            <ContactLink placement="form">{CONTACT_EMAIL}</ContactLink>
          </p>
        </div>
      </dialog>
    </BriefContext.Provider>
  );
}
