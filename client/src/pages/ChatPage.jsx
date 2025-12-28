import { useState } from "react";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { ChatSidebar } from "../components/chat/ChatSidebar";
import { ChatWindow } from "../components/chat/ChatWindow";
import { Card } from "../components/ui/Card";

export const ChatPage = () => {
  const [room, setRoom] = useState("general");

  return (
    <DashboardLayout>
      <Card className="flex flex-col md:flex-row h-[75vh]">
        <ChatSidebar activeRoom={room} onChangeRoom={setRoom} />
        <div className="flex-1">
          <ChatWindow room={room} />
        </div>
      </Card>
    </DashboardLayout>
  );
};
