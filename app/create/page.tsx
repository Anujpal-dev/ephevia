"use client";

import { useRouter } from "next/navigation";

export default function CreatePage() {
  const router = useRouter();

  const createRoom = async () => {
    try {
      const res = await fetch(
        "/api/create-room"
      );

      const data = await res.json();

      if (data.success) {
        router.push(
          `/room/${data.roomId}`
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-xl border border-zinc-800 rounded-3xl p-8 bg-zinc-950">

        <h1 className="text-5xl font-bold text-orange-500 text-center">
          Ephevia
        </h1>

        <p className="text-center text-zinc-500 mt-4">
          Start a new private chat room that self-destructs after 10 minutes. You'll join anonymously with a random name.
        </p>

        <div className="mt-10 bg-zinc-900 rounded-2xl p-5">

          <p className="text-sm text-zinc-500">
            Your room will self-destruct
            after 10 minutes.
          </p>

        </div>

        <button
          onClick={createRoom}
          className="w-full h-[60px] bg-white text-black rounded-2xl mt-8 text-lg font-semibold hover:opacity-90 transition cursor-pointer"
        >
          CREATE NEW ROOM
        </button>

      </div>
    </main>
  );
}