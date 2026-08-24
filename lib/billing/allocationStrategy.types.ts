export enum AllocationStrategyKind {
  Percentage = "percentage",
}

export interface PayerShareInput {
  payerId: string;
  percentage: number;
}

export interface PayerAllocation {
  payerId: string;
  amountCents: number;
}

export class InvalidPayerSharesError extends Error {}

/**
 * Contract for every way an invoice total can be divided across payers.
 * Implementations are registered with AllocationStrategyFactory so new
 * allocation models (fixed amounts, tiered splits, deductible-first) can be
 * added later without touching the split logic.
 */
export interface AllocationStrategy {
  readonly kind: AllocationStrategyKind;
  allocate(totalCents: number, payers: PayerShareInput[]): PayerAllocation[];
}

export abstract class BaseAllocationStrategy implements AllocationStrategy {
  abstract readonly kind: AllocationStrategyKind;

  abstract allocate(
    totalCents: number,
    payers: PayerShareInput[],
  ): PayerAllocation[];

  protected assertSharesAreValid(payers: PayerShareInput[]): void {
    const total = payers.reduce((sum, payer) => sum + payer.percentage, 0);
    if (Math.abs(total - 100) > 0.01) {
      throw new InvalidPayerSharesError(
        `Payer percentages must sum to 100, received ${total}`,
      );
    }
  }
}
