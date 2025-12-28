import { StatusCodes } from "http-status-codes";
import { getUserStats, listUsers } from "../services/userService.js";
import { getRecentActivities } from "../services/activityService.js";

export const getStats = async (req, res, next) => {
  try {
    const stats = await getUserStats();
    res.status(StatusCodes.OK).json({ stats });
  } catch (err) {
    next(err);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const users = await listUsers();
    res.status(StatusCodes.OK).json({ users });
  } catch (err) {
    next(err);
  }
};

export const getActivities = async (req, res, next) => {
  try {
    const activities = await getRecentActivities();
    res.status(StatusCodes.OK).json({ activities });
  } catch (err) {
    next(err);
  }
};
