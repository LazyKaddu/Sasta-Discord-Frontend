/* eslint-disable react/prop-types */
import { useState } from "react";
import { LuSend } from "react-icons/lu";
import io from "../socket";
import Cookies from "js-cookie";

const socket = io;

const Chatbox = ({ userId, serverId }) => {
  const userName = Cookies.get("userName");
  const [message, setmessage] = useState("");

  const changeData = (e) => {
    setmessage(e.target.value);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    socket.emit("chat message", { userId, userName, serverId, message });
    setmessage("");
  };

  return (
    <div className="p-4 bg-[var(--bg-base)] border-t border-[var(--border-subtle)] shrink-0">
      <form
        onSubmit={submit}
        method="get"
        className="flex items-center gap-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus-within:border-[var(--border-strong)] rounded-[var(--radius-md)] pr-1.5 transition-[border-color] duration-150"
      >
        <input
          type="text"
          name="chatbox"
          id="chatbox"
          value={message}
          placeholder="Write a message"
          onChange={changeData}
          className="flex-1 min-w-0 bg-transparent px-4 py-2.5 text-[var(--text-base)] font-normal text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={!message.trim()}
          aria-label="Send message"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-[var(--radius-sm)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 disabled:pointer-events-none text-[var(--accent-text)] text-[var(--text-sm)] font-medium transition-[background-color,opacity] duration-150"
        >
          <LuSend className="w-4 h-4" strokeWidth={1.5} />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
};

export default Chatbox;
