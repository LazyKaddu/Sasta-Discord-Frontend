import React from "react";
import MainBody from "./components/MainBody";
import { HiOutlineChatAlt2, HiOutlineCollection } from "react-icons/hi";

const AboutSection = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-8">
      <header className="flex flex-col gap-4 max-w-2xl">
        <h1 className="text-[length:var(--text-2xl)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Create space for everyone to find belonging
        </h1>
        <p className="text-[length:var(--text-md)] text-[var(--text-secondary)] leading-relaxed">
          Mehenga Discord is a voice, video, and text communication service
          built for friends and communities to hang out and talk.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6 flex flex-col gap-3">
          <div className="w-8 h-8 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)]">
            <HiOutlineCollection className="w-[18px] h-[18px]" />
          </div>
          <h2 className="text-[length:var(--text-lg)] font-medium text-[var(--text-primary)]">
            Organized by servers
          </h2>
          <p className="text-[length:var(--text-base)] text-[var(--text-secondary)] leading-relaxed">
            Every community lives in its own server with channels for different
            topics, keeping discussions structured and easy to follow.
          </p>
        </div>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6 flex flex-col gap-3">
          <div className="w-8 h-8 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)]">
            <HiOutlineChatAlt2 className="w-[18px] h-[18px]" />
          </div>
          <h2 className="text-[length:var(--text-lg)] font-medium text-[var(--text-primary)]">
            Built for everyday chat
          </h2>
          <p className="text-[length:var(--text-base)] text-[var(--text-secondary)] leading-relaxed">
            Sign in, pick a server from the rail, and start messaging without
            distractions or heavy chrome getting in the way.
          </p>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return <MainBody data={<AboutSection />} open={true} />;
};

export default About;
