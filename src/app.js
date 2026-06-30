import express from "express";
import helmet from "helmet";
import compression from "compression";
import cors from "cors";
import rateLimit from "express-rate-limit";

import licensePlateRoutes from "./routes/licensePlateRoutes.js";
import { apiKeyMiddleware } from "./middleware/apiKeyMiddleware.js";
import { dbStatusMiddleware } from "./middleware/dbStatusMiddleware.js";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

const app = express();

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests, please try again later."
  }
});

app.use(limiter);

app.use(
  "/license-plates",
  apiKeyMiddleware,
  dbStatusMiddleware,
  licensePlateRoutes
);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;