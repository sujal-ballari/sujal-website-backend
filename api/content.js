
import { telegramRequest } from "../lib/telegram.js";

function authorized(req) {
  const expected = process.env.ADMIN_SECRET;
  const supplied = req.headers.authorization;

  return Boolean(
    expected &&
    supplied === `Bearer ${expected}`
  );
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      message: "Sujal backend is running"
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  if (!authorized(req)) {
    return res.status(401).json({
      error: "Unauthorized"
    });
  }

  try {
    const channel = process.env.TELEGRAM_CHANNEL_ID;
    const content = req.body?.content;

    if (!channel || !content) {
      return res.status(400).json({
        error: "Missing channel or content"
      });
    }

    const message = JSON.stringify(content, null, 2);

    if (message.length > 3500) {
      return res.status(400).json({
        error: "Content is too long"
      });
    }

    const result = await telegramRequest("sendMessage", {
      chat_id: channel,
      text: "Website content update:\n" + message
    });

    return res.status(200).json({
      success: true,
      messageId: result.message_id
    });

  } catch {
    return res.status(500).json({
      error: "Could not save content"
    });
  }
}

