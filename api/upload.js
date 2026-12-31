
import { telegramRequest } from "../lib/telegram.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const secret = process.env.ADMIN_SECRET;

  if (
    !secret ||
    req.headers.authorization !== `Bearer ${secret}`
  ) {
    return res.status(401).json({
      error: "Unauthorized"
    });
  }

  try {
    const { imageUrl, caption } = req.body || {};

    if (
      typeof imageUrl !== "string" ||
      !imageUrl.startsWith("https://")
    ) {
      return res.status(400).json({
        error: "A valid HTTPS image URL is required"
      });
    }

    const channel = process.env.TELEGRAM_CHANNEL_ID;

    if (!channel) {
      throw new Error("Channel is not configured");
    }

    const result = await telegramRequest("sendPhoto", {
      chat_id: channel,
      photo: imageUrl,
      caption: caption || "Website image"
    });

    return res.status(200).json({
      success: true,
      messageId: result.message_id
    });

  } catch {
    return res.status(500).json({
      error: "Image upload failed"
    });
  }
}
