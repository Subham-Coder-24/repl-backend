import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

/**
 * Create or Sync User
 */
export const createUser = async (req: Request, res: Response) => {
  try {
    const { clerkId, email, name } = req.body;

    // ✅ Validate required fields
    if (!clerkId || !email) {
      return res.status(400).json({
        success: false,
        message: "clerkId and email are required",
      });
    }

    // ✅ Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { clerkId },
    });

    if (existingUser) {
      return res.status(200).json({
        success: true,
        message: "User already exists",
        data: existingUser,
      });
    }

    // ✅ Create new user
    const user = await prisma.user.create({
      data: {
        clerkId,
        email,
        name,
      },
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.error("Create User Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
};