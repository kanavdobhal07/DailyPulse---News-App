import React, { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

export default function App() {
  const [category, setCategory] = useState('general');
  const [isShowingSaved, setIsShowingSaved] = useState(false);

  const [savedArticles, setSavedArticles] = useState(() => {
    const localData = localStorage.getItem('dailyPulseSaved');
    return localData ? JSON.parse(localData) : [];
  });

  // THE THEME STATE
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('dailyPulseTheme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('dailyPulseSaved', JSON.stringify(savedArticles));
  }, [savedArticles]); 

  // THE LOGIC THAT FLIPS THE SWITCH
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (theme === 'dark') {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
    localStorage.setItem('dailyPulseTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div>
      <Header
        setCategory={setCategory} 
        setIsShowingSaved={setIsShowingSaved}
        savedCount={savedArticles.length}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <Content 
        category={category} 
        savedArticles={savedArticles}
        setSavedArticles={setSavedArticles}
        isShowingSaved={isShowingSaved}
      />
    </div>
  );
}