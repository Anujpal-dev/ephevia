import { NextRequest, NextResponse } from "next/server";
import redis from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { roomId, userId } = body;

    const key = `presence:${roomId}`;

    await redis.sadd(key, userId);

    await redis.expire(key, 30);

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

    const key = `presence:${roomId}`;

    const users = await redis.smembers(key);

    return NextResponse.json({
      success: true,
      count: users.length,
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