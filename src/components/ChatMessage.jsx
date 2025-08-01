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

export const ChatMessage = ({ messages = [], isLoading }) => {
  const messageContentRef = useRef(null);

  useEffect(() => {
    if (messageContentRef.current) {
      messageContentRef.current.scrollTop = messageContentRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="message-content" ref={messageContentRef}>
      {messages.map((curMessage, index) => (
        <div key={index}
          className={`message-wrapper ${curMessage.fromUser ? "user" : "bot"}`}>
          <p
            dangerouslySetInnerHTML={{ __html: formatMessage(curMessage.text) }} />
          {curMessage.timestamp && (
            <small className="timestamp">{curMessage.timestamp}</small>
          )}
        </div>
      ))}

      {isLoading && (
        <div className="bot-indicator">
          <span></span><span></span><span></span>
        </div>
      )}
    </div>
  );
};
