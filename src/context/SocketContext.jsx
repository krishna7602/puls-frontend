import React, { createContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { authService } from "../services/auth.service";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) return;

    const token = localStorage.getItem("token");

    const newSocket = io("/", {
      auth: { token },
      transports: ["websocket", "polling"],
      withCredentials: true
    });

    newSocket.on("connect", () => {
      setConnected(true);
      console.log("Socket connected:", newSocket.id);
    });

    newSocket.on("disconnect", () => {
      setConnected(false);
      console.log("Socket disconnected");
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [authService.isAuthenticated()]); // 🔥 reconnect after login

  const joinVideoRoom = (videoId) => {
    socket?.emit("join-video-room", videoId);
  };

  const leaveVideoRoom = (videoId) => {
    socket?.emit("leave-video-room", videoId);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        connected,
        joinVideoRoom,
        leaveVideoRoom
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
