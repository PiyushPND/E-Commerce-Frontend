
export async function askShoppingAssistant(messages, products) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messages,
      products
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Unable to contact the AI assistant."
    );
  }

  return data.answer;
}
