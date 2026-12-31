
const API = "https://api.telegram.org";

export async function telegramRequest(method, data) {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    throw new Error("Telegram token is missing");
  }

  const response = await fetch(
    `${API}/bot${token}/${method}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error("Telegram request failed");
  }

  return result.result;
}

