import dayjs from "dayjs";

export const MessageList = ({ messages, currentUserId, typingUsers }) => {
  return (
    <div className="flex-1 overflow-y-auto space-y-2 px-2 py-3">
      {messages.map((m) => {
        const isMine = m.sender?._id === currentUserId;
        return (
          <div
            key={m._id || `${m.sender?._id}-${m.createdAt}`}
            className={`flex ${isMine ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs md:max-w-md px-3 py-2 rounded-2xl text-sm ${
                isMine
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-50 rounded-bl-sm"
              }`}
            >
              {!isMine && (
                <div className="text-[10px] font-semibold mb-0.5">{m.sender?.name}</div>
              )}
              <div>{m.text}</div>
              <div className="text-[10px] opacity-70 mt-0.5 text-right">
                {dayjs(m.createdAt).format("HH:mm")}
              </div>
            </div>
          </div>
        );
      })}
      {typingUsers.length > 0 && (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {typingUsers.join(", ")} typing...
        </div>
      )}
    </div>
  );
};
