import { UserController } from '@/app/controllers/user.controller';
import { NextResponse } from 'next/server';

/**
 * GET /api/users
 */
export async function GET() {
  return UserController.getUsers();
}

/**
 * POST /api/users
 */
export async function POST(req: Request) {
  return UserController.createUser(req);
}
