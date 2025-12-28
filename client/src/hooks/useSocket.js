import { useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { ENV } from "../config/env";
import { useAuth } from "./useAuth";

export const useSocket = () => {
  const { user } = useAuth();
  const socketRef = useRef(null);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("token");
    socketRef.current = io(ENV.SOCKET_URL, {
      auth: { token }
    });

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [user]);

  return socketRef;
};
