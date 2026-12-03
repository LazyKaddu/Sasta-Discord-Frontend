import React from "react";
import { Link } from "react-router-dom";
import UserName from "./UserName";
import Nav from "./Nav";
import ServerSection from "./ServerSection";
import Cookies from "js-cookie";
import SastaFooter from "./SastaFooter";

const MainBody = ({ data, open, setcurrentserver, currentserver }) => {
  const compactNav = { width: "100%" };
  const userName = Cookies.get("userName");

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Top bar */}
      <header className="h-12 shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 flex items-center justify-between">
        <Link
          to="/home"
          className="flex items-center gap-2.5 text-[var(--text-primary)] hover:opacity-90 transition-opacity duration-150"
        >
          <span className="w-6 h-6 rounded-[6px] bg-[var(--accent)] flex items-center justify-center shrink-0">
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 4.5C3 3.67157 3.67157 3 4.5 3H11.5C12.3284 3 13 3.67157 13 4.5V9.5C13 10.3284 12.3284 11 11.5 11H6.5L3.5 13.5V11H4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[length:var(--text-md)] font-semibold tracking-tight">
            Mehenga Discord
          </span>
        </Link>

        {userName && (
          <span className="text-[length:var(--text-xs)] text-[var(--text-muted)]">
            Signed in as{" "}
            <span className="text-[var(--text-secondary)] font-medium">
              {userName}
            </span>
          </span>
        )}
      </header>

      {/* Main workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {open ? (
          <aside className="w-60 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col gap-4 overflow-y-auto">
            {userName && <UserName userName={userName} />}
            <Nav />
          </aside>
        ) : (
          <div className="flex shrink-0 min-h-0">
            <aside className="w-14 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-base)] py-3 px-2 flex flex-col items-center gap-3">
              <Nav styles={compactNav} />
            </aside>
            <ServerSection
              setcurrentserver={setcurrentserver}
              currentserver={currentserver}
            />
          </div>
        )}

        {/* Right content area */}
        <main
          className={[
            "flex-1 min-w-0 bg-[var(--bg-base)]",
            open ? "overflow-y-auto" : "flex flex-col overflow-hidden",
          ].join(" ")}
        >
          {data}
        </main>
      </div>

      {/* Footer */}
      <div className="h-10 shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center">
        <SastaFooter />
      </div>
    </div>
  );
};

export default MainBody;
