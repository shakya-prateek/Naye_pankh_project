export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  let status = res.statusCode >= 400 ? res.statusCode : 500;
  let message = error.message || "Something went wrong.";

  if (error.name === "CastError") {
    status = 404;
    message = "Record not found.";
  }
  if (error.name === "ValidationError") {
    status = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(" ");
  }
  if (error.code === 11000) {
    status = 409;
    message = "A record with that value already exists.";
  }

  if (process.env.NODE_ENV !== "production") {
    console.error(error);
  }

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: error.stack }),
  });
}
