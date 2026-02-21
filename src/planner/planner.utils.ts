import { Transaction } from "./planner.types";

export const roundUpToNearest100 = (amount: number): number => {
  return Math.ceil((amount * 1.0) / 100) * 100.0;
};

export const calculateRemainder = (
  amount: number,
  ceilAmount: number,
): number => {
  return 1.0 * ceilAmount - amount;
};

export const sortByDateAscending = (
  transactions: Transaction[],
): Transaction[] => {
  return [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
};

export const calculateMaxInvestment = (wage: number): number => {
  return 0.1 * wage;
};
