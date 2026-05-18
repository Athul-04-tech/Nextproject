import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const body = contentType.includes("multipart/form-data")
    ? Object.fromEntries((await request.formData()).entries())
    : await request.json();

  console.log("Contact form submission:", body);

  return NextResponse.json({ success: true });
}
