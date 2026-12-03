import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Li = ({ data, href, icon, styles }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname === href;
  const isCompact = Boolean(styles);

  const handleNavigate = () => {
    navigate(href);
  };

  return (
    <li
      onClick={handleNavigate}
      title={isCompact ? data : undefined}
      className={[
        "list-none flex items-center h-9 rounded-[6px] cursor-pointer transition-colors duration-150 select-none",
        isCompact ? "justify-center w-9 px-0" : "justify-start w-full px-3 gap-3",
        isActive
          ? "bg-[var(--bg-active)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
          : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] border border-transparent",
      ].join(" ")}
    >
      <span
        className={[
          "w-5 h-5 flex items-center justify-center shrink-0 text-[18px]",
          isActive ? "text-[var(--accent-hover)]" : "text-current",
        ].join(" ")}
      >
        {icon}
      </span>

      {!isCompact && (
        <span className="text-[length:var(--text-sm)] font-medium truncate">
          {data}
        </span>
      )}
    </li>
  );
};

export default Li;
