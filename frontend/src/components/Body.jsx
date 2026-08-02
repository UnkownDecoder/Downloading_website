import React, { useEffect, useState } from "react";
import InfoCard from "./InfoCard";
import Result from "./Result";

const API_BASE = "http://localhost:5000/api";

const Body = () => {
  const [link, setLink] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // Paste Link
  // -----------------------------
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();

      setLink(text.trim());

      // Clear previous result
      setResult(null);
    } catch (err) {
      console.error(err);
      alert("Clipboard access denied.");
    }
  };

  // -----------------------------
  // Download / Fetch Media Info
  // -----------------------------
  const handleDownload = async () => {
    if (!link.trim()) {
      alert("Please enter a valid URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE}/media`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: link.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch media information."
        );
      }

      // Save original URL for Phase 4 download API
      setResult({
        ...data.data,
        originalUrl: link.trim(),
      });
    } catch (err) {
      console.error(err);

      alert(
        err.message ||
          "Something went wrong while fetching media information."
      );
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Auto Scroll to Result
  // -----------------------------
  useEffect(() => {
    if (result) {
      window.scrollTo({
        top: 700,
        behavior: "smooth",
      });
    }
  }, [result]);
    return (
    <section className="min-h-[85vh] flex items-center justify-center px-5 py-16 bg-gradient-to-br from-[#050505] via-[#18052f] to-[#3b0764]">
      <div className="w-full max-w-5xl">

        {/* Platform Buttons */}

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            "YouTube",
            "Instagram",
            "Twitter",
            "Facebook",
            "Pinterest",
            "Reddit",
          ].map((item) => (
            <button
              key={item}
              className="px-5 py-2 rounded-lg bg-violet-500/20 border border-violet-400/30 text-violet-200 hover:bg-violet-600 hover:text-white transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Heading */}

        <h1 className="text-center text-5xl md:text-6xl font-black text-white">
          ZenX Downloader
        </h1>

        <p className="text-center text-gray-300 mt-5 text-lg">
          Download Videos, Reels, Shorts & Posts in Highest Quality.
        </p>

        {/* Search Box */}

        <div className="mt-12 bg-white rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(124,58,237,.35)]">
          <div className="flex flex-col md:flex-row">

            {/* Input */}

            <input
              type="text"
              placeholder="Paste your social media link here..."
              className="flex-1 px-8 py-6 text-lg outline-none text-gray-700"
              value={link}
              onChange={(e) => {
                setLink(e.target.value);

                // New search => remove previous result
                if (result) {
                  setResult(null);
                }
              }}
            />

            {/* Paste Button */}

            <button
              onClick={handlePaste}
              className="px-8 py-6 bg-gray-100 hover:bg-gray-200 font-semibold transition"
            >
              📋 Paste
            </button>

            {/* Clear Button */}

            <button
              onClick={() => {
                setLink("");
                setResult(null);
              }}
              className="px-8 py-6 bg-red-50 hover:bg-red-100 text-red-600 font-semibold transition"
            >
              ✕ Clear
            </button>

            {/* Download Button */}

            <button
              onClick={handleDownload}
              disabled={loading}
              className={`px-10 py-6 text-white font-bold transition-all duration-300 ${
                loading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:brightness-110"
              }`}
            >
              {loading ? "Fetching..." : "Download"}
            </button>

          </div>
        </div>

        {/* Logo */}

        <div className="mt-8 flex justify-center">
          <h2 className="relative text-6xl md:text-7xl font-extrabold uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-400 to-violet-500">
            <span className="absolute inset-0 blur-xl opacity-70 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent">
              ZenX
            </span>

            <span className="relative">
              ZenX
            </span>
          </h2>
        </div>

        <p className="mt-4 text-center text-violet-300 tracking-[0.25em] uppercase text-sm">
          Download Anything. Anytime.
        </p>
                {/* Content */}

        {loading ? (
          <div className="mt-16 flex flex-col items-center justify-center">

            {/* Spinner */}

            <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin"></div>

            <h3 className="mt-6 text-2xl font-bold text-white">
              Fetching Media...
            </h3>

            <p className="mt-2 text-gray-400">
              Please wait while ZenX prepares your download.
            </p>

          </div>
        ) : result ? (

          <Result data={result} />

        ) : (

          <InfoCard />

        )}

      </div>
    </section>
  );
};

export default Body;