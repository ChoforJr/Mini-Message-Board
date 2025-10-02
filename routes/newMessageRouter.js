import { Router } from "express";

const newMessageRouter = Router();

newMessageRouter.get("/", (req, res) => res.send("All other routes"));

export default newMessageRouter;
