import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "../api/axios";
import { Send, Sparkles, Globe, HelpCircle } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  content: string;
  timestamp: Date;
  suggestedQuestions?: string[];
  source?: "gemini" | "cache" | "mongo" | "fallback";
}

const AiPage: React.FC = () => {
  const location = useLocation();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      content: `### 🌐 Welcome to Cosmophilera's Country Intelligence Assistant!

I am your specialized cultural intelligence guide. I combine factual country knowledge, practical travel tips, study/work guidance, dining etiquette, and local custom rules.

Try asking me questions like:
* *"Tell me about Japan"*
* *"Is tipping expected in Japan?"*
* *"Compare India and Germany"*
* *"What are workplace expectations in Brazil?"*`,
      timestamp: new Date(),
      suggestedQuestions: [
        "Tell me about Japan",
        "Is tipping expected in Japan?",
        "Compare India and Germany",
        "Dining etiquette in Italy?",
      ]
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const initializedPrefill = useRef(false);

  const presets = [
    "Tell me about Japan",
    "Is tipping expected in Japan?",
    "What jobs are in demand in Germany?",
    "Can women safely travel alone in Morocco?",
    "Key language phrases for India?",
    "Compare Germany and Japan",
  ];

  const scrollToBottom = () => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    if (location.state && location.state.prefilledQuery && !initializedPrefill.current) {
      initializedPrefill.current = true;
      handleSendMessage(location.state.prefilledQuery);
    }
  }, [location.state]);

  // Extract suggested follow-up questions from assistant response text
  const extractFollowUps = (text: string): string[] => {
    const questions: string[] = [];
    const lines = text.split("\n");
    let inFollowUpSection = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.toLowerCase().includes("suggested follow-up") || trimmed.toLowerCase().includes("suggested questions") || trimmed.toLowerCase().includes("if you'd like")) {
        inFollowUpSection = true;
        continue;
      }
      if (inFollowUpSection) {
        if (trimmed.match(/^\d+\.\s*(.+)/)) {
          const q = trimmed.replace(/^\d+\.\s*/, "").replace(/[*_]/g, "").trim();
          if (q) questions.push(q);
        } else if (trimmed.startsWith("*") || trimmed.startsWith("-")) {
          const q = trimmed.replace(/^[*-\s]+/, "").replace(/[*_]/g, "").trim();
          if (q) questions.push(q);
        }
      }
    }

    return questions.slice(0, 4);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      content: text,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage("");
    setLoading(true);

    // Format recent history payload for context memory
    const historyPayload = newMessages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({
        sender: m.sender,
        content: m.content,
      }));

    try {
      const res = await axios.post("/ai/chat", {
        message: text,
        history: historyPayload,
      });

      console.log("Frontend received:", res.data);

      const replyText = res.data.reply || res.data.answer || res.data.content;

      if (res.data.success && replyText) {
        const followUps = extractFollowUps(replyText);

        const assistantMessage: ChatMessage = {
          id: Math.random().toString(),
          sender: "assistant",
          content: replyText,
          timestamp: new Date(),
          suggestedQuestions: followUps,
          source: res.data.source,
        };

        console.log("Message rendered:", assistantMessage);
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        console.error("Unsuccessful response from backend:", res.data);
      }
      setLoading(false);
    } catch (error: any) {
      console.error("AI chat request failed:", error);
      if (error.response) {
        console.error("Backend error response payload:", error.response.data);
        const errorReply = error.response.data?.reply || error.response.data?.message;
        if (errorReply) {
          const assistantMessage: ChatMessage = {
            id: Math.random().toString(),
            sender: "assistant",
            content: errorReply,
            timestamp: new Date(),
          };
          console.log("Message rendered:", assistantMessage);
          setMessages((prev) => [...prev, assistantMessage]);
        }
      }
      setLoading(false);
    }
  };

  const parseMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let trimmed = line.trim();

      if (trimmed.startsWith("###")) {
        return (
          <h3
            key={idx}
            className="text-sm font-bold text-accentGold mt-3 mb-1 uppercase tracking-wider flex items-center space-x-1.5"
          >
            <span>{trimmed.replace("###", "").trim()}</span>
          </h3>
        );
      }
      if (trimmed.startsWith("####")) {
        return (
          <h4 key={idx} className="text-xs font-bold text-white mt-2 mb-1">
            {trimmed.replace("####", "").trim()}
          </h4>
        );
      }
      if (trimmed.startsWith("*") || trimmed.startsWith("-")) {
        const contentStr = trimmed.replace(/^[*-\s]+/, "");
        return (
          <div
            key={idx}
            className="flex items-start space-x-2 my-1 text-xs pl-2"
          >
            <span className="text-accentGold mt-0.5">•</span>
            <span className="leading-relaxed">{renderBoldText(contentStr)}</span>
          </div>
        );
      }
      if (trimmed.match(/^\d+\./)) {
        const numberStr = trimmed.match(/^\d+\./)?.[0];
        const contentStr = trimmed.replace(/^\d+\.\s*/, "");
        return (
          <div
            key={idx}
            className="flex items-start space-x-2 my-1 text-xs pl-2"
          >
            <span className="text-accentGold font-bold mt-0.5">
              {numberStr}
            </span>
            <span className="leading-relaxed">{renderBoldText(contentStr)}</span>
          </div>
        );
      }

      return trimmed ? (
        <p
          key={idx}
          className="text-xs leading-relaxed my-1.5 font-light text-gray-300"
        >
          {renderBoldText(line)}
        </p>
      ) : (
        <div key={idx} className="h-1"></div>
      );
    });
  };

  const renderBoldText = (textStr: string) => {
    if (!textStr.includes("**")) return textStr;
    const parts = textStr.split("**");
    return parts.map((p, pIdx) =>
      pIdx % 2 === 1 ? (
        <strong key={pIdx} className="text-white font-semibold">
          {p}
        </strong>
      ) : (
        p
      ),
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col h-[85vh] relative">
      {/* Background radial glow */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-accentGold/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-accentGold/10 rounded-xl">
            <Globe className="h-5 w-5 text-accentGold" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center space-x-1.5">
              <span>Country Intelligence Assistant</span>
              <Sparkles className="h-4 w-4 text-accentGold animate-pulse" />
            </h1>
            <p className="text-[10px] text-gray-400">
              Conversational guide for travel, work, study, etiquette, and local customs worldwide
            </p>
          </div>
        </div>
      </div>

      {/* Preset Quick Chips */}
      {messages.length === 1 && (
        <div className="mb-4 flex flex-wrap gap-2 shrink-0">
          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => handleSendMessage(preset)}
              className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 text-[11px] font-semibold text-gray-300 hover:text-accentGold hover:border-accentGold/20 hover:bg-accentGold/5 transition-all cursor-pointer"
            >
              {preset}
            </button>
          ))}
        </div>
      )}

      {/* Chat Messages Log */}
      <div className="flex-grow overflow-y-auto rounded-2xl glass-panel border border-white/5 p-4 space-y-4 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3.5 border text-xs shadow-md ${
                msg.sender === "user"
                  ? "bg-accentGold/15 border-accentGold/20 text-white"
                  : "bg-darkBg/70 border-white/5 text-gray-300"
              }`}
            >
              {msg.sender === "assistant" ? (
                <div className="space-y-1">{parseMarkdown(msg.content)}</div>
              ) : (
                <p className="leading-relaxed font-light">{msg.content}</p>
              )}
              <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5 text-[9px] text-gray-500">
                <div>
                  {msg.sender === "assistant" && (msg.source === "cache" || msg.source === "mongo") && (
                    <span className="text-[9px] font-medium text-accentGold/80 bg-accentGold/10 px-1.5 py-0.5 rounded">
                      ⚡ Cached
                    </span>
                  )}
                  {msg.sender === "assistant" && msg.source === "gemini" && (
                    <span className="text-[9px] font-medium text-accentGold/80 bg-accentGold/10 px-1.5 py-0.5 rounded">
                      ✨ AI
                    </span>
                  )}
                </div>
                <span>
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>

            {/* Interactive Suggested Follow-up Chips */}
            {msg.sender === "assistant" && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
              <div className="mt-2.5 pl-2 flex flex-wrap gap-1.5 max-w-[88%] sm:max-w-[80%]">
                <span className="text-[10px] text-gray-400 font-bold w-full mb-0.5 flex items-center space-x-1">
                  <HelpCircle className="h-3 w-3 text-accentGold" />
                  <span>Suggested Follow-ups:</span>
                </span>
                {msg.suggestedQuestions.map((q, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => handleSendMessage(q)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-accentGold/10 border border-white/10 hover:border-accentGold/30 text-[10px] font-semibold text-accentGold hover:text-white transition-all text-left cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Loader Bubble */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-darkBg/70 border border-white/5 rounded-2xl px-4 py-3.5 flex items-center space-x-2 text-xs text-gray-400">
              <div className="flex space-x-1">
                <div
                  className="w-1.5 h-1.5 bg-accentGold rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                ></div>
                <div
                  className="w-1.5 h-1.5 bg-accentGold rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="w-1.5 h-1.5 bg-accentGold rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
              <span>Analyzing country intelligence...</span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Footer Sender Inputs */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputMessage);
        }}
        className="flex items-center space-x-2 shrink-0"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask Country Intelligence AI (e.g. 'Tell me about Japan' or 'Is tipping expected in Japan?')"
          className="flex-grow px-4 py-3.5 bg-darkBg border border-white/10 rounded-2xl text-xs focus:outline-none focus:border-accentGold text-white shadow-inner"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || loading}
          className="p-3.5 bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg rounded-2xl shadow-glow-gold hover:scale-105 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default AiPage;
