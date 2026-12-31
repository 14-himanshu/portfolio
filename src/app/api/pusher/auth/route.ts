import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import Pusher from "pusher";

const ALLOWED_CHANNELS = new Set(["presence-portfolio"]);
const SOCKET_ID_REGEX = /^\d+\.\d+$/;

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function POST(request: Request) {
  try {
    const data = await request.text();
    const params = new URLSearchParams(data);
    const socketId = params.get("socket_id");
    const channelName = params.get("channel_name");

    if (!socketId || !channelName) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    if (!SOCKET_ID_REGEX.test(socketId)) {
      return NextResponse.json({ error: "Invalid socket ID" }, { status: 400 });
    }

    if (!ALLOWED_CHANNELS.has(channelName)) {
      return NextResponse.json({ error: "Forbidden channel" }, { status: 403 });
    }

    const presenceData = {
      user_id: randomUUID(),
      user_info: {
        isAnonymous: true,
      },
    };

    const authResponse = pusher.authorizeChannel(
      socketId,
      channelName,
      presenceData
    );

    return NextResponse.json(authResponse);
  } catch (error) {
    console.error("Pusher Auth Error:", error);
    return NextResponse.json({ error: "Failed to authenticate" }, { status: 500 });
  }
}
