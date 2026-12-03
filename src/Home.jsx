import React, { Component, Suspense, useState } from "react";
import MainBody from "./components/MainBody";
import CreateServerForm from "./components/CreateServer";
import JoinServer from "./components/JoinServer";
import TD from "./components/TD";
import Discord from "./assets/Discord.glb";
import {
  HiOutlineChatAlt2,
  HiOutlineHashtag,
  HiOutlineUserGroup,
} from "react-icons/hi";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const ModelFallback = () => (
  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
    <div className="w-12 h-12 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-hover)]">
      <HiOutlineChatAlt2 className="w-6 h-6" />
    </div>
    <p className="text-[length:var(--text-base)] font-medium text-[var(--text-primary)]">
      Real-time server rooms
    </p>
    <p className="text-[length:var(--text-sm)] text-[var(--text-muted)] max-w-xs">
      Create a server or join an invite to start messaging with your group.
    </p>
  </div>
);

const HeroVisual = ({ createServer, server, joinServer, join }) => {
  if (createServer) {
    return (
      <div className="w-full flex items-center justify-center p-2">
        <CreateServerForm server={server} />
      </div>
    );
  }

  if (joinServer) {
    return (
      <div className="w-full flex items-center justify-center p-2">
        <JoinServer join={join} />
      </div>
    );
  }

  return (
    <div className="w-full h-[360px] relative">
      <CanvasErrorBoundary fallback={<ModelFallback />}>
        <Suspense fallback={<ModelFallback />}>
          <TD
            url={Discord}
            scale={1.8}
            rotate={[0, Math.PI / 2, 0]}
            movable={true}
            color="#4f709c"
          />
        </Suspense>
      </CanvasErrorBoundary>
      <span className="absolute bottom-3 right-3 text-[length:var(--text-xs)] text-[var(--text-muted)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-1 rounded-[6px] pointer-events-none">
        Drag to rotate
      </span>
    </div>
  );
};

const FEATURES = [
  {
    icon: <HiOutlineUserGroup className="w-[18px] h-[18px]" />,
    title: "Dedicated servers",
    description:
      "Organize friends, study groups, or project teams into separate servers with their own member lists.",
  },
  {
    icon: <HiOutlineHashtag className="w-[18px] h-[18px]" />,
    title: "Focused channels",
    description:
      "Keep conversations separated by topic so updates and discussions stay easy to find.",
  },
  {
    icon: <HiOutlineChatAlt2 className="w-[18px] h-[18px]" />,
    title: "Live messaging",
    description:
      "Send and receive messages in real time over persistent socket connections without page reloads.",
  },
];

const HomeElem = () => {
  const [createServer, setCreateServer] = useState(false);
  const [joinServer, setJoinServer] = useState(false);

  const server = () => {
    setCreateServer((prev) => !prev);
    if (joinServer) {
      setJoinServer(false);
    }
  };

  const join = () => {
    setJoinServer((prev) => !prev);
    if (createServer) {
      setCreateServer(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-12">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-[length:var(--text-2xl)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              A quiet place to talk with people who share your interests
            </h1>
            <p className="text-[length:var(--text-md)] text-[var(--text-secondary)] leading-relaxed max-w-lg">
              Create a server for your community or join an existing room to
              message in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={server}
              className={[
                "px-5 py-2.5 rounded-[6px] text-[length:var(--text-base)] font-medium transition-colors duration-150",
                createServer
                  ? "bg-[var(--accent-hover)] text-[var(--accent-text)]"
                  : "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)]",
              ].join(" ")}
            >
              Create server
            </button>
            <button
              type="button"
              onClick={join}
              className={[
                "px-5 py-2.5 rounded-[6px] text-[length:var(--text-base)] font-medium border transition-colors duration-150",
                joinServer
                  ? "bg-[var(--bg-active)] text-[var(--text-primary)] border-[var(--accent)]"
                  : "bg-[var(--bg-elevated)] hover:bg-[var(--bg-active)] text-[var(--text-primary)] border-[var(--border-strong)]",
              ].join(" ")}
            >
              Join server
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[14px] p-4 min-h-[380px] flex items-center justify-center overflow-hidden">
          <HeroVisual
            createServer={createServer}
            server={server}
            joinServer={joinServer}
            join={join}
          />
        </div>
      </section>

      {/* Feature overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FEATURES.map((item) => (
          <div
            key={item.title}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6 flex flex-col gap-3"
          >
            <div className="w-8 h-8 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)]">
              {item.icon}
            </div>
            <h2 className="text-[length:var(--text-md)] font-medium text-[var(--text-primary)]">
              {item.title}
            </h2>
            <p className="text-[length:var(--text-base)] text-[var(--text-secondary)] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

const Home = () => {
  return <MainBody data={<HomeElem />} open={true} />;
};

export default Home;
