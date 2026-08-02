import React from "react";
import logo from "../assets/logo.jpg";

const InfoCard = () => {
  return (
    <section className="max-w-6xl mx-auto px-5 py-20" size="small">

      <div className="overflow-hidden rounded-3xl bg-[#111111] border border-violet-500/20 shadow-[0_0_40px_rgba(124,58,237,.25)]">

        <div className="grid md:grid-cols-[340px_1fr]">

          {/* Left Side */}

          <div className="relative flex items-center justify-center bg-gradient-to-br from-[#2d0b52] via-[#5B21B6] to-[#7C3AED] p-10 overflow-hidden">

            <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-fuchsia-500/30 blur-3xl"></div>

            <div className="absolute -bottom-20 right-0 w-72 h-72 rounded-full bg-violet-300/20 blur-3xl"></div>

            <img
              src={logo}
              alt="ZenX"
              className="relative z-10 w-56 object-contain drop-shadow-[0_0_30px_rgba(168,85,247,.7)]"
            />

          </div>

          {/* Right Side */}

          <div className="p-10 flex flex-col justify-center">

            <h2 className="text-4xl font-black bg-gradient-to-r from-violet-300 via-fuchsia-400 to-violet-500 bg-clip-text text-transparent leading-tight">

              ZenX Videos & Photos Downloader

            </h2>

            <p className="mt-6 text-gray-300 text-lg leading-8">

              ZenX is a premium online downloader that lets you save
              Videos, Reels, Shorts, Photos and Posts from multiple
              social media platforms in HD quality.

              Fast, Secure and Unlimited Downloads without watermark.

            </p>

            <div className="mt-7">

              <button className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 font-semibold text-white hover:scale-105 transition">

                ⚡ High Speed Download

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default InfoCard;