import { ActivityLog } from "../models/ActivityLog.js";

export const logActivity = async ({ userId, action, meta = {} }) => {
  try {
    await ActivityLog.create({
      user: userId || null,
      action,
      meta
    });
  } catch {
    // fail silently in production, or log
  }
};

export const getRecentActivities = async (limit = 20) =>
  ActivityLog.find({})
    .populate("user", "name email role")
    .sort({ createdAt: -1 })
    .limit(limit);
