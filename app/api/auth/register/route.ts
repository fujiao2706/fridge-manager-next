import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import connectDB from "@/lib/db/connect";
import User from "@/lib/db/models/User";
import { signToken } from "@/lib/auth/jwt";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, email, password } = body;

    if (
      typeof username !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { message: "ユーザー名、メールアドレス、パスワードは必須です" },
        { status: 400 },
      );
    }

    await connectDB();

    const existing = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existing) {
      return NextResponse.json(
        {
          message: "同じユーザー名またはメールアドレスがすでに登録されています",
        },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: username.trim(),
      email: email.trim(),
      password: hashedPassword,
    });

    const token = signToken({
      userId: String(user._id),
      username: user.username,
    });

    return NextResponse.json(
      {
        token,
        user: {
          id: String(user._id),
          username: user.username,
          email: user.email,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("ユーザー登録に失敗しました:", error);
    return NextResponse.json(
      { message: "サーバー内部でエラーが発生しました" },
      { status: 500 },
    );
  }
}
