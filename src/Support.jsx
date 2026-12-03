import React from "react";
import MainBody from "./components/MainBody";
import { HiOutlineExternalLink, HiOutlineUser } from "react-icons/hi";

const DEVELOPERS = [
  {
    name: "Nikhil Bhatt",
    role: "Developer",
    instagram: "https://www.instagram.com/nikhill.py/",
    linkedin: "https://www.linkedin.com/in/nikhilbhatt69/",
  },
  {
    name: "Aashish Negi",
    role: "Developer",
    instagram: "https://www.instagram.com/nikhill.py/",
    linkedin: "https://www.linkedin.com/in/nikhilbhatt69/",
  },
];

const SupportSec = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-8">
      <header className="flex flex-col gap-3 max-w-2xl">
        <h1 className="text-[length:var(--text-2xl)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Support
        </h1>
        <p className="text-[length:var(--text-md)] text-[var(--text-secondary)] leading-relaxed">
          Enjoyed using Mehenga Discord? You can support the project by
          following the developers on LinkedIn or Instagram.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-[length:var(--text-lg)] font-medium text-[var(--text-primary)]">
          Developed by
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEVELOPERS.map((dev) => (
            <div
              key={dev.name}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6 flex flex-col gap-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] shrink-0">
                  <HiOutlineUser className="w-[18px] h-[18px]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[length:var(--text-md)] font-medium text-[var(--text-primary)]">
                    {dev.name}
                  </span>
                  <span className="text-[length:var(--text-xs)] text-[var(--text-muted)]">
                    {dev.role}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={dev.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[var(--bg-elevated)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                >
                  <span>Instagram</span>
                  <HiOutlineExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={dev.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[var(--bg-elevated)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                >
                  <span>LinkedIn</span>
                  <HiOutlineExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Support = () => {
  return <MainBody data={<SupportSec />} open={true} />;
};

export default Support;
