"use client";

import Loader from "@/components/Loader";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import { motion } from "framer-motion";
import EmojiPicker, {
  Theme,
} from "emoji-picker-react";



type Message = {
  id: number;
  text: string;
  sender: string;
  createdAt?: number;
  seen?: boolean;
  image?: string;
  reactions?: string[];
};

export default function RoomPage() {


  const params = useParams();
  const router = useRouter();

  const roomId = params.id as string;

  

  const [message, setMessage] =
    useState("");

    

  const [messages, setMessages] =
    useState<Message[]>([]);

  const [timeLeft, setTimeLeft] =
    useState<number>(600);

  const [copied, setCopied] =
    useState(false);

  const [expired, setExpired] =
    useState(false);

  const [typingUser, setTypingUser] =
    useState("");

  const [onlineCount, setOnlineCount] =
    useState(1);

  const [roomFull, setRoomFull] =
    useState(false);

  const [
    showEmojiPicker,
    setShowEmojiPicker,
  ] = useState(false);

  const [image, setImage] =
    useState<string | null>(null);

  const [
    lastMessageId,
    setLastMessageId,
  ] = useState<number | null>(null);

  const [copiedId, setCopiedId] =
    useState(false);

  const [
    copiedLink,
    setCopiedLink,
  ] = useState(false);

  const bottomRef =
    useRef<HTMLDivElement | null>(null);

  const sendAudioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  const receiveAudioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  const username = useRef(
    `User-${Math.floor(
      Math.random() * 1000
    )}`
  );

  const [loading, setLoading] = useState(true);
  

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(
        roomId
      );
        

      setCopiedId(true);

      setTimeout(() => {
        setCopiedId(false);
      }, 1000);
    } catch (error) {
      console.log(error);
    }
  };
  

  const shareRoomLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopiedLink(true);

      setTimeout(() => {
        setCopiedLink(false);
      }, 1000);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEmojiClick = (
    emojiData: any
  ) => {
    setMessage((prev) =>
      prev + emojiData.emoji
    );
  };

  const destroyRoom = async () => {
    try {
      await fetch("/api/destroy-room", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          roomId,
        }),
      });

      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  const reactToMessage = async (
    messageId: number,
    reaction: string
  ) => {
    try {
      await fetch(
        "/api/react-message",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            roomId,
            messageId,
            reaction,
          }),
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

  const sendMessage = async () => {
    if (!message.trim() && !image)
      return;

    if (expired) return;

    await fetch("/api/send-message", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        roomId,
        text: message,
        sender: username.current,
        image,
      }),
    });

    setMessage("");
    setImage(null);

    sendAudioRef.current
      ?.play()
      .catch(() => { });
  };

  

  useEffect(() => {
    const joinRoom = async () => {
      try {
        const res = await fetch(
          "/api/join-room",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              roomId,
              userId:
                username.current,
            }),
          }
        );

        if (!res.ok) {
          setRoomFull(true);
        }
      } catch (error) {
        console.log(error);
      }
    };

    joinRoom();
  }, [roomId]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch(
          `/api/get-messages?roomId=${roomId}`
        );

        const data = await res.json();

        if (data.success) {
          setMessages(data.messages);

          await fetch("/api/seen", {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              roomId,
            }),
          });

          const latest =
            data.messages[
            data.messages.length - 1
            ];

          if (
            latest &&
            latest.id !==
            lastMessageId &&
            latest.sender !==
            username.current
          ) {
            receiveAudioRef.current
              ?.play()
              .catch(() => { });

            setLastMessageId(
              latest.id
            );
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchMessages();

    const interval = setInterval(
      fetchMessages,
      1000
    );

    return () =>
      clearInterval(interval);
  }, [roomId, lastMessageId]);

  useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1200);

  return () =>
    clearTimeout(timer);
}, []);

  useEffect(() => {
    const fetchTyping = async () => {
      try {
        const res = await fetch(
          `/api/typing?roomId=${roomId}`
        );

        const data = await res.json();

        if (
          data.typingUser &&
          data.typingUser !==
          username.current
        ) {
          setTypingUser(
            data.typingUser
          );
        } else {
          setTypingUser("");
        }
      } catch (error) {
        console.log(error);
      }
    };

    const interval = setInterval(
      fetchTyping,
      500
    );

    return () =>
      clearInterval(interval);
  }, [roomId]);

  useEffect(() => {
    const updatePresence =
      async () => {
        try {
          await fetch(
            "/api/presence",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                roomId,
                userId:
                  username.current,
              }),
            }
          );

          const res = await fetch(
            `/api/presence?roomId=${roomId}`
          );

          const data =
            await res.json();

          if (data.success) {
            setOnlineCount(
              data.count
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    updatePresence();

    const interval = setInterval(
      updatePresence,
      5000
    );

    return () =>
      clearInterval(interval);
  }, [roomId]);

  useEffect(() => {
    let timerInterval: NodeJS.Timeout;

    const startTimer = async () => {
      try {
        const res = await fetch(
          `/api/room-info?roomId=${roomId}`
        );

        const data = await res.json();

        if (!data.success) {
          setExpired(true);
          return;
        }

        const createdAt =
          data.room.createdAt;

        timerInterval = setInterval(
          () => {
            const now = Date.now();

            const elapsed =
              Math.floor(
                (now -
                  createdAt) /
                1000
              );

            const remaining =
              600 - elapsed;

            if (remaining <= 0) {
              setTimeLeft(0);

              setExpired(true);

              clearInterval(
                timerInterval
              );

              return;
            }

            setTimeLeft(
              remaining
            );
          },
          1000
        );
      } catch (error) {
        console.log(error);
      }
    };

    startTimer();

    return () => {
      clearInterval(timerInterval);
    };
  }, [roomId]);

  useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1200);

  return () => clearTimeout(timer);
}, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );
  }, [messages]);

  const minutes = Math.floor(
    timeLeft / 60
  );

  const seconds = timeLeft % 60;

  const formattedTime = `${minutes}:${seconds
    .toString()
    .padStart(2, "0")}`;

    useEffect(() => {
  const checkRoom = async () => {
    try {
      const res = await fetch(
        `/api/check-room?roomId=${roomId}`
      );

      const data =
        await res.json();

      if (!data.exists) {
        router.push("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  checkRoom();

  const interval = setInterval(
    checkRoom,
    1000
  );

  
  return () =>
    clearInterval(interval);
}, [roomId, router]);

if (loading) {
  return <Loader />;
}
if (loading) {
  return <Loader />;
}

  if (roomFull) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">
            Room Full
          </h1>

          <button
            onClick={() =>
              router.push("/")
            }
            className="bg-white text-black px-6 py-3 rounded-2xl"
          >
            Back Home
          </button>
        </div>
      </main>
    );
  }

  if (expired) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">
            Room Expired
          </h1>

          <button
            onClick={() =>
              router.push("/")
            }
            className="bg-white text-black px-6 py-3 rounded-2xl"
          >
            Back Home
          </button>
        </div>
      </main>
    );
  }

  return (
  <main className="h-screen bg-[#060606] text-white overflow-hidden flex flex-col">

    {/* TOP BAR */}
    <div
      className="
      w-full
      border-b
      border-zinc-900
      bg-black/80
      backdrop-blur-xl
      px-4
      md:px-5
      py-3
      flex
      flex-col
      md:flex-row
      gap-4
      md:gap-0
      justify-between
      md:items-center
      z-50
      "
    >

      {/* LEFT */}
      <div className="flex flex-wrap items-center gap-3 md:gap-5">

        <div className="flex items-center gap-3">

          <span className="text-zinc-500 text-[11px] md:text-sm uppercase tracking-widest">
            ROOM ID
          </span>

          <div className="px-3 md:px-4 h-[36px] rounded-full border border-zinc-800 bg-zinc-950 flex items-center text-[#00d084] text-xs md:text-sm font-medium">
            {roomId}
          </div>
        </div>

        {/* Copy */}
        <button
          onClick={copyRoomId}
          className="text-xs md:text-sm uppercase text-white hover:text-zinc-300 transition cursor-pointer"
        >
          {copiedId
            ? "COPIED!"
            : "COPY ID"}
        </button>

        {/* Share */}
        <button
          onClick={shareRoomLink}
          className="text-xs md:text-sm uppercase text-white hover:text-zinc-300 transition cursor-pointer"
        >
          {copiedLink
            ? "COPIED!"
            : "SHARE LINK"}
        </button>

      </div>

      {/* RIGHT */}
      <div className="flex flex-wrap items-center gap-3 md:gap-5">

        {/* Timer */}
        <div className="flex items-center gap-3">

          <span className="text-zinc-500 text-[11px] md:text-sm uppercase tracking-widest">
            SELF-DESTRUCT
          </span>

          <div className="px-4 h-[36px] rounded-full bg-[#2a1b00] text-orange-400 flex items-center text-sm font-semibold">
            {formattedTime}
          </div>
        </div>

        {/* Destroy */}
        <button
          onClick={destroyRoom}
          className="
          h-[38px]
          px-4
          md:px-5
          rounded-xl
          border
          border-zinc-800
          hover:border-red-500/40
          hover:bg-red-500/10
          transition-all
          text-xs
          md:text-sm
          uppercase
          cursor-pointer
          "
        >
          DESTROY NOW
        </button>

      </div>
    </div>

    {/* CHAT AREA */}
    <div
      className="
      flex-1
      overflow-y-auto
      relative
      px-4
      md:px-8
      pt-6
      pb-40
      "
    >

      {/* Empty State */}
      {messages.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">

          <h1 className="text-2xl md:text-4xl font-semibold text-zinc-300">
            No messages yet
          </h1>

          <p className="text-zinc-600 mt-3 text-sm md:text-lg">
            Start the conversation
            by sending a message
            below.
          </p>

        </div>
      )}

      {/* Messages */}
      <div className="space-y-6">

        {messages.map((msg) => {
          const isOwn =
            msg.sender ===
            username.current;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${
                isOwn
                  ? "items-end"
                  : "items-start"
              }`}
            >

              {/* Top Info */}
              <div className="flex items-center gap-2 mb-2">

                {!isOwn && (
                  <>
                    <img
                      src="https://api.dicebear.com/7.x/thumbs/svg?seed=user"
                      className="w-6 h-6 rounded-full"
                    />

                    <span className="text-[#00d084] text-xs md:text-sm font-medium">
                      anonymous-user
                    </span>

                    <span className="text-zinc-500 text-xs md:text-sm">
                      {msg.createdAt
                        ? new Date(
                            msg.createdAt
                          ).toLocaleTimeString(
                            [],
                            {
                              hour:
                                "2-digit",
                              minute:
                                "2-digit",
                            }
                          )
                        : ""}
                    </span>
                  </>
                )}

                {isOwn && (
                  <>
                    <span className="text-[#00d084] text-xs md:text-sm font-bold uppercase">
                      YOU
                    </span>

                    <span className="text-zinc-500 text-xs md:text-sm">
                      {msg.createdAt
                        ? new Date(
                            msg.createdAt
                          ).toLocaleTimeString(
                            [],
                            {
                              hour:
                                "2-digit",
                              minute:
                                "2-digit",
                            }
                          )
                        : ""}
                    </span>

                    <img
                      src="https://api.dicebear.com/7.x/thumbs/svg?seed=you"
                      className="w-6 h-6 rounded-full"
                    />
                  </>
                )}
              </div>

              {/* Bubble */}
              <div
                className={`
                px-5
                py-4
                rounded-[26px]
                max-w-[85vw]
                md:max-w-[420px]
                text-base
                md:text-lg
                break-words
                ${
                  isOwn
                    ? "bg-[#3f7f57] text-white"
                    : "bg-zinc-900 text-white"
                }
                `}
              >

                {msg.image && (
                  <img
                    src={msg.image}
                    className="rounded-2xl mb-3 max-w-full"
                  />
                )}

                {msg.text}
              </div>

              {/* Bottom */}
              <div className="mt-2 px-2">

                {isOwn && (
                  <span className="text-zinc-500 text-xs">
                    {msg.seen
                      ? "✓ Read"
                      : "Sent"}
                  </span>
                )}

              </div>

            </div>
          );
        })}

      </div>
    </div>

    {/* INPUT BAR */}
    <div
      className="
      fixed
      bottom-0
      left-0
      right-0
      z-50
      bg-black/90
      backdrop-blur-xl
      border-t
      border-white/10
      px-3
      md:px-6
      py-4
      "
    >

      <div className="max-w-5xl mx-auto flex items-center gap-3">

        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter"
            ) {
              sendMessage();
            }
          }}
          className="
          flex-1
          h-14
          rounded-full
          bg-zinc-900
          px-5
          text-white
          outline-none
          text-base
          placeholder:text-zinc-500
          "
        />

        <button
          onClick={sendMessage}
          disabled={!message.trim()}
          className={`
            w-12
            h-12
            min-w-[48px]
            rounded-full
            flex
            items-center
            justify-center
            text-xl
            transition-all
            ${
              message.trim()
                ? "bg-white text-black cursor-pointer"
                : "bg-zinc-700 text-zinc-500 cursor-not-allowed"
            }
          `}
        >
          ↑
        </button>

      </div>
    </div>

  </main>
);
}