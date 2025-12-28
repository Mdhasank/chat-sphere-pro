import { verifyToken } from "./utils/jwt.js";
import { User } from "./models/User.js";
import { saveMessage } from "./services/chatService.js";

export const initSocket = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("No token provided"));
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id).select("name email role");
      if (!user) return next(new Error("User not found"));
      socket.user = user;
      next();
    } catch (err) {
      next(err);
    }
  });

  io.on("connection", (socket) => {
    const user = socket.user;
    socket.join(user._id.toString());

    socket.on("join_room", (room) => {
      socket.join(room);
      socket.to(room).emit("user_joined", { userId: user._id, name: user.name });
    });

    socket.on("typing", ({ room, isTyping }) => {
      socket.to(room).emit("user_typing", {
        userId: user._id,
        name: user.name,
        isTyping
      });
    });

    socket.on("send_message", async ({ room, text }) => {
      if (!room || !text) return;
      const msg = await saveMessage({
        room,
        senderId: user._id,
        text
      });
      io.to(room).emit("new_message", msg);
    });

    socket.on("disconnect", () => {
      // could broadcast offline status if needed
    });
  });
};
