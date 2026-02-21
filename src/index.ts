import express, { type Request, type Response } from "express";
import { setPlannerRoutes } from "./planner/planner.routes";

const app = express();
const port = 5477;

app.use(express.json());

app.get("/", (req, res) => {
  console.log("Wrokgin");
  res.send("WORKING");
});

app.use("/blackrock/challenge/v1", setPlannerRoutes());

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
