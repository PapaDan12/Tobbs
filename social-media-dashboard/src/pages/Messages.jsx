import { useState } from "react";
import { users } from "../data/users";

export default function Messages() {
  const currentUser = users[0]; // Assume Daniel is logged in
  const otherUser = users[1]; // Chat with Jane Doe

  const [messages, setMessages] = useState([
    { id: 1, senderId: otherUser.id, text: "Hey Daniel, how's your project going?" },
    { id: 2, senderId: currentUser.id, text: "It’s going well, I’m building a social media dashboard!" },
    { id: 3, senderId: otherUser.id, text: "That’s awesome. Can’t wait to see it 👏" },
    { id: 4, senderId: currentUser.id, text: "Thanks! I’ll share it once it’s done." },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      senderId: currentUser.id,
      text: newMessage,
    };

    setMessages((prev) => [...prev, newMsg]);
    setNewMessage("");
  };

  return (
    <div className="p-6 bg-amber-100 max-w-3xl mx-auto flex flex-col h-[80vh]">
      {/* Chat Header */}
      <div className="flex items-center gap-3 border-b pb-3 mb-4">
        <img
          src={otherUser.avatar}
          alt={otherUser.name}
          className="w-10 h-10 rounded-full"
        />
        <h2 className="text-lg font-semibold">{otherUser.name}</h2>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {messages.map((msg) => {
          const sender = users.find((u) => u.id === msg.senderId);
          const isCurrentUser = msg.senderId === currentUser.id;

          return (
            <div
              key={msg.id}
              className={`flex ${
                isCurrentUser ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs ${
                  isCurrentUser
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input */}
      <form onSubmit={handleSend} className="flex items-center gap-3">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-xl px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          Send
        </button>
      </form>
    </div>
  );
}
