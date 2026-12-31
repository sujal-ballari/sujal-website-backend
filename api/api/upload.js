
import { telegramRequest } from "../lib/telegram.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { imageUrl, caption } = req.body || {};

    if (!imageUrl || typeof imageUrl !== "string") {
      return res.status(400).json({
        error: "Image URL is required"
      });
    }

    const chatId = process.env.TELEGRAM_CHANNEL_ID;

    if (!chatId) {
      throw new Error("Telegram channel is not configured");
    }

    const result = await telegramRequest("sendPhoto", {
      chat_id: chatId,
      photo: imageUrl,
      caption: caption || "Website image"
    });

    return res.status(200).json({
      success: true,
      messageId: result.message_id
    });

  } catch (error) {
    return res.status(500).json({
      error: "Image upload failed"
    });
  }
}

