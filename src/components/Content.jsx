import React, { useState, useEffect } from 'react';

export default function Content({ category, savedArticles, setSavedArticles, isShowingSaved }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const key = import.meta.env?.VITE_NEWS_API_KEY;
    const url = `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${key}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        const validArticles = data.articles ? data.articles.filter(article => article.title && article.title !== "[Removed]") : [];
        setArticles(validArticles);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, [category]);

  const toggleSave = (articleToToggle) => {
    const isSaved = savedArticles.some(saved => saved.url === articleToToggle.url);
    if (isSaved) {
      setSavedArticles(savedArticles.filter(saved => saved.url !== articleToToggle.url));
    } else {
      setSavedArticles([...savedArticles, articleToToggle]);
    }
  };

  const articlesToDisplay = isShowingSaved ? savedArticles : articles;

  if (loading && !isShowingSaved) {
    return (
      // 👉 Notice the dark: classes here for the loading screen
      <div className="w-full flex items-center justify-center min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-500 dark:text-slate-400 transition-colors duration-300">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-gray-200 dark:border-slate-700 border-l-blue-600 dark:border-l-indigo-500 rounded-full animate-spin mb-4"></div>
          <p className="text-lg font-medium">Fetching latest {category} headlines...</p>
        </div>
      </div>
    );
  }

  return (
    // 👉 The main background wrapper toggles between gray-50 and slate-900
    <div className="w-full flex justify-center min-h-[calc(100vh-73px)] bg-gray-50 dark:bg-slate-900 font-sans transition-colors duration-300">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white transition-colors">
            {isShowingSaved ? "Your Saved Articles" : `Top ${category.charAt(0).toUpperCase() + category.slice(1)} News`}
          </h2>
          {isShowingSaved && articlesToDisplay.length === 0 && (
            <p className="text-gray-500 dark:text-slate-400 mt-4 text-lg">You haven't saved any articles yet.</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesToDisplay.map((article, index) => {
            const isSaved = savedArticles.some(saved => saved.url === article.url);

            return (
              <article
                key={index}
                // 👉 The Cards toggle between white and slate-800
                className="group relative bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-indigo-500/10 transition-all duration-300 transform hover:-translate-y-1 flex flex-col mx-auto w-full max-w-md lg:max-w-none"
              >
                {!isShowingSaved && (
                  <button
                    onClick={() => toggleSave(article)}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm text-gray-600 dark:text-white hover:bg-blue-500 dark:hover:bg-indigo-500 hover:text-white transition-colors"
                    title={isSaved ? "Remove from saved" : "Save article"}
                  >
                    <svg className={`w-5 h-5 ${isSaved ? "fill-blue-500 text-blue-500 dark:fill-indigo-400 dark:text-indigo-400" : "fill-none"}`} stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                )}

                <div className="w-full h-52 overflow-hidden border-b border-gray-200 dark:border-slate-700">
                  <img
                    src={article.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop'}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop'; }}
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  {/* 👉 The Titles toggle between gray-900 and white */}
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 leading-snug line-clamp-2 transition-colors group-hover:text-blue-600 dark:group-hover:text-indigo-400">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {article.description || "No description available for this article."}
                  </p>

                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100 dark:border-slate-700">
                    <span className="text-xs font-bold text-gray-500 dark:text-slate-500 uppercase tracking-wider truncate max-w-[40%]">
                      {article.source.name}
                    </span>

                    <div className="flex gap-2">
                      {isShowingSaved && (
                        <button
                          onClick={() => toggleSave(article)}
                          className="inline-flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-500/10 dark:hover:bg-red-500/20 dark:text-red-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                        >
                          Remove
                        </button>
                      )}

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                      >
                        Read Article
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}