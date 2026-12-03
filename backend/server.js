import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { connectDb } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// db connection
connectDb();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Real Estate API is running!");
});

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
