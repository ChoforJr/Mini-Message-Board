import { Router } from "express";
import { createNewMessage } from "../controllers/messages.js";

const newMessageRouter = Router();

newMessageRouter.get("/", createNewMessage);

export default newMessageRouter;
