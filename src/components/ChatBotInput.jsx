import { LuSendHorizontal } from "react-icons/lu";
import { getGeminiReply } from "./GeminiApi";

export const ChatBotInput = ({
    inputValue, setInputValue, messages, setMessages,
}) => {

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault(); // stops default form submit

        if (!inputValue.trim()) return; // not empty

        setMessages(prevMessage => [...prevMessage, { text: inputValue, fromUser: true }]);
        
        const botReply = await getGeminiReply(inputValue);
        setMessages(prevMessage => [...prevMessage, { text: botReply, fromUser: false }]);

        setInputValue(""); //clear input
    };

    return (
        <form className="chat-input" onSubmit={handleFormSubmit}>
            <input
                type="text"
                className="message-input"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your message..."
            />

            <button type="submit" className="send-btn">
                <LuSendHorizontal />
            </button>
        </form>
    )
}