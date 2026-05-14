import { NextRequest, NextResponse } from "next/server";
import redis from "@/lib/redis";

export async function GET(req: NextRequest) {
  try {
    const roomId =
      req.nextUrl.searchParams.get("roomId");

    if (!roomId) {
      return NextResponse.json(
        {
          success: false,
          message: "Room ID missing",
        },
        { status: 400 }
      );
    }

    const messages = await redis.lrange(
      `messages:${roomId}`,
      0,
      -1
    );

    return NextResponse.json({
      success: true,
      messages,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch messages",
      },
      { status: 500 }
    );
  }
}