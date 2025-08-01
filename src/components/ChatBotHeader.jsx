import { BiSolidBot } from "react-icons/bi";
import { RiResetLeftFill } from "react-icons/ri";

export const ChatBotHeader = ({setMessages}) => {

    const handleReset = () => {
        setMessages([]);
    }
    return (
        <div className="chatbot-header">
            <BiSolidBot className="bot-icon" />
            <h2 className="chatbot-title">Chatbot</h2>
            <RiResetLeftFill
                className="reset-btn"
                onClick={handleReset}
                title="Reset"
            />
        </div>
    )
}