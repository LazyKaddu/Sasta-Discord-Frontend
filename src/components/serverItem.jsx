import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ServerItem = ({ server }) => {
  const [joined, setjoined] = useState(false);
  const [members, setMembers] = useState(server.members.length);
  const success = (msg) => toast.success(msg);
  const error = (msg) => toast.error(msg);
  const userId = Cookies.get("userId");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/server/get-joined-status", {
        params: {
          serverId: server._id,
        },
      })
      .then((response) => {
        response.data.is_joined ? setjoined(true) : setjoined(false);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const deleteServer = () => {
    axios
      .post("http://localhost:4000/api/server/delete", {
        serverId: server._id,
      })
      .then(() => {
        success("Deleted server");
      })
      .catch((e) => {
        console.log("error in leaving group " + e);
        error("An error occurred while deleting");
      });
  };

  const changejoined = () => {
    if (server.owner._id === userId) {
      error("Owner cannot leave the server");
      return;
    }

    const joinRequest = () => {
      axios
        .post("http://localhost:4000/api/server/join", {
          serverId: server._id,
        })
        .then((response) => {
          if (response.data.success) {
            success(`Joined ${server.name}`);
            setMembers(members + 1);
            setjoined(true);
          } else if (response.data.failure) {
            error(`Left ${server.name}`);
            setMembers(members - 1);
            setjoined(false);
          } else {
            error("Error occurred, try again");
          }
        })
        .catch((e) => {
          console.log(e);
          error("An error occurred");
        });
    };

    if (joined && server.members.length >= server.maxMembers) {
      joinRequest();
      return;
    }
    if (server.members.length >= server.maxMembers) {
      error("This server is full");
      return;
    }
    joinRequest();
  };

  const isOwner = server.owner?._id === userId;
  const isFull = server.members.length >= server.maxMembers && !joined;

  return (
    <div className="p-3 rounded-[var(--radius-md)] bg-[var(--bg-surface)] hover:bg-[var(--bg-active)] border border-[var(--border-subtle)] flex items-center justify-between gap-3 w-full transition-colors">
      <div className="min-w-0 flex-1">
        <h3 className="text-[length:var(--text-sm)] font-medium text-[var(--text-primary)] truncate">
          {server.name}
        </h3>
        <p className="text-[length:var(--text-xs)] text-[var(--text-muted)] truncate">
          Owner: {server.owner?.username}
        </p>
      </div>

      <div className="text-[length:var(--text-xs)] text-[var(--text-secondary)] tabular-nums shrink-0">
        {members}/{server.maxMembers}
      </div>

      {isOwner ? (
        <button
          type="button"
          onClick={deleteServer}
          className="h-8 px-3 rounded-[var(--radius-sm)] text-[length:var(--text-xs)] font-medium bg-[var(--semantic-danger)] text-[var(--accent-text)] hover:opacity-90 transition-opacity shrink-0"
        >
          Delete
        </button>
      ) : (
        <button
          type="button"
          onClick={changejoined}
          className={`h-8 px-3 rounded-[var(--radius-sm)] text-[length:var(--text-xs)] font-medium transition-colors shrink-0 ${
            isFull
              ? "bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)] cursor-not-allowed"
              : joined
              ? "bg-[var(--bg-elevated)] hover:bg-[var(--bg-active)] text-[var(--text-secondary)] border border-[var(--border-strong)]"
              : "bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)]"
          }`}
        >
          {isFull ? "Full" : joined ? "Joined" : "Join"}
        </button>
      )}
      <ToastContainer position="top-right" theme="dark" />
    </div>
  );
};

export default ServerItem;
