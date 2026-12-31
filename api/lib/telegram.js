
const TELEGRAM_API = "https://api.telegram.org";

function getToken() {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    throw new Error("Telegram bot token is not configured");
  }

  return token;
}

export async function telegramRequest(method, body) {
  const response = await fetch(
    `${TELEGRAM_API}/bot${getToken()}/${method}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    }
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.description || "Telegram API error");
  }

  return result.result;
}

export async function sendMessage(chatId, text) {
  return telegramRequest("sendMessage", {
    chat_id: chatId,
    text
  });
}

export async function sendPhoto(chatId, photo, caption = "") {
  return telegramRequest("sendPhoto", {
    chat_id: chatId,
    photo,
    caption
  });
}

