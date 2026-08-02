import React from "react";

const Footer = () => {
  return (
    <footer className="relative mt-24 border-t border-violet-500/20 bg-gradient-to-b from-[#0b0616] via-[#090311] to-black">

      {/* Glow */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[180px] bg-violet-600/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        {/* Logo */}

        <div className="text-center">

          <h2 className="text-5xl font-black tracking-[0.3em] uppercase bg-gradient-to-r from-violet-300 via-fuchsia-500 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,.8)]">

            ZenX

          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto leading-8">

            ZenX Downloader is a fast, secure and easy-to-use platform
            for downloading videos, reels, shorts, images and posts from
            popular social media websites in high quality.

            No registration. No hidden fees. Just paste your link and download instantly.

          </p>

        </div>

        {/* Features */}

        <div className="grid md:grid-cols-4 gap-6 mt-14">

          <div className="rounded-2xl bg-white/5 border border-violet-500/20 p-6 hover:border-violet-500 transition">

            <h3 className="text-violet-300 font-bold text-lg">
              ⚡ Lightning Fast
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-7">
              Download your favourite videos within seconds with our
              optimized servers.
            </p>

          </div>

          <div className="rounded-2xl bg-white/5 border border-violet-500/20 p-6 hover:border-violet-500 transition">

            <h3 className="text-violet-300 font-bold text-lg">
              🔒 Safe & Secure
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-7">
              Your links are never stored permanently. Privacy and
              security always come first.
            </p>

          </div>

          <div className="rounded-2xl bg-white/5 border border-violet-500/20 p-6 hover:border-violet-500 transition">

            <h3 className="text-violet-300 font-bold text-lg">
              🎬 HD Quality
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-7">
              Download videos, reels and photos in the highest quality
              available.
            </p>

          </div>

          <div className="rounded-2xl bg-white/5 border border-violet-500/20 p-6 hover:border-violet-500 transition">

            <h3 className="text-violet-300 font-bold text-lg">
              🌍 Multi Platform
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-7">
              Supports YouTube, Instagram, Twitter, Reddit,
              Pinterest and many more platforms.
            </p>

          </div>

        </div>

        {/* Divider */}

        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent my-12" />

        {/* Bottom */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-sm text-center md:text-left">

            © {new Date().getFullYear()} <span className="text-violet-400 font-semibold">ZenX</span>.
            All Rights Reserved.

          </p>

          <div className="flex gap-8 text-sm text-gray-400">

            <button className="hover:text-violet-400 transition">
              Privacy Policy
            </button>

            <button className="hover:text-violet-400 transition">
              Terms of Service
            </button>

            <button className="hover:text-violet-400 transition">
              Contact
            </button>

          </div>

        </div>

        {/* Copyright */}

        <div className="mt-10 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">

          <p className="text-gray-400 text-sm leading-8 text-center">

            <span className="text-violet-300 font-semibold">
              Disclaimer:
            </span>{" "}
            ZenX does not host or store any media files on its own servers.
            All content is downloaded directly from publicly accessible sources.
            Users are responsible for complying with the copyright laws and
            terms of service of the respective platforms. Please download and
            use content responsibly.

          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;