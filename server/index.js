import express from "express";
import { router } from "./routes/routes.js";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import * as dotenv from "dotenv";
import { connectDB } from "./db.js";

dotenv.config();

const PORT = process.env.PORT;

const app = express();

app.use(helmet());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const corsOptions = {
  origin: "*",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
};
app.use(cors(corsOptions));
app.use("/api", router);

// Initialize database and start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ The App is listening at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
