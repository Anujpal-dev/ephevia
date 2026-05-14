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
          message: "Room ID required",
        },
        { status: 400 }
      );
    }

    const room = await redis.get(roomId);

    if (!room) {
      return NextResponse.json(
        {
          success: false,
          message: "Room expired",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      room,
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