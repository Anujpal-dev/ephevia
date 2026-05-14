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

    const key = `messages:${roomId}`;

    const messages =
      await redis.lrange<string>(
        key,
        0,
        -1
      );

    const updated = messages.map(
      (msg) => {
        const parsed =
          JSON.parse(msg);

        parsed.seen = true;

        return JSON.stringify(
          parsed
        );
      }
    );

    await redis.del(key);

    if (updated.length > 0) {
      await redis.rpush(
        key,
        ...updated
      );

      await redis.expire(
        key,
        600
      );
    }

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