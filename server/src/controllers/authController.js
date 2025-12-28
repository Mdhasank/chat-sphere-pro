import { StatusCodes } from "http-status-codes";
import { registerUser, loginUser, logoutUser } from "../services/authService.js";
import { getMe } from "../services/userService.js";

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000
  });
};

export const register = async (req, res, next) => {
  try {
    const { user, token } = await registerUser(req.body);
    setAuthCookie(res, token);
    res.status(StatusCodes.CREATED).json({ user, token });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { user, token } = await loginUser(req.body);
    setAuthCookie(res, token);
    res.status(StatusCodes.OK).json({ user, token });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    await logoutUser(req.user._id);
    res.clearCookie("token");
    res.status(StatusCodes.OK).json({ message: "Logged out" });
  } catch (err) {
    next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    const user = await getMe(req.user._id);
    res.status(StatusCodes.OK).json({ user });
  } catch (err) {
    next(err);
  }
};
