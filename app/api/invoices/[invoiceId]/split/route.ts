import { NextResponse } from "next/server";
import {
  AllocationStrategyKind,
  InvalidPayerSharesError,
  type PayerShareInput,
} from "../../../../../lib/billing/allocationStrategy.types";
import { splitInvoice } from "../../../../../lib/billing/splitInvoice";

interface SplitInvoiceBody {
  payers?: unknown;
  strategy?: AllocationStrategyKind;
}

function isPayerShare(value: unknown): value is PayerShareInput {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const share = value as Record<string, unknown>;
  return (
    typeof share.payerId === "string" &&
    share.payerId.length > 0 &&
    typeof share.percentage === "number" &&
    share.percentage >= 0 &&
    share.percentage <= 100
  );
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ invoiceId: string }> },
) {
  const { invoiceId } = await params;
  const { payers, strategy }: SplitInvoiceBody = await request.json();

  if (
    !Array.isArray(payers) ||
    payers.length === 0 ||
    !payers.every(isPayerShare)
  ) {
    return NextResponse.json(
      { error: "payers must be a non-empty array of { payerId, percentage }" },
      { status: 400 },
    );
  }

  if (
    strategy !== undefined &&
    strategy !== AllocationStrategyKind.Percentage
  ) {
    return NextResponse.json(
      { error: `Unsupported allocation strategy ${String(strategy)}` },
      { status: 400 },
    );
  }

  try {
    const allocations = splitInvoice(
      invoiceId,
      payers,
      strategy ?? AllocationStrategyKind.Percentage,
    );
    return NextResponse.json({ invoiceId, allocations });
  } catch (error) {
    if (error instanceof InvalidPayerSharesError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Unable to split invoice" },
      { status: 500 },
    );
  }
}
