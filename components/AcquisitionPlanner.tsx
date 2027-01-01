"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { estimate } from "@/lib/estimate";

const money = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
const amount = (n: number) => (n < 0.01 ? "Under ₦0.01" : money.format(n));

const inputs = [
  ["Media budget (₦)", "e.g. 500,000", "decimal"],
  ["Target installs", "e.g. 2,000", "numeric"],
  ["Activation rate (%)", "e.g. 25", "decimal"],
] as const;

export function AcquisitionPlanner() {
  const [values, setValues] = useState(["", "", ""]);
  const result = estimate(values);
  return (
    <section
      className="planner space"
      id="calculator"
      aria-labelledby="calc-title"
    >
      <div className="wrap split">
        <div>
          <div className="eyebrow">Campaign planner</div>
          <h2 id="calc-title">
            Cost per install <em>calculator.</em>
          </h2>
          <p>
            Enter your media budget and install goal to see the average cost per
            install you can afford. Then add the share of new users you expect
            to take a first action, such as placing an order.
          </p>
          <p className="fine">
            Use your own assumptions. Estimates exclude agency fees and
            production. Your figures stay in this tab.
          </p>
        </div>
        <div className="sheet">
          {inputs.map(([label, hint, mode], i) => (
            <label key={label}>
              <span>
                {label}
                {i === 2 && <small>Optional</small>}
              </span>
              <input
                type="text"
                inputMode={mode}
                maxLength={20}
                autoComplete="off"
                value={values[i]}
                placeholder={hint}
                aria-invalid={result.invalid === i}
                aria-describedby={
                  result.invalid === i ? "plan-error" : undefined
                }
                onChange={(e) => {
                  const value = e.currentTarget.value;
                  setValues((old) =>
                    old.map((entry, j) => (i === j ? value : entry)),
                  );
                }}
              />
            </label>
          ))}
          <div role="status" aria-atomic="true">
            {result.error && <p id="plan-error">{result.error}</p>}
            <dl>
              <div>
                <dt>Target CPI</dt>
                <dd>{result.cpi ? amount(result.cpi) : "—"}</dd>
              </div>
              <div>
                <dt>Expected activations</dt>
                <dd>
                  {result.users === undefined
                    ? "—"
                    : result.users < 1
                      ? "Under 1"
                      : Math.round(result.users).toLocaleString("en-NG")}
                </dd>
              </div>
              <div>
                <dt>Cost per activation</dt>
                <dd>{result.cpa ? amount(result.cpa) : "—"}</dd>
              </div>
            </dl>
          </div>
          <button
            type="button"
            className="reset"
            onClick={() => setValues(["", "", ""])}
          >
            <RotateCcw size={16} /> Reset figures
          </button>
        </div>
      </div>
    </section>
  );
}
