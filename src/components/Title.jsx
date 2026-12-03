import React from "react";
import { HiOutlineHashtag, HiOutlineUsers } from "react-icons/hi";

const Title = ({ title, memberCount, maxMembers }) => {
  return (
    <header className="w-full h-12 shrink-0 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <HiOutlineHashtag className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
        <h1 className="text-[length:var(--text-md)] font-medium text-[var(--text-primary)] truncate">
          {title || "Select a server"}
        </h1>
      </div>

      {memberCount !== undefined && (
        <div className="flex items-center gap-1.5 text-[length:var(--text-xs)] text-[var(--text-muted)] tabular-nums shrink-0">
          <HiOutlineUsers className="w-4 h-4" />
          <span>
            {memberCount}
            {maxMembers !== undefined ? `/${maxMembers}` : ""}
          </span>
        </div>
      )}
    </header>
  );
};

export default Title;
