import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send } from "lucide-react";

const knowledgeBase = [
  { keywords: ["water", "watering"], answer: "Water early morning; check top 2cm of soil." },
  { keywords: ["compost", "how to compost"], answer: "Mix greens and browns, turn weekly, harvest in 2-3 months." },
  { keywords: ["pest", "aphid", "bug"], answer: "Use mild soap spray or neem solution." },
  { keywords: ["fertilizer", "feed", "nutrient"], answer: "Use compost tea or well-rotted compost monthly." },
  { keywords: ["sun", "sunlight", "shade"], answer: "Most vegetables need 6+ hours of direct sunlight daily." },
  { keywords: ["container", "pot", "size"], answer: "Use 12-18 inch containers for most vegetables, ensure drainage holes." },
];

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "user" | "bot"; text: string }[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { from: "user", text: userMessage }]);

    setTimeout(() => {
      const lowerInput = userMessage.toLowerCase();
      let found = false;

      for (const item of knowledgeBase) {
        for (const keyword of item.keywords) {
          if (lowerInput.includes(keyword)) {
            setMessages((prev) => [...prev, { from: "bot", text: item.answer }]);
            found = true;
            break;
          }
        }
        if (found) break;
      }

      if (!found) {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: "I don't have information on that yet. Try asking about: water, compost, pests, fertilizer, sunlight, or containers." },
        ]);
      }
    }, 500);

    setInput("");
  };

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 h-96 flex flex-col shadow-xl z-50">
          <div className="p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
            <h3 className="font-semibold">HOME GROW Chat</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-sm text-muted-foreground text-center mt-8">
                Ask me about watering, composting, pests, or any gardening question!
              </p>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm ${
                  msg.from === "user" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`inline-block px-3 py-2 rounded-lg ${
                    msg.from === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          <div className="p-4 border-t flex gap-2">
            <Input
              placeholder="Ask about watering, compost..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button size="icon" onClick={handleSend}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}
    </>
  );
};
