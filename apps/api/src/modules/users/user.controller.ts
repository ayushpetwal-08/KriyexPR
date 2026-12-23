import type { Request, Response } from "express";

import * as userService from "./user.service.js";

export const createUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await userService.createUser(req.body);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create user"
    });
  }
};

export const getAllUsersController = async (
  _req: Request,
  res: Response
) => {
  try {
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      data: users
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch users"
    });
  }
};

export const getUserByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await userService.getUserById(req.params.id as string);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found"
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch user"
    });
  }
};

export const updateUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await userService.updateUser(
      req.params.id as string,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update user"
    });
  }
};

export const deleteUserController = async (
  req: Request,
  res: Response
) => {
  try {
    await userService.deleteUser(req.params.id as string);

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete user"
    });
  }
};