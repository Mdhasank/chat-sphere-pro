import { User } from "../models/User.js";
import { signToken } from "../utils/jwt.js";
import { logActivity } from "./activityService.js";
import { StatusCodes } from "http-status-codes";

export const registerUser = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error("Email already registered");
    err.statusCode = StatusCodes.BAD_REQUEST;
    throw err;
  }
  const user = await User.create({ name, email, password });
  await logActivity({ userId: user._id, action: "register" });
  const token = signToken({ id: user._id, role: user.role });
  return { user, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    const err = new Error("Invalid credentials");
    err.statusCode = StatusCodes.UNAUTHORIZED;
    throw err;
  }
  const match = await user.comparePassword(password);
  if (!match) {
    const err = new Error("Invalid credentials");
    err.statusCode = StatusCodes.UNAUTHORIZED;
    throw err;
  }
  user.status = "online";
  user.lastSeen = new Date();
  await user.save();
  await logActivity({ userId: user._id, action: "login" });
  const token = signToken({ id: user._id, role: user.role });
  return { user, token };
};

export const logoutUser = async (userId) => {
  const user = await User.findById(userId);
  if (user) {
    user.status = "offline";
    user.lastSeen = new Date();
    await user.save();
  }
  await logActivity({ userId, action: "logout" });
};
