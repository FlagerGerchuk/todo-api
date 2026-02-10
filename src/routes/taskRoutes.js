import { Router } from "express";
import { taskController } from "../controllers/taskController.js";

export const taskRoutes = Router();

taskRoutes.post("/", taskController.create);
taskRoutes.get("/", taskController.list);
taskRoutes.get("/:id", taskController.getById);
taskRoutes.patch("/:id", taskController.update);
taskRoutes.delete("/:id", taskController.remove);
