import { Router } from "express";
import {
  parser,
  validator,
  filter,
  returnsNps,
  returnIndex,
  performance,
} from "./planner.controller";

const router = Router();

export const setPlannerRoutes = (): Router => {
  router.get("/transactions\\:parse", parser);
  router.get("/transactions\\:validator", validator);
  router.get("/transactions\\:filter", filter);
  router.get("/return\\:nps", returnsNps);
  router.get("/return\\:index", returnIndex);
  router.get("/performance", performance);
  return router;
};
