import { ChatMessage } from "./ChatMessage"

export const ChatBotMessages = ({messages, isLoading}) => {
    return (
        <div className="message-body">
            <ChatMessage
                messages={messages}
                isLoading={isLoading}
            />
        </div>
    )
}