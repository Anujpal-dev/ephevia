"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1800);

  return () => clearTimeout(timer);
}, []);

  if (loading) {
  return <Loader />;
}

return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">

        {/* Orange Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.18),transparent_65%)]" />

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-7xl">

          {/* HUGE LOGO */}
          <h1
            className="
              text-[90px]
              sm:text-[120px]
              md:text-[180px]
              lg:text-[200px]
              font-black
              tracking-[-8px]
              leading-[0.9]
              uppercase
              bg-gradient-to-b
              from-orange-400
              to-orange-700
              bg-clip-text
              text-transparent
            "
          >
            Ephevia
          </h1>

          {/* Subtitle */}
          <p
            className="
              mt-3
              text-[8px]
              sm:text-[11px]
              md:text-[19px]
              tracking-[8px]
              md:tracking-[14px]
              uppercase
              text-orange-100/90
              font-extralight
            "
          >
            Ephemeral. Secure.
            Private.
          </p>

          {/* Description */}
          <p
            className="
              mt-7
              text-zinc-500
              text-lg
              md:text-[19px]
              leading-relaxed
              max-w-5xl
              mx-auto
              font-light
            "
          >
            Private,
            self-destructing chat
            rooms that disappear
            after 10 minutes. No
            accounts, no history,
            just secure
            conversations.
          </p>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12">

            {/* Create */}
            <button
              onClick={() =>
                router.push("/create")
              }
              className="
                w-[260px]
                md:w-[320px]
                h-[76px]
                border
                border-orange-700/50
                text-orange-100
                text-xl
                tracking-wider
                uppercase
                hover:bg-orange-500/10
                transition-all
                duration-300
                cursor-pointer
              "
            >
              Create Room
            </button>

            {/* Join */}
            <button
              onClick={() =>
                router.push("/join")
              }
              className="
                w-[260px]
                md:w-[320px]
                h-[76px]
                border
                border-orange-700/50
                text-orange-100
                text-xl
                tracking-wider
                uppercase
                hover:bg-orange-500/10
                transition-all
                duration-300
                cursor-pointer
              "
            >
              Join Room
            </button>

          </div>

          {/* Bottom Text */}
          <div className="mt-16 flex items-center justify-center gap-6 text-orange-700/70 uppercase tracking-[6px] text-sm">

            <div className="w-16 h-[1px] bg-orange-700/50" />

            <span>
              Move To Create
            </span>

            <div className="w-16 h-[1px] bg-orange-700/50" />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative border-t border-orange-900/20 px-8 py-16 overflow-hidden">

  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,115,0,0.12),transparent_70%)]" />

        <div className="relative z-10 max-w-7xl mx-auto">

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

            {/* Feature */}
            <div>

              <h2 className="text-2xl font-semibold text-orange-100">
                Self-Destructing
              </h2>

              <p className="mt-3 text-zinc-500 text-l leading-relaxed">
                Rooms automatically
                expire after 10 minutes
              </p>
            </div>

            {/* Feature */}
            <div>

              <h2 className="text-2xl font-semibold text-orange-100">
                No Accounts
              </h2>

              <p className="mt-3 text-zinc-500 text-l leading-relaxed">
                Start chatting
                immediately without
                registration
              </p>
            </div>

            {/* Feature */}
            <div>

              <h2 className="text-2xl font-semibold text-orange-100">
                Real-Time
              </h2>

              <p className="mt-3 text-zinc-500 text-l leading-relaxed">
                Instant message
                delivery with live
                updates
              </p>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}