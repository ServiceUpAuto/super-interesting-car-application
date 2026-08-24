export interface Invoice {
  id: string;
  vehicle: string;
  totalCents: number;
}

export const invoices: Invoice[] = [
  { id: "RO-1041", vehicle: "2021 Acura MDX", totalCents: 10_000 },
  { id: "RO-1042", vehicle: "2019 Ford Transit", totalCents: 10_001 },
  { id: "RO-1043", vehicle: "2022 Toyota Tacoma", totalCents: 48_250 },
  { id: "RO-1044", vehicle: "2020 Honda Odyssey", totalCents: 7_499 },
];
