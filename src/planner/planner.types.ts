export interface Transaction {
  date: string;
  amount: number;
}

export interface StartEndTimestamp {
  start: string;
  end: string;
}

export interface ParsedTransaction extends Transaction {
  remanent: number;
  ceiling: number;
}

export interface InvalidTransaction extends ParsedTransaction {
  message: string;
}

export interface ValidationResult {
  valid: ParsedTransaction[];
  invalid: InvalidTransaction[];
}

export interface FixedAmmountOverride extends StartEndTimestamp {
  fixed: number;
}

export interface ExtraAmountAddition extends StartEndTimestamp {
  extra: number;
}

export interface SavingByDates extends StartEndTimestamp {
  amount: number;
  profit: number;
  taxBenefit: number;
}

// Request And Response Types ONly

export type PlannerParseResponse = ParsedTransaction[];

export interface ParseRequestBody {
  transactions: Transaction[];
}

export interface ValidatorRequestBody {
  wage: number;
  transactions: Transaction[];
}

export interface FilterRequestBody extends ValidatorRequestBody {
  p: FixedAmmountOverride[];
  q: ExtraAmountAddition[];
  k: StartEndTimestamp[];
}

export interface FilterResponse {
  transactions: ParsedTransaction[];
}

export interface ReturnsResquestBody extends FilterRequestBody {
  age: number;
  inflation: number;
}

export interface ReturnsResonse {
  totalTransactionsAmount: number;
  totalCeiling: number;
  savingByDates: SavingByDates[];
}
