// src/controllers/project.controller.ts

import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import fs from "fs";
import path from "path";
import { TechStack } from "@prisma/client";
import { createProjectPaths } from "../config/projectPaths";

/**
 * Create Project
 */
export const createProject = async (req: Request, res: Response) => {
	try {
		const { name, techStack, clerkId } = req.body;
		const stack = await prisma.techStack.findUnique({
			where: { name: techStack },
		});
		if (!stack) {
			return res.status(400).json({
				success: false,
				message: "invalid tech stack",
			});
		}
		const user = await prisma.user.findUnique({
			where: { clerkId },
		});

		if (!user) {
			return res.status(400).json({
				success: false,
				message: "invalid user",
			});
		}
		if (!name) {
			return res.status(400).json({
				success: false,
				message: "Project name is required",
			});
		}

		const project = await prisma.project.create({
			data: {
				name,
				userId: user.id,
				techStackId: stack.id,
			},
		});
		const paths =  createProjectPaths(project.id.toString())
		
		// Create folders
		paths.createBaseDir();
		paths.createProjectDir();

		return res.status(201).json({
			success: true,
			data: project,
		});
	} catch (error) {
		console.error("Create Project Error:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to create project",
		});
	}
};

/**
 * Get All Projects
 */
export const getProjects = async (_: Request, res: Response) => {
	try {
		const projects = await prisma.project.findMany({
			orderBy: {
				createdAt: "desc",
			},
		});

		return res.status(200).json({
			success: true,
			data: projects,
		});
	} catch (error) {
		console.error("Get Projects Error:", error);
		return res.status(500).json({
			success: false,
			message: "Failed to fetch projects",
		});
	}
};

/**
 * Get Project By ID
 */
export const getProjectById = async (req: Request, res: Response) => {
	try {
		const { id } = req.params;

		const project = await prisma.project.findUnique({
			where: { id: Number(id) },
			include: {
				techStack: true,
			},
		});

		if (!project) {
			return res.status(404).json({
				success: false,
				message: "Project not found",
			});
		}

		return res.status(200).json({
			success: true,
			data: project,
		});
	} catch (error) {
		console.error("Get Project Error:", error);
		return res.status(500).json({
			success: false,
			message: "Error fetching project",
		});
	}
};

export const getProjectTechStack = async (req: Request, res: Response) => {
	try {
		const techStacks = await prisma.techStack.findMany({
			orderBy: {
				id: "desc",
			},
		});

		return res.status(200).json({
			success: true,
			data: techStacks,
		});
	} catch (error) {
		return res.status(500).json({
			success: false,
			message: "Failed to fetch tech stack",
		});
	}
};

/**
 * Delete Project
 */
// export const deleteProject = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     const project = await prisma.project.findUnique({
//       where: { id },
//     });

//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: "Project not found",
//       });
//     }

//     await prisma.project.delete({
//       where: { id },
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Project deleted successfully",
//     });
//   } catch (error) {
//     console.error("Delete Project Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to delete project",
//     });
//   }
// };
