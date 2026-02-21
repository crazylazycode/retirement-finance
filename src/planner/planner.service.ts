import {
  Transaction,
  InvalidTransaction,
  ParsedTransaction,
  PlannerParseResponse,
  ValidationResult,
} from "./planner.types";
import {
  calculateMaxInvestment,
  calculateRemainder,
  roundUpToNearest100,
  sortByDateAscending,
} from "./planner.utils";

export const parseTransactions = (
  data: Transaction[],
): PlannerParseResponse => {
  return data?.map((transaction) => {
    const ceiling = roundUpToNearest100(transaction.amount);
    const remanent = calculateRemainder(transaction.amount, ceiling);
    return {
      ...transaction,
      ceiling,
      remanent,
    };
  });
};

export const validateTransactions = (
  data: ParsedTransaction[],
  maxWage: number,
): ValidationResult => {
  const valid: ParsedTransaction[] = [];
  const invalid: InvalidTransaction[] = [];
  let totalInvested = 0;

  for (let i = 0; i < data.length; i++) {
    const transaction = data[i];
    const prevTransaction = data[i - 1];
    if (transaction.amount < 0) {
      invalid.push({ ...data[i], message: "Negative amounts are not allowed" });
      continue;
    }

    if (
      i > 0 &&
      transaction.date === prevTransaction.date &&
      transaction.amount === prevTransaction.amount
    ) {
      invalid.push({ ...transaction, message: "Duplicate transaction" });
      continue;
    }

    if (totalInvested + transaction.remanent > maxWage) {
      invalid.push({ ...transaction, message: "Exceeds maximum wage limit" });
      continue;
    }

    totalInvested += transaction.remanent;
    valid.push(transaction);
  }

  return { valid, invalid };
};

export const parseAndValidateTransactions = (
  transactions: Transaction[],
  wage: number,
): ValidationResult => {
  const sorted = sortByDateAscending(transactions);
  const parsed = parseTransactions(sorted);
  const maxInvestment = calculateMaxInvestment(wage);
  return validateTransactions(parsed, maxInvestment);
};
