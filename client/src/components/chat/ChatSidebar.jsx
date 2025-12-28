const rooms = [
  { id: "general", label: "General" },
  { id: "tech", label: "Tech" },
  { id: "random", label: "Random" }
];

export const ChatSidebar = ({ activeRoom, onChangeRoom }) => {
  return (
    <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-3 flex md:flex-col gap-2 overflow-x-auto">
      {rooms.map((room) => (
        <button
          key={room.id}
          onClick={() => onChangeRoom(room.id)}
          className={`flex-1 md:flex-none px-3 py-2 rounded-xl text-sm font-medium ${
            activeRoom === room.id
              ? "bg-blue-600 text-white"
              : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          }`}
        >
          #{room.label}
        </button>
      ))}
    </div>
  );
};
