import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import uploadRoutes from "./modules/upload/upload.routes"

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/upload", uploadRoutes);

export default app;