import React from "react";
import MainBody from "./components/MainBody";
import { useNavigate } from "react-router-dom";
import { HiOutlineCode } from "react-icons/hi";

const DevComSection = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/contact-us");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-8">
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[14px] p-8 flex flex-col items-start gap-6">
        <div className="w-10 h-10 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-hover)]">
          <HiOutlineCode className="w-[18px] h-[18px]" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-[length:var(--text-2xl)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Dev Com
          </h1>
          <p className="text-[length:var(--text-md)] text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Dev Com is a community for developers where you can share ideas,
            feedback, and improvements related to Mehenga Discord.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNavigate}
          className="px-5 py-2.5 rounded-[6px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-[length:var(--text-base)] font-medium transition-colors duration-150"
        >
          Have an idea we can help with
        </button>
      </div>
    </div>
  );
};

function DevCom() {
  return <MainBody data={<DevComSection />} open={true} />;
}

export default DevCom;
