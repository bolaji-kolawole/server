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

      const {
        firstName,
        lastName,
        otherNames,
        email,
        password,
        gender,
        dob,
      } = body;

      // ✅ basic validation
      if (!firstName || !lastName || !email || !password) {
        return NextResponse.json(
          { message: "Missing required fields" },
          { status: 400 }
        );
      }

      const user = await UserService.createUser({
        firstName,
        lastName,
        otherNames,
        email,
        password,
        gender,
        dob,
      });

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
   * GET /api/users/:id
   */
  static async getUserById(id: string) {
    try {

      const user = await UserService.getUserByExternalId(id);

      if (!user) {
        return NextResponse.json(
          { message: "User not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(user);
    } catch (error) {
      console.error(`Failed to fetch user with id ${id}:`, error);
      return NextResponse.json(
        { message: "Failed to fetch user" },
        { status: 500 }
      );
    }
  }

  /**
   * PUT /api/users/:id
   */
  static async updateUser(req: Request, id: string) {
    try {

      const body = await req.json();

      const updatedUser = await UserService.updateUser(id, body);

      return NextResponse.json(updatedUser);
    } catch (error) {
      console.error(`Failed to update user with id ${id}:`, error);
      return NextResponse.json(
        { message: "Failed to update user" },
        { status: 500 }
      );
    }
  }

  /**
   * DELETE /api/users/:id
   */
  static async deleteUser(id: string) {
    try {

      const deletedUser = await UserService.deleteUser(id);
      return NextResponse.json(deletedUser);
    } catch (error) {
      console.error(`Failed to delete user with id ${id}:`, error);
      return NextResponse.json(
        { message: "Failed to delete user" },
        { status: 500 }
      );
    }
  }
}
