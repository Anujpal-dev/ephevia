import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import redis from "@/lib/redis";

export async function GET() {
  try {
    const roomId = nanoid(8);

    await redis.set(
      roomId,
      {
        createdAt: Date.now(),
        status: "active",
      },
      {
        ex: 600,
      }
    );

    return NextResponse.json({
      success: true,
      roomId,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        error,
      },
      { status: 500 }
    );
  }
}