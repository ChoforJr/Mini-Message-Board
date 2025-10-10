import { Router } from "express";
import { getMessageByID } from "../controllers/messages.js";

const detailsRouter = Router();

detailsRouter.get("/:id", getMessageByID);

export default detailsRouter;
