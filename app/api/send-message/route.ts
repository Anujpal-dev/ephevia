import {
  NextRequest,
  NextResponse,
} from "next/server";

import redis from "@/lib/redis";

export async function POST(
  req: NextRequest
) {
  try {
    const body = await req.json();

    const {
      roomId,
      text,
      sender,
      image,
    } = body;

    const message = {
      id: Date.now(),
      text,
      sender,
      image,
      createdAt: Date.now(),
      seen: false,
      reactions: [],
    };

    const key = `messages:${roomId}`;

    await redis.rpush(
      key,
      JSON.stringify(message)
    );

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