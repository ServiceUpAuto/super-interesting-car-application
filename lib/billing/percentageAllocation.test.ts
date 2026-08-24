import { describe, expect, it } from "vitest";
import { InvalidPayerSharesError } from "./allocationStrategy.types";
import { PercentageAllocationStrategy } from "./percentageAllocation.strategy";

describe("PercentageAllocationStrategy", () => {
  const strategy = new PercentageAllocationStrategy();

  it("splits an invoice evenly between two payers", () => {
    expect(
      strategy.allocate(10_000, [
        { payerId: "fleet-1", percentage: 50 },
        { payerId: "insurer-1", percentage: 50 },
      ]),
    ).toEqual([
      { payerId: "fleet-1", amountCents: 5_000 },
      { payerId: "insurer-1", amountCents: 5_000 },
    ]);
  });

  it("handles an uneven percentage split", () => {
    expect(
      strategy.allocate(10_000, [
        { payerId: "fleet-1", percentage: 60 },
        { payerId: "insurer-1", percentage: 40 },
      ]),
    ).toEqual([
      { payerId: "fleet-1", amountCents: 6_000 },
      { payerId: "insurer-1", amountCents: 4_000 },
    ]);
  });

  it("gives the leftover cent to the first payer", () => {
    const allocations = strategy.allocate(10_001, [
      { payerId: "fleet-1", percentage: 60 },
      { payerId: "insurer-1", percentage: 40 },
    ]);

    expect(allocations[0].amountCents + allocations[1].amountCents).toBe(10_001);
  });

  it("rejects percentages that do not sum to 100", () => {
    expect(() =>
      strategy.allocate(10_000, [
        { payerId: "fleet-1", percentage: 50 },
        { payerId: "insurer-1", percentage: 30 },
      ]),
    ).toThrow(InvalidPayerSharesError);
  });
});
