import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "../templates/TopNav";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  document.title = "Movies_Hub | Contact Us";
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    setSubmittedData({
      ...formData,
      subject: formData.subject.trim() || "General Feedback",
    });
    setFormData(initialForm);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1f1e24] px-6 py-4 text-white md:px-10">
      <div className="mx-auto w-full max-w-[1800px]">
        {/* Top Bar */}
        <div className="flex w-full flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="cursor-pointer text-2xl text-zinc-400 transition-colors hover:text-[#6556CD]"
              aria-label="Go back"
            >
              <i className="ri-arrow-left-line"></i>
            </button>

            <h1 className="text-2xl font-semibold text-zinc-300 md:text-3xl">
              Contact Us
            </h1>
          </div>

          <div className="w-full lg:max-w-xl lg:flex-1">
            <TopNav isFloating={false} />
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Info Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#18181b] p-6 md:p-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#6556CD]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8d7ff0] uppercase">
                <i className="ri-customer-service-2-line"></i>
                Get In Touch
              </span>

              <h2 className="mt-4 text-2xl font-bold text-white">
                Have Feedback or a Feature Idea?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Found a bug, want a new filter or watchlist feature, or just
                want to share feedback about Movies Hub? Send a message using
                the form.
              </p>

              <div className="mt-6 space-y-4 text-sm text-zinc-300">
                <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-[#1f1e24] p-4">
                  <i className="ri-mail-send-line mt-0.5 text-lg text-[#8d7ff0]"></i>
                  <div>
                    <p className="font-semibold text-zinc-100">Support & Feedback</p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      bhanupratappatkar@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-[#1f1e24] p-4">
                  <i className="ri-time-line mt-0.5 text-lg text-[#8d7ff0]"></i>
                  <div>
                    <p className="font-semibold text-zinc-100">Response Time</p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Usually within 24–48 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-800 pt-5 text-xs text-zinc-500">
              Movies Hub • Built with React & Tailwind CSS
            </div>
          </div>

          {/* Right Form Column */}
          <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 md:p-8 lg:col-span-2">
            <h2 className="text-xl font-bold text-white md:text-2xl">
              Send a Message
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Fields marked with <span className="text-[#8d7ff0]">*</span> are
              required.
            </p>

            {errorMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <i className="ri-error-warning-line text-lg"></i>
                <span>{errorMsg}</span>
              </div>
            )}

            {submittedData && (
              <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <i className="ri-checkbox-circle-line text-lg text-emerald-400"></i>
                  <span>Message recorded!</span>
                </div>
                <p className="mt-1 text-xs text-emerald-200/80 md:text-sm">
                  Thanks, <span className="font-semibold">{submittedData.name}</span>.
                  Your note regarding{" "}
                  <span className="font-semibold">{submittedData.subject}</span>{" "}
                  has been captured.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Your Name <span className="text-[#8d7ff0]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-zinc-700 bg-[#1f1e24] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-[#6556CD]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Email Address <span className="text-[#8d7ff0]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-zinc-700 bg-[#1f1e24] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-[#6556CD]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Feature request, UI feedback, or bug report"
                  className="w-full rounded-lg border border-zinc-700 bg-[#1f1e24] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-[#6556CD]"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Message <span className="text-[#8d7ff0]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-lg border border-zinc-700 bg-[#1f1e24] px-4 py-3 text-sm text-white placeholder-zinc-500 transition outline-none focus:border-[#6556CD]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setFormData(initialForm);
                    setErrorMsg("");
                  }}
                  className="cursor-pointer rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-[#6556CD] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#5244b5]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;