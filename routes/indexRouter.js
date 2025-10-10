import { Router } from "express";
import { addNewMessage, homePageGet } from "../controllers/messages.js";

const indexRouter = Router();

indexRouter.get("/", homePageGet);
indexRouter.post("/new", addNewMessage);

export default indexRouter;
