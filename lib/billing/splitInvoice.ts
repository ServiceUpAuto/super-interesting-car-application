import { invoices } from "../../data/invoices";
import { allocationStrategyFactory } from "./allocationStrategy.factory";
import {
  AllocationStrategyKind,
  type PayerAllocation,
  type PayerShareInput,
} from "./allocationStrategy.types";

export interface InvoicePayerAllocation extends PayerAllocation {
  invoiceId: string;
}

const savedAllocations: InvoicePayerAllocation[] = [];

export function splitInvoice(
  invoiceId: string,
  payers: PayerShareInput[],
  strategyKind: AllocationStrategyKind = AllocationStrategyKind.Percentage,
): PayerAllocation[] {
  const invoice = invoices.find((candidate) => candidate.id === invoiceId);
  if (!invoice) {
    throw new Error(`Invoice ${invoiceId} not found`);
  }

  const strategy = allocationStrategyFactory.getStrategy(strategyKind);
  const allocations = strategy.allocate(invoice.totalCents, payers);

  savedAllocations.push(
    ...allocations.map((allocation) => ({
      invoiceId: invoice.id,
      ...allocation,
    })),
  );

  return allocations;
}
