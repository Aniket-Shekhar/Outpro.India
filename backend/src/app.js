import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import leadRoutes from "./routes/leadRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

app.use(helmet());
app.use(compression());
app.use(morgan("dev"));
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || "http://localhost:3000"
  })
);
app.use(express.json({ limit: "100kb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200
  })
);

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "outpro-india-backend" });
});

app.use("/api/leads", leadRoutes);
app.use("/api/admin", adminRoutes);

app.use((error, req, res, next) => {
  const message = process.env.NODE_ENV === "production" ? "Internal server error." : error.message;
  res.status(500).json({ success: false, message });
});

export default app;
