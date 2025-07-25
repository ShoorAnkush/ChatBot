import { ChatBot } from "./components/ChatBot"
import "./components/ChatBot.css";

export const App = () => {
  return (
    <section className="chatbot-wrapper">
      <div className="welcome-section">
      <h2>Welcome to AI ChatBot</h2>
      </div>
      <ChatBot />
    </section>
  )
}