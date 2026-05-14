import {
  NextRequest,
  NextResponse,
} from "next/server";

import redis from "@/lib/redis";

export async function GET(
  req: NextRequest
) {
  try {
    const roomId =
      req.nextUrl.searchParams.get(
        "roomId"
      );

    if (!roomId) {
      return NextResponse.json({
        exists: false,
      });
    }

    const destroyed =
      await redis.get(
        `destroyed:${roomId}`
      );

    return NextResponse.json({
      exists: !destroyed,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        exists: true,
      },
      { status: 500 }
    );
  }
}