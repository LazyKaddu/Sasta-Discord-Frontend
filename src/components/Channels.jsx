import React from "react";
import Cookies from "js-cookie";
import { HiOutlineHashtag } from "react-icons/hi";

const Channels = ({ channelName, chanelLogo, channelId, active = false }) => {
  const setChannel = () => {
    Cookies.remove("currentChannel");
    Cookies.set("currentChannel", channelId);
  };

  return (
    <button
      type="button"
      onClick={setChannel}
      className={`h-8 w-full px-2 rounded-[var(--radius-sm)] flex items-center gap-2 text-[length:var(--text-sm)] transition-colors text-left ${
        active
          ? "bg-[var(--bg-active)] text-[var(--text-primary)] font-medium"
          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] font-normal"
      }`}
    >
      {chanelLogo ? (
        <img src={chanelLogo} alt="" className="w-4 h-4 shrink-0 rounded-sm" />
      ) : (
        <HiOutlineHashtag className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
      )}
      <span className="truncate">{channelName}</span>
    </button>
  );
};

export default Channels;
