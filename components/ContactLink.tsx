"use client";

import type { ReactNode } from "react";
import { sendGAEvent } from "./Analytics";
import { CONTACT_EMAIL } from "@/lib/contact";

export function ContactLink({
  placement,
  phone,
  children,
}: {
  placement: "footer" | "form" | "menu";
  phone?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={phone ? "tel:+2348165807581" : "mailto:" + CONTACT_EMAIL}
      onClick={(e) => {
        if (placement === "menu") e.currentTarget.closest("dialog")?.close();
        sendGAEvent("event", phone ? "phone_click" : "email_click", {
          placement,
        });
      }}
    >
      {children}
    </a>
  );
}
