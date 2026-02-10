import { HttpError } from "../utils/httpError.js";
import {
  createTaskSchema,
  updateTaskSchema,
  listTasksQuerySchema,
} from "../schemas/taskSchemas.js";
import { taskService } from "../services/taskService.js";

function parseOrThrow(schema, data) {
  const res = schema.safeParse(data);
  if (!res.success) {
    throw new HttpError(400, "Validation error", res.error.flatten());
  }
  return res.data;
}

export const taskController = {
  async create(req, res, next) {
    try {
      const dto = parseOrThrow(createTaskSchema, req.body);
      const task = await taskService.createTask(dto);
      res.status(201).json(task);
    } catch (e) {
      next(e);
    }
  },

  async list(req, res, next) {
    try {
      const query = parseOrThrow(listTasksQuerySchema, req.query);
      const { items, total } = await taskService.listTasks(query);

      res.json({
        items,
        page: query.page,
        limit: query.limit,
        total,
      });
    } catch (e) {
      next(e);
    }
  },

  async getById(req, res, next) {
    try {
      const task = await taskService.getTask(req.params.id);
      res.json(task);
    } catch (e) {
      next(e);
    }
  },

  async update(req, res, next) {
    try {
      const dto = parseOrThrow(updateTaskSchema, req.body);
      const task = await taskService.updateTask(req.params.id, dto);
      res.json(task);
    } catch (e) {
      next(e);
    }
  },

  async remove(req, res, next) {
    try {
      await taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (e) {
      next(e);
    }
  },
};
