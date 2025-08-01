import { LuSendHorizontal } from "react-icons/lu";
import { getGeminiReply } from "./GeminiApi";

export const ChatBotInput = ({
    inputValue, setInputValue, messages, setMessages, isLoading, setIsLoading
}) => {

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault(); // stops default form submit

        if (!inputValue.trim()) return; // not empty

        const userMessage = inputValue;
        setInputValue(""); //clear input
        setMessages(prev => [...prev, {
            text: userMessage,
            fromUser: true
        }]);
        setIsLoading(true);

        const botReply = await getGeminiReply(userMessage);
        setMessages(prev => [...prev, {
            text: botReply,
            fromUser: false
        }]);
        setIsLoading(false);
    };

    return (
        <form className="chat-input" onSubmit={handleFormSubmit}>
            <input
                type="text"
                className="message-input"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your message..."
                disabled={isLoading}
            />

            <button type="submit" className="send-btn" disabled={isLoading}>
                <LuSendHorizontal />
            </button>
        </form>
    )
}