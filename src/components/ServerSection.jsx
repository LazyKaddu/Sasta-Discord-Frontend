import React, { useEffect, useState } from "react";
import ServersList from "./ServersList";
import axios from "axios";
import { HiOutlinePlus, HiOutlineSearch } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

const ServerSection = ({
  setcurrentserver,
  currentserver,
  allServers: controlledServers,
  setAllServers: setControlledServers,
  onOpenCreate,
  onOpenJoin,
}) => {
  const [error, setError] = useState(null);
  const [localServers, setLocalServers] = useState([]);
  const navigate = useNavigate();

  const allServers = controlledServers ?? localServers;
  const setAllServers = setControlledServers ?? setLocalServers;

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/server/all")
      .then((response) => {
        if (response.data.allServers) {
          setAllServers(response.data.allServers);
        } else {
          navigate("/");
        }
      })
      .catch((err) => {
        setError(err?.message || "Failed to load servers");
      });
  }, []);

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col items-center gap-2 overflow-y-auto Scrollbar">
      {allServers.map((server, idx) => (
        <ServersList
          server={server}
          currentserver={currentserver}
          setcurrentserver={setcurrentserver}
          key={server._id || idx}
        />
      ))}

      {onOpenCreate && (
        <button
          type="button"
          onClick={onOpenCreate}
          title="Create server"
          className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--bg-surface)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0"
        >
          <HiOutlinePlus className="w-[18px] h-[18px]" />
        </button>
      )}

      {onOpenJoin && (
        <button
          type="button"
          onClick={onOpenJoin}
          title="Join server"
          className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--bg-surface)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0"
        >
          <HiOutlineSearch className="w-[18px] h-[18px]" />
        </button>
      )}

      {error && (
        <p
          title={String(error)}
          className="px-2 text-[length:var(--text-xs)] text-[var(--semantic-danger)] text-center truncate w-full"
        >
          Error
        </p>
      )}
    </div>
  );
};

export default ServerSection;
