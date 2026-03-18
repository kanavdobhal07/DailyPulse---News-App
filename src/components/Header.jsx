// 👉 Notice we added theme and toggleTheme right here:
export default function Header({ setCategory, setIsShowingSaved, savedCount, theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:bg-gray-900/90 dark:border-gray-800 shadow-sm transition-colors duration-300">

      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setIsShowingSaved(false)}
      >
        <div className="flex items-center justify-center w-10 h-10 bg-blue-600 dark:bg-indigo-500 text-white rounded-xl shadow-md group-hover:bg-blue-700 dark:group-hover:bg-indigo-400 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white transition-colors">
          Daily<span className="text-blue-600 dark:text-indigo-500">Pulse</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <select 
            onChange={(e) => {
              setCategory(e.target.value);
              setIsShowingSaved(false); 
            }}
            className="appearance-none px-4 py-2 pr-8 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 cursor-pointer transition-all"
            defaultValue="general"
          >
            <option value="general">Top Headlines</option>
            <option value="business">Business</option>
            <option value="entertainment">Entertainment</option>
            <option value="health">Health</option>
            <option value="science">Science</option>
            <option value="sports">Sports</option>
            <option value="technology">Technology</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500 dark:text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>

        <button 
          onClick={() => setIsShowingSaved(true)}
          className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors group"
        >
          <div className="relative p-1.5 rounded-md group-hover:bg-blue-50 dark:group-hover:bg-indigo-900/30 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            {savedCount > 0 && (
              <span className="absolute top-0 right-0 flex h-3 w-3 items-center justify-center rounded-full bg-blue-500 dark:bg-indigo-500 text-[8px] text-white ring-2 ring-white dark:ring-gray-900">
                {savedCount}
              </span>
            )}
          </div>
          <span className="hidden sm:inline">Saved</span>
        </button>

        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block"></div>

        {/* 👉 And here we actually use toggleTheme and theme */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-gray-500 rounded-full hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all focus:outline-none"
          title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === 'dark' ? (
            // Sun Icon for Dark Mode
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            // Moon Icon for Light Mode
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}