import {
  AllocationStrategyKind,
  BaseAllocationStrategy,
  type PayerAllocation,
  type PayerShareInput,
} from "./allocationStrategy.types";

export class PercentageAllocationStrategy extends BaseAllocationStrategy {
  readonly kind = AllocationStrategyKind.Percentage;

  allocate(totalCents: number, payers: PayerShareInput[]): PayerAllocation[] {
    this.assertSharesAreValid(payers);

    const allocations = payers.map((payer) => ({
      payerId: payer.payerId,
      amountCents: Math.round(totalCents * (payer.percentage / 100)),
    }));

    // Rounding each share on its own can leave the invoice short by a cent or
    // two, so give whatever is left over to the first payer.
    const distributed = allocations.reduce(
      (sum, allocation) => sum + allocation.amountCents,
      0,
    );
    const remainder = totalCents - distributed;
    if (remainder > 0) {
      allocations[0].amountCents += remainder;
    }

    console.log(`Allocated ${totalCents} cents across ${payers.length} payers`);

    return allocations;
  }
}
