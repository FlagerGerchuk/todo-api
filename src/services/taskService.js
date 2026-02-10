import { HttpError } from "../utils/httpError.js";
import { taskRepository } from "../repositories/taskRepository.js";

export const taskService = {
  createTask(data) {
    return taskRepository.create(data);
  },

  async getTask(id) {
    const task = await taskRepository.findById(id);
    if (!task) throw new HttpError(404, "Task not found");
    return task;
  },

  async updateTask(id, data) {
    const existing = await taskRepository.findById(id);
    if (!existing) throw new HttpError(404, "Task not found");
    return taskRepository.updateById(id, data);
  },

  async deleteTask(id) {
    const existing = await taskRepository.findById(id);
    if (!existing) throw new HttpError(404, "Task not found");
    await taskRepository.deleteById(id);
  },

  listTasks(params) {
    return taskRepository.list(params);
  },
};
