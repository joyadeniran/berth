"use client";

import { useSyncExternalStore } from "react";
import {
  GoogleAnalytics,
  sendGAEvent as send,
} from "@next/third-parties/google";
import { origin } from "@/lib/studio";

const subscribe = () => () => {};
const live = () => window.location.origin === origin;
const server = () => false;

export function Analytics() {
  const enabled = useSyncExternalStore(subscribe, live, server);
  return enabled ? <GoogleAnalytics gaId="G-5V2CG74RWK" /> : null;
}

// A blocked or unavailable analytics library must never make an accepted
// submission look like a failure. Pass only site-defined labels to this helper.
export function sendGAEvent(
  action: "event",
  name: string,
  params?: Record<string, string>,
) {
  if (!live()) return;
  try {
    if (params) send(action, name, params);
    else send(action, name);
  } catch {
    // The website remains usable without tracking.
  }
}
