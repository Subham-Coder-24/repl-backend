// src/routes/project.routes.ts

import { Router } from "express";
import {
  createUser,
//   getProjects,
  // getProjectById,
  // deleteProject,
} from "../controllers/user.controller";

const router = Router();

// // Create project
router.post("/", createUser);

// // Get all projects
// router.get("/", getProjects);

// // Get single project
// router.get("/:id", getProjectById);

// // Delete project
// router.delete("/:id", deleteProject);

export default router;