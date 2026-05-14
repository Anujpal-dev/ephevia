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

    const { roomId } = body;

    // delete messages
    await redis.del(
      `messages:${roomId}`
    );

    // delete room info
    await redis.del(
      `room:${roomId}`
    );

    // mark room destroyed
    await redis.set(
      `destroyed:${roomId}`,
      "true",
      {
        ex: 600,
      }
    );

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