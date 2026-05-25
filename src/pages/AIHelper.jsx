import { useState } from "react";

import PageHeader from "../components/common/PageHeader";

import ChatBubble from "../components/ai/ChatBubble";
import PromptTemplateCard from "../components/ai/PromptTemplateCard";
import AIInput from "../components/ai/AIInput";
import TypingIndicator from "../components/ai/TypingIndicator";

import {
  promptTemplates,
  initialMessages,
} from "../data/aiData";

const AIHelper = () => {
  const [messages, setMessages] =
    useState(initialMessages);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    // Fake AI Response
    setTimeout(() => {
      const aiMessage = {
        id: Date.now(),
        role: "assistant",
        content:
          "This is a simulated AI response. Future OpenAI integration will generate dynamic answers here.",
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      setLoading(false);
    }, 1500);
  };

  // Use Template
  const handleUseTemplate = (
    prompt
  ) => {
    setInput(prompt);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <PageHeader
        title="AI Prompt Helper"
        subtitle="Boost productivity with AI assistance"
      />

      {/* Templates */}
      <div>
        <h2
          className="
            text-xl
            font-bold
            text-gray-800
            dark:text-white
            mb-4
          "
        >
          Prompt Templates
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-4
          "
        >
          {promptTemplates.map(
            (template) => (
              <PromptTemplateCard
                key={template.id}
                title={
                  template.title
                }
                prompt={
                  template.prompt
                }
                onUse={
                  handleUseTemplate
                }
              />
            )
          )}
        </div>
      </div>

      {/* Chat Section */}
      <div
        className="
          bg-gray-100
          dark:bg-gray-900
          border
          border-gray-200
          dark:border-gray-700
          rounded-3xl
          p-6
          flex
          flex-col
          h-[600px]
        "
      >
        {/* Messages */}
        <div
          className="
            flex-1
            overflow-y-auto
            space-y-4
            pr-2
          "
        >
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              role={message.role}
              content={
                message.content
              }
            />
          ))}

          {loading && (
            <TypingIndicator />
          )}
        </div>

        {/* Input */}
        <div className="mt-6">
          <AIInput
            value={input}
            onChange={(e) =>
              setInput(
                e.target.value
              )
            }
            onSend={handleSend}
          />
        </div>
      </div>
    </div>
  );
};

export default AIHelper;