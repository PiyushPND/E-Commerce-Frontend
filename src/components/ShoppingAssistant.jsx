
import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { askShoppingAssistant } from "../services/AI_Service";
import { useProducts } from "../context/ProductContext";

export default function AIShoppingAssistant() {
  const { products } = useProducts();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBodyRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your ShopSmart AI assistant. Tell me what you're looking for, and I'll help you find the right product."
    }
  ]);

  useEffect(() => {
    const body = chatBodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [messages, loading, open]);

  async function sendMessage(event) {
    event.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const answer = await askShoppingAssistant(
        updatedMessages,
        products
      );

      setMessages(current => [
        ...current,
        { role: "assistant", content: answer }
      ]);
    } catch (error) {
      setMessages(current => [
        ...current,
        {
          role: "assistant",
          content: `Sorry, something went wrong: ${error.message}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        className="assistant-launch"
        onClick={() => setOpen(current => !current)}
      >
        <Bot size={20} />
        Ask ShopSmart AI
      </button>

      {open && (
        <section className="chat-panel">
          <header className="chat-head">
            <div>
              <strong>ShopSmart AI</strong>
              <div style={{ fontSize: 11 }}>
                Your shopping assistant
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: 0,
                color: "white"
              }}
              aria-label="Close assistant"
            >
              <X size={20} />
            </button>
          </header>

          <div className="chat-body" ref={chatBodyRef} role="log" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`bubble ${
                  message.role === "user" ? "user" : ""
                }`}
              >
                {message.role === "assistant" ? (
                  <div className="chat-markdown">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : message.content}
              </div>
            ))}

            {loading && (
              <div className="bubble">Thinking...</div>
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <input
              value={input}
              onChange={event => setInput(event.target.value)}
              placeholder="Ask about a product..."
              disabled={loading}
            />

            <button
              className="primary-btn"
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
