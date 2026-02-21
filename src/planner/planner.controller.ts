import { Request, Response } from "express";
import {
  FilterRequestBody,
  FilterResponse,
  ParseRequestBody,
  PlannerParseResponse,
  ValidatorRequestBody,
  ValidationResult,
} from "./planner.types";
import {
  parseTransactions,
  parseAndValidateTransactions,
} from "./planner.service";

export const parser = (
  req: Request<object, PlannerParseResponse, ParseRequestBody>,
  res: Response<PlannerParseResponse>,
): void => {
  const { transactions } = req.body;

  const response: PlannerParseResponse = parseTransactions(transactions ?? []);
  res.json(response);
};

export const validator = (
  req: Request<object, ValidationResult, ValidatorRequestBody>,
  res: Response<ValidationResult>,
): void => {
  const { wage, transactions } = req.body;

  const result: ValidationResult = parseAndValidateTransactions(
    transactions ?? [],
    wage,
  );

  res.json(result);
};

export const filter = (
  req: Request<object, FilterResponse, FilterRequestBody>,
  res: Response<FilterResponse>,
): void => {
  const { wage, transactions, q, p, k } = req.body;

  const { valid } = parseAndValidateTransactions(transactions ?? [], wage);
  res.json({ transactions: valid });
};

export const returnsNps = (_req: Request, res: Response): void => {
  res.json({ message: "returnsNps works" });
};

export const returnIndex = (_req: Request, res: Response): void => {
  res.json({ message: "returnIndex works" });
};

export const performance = (_req: Request, res: Response): void => {
  res.json({ message: "performance works" });
};
