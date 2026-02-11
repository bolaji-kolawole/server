// src/app/services/user.service.ts
import { randomUUID } from "node:crypto";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

/**
 * Public user shape (safe for API responses)
 */
export type User = {
  id: number;
  firstName: string;
  lastName: string;
  otherNames: string | null;
  email: string;
  gender: string | null;
  status: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateUserRequest = {
  firstName: string;
  lastName: string;
  otherNames?: string;
  email: string;
  profilePictureLocation?: string;
  dob?: string;
  gender?: "MALE" | "FEMALE" | "OTHER";
  password: string;
  primaryPhoneId?: string;
  primaryAddressId?: string;
  status?: "ACTIVATED" | "DEACTIVATED" | "SUSPENDED";
  externalId?: string; // ✅ optional now
  emailVerified?: boolean;
};


const userSelect = {
  id: true,
  externalId: true,
  firstName: true,
  lastName: true,
  otherNames: true,
  email: true,
  gender: true,
  status: true,
  emailVerified: true,
  createdAt: true,
  updatedAt: true,
};

export class UserService {
  /**
   * Fetch all users
   */
  static async getUsers(): Promise<User[]> {
    try {
      return await prisma.user.findMany({ select: userSelect });
    } catch (error) {
      console.error("Error fetching users:", error);
      throw new Error("Could not fetch users");
    }
  }

  /**
   * Fetch a user by externalId
   */
  static async getUserByExternalId(externalId: string): Promise<User | null> {
    try {
      return await prisma.user.findUnique({
        where: { externalId },
        select: userSelect,
      });
    } catch (error) {
      console.error(`Error fetching user with externalId ${externalId}:`, error);
      throw new Error("Could not fetch user");
    }
  }

  static async updateUserByExternalId(
    externalId: string,
    data: Partial<Omit<CreateUserRequest, "password" | "externalId">>
  ): Promise<User> {
    try {
      return await prisma.user.update({
        where: { externalId },
        data: {
          ...data,
        },
        select: userSelect,
      });
    } catch (error) {
      console.error(
        `Error updating user with externalId ${externalId}:`,
        error
      );
      throw new Error("Could not update user");
    }
  }

  /**
   * Create a new user
   */
  static async createUser(data: CreateUserRequest): Promise<User> {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);

      return await prisma.user.create({
        data: {
          ...data,
          externalId: randomUUID(),
          password: hashedPassword, // ✅ hashed
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        select: userSelect, // ⛔ password never returned
      });
    } catch (error) {
      console.error("Error creating user:", error);
      throw new Error("Could not create user");
    }
  }

  /**
   * Update a user by ID
   */
  static async updateUser(
    externalId: string,
    data: Partial<Omit<CreateUserRequest, "password" | "externalId">>
  ): Promise<User> {
    try {
      return await prisma.user.update({
        where: { externalId },
        data,
        select: userSelect,
      });
    } catch (error) {
      console.error(`Error updating user with id ${externalId}:`, error);
      throw new Error("Could not update user");
    }
  }

  /**
   * Delete a user by ID
   */
  static async deleteUser(externalId: string): Promise<User> {
    try {
      return await prisma.user.delete({
        where: { externalId },
        select: userSelect,
      });
    } catch (error) {
      console.error(`Error deleting user with id ${externalId}:`, error);
      throw new Error("Could not delete user");
    }
  }

  static async deleteUserByExternalId(externalId: string) {
    return prisma.user.delete({
      where: { externalId },
      select: userSelect,
    });
  }

}
