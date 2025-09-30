import React from "react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000"; // backend socket server

export default function useWebSocket(eventName) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on(eventName, (msg) => {
      setData(msg);
    });

    return () => {
      socket.disconnect();
    };
  }, [eventName]);

  return data;
}
