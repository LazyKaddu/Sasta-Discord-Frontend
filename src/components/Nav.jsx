import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Li from "../components/Li";
import {
  HiOutlineChat,
  HiOutlineCode,
  HiOutlineHome,
  HiOutlineInformationCircle,
  HiOutlineLogout,
  HiOutlinePhone,
  HiOutlineSupport,
} from "react-icons/hi";
import Cookies from "js-cookie";
import axios from "axios";

const Nav = ({ styles }) => {
  const [, setError] = useState(null);
  const navigate = useNavigate();
  const isCompact = Boolean(styles);

  const removeCookies = () => {
    Cookies.remove("userId");
    Cookies.remove("userName");
    navigate("/");
  };

  const logoutUser = () => {
    axios
      .post("http://localhost:4000/api/user/logout")
      .then(() => {
        removeCookies();
      })
      .catch((err) => {
        setError(err);
      });
  };

  return (
    <nav
      aria-label="Primary"
      className={isCompact ? "flex flex-col items-center w-full" : "w-full"}
    >
      <ul
        className={[
          "flex flex-col gap-1 w-full",
          isCompact ? "items-center" : "items-stretch",
        ].join(" ")}
      >
        <Li
          data="Home"
          href="/home"
          icon={<HiOutlineHome />}
          styles={styles}
        />
        <Li
          data="Chat"
          href="/chat"
          icon={<HiOutlineChat />}
          styles={styles}
        />
        <Li
          data="Dev com"
          href="/dev-com"
          icon={<HiOutlineCode />}
          styles={styles}
        />
        <Li
          data="Contact us"
          href="/contact-us"
          icon={<HiOutlinePhone />}
          styles={styles}
        />
        <Li
          data="About us"
          href="/about"
          icon={<HiOutlineInformationCircle />}
          styles={styles}
        />
        <Li
          data="Support"
          href="/support"
          icon={<HiOutlineSupport />}
          styles={styles}
        />
        <li
          onClick={logoutUser}
          title={isCompact ? "Log out" : undefined}
          className={[
            "list-none flex items-center h-9 rounded-[6px] cursor-pointer transition-colors duration-150 select-none mt-2",
            isCompact ? "justify-center w-9 px-0" : "justify-start w-full px-3 gap-3",
            "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--semantic-danger)] border border-transparent",
          ].join(" ")}
        >
          <span className="w-5 h-5 flex items-center justify-center shrink-0 text-[18px]">
            <HiOutlineLogout />
          </span>
          {!isCompact && (
            <span className="text-[length:var(--text-sm)] font-medium truncate">
              Log out
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
