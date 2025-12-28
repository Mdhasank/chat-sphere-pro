import { Message } from "../models/Message.js";
import { logActivity } from "./activityService.js";

export const saveMessage = async ({ room, senderId, text }) => {
  const msg = await Message.create({ room, sender: senderId, text });
  await logActivity({
    userId: senderId,
    action: "message_sent",
    meta: { room, textPreview: text.slice(0, 50) }
  });
  return msg.populate("sender", "name email role");
};

export const getRecentMessages = async (room, limit = 50) =>
  Message.find({ room })
    .populate("sender", "name email role")
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean()
    .then((msgs) => msgs.reverse());
