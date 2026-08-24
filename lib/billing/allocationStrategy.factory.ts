import {
  AllocationStrategyKind,
  type AllocationStrategy,
} from "./allocationStrategy.types";
import { PercentageAllocationStrategy } from "./percentageAllocation.strategy";

export class AllocationStrategyFactory {
  private readonly strategies = new Map<
    AllocationStrategyKind,
    AllocationStrategy
  >();

  constructor() {
    this.register(new PercentageAllocationStrategy());
  }

  register(strategy: AllocationStrategy): void {
    this.strategies.set(strategy.kind, strategy);
  }

  getStrategy(kind: AllocationStrategyKind): AllocationStrategy {
    const strategy = this.strategies.get(kind);
    if (!strategy) {
      throw new Error(`No allocation strategy registered for kind ${kind}`);
    }
    return strategy;
  }
}

export const allocationStrategyFactory = new AllocationStrategyFactory();
