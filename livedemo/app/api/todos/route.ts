// app/api/todos/route.ts
import { NextResponse } from "next/server";

type Todo = { id: string; text: string; createdAt: number };

let TODOS: Todo[] = [
  { id: "1", text: "Learn full stack basics", createdAt: Date.now() },
];

export async function GET() {
  return NextResponse.json({ todos: TODOS });
}

export async function POST(req: Request) {
  const body = (await req.json()) as { text?: string };
  const text = (body.text ?? "").trim();

  if (!text) {
    return NextResponse.json({ error: "Todo text is required" }, { status: 400 });
  }

  const todo: Todo = {
    id: crypto.randomUUID(),
    text,
    createdAt: Date.now(),
  };

  TODOS = [todo, ...TODOS];
  return NextResponse.json({ todo }, { status: 201 });
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  TODOS = TODOS.filter((t) => t.id !== id);
  return NextResponse.json({ deleted: true });
}
