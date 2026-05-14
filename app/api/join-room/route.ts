import { NextRequest, NextResponse } from "next/server";
import redis from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { roomId, userId } = body;

    const key = `members:${roomId}`;

    const existingMembers =
      await redis.smembers(key);

    // Already joined
    if (
      existingMembers.includes(userId)
    ) {
      return NextResponse.json({
        success: true,
      });
    }

    // Room full
    if (existingMembers.length >= 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Room is full",
        },
        { status: 403 }
      );
    }

    await redis.sadd(key, userId);

    await redis.expire(key, 600);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}