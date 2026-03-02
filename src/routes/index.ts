// src/routes/index.ts

import { Router } from "express";
import projectRoutes from "./project.routes";
import userRoutes from "./user.routes";

const router = Router();

// Mount all feature routes here
router.use("/project", projectRoutes);
router.use("/user", userRoutes);

export default router;