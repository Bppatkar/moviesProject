import React from "react";
import { Link, useNavigate } from "react-router-dom";
import TopNav from "../templates/TopNav";

const About = () => {
  document.title = "Movies_Hub | About";
  const navigate = useNavigate();

  const highlights = [
    {
      icon: "ri-search-2-line",
      title: "Instant Multi-Search",
      description:
        "Search across movies, TV shows, and cast members with a responsive, dark-themed interface.",
    },
    {
      icon: "ri-fire-fill",
      title: "Trending & Popular Feeds",
      description:
        "Filter trending titles by category and time window, or explore popular movies and TV series.",
    },
    {
      icon: "ri-layout-grid-fill",
      title: "Clean & Responsive UI",
      description:
        "Built with React and Tailwind CSS for smooth navigation across desktop, tablet, and mobile screens.",
    },
  ];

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
              About Movies Hub
            </h1>
          </div>

          <div className="w-full lg:max-w-xl lg:flex-1">
            <TopNav isFloating={false} />
          </div>
        </div>

        {/* Hero / Overview Card */}
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-xl md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#6556CD]/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8d7ff0] uppercase">
                <i className="ri-file-video-fill"></i>
                Movies Hub
              </span>

              <h2 className="mt-4 text-2xl font-bold text-white md:text-4xl">
                Discover Movies, TV Shows & Creators in One Place
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
                Movies Hub is a modern movie and television discovery web
                application built with React and Tailwind CSS. Browse trending
                releases, filter by category and duration, explore popular
                titles and people, and quickly jump into details from anywhere
                in the app.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/trending"
                className="rounded-lg bg-[#6556CD] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#5244b5]"
              >
                Explore Trending
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-zinc-700 bg-zinc-800/70 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800/90 bg-[#1f1e24] p-5 transition hover:border-[#6556CD]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6556CD]/20 text-xl text-[#8d7ff0]">
                  <i className={item.icon}></i>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Attribution Note */}
          <div className="mt-8 rounded-xl border border-zinc-800 bg-[#1f1e24]/70 p-4 text-xs leading-relaxed text-zinc-400 md:text-sm">
            <span className="font-semibold text-zinc-200">Data Note: </span>
            Movie, TV show, and person metadata displayed across the platform
            is sourced from third-party entertainment APIs for discovery and
            informational purposes.
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;