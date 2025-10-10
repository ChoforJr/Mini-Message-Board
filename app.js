import express from "express";
import newMessageRouter from "./routes/newMessageRouter.js";
import indexRouter from "./routes/indexRouter.js";
import detailsRouter from "./routes/detailsRouter.js";
import path from "node:path";

const app = express();

export const links = [
  { href: "/", text: "All Messages" },
  { href: "new", text: "Create Message form" },
];

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use("/details", detailsRouter);
app.use("/new", newMessageRouter);
app.use("/", indexRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`listening on port ${PORT}!`);
});
