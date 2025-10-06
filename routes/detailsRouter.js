import { Router } from "express";
import { links } from "../app.js";
import { messages } from "../app.js";

const detailsRouter = Router();

detailsRouter.get("/:id", (req, res) => {
  const messageId = req.params.id;
  let message = messages.find((item) => item.id === parseInt(messageId));
  res.render("details", {
    message: message,
  });
});

export default detailsRouter;
