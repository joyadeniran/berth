import test from "node:test";
import assert from "node:assert/strict";
import { estimate } from "../lib/estimate.ts";

test("local budget formats and optional activation rate", () => {
  assert.deepEqual(estimate(["₦500,000", "2,000", "25%"]), {
    cpi: 250,
    users: 500,
    cpa: 1000,
  });
  assert.deepEqual(estimate(["1,200.50", "2", ""]), { cpi: 600.25 });
  assert.equal(estimate(["100", "5", "100"]).cpa, 20);
  assert.equal(estimate(["100", "5", "1"]).cpa, 2000);
  assert.equal(estimate(["", "", ""]).cpi, undefined);
});
test("no fabricated results for invalid assumptions", () => {
  for (const value of ["-2", "0", "1e4", "1,2", "abc", "Infinity"]) {
    assert.equal(estimate([value, "10", "5"]).invalid, 0);
  }
  assert.equal(estimate(["500", "1.5", "25"]).invalid, 1);
  for (const value of ["0", "101", "-1", "%"]) {
    assert.deepEqual(
      [
        estimate(["500", "2", value]).invalid,
        estimate(["500", "2", value]).cpi,
      ],
      [2, 250],
    );
  }
});
