import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import memberRouter from "./routes/member.routes.js";
import projectRouter from "./routes/project.routes.js";
import { swaggerDocs } from './swagger.js';

dotenv.config();
connectDB();
const app = express();
app.use(cors());
app.use(express.json());
swaggerDocs(app);

app.use("/member", memberRouter);
app.use("/project", projectRouter);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
