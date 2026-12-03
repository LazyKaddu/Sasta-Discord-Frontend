import React, { useState } from "react";
import MainBody from "./components/MainBody";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import {
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlinePhone,
} from "react-icons/hi";

const CONTACT_DETAILS = [
  {
    icon: <HiOutlineLocationMarker className="w-[18px] h-[18px]" />,
    label: "Address",
    value: "Premnagar, Dehradun, Uttarakhand, 248007",
  },
  {
    icon: <HiOutlinePhone className="w-[18px] h-[18px]" />,
    label: "Phone",
    value: "745-485-3275",
    tabular: true,
  },
  {
    icon: <HiOutlineMail className="w-[18px] h-[18px]" />,
    label: "Email",
    value: "nikhilbhatt220705@gmail.com",
  },
];

const ContactSection = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const reset = () => {
    setEmail("");
    setFullName("");
    setMessage("");
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".com")) {
      toast.error("Email must include '@' and '.com'");
      return;
    }

    axios
      .post("http://localhost:4000/api/contacted/contact", {
        name: fullName,
        email: email,
        message: message,
      })
      .then(() => {
        toast.success("Message sent successfully");
        reset();
      })
      .catch((err) => {
        toast.error("Error occurred, message not sent");
        console.log(err);
      });
  };

  return (
    <>
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-8">
        <header className="flex flex-col gap-3 max-w-2xl">
          <h1 className="text-[length:var(--text-2xl)] leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Contact us
          </h1>
          <p className="text-[length:var(--text-md)] text-[var(--text-secondary)] leading-relaxed">
            Have a question, bug report, or idea for Mehenga Discord? Send us a
            message and we will get back to you.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact info */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6 flex flex-col gap-6">
            {CONTACT_DETAILS.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] shrink-0">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]">
                    {item.label}
                  </span>
                  <span
                    className={[
                      "text-[length:var(--text-base)] text-[var(--text-secondary)] break-all",
                      item.tabular ? "tabular-nums" : "",
                    ].join(" ")}
                  >
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[10px] p-6">
            <form onSubmit={submitForm} className="flex flex-col gap-4">
              <h2 className="text-[length:var(--text-lg)] font-medium text-[var(--text-primary)]">
                Send a message
              </h2>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  spellCheck="false"
                  placeholder="Your name"
                  className="w-full px-3 py-2.5 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors duration-150"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  spellCheck="false"
                  placeholder="you@example.com"
                  className="w-full px-3 py-2.5 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors duration-150"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-[length:var(--text-sm)] font-medium text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  spellCheck="false"
                  placeholder="Write your message"
                  className="w-full px-3 py-2.5 rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-[length:var(--text-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none resize-none transition-colors duration-150"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 px-4 rounded-[6px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-[length:var(--text-base)] font-medium transition-colors duration-150"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" theme="dark" />
    </>
  );
};

function Contact() {
  return <MainBody data={<ContactSection />} open={true} />;
}

export default Contact;
