// src/routes/project.routes.ts

import { Router } from "express";
import {
  createProject,
  // getProjects,
  getProjectById,
  // deleteProject,
  getProjectTechStack
} from "../controllers/project.controller";

const router = Router();

// // Create project
router.post("/", createProject);

// // Get all projects
// router.get("/", getProjects);

// // Get single project
router.get("/tech-stack", getProjectTechStack);
router.get("/:id", getProjectById);

// // Delete project
// router.delete("/:id", deleteProject);

export default router;