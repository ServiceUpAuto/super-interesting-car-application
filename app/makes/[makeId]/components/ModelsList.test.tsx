import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ModelsList } from "./ModelsList";

vi.mock("../../../../data/makesAndModels", () => ({
  makesAndModels: [
    {
      id: 1,
      name: "Acura",
      models: [
        { id: 6946, modelName: "ILX" },
        { id: 6058, modelName: "MDX" },
      ],
    },
  ],
}));

describe("ModelsList", () => {
  it("renders every model for the make", () => {
    render(<ModelsList makeId={1} />);

    expect(screen.getByText("ILX")).toBeDefined();
    expect(screen.getByText("MDX")).toBeDefined();
  });

  it("renders an empty state when the make has no models", () => {
    render(<ModelsList makeId={999} />);

    expect(screen.getByText("No models for this make.")).toBeDefined();
  });
});
