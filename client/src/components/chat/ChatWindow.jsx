import { useEffect, useState } from "react";
import { chatApi } from "../../services/chatApi";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { useAuth } from "../../hooks/useAuth";
import { useSocket } from "../../hooks/useSocket";
import { Spinner } from "../ui/Spinner";

export const ChatWindow = ({ room }) => {
  const { user } = useAuth();
  const socketRef = useSocket();
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMessages = async () => {
      setLoading(true);
      try {
        const { data } = await chatApi.getMessages(room);
        setMessages(data.messages);
      } finally {
        setLoading(false);
      }
    };
    loadMessages();
  }, [room]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.emit("join_room", room);

    const handleNewMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    const handleUserTyping = ({ name, isTyping, userId }) => {
      if (userId === user._id) return;
      setTypingUsers((prev) => {
        if (isTyping && !prev.includes(name)) return [...prev, name];
        if (!isTyping) return prev.filter((n) => n !== name);
        return prev;
      });
    };

    socket.on("new_message", handleNewMessage);
    socket.on("user_typing", handleUserTyping);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("user_typing", handleUserTyping);
      setTypingUsers([]);
    };
  }, [room, socketRef, user]);

  const handleSend = async (text) => {
    const socket = socketRef.current;
    socket?.emit("send_message", { room, text });
    // Optionally also call REST to ensure persistence; but socket already saves
  };

  const handleTypingChange = (isTyping) => {
    const socket = socketRef.current;
    socket?.emit("typing", { room, isTyping });
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <MessageList
        messages={messages}
        currentUserId={user._id}
        typingUsers={typingUsers}
      />
      <MessageInput onSend={handleSend} onTypingChange={handleTypingChange} />
    </div>
  );
};
