import express from "express";
import routes from "./routes";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api", (_, res) => {
  res.json({ message: "server is healthy" });
});

app.use("/api", routes);

export default app;