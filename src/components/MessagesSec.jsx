/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { LuMessageSquare } from "react-icons/lu";
import Message from "./Message";
import io from "../socket";

const socket = io;

const MessagesSec = ({ userId, serverId }) => {
  const [Data, setData] = useState([]);
  const [Error, setError] = useState("");
  const scrollDiv = useRef(null);

  useEffect(() => {
    if (serverId !== null) {
      setError("");
      socket.emit("join group", { userId, serverId });
    } else {
      setError("Failed to connect");
    }

    const handleExistingMessage = (messages) => {
      setData(messages);
    };

    const handleChatMessage = (msg) => {
      setData((prev) => [...prev, msg]);
    };

    const handleLeaveGroup = () => {
      setData([]);
    };

    socket.on("existing message", handleExistingMessage);
    socket.on("chat message", handleChatMessage);
    socket.on("leave group", handleLeaveGroup);

    return () => {
      socket.off("existing message", handleExistingMessage);
      socket.off("chat message", handleChatMessage);
      socket.off("leave group", handleLeaveGroup);
    };
  }, [serverId, userId]);

  useEffect(() => {
    if (scrollDiv.current) {
      scrollDiv.current.scrollTop = scrollDiv.current.scrollHeight;
    }
  }, [Data]);

  return (
    <div
      ref={scrollDiv}
      className="flex-1 min-h-0 w-full overflow-y-auto px-6 py-4 bg-[var(--bg-base)] messageScrollbar"
    >
      {Error && (
        <div className="mb-4 px-4 py-3 rounded-[var(--radius-md)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--semantic-danger)] text-[var(--text-sm)]">
          {Error}
        </div>
      )}

      {Data.length === 0 && !Error ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-12">
          <div className="w-10 h-10 mb-3 rounded-[var(--radius-md)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)]">
            <LuMessageSquare className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <p className="text-[var(--text-base)] font-medium text-[var(--text-primary)]">
            {serverId ? "No messages yet" : "No channel selected"}
          </p>
          <p className="mt-1 text-[var(--text-sm)] text-[var(--text-muted)]">
            {serverId
              ? "Send a message below to start the conversation"
              : "Choose a channel from the sidebar to view messages"}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {Data.map((item, index) => (
            <Message
              key={item._id || index}
              sender={item.sender}
              message={item.content}
              time={item.createdAt}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesSec;
