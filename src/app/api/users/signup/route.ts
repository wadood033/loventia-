import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';

// PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function POST(request: NextRequest) {
  console.log("✅ [POST] /api/users/signup called");

  let body = {};
  try {
    const raw = await request.text();
    if (!raw) {
      console.warn("⚠️ Empty request body");
      return NextResponse.json({ error: "Request body is empty" }, { status: 400 });
    }
    body = JSON.parse(raw);
  } catch (err) {
    console.error("❌ Failed to parse JSON:", err);
    return NextResponse.json({ error: "Invalid JSON format" }, { status: 400 });
  }

  const { fullname, username, email, password } = body as {
    fullname?: string;
    username?: string;
    email?: string;
    password?: string;
  };

  if (!fullname || !username || !email || !password) {
    return NextResponse.json(
      { error: "All fields (fullname, username, email, password) are required" },
      { status: 400 }
    );
  }

  try {
    const existing = await pool.query(
      "SELECT * FROM users WHERE email = $1 OR username = $2",
      [email, username]
    );

    if (existing.rows.length > 0) {
      return NextResponse.json({ error: "Email or username already exists" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (fullname, username, email, password)
       VALUES ($1, $2, $3, $4)
       RETURNING id, fullname, username, email`,
      [fullname, username, email, hashed]
    );

    return NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: result.rows[0],
    }, { status: 201 });

  } catch (err) {
    console.error("❌ DB Error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Send POST with fullname, username, email, password to register.",
  });
}
