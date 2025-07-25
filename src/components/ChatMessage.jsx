import { useEffect, useRef } from "react";

// Helper function to convert simple line breaks and basic markdown bold to HTML
const formatMessage = (text) => {
  if (!text) return "";

  // Replace line breaks with <br />
  let formatted = text.replace(/\n/g, "<br />");

  // Replace **bold** with <strong>bold</strong>
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  return formatted;
};

export const ChatMessage = ({ messages = [] }) => {
  const messageContentRef = useRef(null);

  useEffect(() => {
    if (messageContentRef.current) {
      messageContentRef.current.scrollTop = messageContentRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="message-content" ref={messageContentRef}>
      {messages.map((curMessage, index) => (
        <div key={index} className={`message ${curMessage.fromUser ? "user" : "bot"}`}>
          {/* Render formatted HTML safely */}
          <p
            dangerouslySetInnerHTML={{ __html: formatMessage(curMessage.text) }}
          />
        </div>
      ))}
    </div>
  );
};
