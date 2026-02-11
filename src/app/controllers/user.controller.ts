// src/app/controllers/user.controller.ts
import { NextResponse } from "next/server";
import { UserService } from "../services/user.service";

export class UserController {

  /**
   * GET /api/users
   */
  static async getUsers() {
    try {
      const users = await UserService.getUsers();
      return NextResponse.json(users);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      return NextResponse.json(
        { message: "Failed to fetch users" },
        { status: 500 }
      );
    }
  }

  /**
   * POST /api/users
   */
  static async createUser(req: Request) {
    try {
      const body = await req.json();

      const { firstName, lastName, email, password } = body;

      if (!firstName || !lastName || !email || !password) {
        return NextResponse.json(
          { message: "Missing required fields" },
          { status: 400 }
        );
      }

      const user = await UserService.createUser(body);

      return NextResponse.json(user, { status: 201 });

    } catch (error) {
      console.error("Failed to create user:", error);
      return NextResponse.json(
        { message: "Failed to create user" },
        { status: 500 }
      );
    }
  }

  /**
   * GET /api/users/:externalId
   */
  static async getUserByExternalId(externalId: string) {
    try {
      const user = await UserService.getUserByExternalId(externalId);

      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(user);
    } catch (error) {
      console.error(`Failed to fetch user ${externalId}:`, error);
      return NextResponse.json(
        { message: "Failed to fetch user" },
        { status: 500 }
      );
    }
  }

  /**
   * PUT /api/users/:externalId
   */
  static async updateUser(req: Request, externalId: string) {
    try {
      const body = await req.json();

      const updatedUser =
        await UserService.updateUserByExternalId(externalId, body);

      return NextResponse.json(updatedUser);
    } catch (error) {
      console.error(`Failed to update user ${externalId}:`, error);
      return NextResponse.json(
        { message: "Failed to update user" },
        { status: 500 }
      );
    }
  }

  /**
   * DELETE /api/users/:externalId
   */
  static async deleteUser(externalId: string) {
    try {
      const deletedUser =
        await UserService.deleteUserByExternalId(externalId);

      return NextResponse.json(deletedUser);

    } catch (error) {
      console.error(`Failed to delete user ${externalId}:`, error);
      return NextResponse.json(
        { message: "Failed to delete user" },
        { status: 500 }
      );
    }
  }
}
