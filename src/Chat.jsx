import React, { useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import {
  HiOutlineHome,
  HiOutlinePlus,
  HiOutlineSearch,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import ServerSection from "./components/ServerSection";
import Channels from "./components/Channels";
import Title from "./components/Title";
import UserName from "./components/UserName";
import MessagesSec from "./components/MessagesSec";
import Chatbox from "./components/Chatbox";
import CreateServerForm from "./components/CreateServer";
import JoinServer from "./components/JoinServer";

const Chat = () => {
  const [currentserver, setcurrentserver] = useState({});
  const [allServers, setAllServers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);

  const userId = Cookies.get("userId");
  const userName = Cookies.get("userName") || "User";
  const hasServer = Boolean(currentserver && currentserver._id);

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Server Rail (72px) */}
      <aside className="w-[72px] shrink-0 h-full bg-[var(--bg-base)] border-r border-[var(--border-subtle)] flex flex-col items-center py-3 gap-2">
        <Link
          to="/home"
          title="Home"
          className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--bg-surface)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0"
        >
          <HiOutlineHome className="w-[18px] h-[18px]" />
        </Link>

        <div className="w-8 h-px bg-[var(--border-subtle)] my-1 shrink-0" />

        <ServerSection
          setcurrentserver={setcurrentserver}
          currentserver={currentserver}
          allServers={allServers}
          setAllServers={setAllServers}
          onOpenCreate={() => setShowCreate(true)}
          onOpenJoin={() => setShowJoin(true)}
        />
      </aside>

      {/* Channel Sidebar (248px) */}
      <aside className="w-[248px] shrink-0 h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] flex flex-col">
        {/* Sidebar Header (48px) */}
        <div className="h-12 shrink-0 px-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
          <span className="text-[length:var(--text-md)] font-medium text-[var(--text-primary)] truncate">
            {hasServer ? currentserver.name : "Sasta Discord"}
          </span>
          {hasServer && (
            <span className="text-[length:var(--text-xs)] text-[var(--text-muted)] tabular-nums shrink-0">
              {currentserver.members?.length ?? 0}/{currentserver.maxMembers ?? 0}
            </span>
          )}
        </div>

        {/* Channel List */}
        <div className="flex-1 min-h-0 overflow-y-auto p-3 flex flex-col gap-1">
          <div className="px-2 py-1 text-[length:var(--text-xs)] font-medium text-[var(--text-muted)]">
            Text channels
          </div>
          <Channels
            channelName="general"
            channelId={currentserver?._id || "general"}
            active={hasServer}
          />

          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-1">
            <div className="px-2 py-1 text-[length:var(--text-xs)] font-medium text-[var(--text-muted)]">
              Servers
            </div>
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="h-8 w-full px-2 rounded-[var(--radius-sm)] flex items-center gap-2 text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors text-left"
            >
              <HiOutlinePlus className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
              <span className="truncate">Create server</span>
            </button>
            <button
              type="button"
              onClick={() => setShowJoin(true)}
              className="h-8 w-full px-2 rounded-[var(--radius-sm)] flex items-center gap-2 text-[length:var(--text-sm)] font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors text-left"
            >
              <HiOutlineSearch className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
              <span className="truncate">Join server</span>
            </button>
          </div>
        </div>

        {/* User Footer Bar */}
        <UserName userName={userName} />
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 min-w-0 h-full flex flex-col bg-[var(--bg-base)]">
        <Title
          title={hasServer ? currentserver.name : "Select a server"}
          memberCount={hasServer ? currentserver.members?.length : undefined}
          maxMembers={hasServer ? currentserver.maxMembers : undefined}
        />

        {hasServer ? (
          <div className="flex-1 min-h-0 flex flex-col">
            <MessagesSec userId={userId} serverId={currentserver._id} />
            <Chatbox userId={userId} serverId={currentserver._id} />
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex items-center justify-center p-6">
            <div className="max-w-sm w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-6 flex flex-col items-center text-center gap-4">
              <div className="w-11 h-11 rounded-[var(--radius-md)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)]">
                <HiOutlineChatAlt2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-[length:var(--text-md)] font-medium text-[var(--text-primary)]">
                  No server selected
                </h2>
                <p className="text-[length:var(--text-sm)] text-[var(--text-secondary)]">
                  Pick a server from the rail or create one to start chatting
                </p>
              </div>
              <div className="flex items-center gap-2 w-full">
                <button
                  type="button"
                  onClick={() => setShowJoin(true)}
                  className="flex-1 h-9 px-3 rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] transition-colors"
                >
                  Join server
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreate(true)}
                  className="flex-1 h-9 px-3 rounded-[var(--radius-sm)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[length:var(--text-sm)] font-medium text-[var(--accent-text)] transition-colors"
                >
                  Create server
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Create Server Modal */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowCreate(false)}
        >
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <CreateServerForm
              allServers={allServers}
              setAllServers={setAllServers}
              server={() => setShowCreate(false)}
            />
          </div>
        </div>
      )}

      {/* Join Server Modal */}
      {showJoin && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowJoin(false)}
        >
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <JoinServer join={() => setShowJoin(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
