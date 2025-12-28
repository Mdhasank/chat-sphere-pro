import { User } from "../models/User.js";

export const getMe = async (userId) =>
  User.findById(userId).select("-password");

export const getUserStats = async () => {
  const total = await User.countDocuments();
  const adminCount = await User.countDocuments({ role: "admin" });
  const onlineCount = await User.countDocuments({ status: "online" });
  return { total, adminCount, onlineCount };
};

export const listUsers = async () =>
  User.find().select("-password").sort({ createdAt: -1 });
