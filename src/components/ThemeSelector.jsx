import React from 'react';

const ThemeSelector = ({ theme, setTheme, themes, currentTheme }) => (
  <div className="theme-selector">
    {Object.entries(themes).map(([key, t]) => (
      <button
        key={key}
        onClick={() => setTheme(key)}
        className={`theme-btn ${
          theme === key
            ? `${currentTheme.accent} text-white`
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {t.name}
      </button>
    ))}
  </div>
);

export default ThemeSelector;
