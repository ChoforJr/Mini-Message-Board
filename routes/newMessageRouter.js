import { Router } from "express";
import { links } from "../app.js";

const newMessageRouter = Router();

newMessageRouter.get("/", (req, res) => {
  res.render("form", { links: links });
});

export default newMessageRouter;
