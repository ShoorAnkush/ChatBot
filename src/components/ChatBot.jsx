import { ChatBotHeader } from "./ChatBotHeader"
import { ChatBotMessages } from "./ChatBotMessages"
import { ChatBotInput } from "./ChatBotInput"
import { ChatMessage } from "./ChatMessage";
import "./ChatBot.css";
import { useState } from "react";

export const ChatBot = () => {
    // for Input text field
    const [inputValue, setInputValue] = useState("");
    // for Chatbot and User messages
    const [messages, setMessages] = useState([]);

    return (
        <section className="chatbot-container">
            <ChatBotHeader />
            <ChatBotMessages />
            <ChatMessage
                messages={messages}
            />
            <ChatBotInput
                inputValue={inputValue}
                setInputValue={setInputValue}
                messages={messages}
                setMessages={setMessages}
            />
        </section>
    )
}