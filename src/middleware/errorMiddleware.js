export const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  const databaseErrorNames = [
    "MongoNetworkError",
    "MongoServerSelectionError",
    "MongooseServerSelectionError"
  ];

  if (
    databaseErrorNames.includes(error.name) ||
    error.message?.includes("ECONNREFUSED")
  ) {
    return res.status(503).json({
      message: "Service is unavailble, please try again."
    });
  }

  if (error.message === "No available license plates.") {
    return res.status(409).json({
      message: "No available license plates."
    });
  }

  return res.status(500).json({
    message: "Internal server error."
  });
};