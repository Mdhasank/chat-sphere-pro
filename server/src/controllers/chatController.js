import { StatusCodes } from "http-status-codes";
import { getRecentMessages, saveMessage } from "../services/chatService.js";

export const getMessages = async (req, res, next) => {
  try {
    const { room } = req.params;
    const messages = await getRecentMessages(room);
    res.status(StatusCodes.OK).json({ messages });
  } catch (err) {
    next(err);
  }
};

export const postMessage = async (req, res, next) => {
  try {
    const { room, text } = req.body;
    const msg = await saveMessage({
      room,
      senderId: req.user._id,
      text
    });
    res.status(StatusCodes.CREATED).json({ message: msg });
  } catch (err) {
    next(err);
  }
};
