import { UserController } from "@/app/controllers/user.controller";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> } // params is a promise
) {
  // unwrap the promise
  const { params } =  context;
  
  if (!(await params)?.id) {
    return new Response(
      JSON.stringify({ message: "Missing user ID" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  const { id } = await params;

  return UserController.getUserByExternalId(id);
}

export async function PUT(
  _req: Request,
  context: { params: Promise<{ id: string }> } 
) {
// unwrap the promise
  const { params } =  context;
  
  if (!(await params)?.id) {
    return new Response(
      JSON.stringify({ message: "Missing user ID" }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
  const { id } = await params;
  return UserController.updateUser(_req, id);
}

