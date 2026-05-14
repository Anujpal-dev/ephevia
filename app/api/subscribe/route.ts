import redis from "@/lib/redis";

export async function GET() {
  const encoder = new TextEncoder();

  const customReadable = new ReadableStream({
    async start(controller) {
      const subscriber = redis.subscribe("test-room");

      for await (const message of subscriber) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify(message)}\n\n`
          )
        );
      }
    },
  });

  return new Response(customReadable, {
    headers: {
      Connection: "keep-alive",
      "Cache-Control": "no-cache",
      "Content-Type": "text/event-stream",
    },
  });
}