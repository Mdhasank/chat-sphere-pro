import { StatusCodes } from "http-status-codes";
import { logger } from "../utils/logger.js";

export const notFoundHandler = (req, res) => {
  res.status(StatusCodes.NOT_FOUND).json({ message: "Route not found" });
};

export const errorHandler = (err, req, res, next) => {
  logger.error(err.stack || err.message);
  const status = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  res.status(status).json({
    message: err.message || "Internal server error"
  });
};
