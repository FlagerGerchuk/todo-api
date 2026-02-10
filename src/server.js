import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";

import { taskRoutes } from "./routes/taskRoutes.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    message: "TODO API is running",
    endpoints: {
      health: "GET /health",
      tasks: {
        list: "GET /tasks",
        create: "POST /tasks",
        getById: "GET /tasks/:id",
        update: "PATCH /tasks/:id",
        delete: "DELETE /tasks/:id",
      },
    },
  });
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/tasks", taskRoutes);

app.get("/favicon.ico", (req, res) => res.status(204).end());

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
