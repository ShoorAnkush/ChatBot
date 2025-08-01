import { ChatBotHeader } from "./ChatBotHeader"
import { ChatBotMessages } from "./ChatBotMessages"
import { ChatBotInput } from "./ChatBotInput"
import { ChatMessage } from "./ChatMessage";
import "./ChatBot.css";
import { useState, useEffect } from "react";

export const ChatBot = () => {
    // for Input text field
    const [inputValue, setInputValue] = useState("");
    // for Chatbot and User messages
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    // flag for localstorage
    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
        const storedMessages = localStorage.getItem("chatMessages");
        if (storedMessages) {
            setMessages(JSON.parse(storedMessages));
        }
        setHasLoaded(true);
    }, []);

    useEffect(() => {
        if (hasLoaded) {
            localStorage.setItem("chatMessages", JSON.stringify(messages));
        }
    }, [messages, hasLoaded]);

    return (
        <section className="chatbot-container">
            <ChatBotHeader
                messages={messages}
                setMessages={setMessages}
            />
            <ChatBotMessages
                messages={messages}
                isLoading={isLoading}
            />
            <ChatBotInput
                inputValue={inputValue}
                setInputValue={setInputValue}
                messages={messages}
                setMessages={setMessages}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
            />
        </section>
    )
}