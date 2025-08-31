import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";
import bcrypt from "bcrypt";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function POST(request: NextRequest) {
  console.log("✅ [POST] /api/users/login called");

  let body: { email?: string; password?: string } = {};
  try {
    const raw = await request.text();
    if (!raw) {
      console.warn("⚠️ Empty request body");
      return NextResponse.json(
        { error: "Request body is empty" },
        { status: 400 }
      );
    }
    body = JSON.parse(raw);
  } catch (err) {
    console.error("❌ Failed to parse JSON:", err);
    return NextResponse.json({ error: "Invalid JSON format" }, { status: 400 });
  }

  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    );
  }

  try {
    const userRes = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (userRes.rows.length === 0) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const user = userRes.rows[0];
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // ✅ Remove password safely without linting errors
    const safeUser = { ...user };
    delete safeUser.password;

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: safeUser,
    });
  } catch (err) {
    console.error("❌ DB Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Send POST with email and password to login.",
  });
}
