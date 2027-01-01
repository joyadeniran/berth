type Estimate = {
  invalid?: number;
  error?: string;
  cpi?: number;
  users?: number;
  cpa?: number;
};

export function estimate(fields: string[]): Estimate {
  const [budget, installs, rate] = fields.map((s) => s.trim());
  const number = (s: string) =>
    /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(s)
      ? Number(s.replaceAll(",", ""))
      : NaN;
  const spend = number(budget.replace(/^₦\s*/, ""));
  const target = number(installs);
  const percent = number(rate.replace(/%$/, ""));
  if (budget && !(spend > 0 && spend <= 1e12))
    return {
      invalid: 0,
      error:
        "Use a positive naira amount up to ₦1 trillion, with at most two decimal places.",
    };
  if (
    installs &&
    !(target > 0 && Number.isSafeInteger(target) && target <= 1e9)
  )
    return {
      invalid: 1,
      error: "Enter a whole number of installs from 1 to 1 billion.",
    };
  const cpi = budget && installs ? spend / target : undefined;
  if (rate && !(percent > 0 && percent <= 100))
    return {
      cpi,
      invalid: 2,
      error:
        "Enter a percentage above 0 and up to 100, with at most two decimal places.",
    };
  if (!rate || !cpi) return { cpi };
  const users = (target * percent) / 100;
  return { cpi, users, cpa: spend / users };
}
