import express from "express";
import cors from "cors";
import { connectDB } from "./DB/Database.js";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import transactionRoutes from "./Routers/Transactions.js";
import userRoutes from "./Routers/userRouter.js";

dotenv.config();
const app = express();
const port = process.env.PORT;

// ✅ Connect DB
connectDB();

// ✅ SINGLE CORS CONFIG (IMPORTANT)
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://money-map-lake.vercel.app"
    ],
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Routes
app.use("/api/v1", transactionRoutes);
app.use("/api/auth", userRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});