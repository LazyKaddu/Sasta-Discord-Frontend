/* eslint-disable react/prop-types */
import Cookies from "js-cookie";

const formatTimestamp = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const now = new Date();
  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const timeStr = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  if (isToday) return timeStr;

  const dateStr = date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
  return `${dateStr}, ${timeStr}`;
};

const Message = ({ sender, message, time }) => {
  const currUser = Cookies.get("userName");
  const isOwn = currUser === sender;
  const initials = (sender || "?").trim().charAt(0).toUpperCase();
  const formattedTime = formatTimestamp(time);

  return (
    <div className="group flex items-start gap-3 px-3 py-2 rounded-[var(--radius-md)] hover:bg-[var(--bg-elevated)] transition-[background-color] duration-150">
      <div
        className={`w-9 h-9 shrink-0 rounded-[var(--radius-md)] flex items-center justify-center text-[var(--text-sm)] font-medium select-none border ${
          isOwn
            ? "bg-[var(--accent-muted)] text-[var(--accent-text)] border-[var(--border-strong)]"
            : "bg-[var(--bg-active)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
        }`}
        aria-hidden="true"
      >
        {initials}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span
            className={`text-[var(--text-base)] font-medium leading-5 truncate ${
              isOwn ? "text-[var(--accent-hover)]" : "text-[var(--text-primary)]"
            }`}
          >
            {sender}
          </span>
          {formattedTime && (
            <time
              dateTime={time}
              className="text-[var(--text-xs)] font-normal text-[var(--text-muted)] tabular-nums leading-4 shrink-0"
            >
              {formattedTime}
            </time>
          )}
        </div>
        <p className="mt-0.5 text-[var(--text-base)] font-normal text-[var(--text-secondary)] leading-5 break-words whitespace-pre-wrap">
          {message}
        </p>
      </div>
    </div>
  );
};

export default Message;
