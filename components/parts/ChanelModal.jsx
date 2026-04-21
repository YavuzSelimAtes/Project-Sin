export default function ChanelModal() {
  return (
    <a
      href="https://whatsapp.com/channel/0029VaW5Z207DAX2qCeTFd01"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-white/90 hover:bg-white text-black border border-gray-200 px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer no-underline group backdrop-blur-sm"
    >
      <div className="relative">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:animate-swing origin-top">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      </div>
      <div className="flex flex-col items-start">
        <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Son Gelişmeler</span>
        <span className="font-bold text-sm leading-none text-gray-800">Haber Al</span>
      </div>
    </a>
  )
}