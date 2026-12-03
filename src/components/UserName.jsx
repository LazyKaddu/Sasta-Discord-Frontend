import React from "react";
import { HiOutlineUser } from "react-icons/hi";

const UserName = ({ image, userName, styles }) => {
  return (
    <div
      className="w-full h-14 shrink-0 px-3 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center gap-3"
      style={styles}
    >
      <div className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] shrink-0 overflow-hidden">
        {image ? (
          <img src={image} alt={userName || "User"} className="w-full h-full object-cover" />
        ) : (
          <HiOutlineUser className="w-4 h-4" />
        )}
      </div>

      {!styles && (
        <div className="min-w-0 flex-1 flex flex-col">
          <p className="text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] truncate leading-tight">
            {userName || "Guest"}
          </p>
          <span className="text-[length:var(--text-xs)] text-[var(--text-muted)] leading-tight">
            Online
          </span>
        </div>
      )}
    </div>
  );
};

export default UserName;
