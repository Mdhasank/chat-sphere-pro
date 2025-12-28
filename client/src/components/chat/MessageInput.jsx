import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/Button";

export const MessageInput = ({ onSend, onTypingChange }) => {
  const [text, setText] = useState("");
  const typingTimeout = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);
    onTypingChange(true);
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => onTypingChange(false), 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
    onTypingChange(false);
  };

  useEffect(() => {
    return () => clearTimeout(typingTimeout.current);
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center gap-2"
    >
      <input
        className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Type your message..."
        value={text}
        onChange={handleChange}
      />
      <Button type="submit">Send</Button>
    </form>
  );
};
