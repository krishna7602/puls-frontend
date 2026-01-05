import React, { createContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { authService } from "../services/auth.service";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) return;

    const newSocket = io("https://puls-backend-1.onrender.com", {
      path: "/socket.io",
      transports: ["websocket"],
      withCredentials: true,
      auth: {
        token: localStorage.getItem("token")
      }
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
  }, []);

  const joinVideoRoom = (videoId) => {
    socket?.emit("join-video-room", videoId);
  };

  const leaveVideoRoom = (videoId) => {
    socket?.emit("leave-video-room", videoId);
  };

  return (
    <SocketContext.Provider
      value={{ socket, connected, joinVideoRoom, leaveVideoRoom }}
    >
      {children}
    </SocketContext.Provider>
  );
};
