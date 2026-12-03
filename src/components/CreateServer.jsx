import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { HiOutlineX } from "react-icons/hi";

function CreateServerForm({ allServers, setAllServers, server }) {
  const [serverName, setServerName] = useState("");
  const [serverMembers, setServerMembers] = useState(2);

  const notifySuccess = () => toast.success("Server created");
  const notifyError = () => toast.error("Failed to create server");

  const setThings = (response) => {
    setServerName("");
    setServerMembers(2);
    if (setAllServers && response.data?.server) {
      setAllServers([...(allServers || []), response.data.server]);
    }
  };

  const handleCreateServer = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4000/api/server/create", {
        name: serverName,
        maxMembers: serverMembers,
      })
      .then((response) => {
        if (response.data.success) {
          notifySuccess();
          setThings(response);
        } else {
          notifyError();
        }
      })
      .catch((err) => {
        notifyError();
        console.log(err);
      });
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-md bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-lg)] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[length:var(--text-md)] font-semibold text-[var(--text-primary)]">
            Create server
          </h2>
          {server && (
            <button
              type="button"
              onClick={server}
              aria-label="Close"
              className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-active)] transition-colors"
            >
              <HiOutlineX className="w-4 h-4" />
            </button>
          )}
        </div>

        <form onSubmit={handleCreateServer} method="post" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]">
              Server name
              {!serverName && (
                <span className="text-[var(--semantic-danger)] ml-1">*</span>
              )}
            </label>
            <input
              onChange={(e) => setServerName(e.target.value)}
              value={serverName}
              placeholder="Enter a server name"
              className="h-10 px-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition-colors"
              type="text"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]">
              Member limit
              {!serverMembers && (
                <span className="text-[var(--semantic-danger)] ml-1">*</span>
              )}
            </label>
            <input
              onChange={(e) => setServerMembers(e.target.value)}
              value={serverMembers}
              className="h-10 px-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[length:var(--text-base)] text-[var(--text-primary)] focus:border-[var(--accent)] outline-none transition-colors tabular-nums"
              type="number"
              required
              min={2}
              max={10}
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={server}
              className="h-9 px-4 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-[var(--radius-sm)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[length:var(--text-sm)] font-medium text-[var(--accent-text)] transition-colors"
            >
              Create
            </button>
          </div>
        </form>
        <ToastContainer position="top-right" theme="dark" />
      </div>
    </div>
  );
}

export default CreateServerForm;
