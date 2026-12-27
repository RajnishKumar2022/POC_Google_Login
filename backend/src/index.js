import express from "express";
import { router } from "./routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"

function createApplication() {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // 1. Configure CORS (origin cannot be "*" when credentials is true)
  app.use(
    cors({
      origin: "http://localhost:5173", // Exact frontend URL
      credentials: true, // Allow cookies to be sent
    }),
  );

  app.get("/", (req, res) => {
    res.json({
      message: "All goooodddd from serverrrrrrrrr.....",
    });
  });

  // 2. Parse cookies into req.cookies
  app.use(cookieParser());
  app.use("/api/v0", router);

  return app;
}

export { createApplication };
