import React, { useEffect, useState } from "react";
import axios from "axios";
import ServerItem from "./serverItem";
import Cookies from "js-cookie";
import { HiOutlineX, HiOutlineSearch } from "react-icons/hi";

const JoinServer = ({ join }) => {
  const [Search, setSearch] = useState("");
  const [Result, setResult] = useState([]);
  const [Servers, setServers] = useState([]);
  const [Error, setError] = useState("");
  const userid = Cookies.get("userId");

  const ChangeData = (e) => {
    const new_search = e.target.value;
    setSearch(new_search.toLowerCase());
    if (Servers.length > 0) {
      const inp = new_search.toLowerCase();
      setResult(
        Servers.filter((item) => item.name.toLowerCase().includes(inp))
      );
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/server/all")
      .then((response) => {
        setServers(response.data.allServers || []);
        setResult(response.data.allServers || []);
      })
      .catch((error) => {
        setError(error?.message || "Failed to load servers");
      });
  }, []);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-md bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-lg)] p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[length:var(--text-md)] font-semibold text-[var(--text-primary)]">
            Join a server
          </h2>
          <button
            type="button"
            onClick={join}
            aria-label="Close"
            className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-active)] transition-colors"
          >
            <HiOutlineX className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex items-center">
          <HiOutlineSearch className="w-4 h-4 text-[var(--text-muted)] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={Search}
            onChange={ChangeData}
            placeholder="Search servers"
            className="w-full h-9 pl-9 pr-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition-colors"
          />
        </div>

        <div className="h-px bg-[var(--border-subtle)]" />

        <div className="max-h-[320px] overflow-y-auto flex flex-col gap-2 serversScrollbar">
          {Error ? (
            <p className="text-[length:var(--text-sm)] text-[var(--semantic-danger)] py-4 text-center">
              {String(Error)}
            </p>
          ) : Result.length > 0 ? (
            Result.map((item, idx) => (
              <ServerItem server={item} userId={userid} key={item._id || idx} />
            ))
          ) : (
            <p className="text-[length:var(--text-sm)] text-[var(--text-muted)] py-6 text-center">
              No servers found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JoinServer;
