import { NextRequest, NextResponse } from "next/server";
import redis from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { roomId, sender } = body;

    const key = `typing:${roomId}`;

    await redis.set(key, sender, {
      ex: 2,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}

export async function GET(
  req: NextRequest
) {
  try {
    const roomId =
      req.nextUrl.searchParams.get("roomId");

    const typingUser = await redis.get(
      `typing:${roomId}`
    );

    return NextResponse.json({
      success: true,
      typingUser,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}