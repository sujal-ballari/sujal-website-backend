
import { telegramRequest } from "../lib/telegram.js";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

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

  const expected = process.env.ADMIN_SECRET;

  if (
    !expected ||
    req.headers.authorization !== `Bearer ${expected}`
  ) {
    return res.status(401).json({ error: "Unauthorized" });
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
  } catch (error) {
    return res.status(500).json({
      error: "Could not save content"
    });
  }
}

