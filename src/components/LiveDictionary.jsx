import React, { useState, useEffect, useRef } from 'react';
import { translateText } from '../services/translator';

/**
 * LiveDictionary Component
 * 
 * A real-time English to Hindi translator that works like a live bilingual dictionary.
 * Translates words instantly as the user types.
 */
function LiveDictionary() {
  const [inputText, setInputText] = useState('');
  const [translatedWord, setTranslatedWord] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState(null);
  const [recentTranslations, setRecentTranslations] = useState([]);
  const [showFullDictionary, setShowFullDictionary] = useState(false);
  
  // Reference to the input element for focus management
  const inputRef = useRef(null);
  
  // Debounce function to prevent too many API calls
  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  // Translate the word when input changes
  useEffect(() => {
    // Don't translate if input is empty
    if (!inputText.trim()) {
      setTranslatedWord('');
      return;
    }

    // Create a debounced version of the translation function
    const debouncedTranslate = debounce(async () => {
      setIsTranslating(true);
      setError(null);
      
      try {
        // Only translate the last word if there are multiple words
        const words = inputText.trim().split(/\s+/);
        const wordToTranslate = words[words.length - 1];
        
        if (wordToTranslate) {
          // Force dictionary-based translation for the live dictionary feature
          // to ensure we get exact word translations
          const useAIBackup = localStorage.getItem('useAITranslation');
          localStorage.setItem('useAITranslation', 'false');
          
          try {
            const result = await translateText(wordToTranslate, 'english', 'hindi');
            setTranslatedWord(result);
            
            // Add to recent translations if it's a new word
            const existingIndex = recentTranslations.findIndex(
              item => item.english.toLowerCase() === wordToTranslate.toLowerCase()
            );
            
            if (existingIndex === -1) {
              // Add new translation to the beginning of the array
              setRecentTranslations(prev => [
                { english: wordToTranslate, hindi: result },
                ...prev.slice(0, 9) // Keep only the 10 most recent translations
              ]);
            } else if (existingIndex > 0) {
              // Move existing translation to the top
              setRecentTranslations(prev => [
                prev[existingIndex],
                ...prev.slice(0, existingIndex),
                ...prev.slice(existingIndex + 1)
              ]);
            }
          } finally {
            // Restore the original AI translation setting
            if (useAIBackup !== null) {
              localStorage.setItem('useAITranslation', useAIBackup);
            } else {
              localStorage.removeItem('useAITranslation');
            }
          }
        }
      } catch (err) {
        setError('Translation failed. Please try again.');
        console.error('Live translation error:', err);
      } finally {
        setIsTranslating(false);
      }
    }, 300); // 300ms delay for debouncing

    debouncedTranslate();
    
    // Cleanup function
    return () => {
      // If there's any pending debounced call, it will be canceled
    };
  }, [inputText, recentTranslations]);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };
  
  const handleWordClick = (word) => {
    // Set the clicked word as the input text
    setInputText(word);
    // Focus the input field
    inputRef.current.focus();
  };
  
  const toggleDictionary = () => {
    setShowFullDictionary(!showFullDictionary);
  };
  
  const clearRecentTranslations = () => {
    setRecentTranslations([]);
  };

  return (
    <div className="live-dictionary-container">
      <h2>Live English-Hindi Dictionary</h2>
      <p className="dictionary-description">
        Type English words below to see instant Hindi translations
      </p>
      
      <div className="live-input-container">
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={handleInputChange}
          placeholder="Type English words here..."
          className="live-input"
        />
      </div>
      
      <div className="live-result-container">
        {isTranslating ? (
          <div className="translating-indicator">Translating...</div>
        ) : error ? (
          <div className="translation-error">{error}</div>
        ) : translatedWord ? (
          <div className="translation-result">
            <div className="word-pair">
              <span className="source-word">{inputText.trim().split(/\s+/).pop()}</span>
              <span className="arrow">→</span>
              <span className="translated-word">{translatedWord}</span>
            </div>
          </div>
        ) : null}
      </div>
      
      {recentTranslations.length > 0 && (
        <div className="recent-translations">
          <div className="recent-header">
            <h3>Recent Translations</h3>
            <div className="recent-actions">
              <button 
                className="toggle-dictionary-button"
                onClick={toggleDictionary}
              >
                {showFullDictionary ? 'Hide Dictionary' : 'Show Dictionary'}
              </button>
              <button 
                className="clear-translations-button"
                onClick={clearRecentTranslations}
              >
                Clear All
              </button>
            </div>
          </div>
          
          {showFullDictionary ? (
            <div className="dictionary-grid">
              {recentTranslations.map((item, index) => (
                <div key={index} className="dictionary-item" onClick={() => handleWordClick(item.english)}>
                  <span className="dict-english">{item.english}</span>
                  <span className="dict-arrow">→</span>
                  <span className="dict-hindi">{item.hindi}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="recent-words">
              {recentTranslations.slice(0, 5).map((item, index) => (
                <span 
                  key={index} 
                  className="recent-word" 
                  onClick={() => handleWordClick(item.english)}
                >
                  {item.english}
                </span>
              ))}
              {recentTranslations.length > 5 && (
                <span className="more-indicator" onClick={toggleDictionary}>+{recentTranslations.length - 5} more</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default LiveDictionary;