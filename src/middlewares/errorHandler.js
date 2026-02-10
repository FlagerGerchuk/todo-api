import { HttpError } from "../utils/httpError.js";

export function errorHandler(err, req, res, next) {
  const isHttp = err instanceof HttpError;

  const status = isHttp ? err.status : 500;
  const message = isHttp ? err.message : "Internal Server Error";

  // єдиний формат помилок
  const payload = {
    error: {
      message,
      ...(isHttp && err.details ? { details: err.details } : {}),
    },
  };

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json(payload);
}
