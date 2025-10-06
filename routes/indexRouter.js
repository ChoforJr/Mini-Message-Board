import { Router } from "express";
import { links } from "../app.js";
import { messages } from "../app.js";

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", {
    messages: messages,
    links: links,
  });
});
indexRouter.post("/new", (req, res) => {
  messages.push({
    id: messages.length,
    text: req.body.message,
    user: req.body.user,
    added: new Date(),
  });
  res.redirect("/");
});

export default indexRouter;
