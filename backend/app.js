import express from "express";
import cors from "cors";
import morgan from "morgan";
import userAuth from './modules/user/user.routes.js'

const app = express();

// Global Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use('api/user',userAuth)

// Test route
app.get("/", (req, res) => {
  res.json({ message: "AthleteWears API running ✔️" });
});

export default app;

