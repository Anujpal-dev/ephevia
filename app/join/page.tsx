"use client";

import {
  useRouter,
} from "next/navigation";

import { useState } from "react";

export default function JoinPage() {
  const router = useRouter();

  const [roomId, setRoomId] =
    useState("");

  const joinRoom = () => {
    if (!roomId.trim()) return;

    router.push(`/room/${roomId}`);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-xl border border-zinc-800 rounded-3xl p-8 bg-zinc-950">

        <h1 className="text-5xl font-bold text-orange-500 text-center">
          Join Room
        </h1>

        <p className="text-center text-zinc-500 mt-4">
          Enter room ID to join
          securely
        </p>

        <div className="mt-10">

          <input
            type="text"
            placeholder="Paste room ID..."
            value={roomId}
            onChange={(e) =>
              setRoomId(
                e.target.value
              )
            }
            className="w-full h-[60px] bg-zinc-900 border border-zinc-800 rounded-2xl px-5 outline-none text-lg"
          />

        </div>

        <button
          onClick={joinRoom}
          className="w-full h-[60px] bg-white text-black rounded-2xl mt-8 text-lg font-semibold hover:opacity-90 transition cursor-pointer"
        >
          JOIN ROOM
        </button>

      </div>
    </main>
  );
}