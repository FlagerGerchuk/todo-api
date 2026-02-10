import { prisma } from "../utils/prisma.js";

export const taskRepository = {
  create(data) {
    return prisma.task.create({ data });
  },

  findById(id) {
    return prisma.task.findUnique({ where: { id } });
  },

  updateById(id, data) {
    return prisma.task.update({ where: { id }, data });
  },

  deleteById(id) {
    return prisma.task.delete({ where: { id } });
  },

  async list({ status, q, page, limit }) {
    const where = {
      ...(status ? { status } : {}),
      ...(q
        ? {
            title: {
              contains: q,
            },
          }
        : {}),
    };

    const skip = (page - 1) * limit;

    const [total, items] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
    ]);

    return { total, items };
  },
};
