import mongoose from "mongoose";

export const dbStatusMiddleware = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        message: "Service is unavailble, please try again."
      });
    }

    await mongoose.connection.db.admin().ping();

    next();
  } catch (error) {
    return res.status(503).json({
      message: "Service is unavailble, please try again."
    });
  }
};