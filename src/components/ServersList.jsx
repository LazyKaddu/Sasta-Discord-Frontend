import React from "react";
import { HiOutlineServer } from "react-icons/hi";
import Cookies from "js-cookie";
import io from "../socket";

const socket = io;

function getInitials(name) {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function ServersList({ server, setcurrentserver, currentserver }) {
  const userId = Cookies.get("userId");
  const isActive =
    currentserver?._id === server._id ||
    Cookies.get("currentServerId") === server._id;

  const setServer = () => {
    Cookies.set("currentServerName", server.name);
    Cookies.set("currentServerId", server._id);
    socket.emit("leave group", { userId: userId, serverId: currentserver });
    setcurrentserver(server);
  };

  const initials = getInitials(server.name);
  const memberCount = server.members?.length ?? 0;

  return (
    <div className="relative w-full flex items-center justify-center shrink-0">
      <span
        aria-hidden="true"
        className={`absolute left-0 w-1 rounded-r bg-[var(--accent)] transition-opacity ${
          isActive ? "h-6 opacity-100" : "h-3 opacity-0"
        }`}
      />
      <button
        type="button"
        onClick={setServer}
        title={`${server.name} (${memberCount}/${server.maxMembers})`}
        className={`w-12 h-12 rounded-[var(--radius-md)] flex items-center justify-center text-[length:var(--text-sm)] font-medium transition-colors border shrink-0 ${
          isActive
            ? "bg-[var(--bg-active)] text-[var(--text-primary)] border-[var(--border-strong)]"
            : "bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]"
        }`}
      >
        {initials ? (
          <span>{initials}</span>
        ) : (
          <HiOutlineServer className="w-[18px] h-[18px]" />
        )}
      </button>
    </div>
  );
}

export default ServersList;
