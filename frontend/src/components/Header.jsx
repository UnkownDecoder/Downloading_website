import React from 'react'

const Header = () => {
  return (
    <header class="bg-gradient-to-br from-[#050505] via-[#120022] to-black">
      <nav class="bg-black/40 backdrop-blur-xl border-b border-violet-500/20 justify-between items-center px-4 py-3 md:px-10 md:py-5 flex">
      {/* logo and title */}
     <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.6)]">
            <span className="text-xl font-bold text-violet-400">Z</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-widest bg-gradient-to-r from-violet-300 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent shadow-[0_0_30px_rgba(124,58,237,.6)]">
            ZenX
          </h1>

            {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-gray-300 font-semibold ">
          <li className="cursor-pointer hover:text-violet-400 transition duration-300">
            Instagram
          </li>
          <li className="cursor-pointer hover:text-violet-400 transition duration-300">
            pinterest
          </li>
          <li className="cursor-pointer hover:text-violet-400 transition duration-300">
            YouTube
          </li>
          <li className="cursor-pointer hover:text-violet-400 transition duration-300">
            Reddit
          </li>
        </ul>

        
        </div>
         <button className="px-5 py-2 rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300 font-semibold hover:bg-violet-500 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,.8)] transition-all duration-300">
             Eng
          </button>
      </nav>
    </header>
  )
}

export default Header