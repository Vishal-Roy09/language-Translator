import React, { useState, useEffect } from 'react';
import { translateText, detectLanguage } from '../services/translator';
import { isAITranslationAvailable } from '../services/aiTranslator';
import { saveToHistory } from '../services/historyService';
import { useUser } from '../contexts/UserContext';

/**
 * Our friendly neighborhood translator component
 * Handles all the UI magic for turning words from one language to another
 */

function Translator({ glossary }) {
  const [sourceLanguage, setSourceLanguage] = useState('english');
  const [targetLanguage, setTargetLanguage] = useState('hindi');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState('');
  const [translationHistory, setTranslationHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [autoDetectNotice, setAutoDetectNotice] = useState('');
  const [isAIAvailable, setIsAIAvailable] = useState(false);
  const [usingAI, setUsingAI] = useState(true);
  
  // Get user context for preferences
  const { user } = useUser();

  // Check if AI translation is available when component mounts
  useEffect(() => {
    const checkAIAvailability = async () => {
      try {
        const available = await isAITranslationAvailable();
        setIsAIAvailable(available);
        console.log('AI translation available:', available);
        
        // Initialize AI usage based on user preferences if available
        if (user && user.preferences?.useAITranslation !== undefined) {
          setUsingAI(user.preferences.useAITranslation);
        } else {
          // Otherwise use localStorage or default to true
          const savedPreference = localStorage.getItem('useAITranslation');
          setUsingAI(savedPreference !== null ? savedPreference === 'true' : true);
        }
      } catch (error) {
        console.error('Error checking AI availability:', error);
        setIsAIAvailable(false);
      }
    };
    
    checkAIAvailability();
  }, [user]);

  // Apply glossary terms to the translation
  const applyGlossary = (text) => {
    if (!glossary || glossary.length === 0) return text;
    
    let processedText = text;
    glossary.forEach(item => {
      // Create a regex that matches the term with word boundaries
      const regex = new RegExp(`\\b${item.term}\\b`, 'gi');
      
      // Replace the term with its translation
      if (sourceLanguage === 'english' && targetLanguage === 'hindi') {
        processedText = processedText.replace(regex, item.translation);
      } else if (sourceLanguage === 'hindi' && targetLanguage === 'english') {
        // Reverse the replacement for hindi to english
        const reverseRegex = new RegExp(`\\b${item.translation}\\b`, 'gi');
        processedText = processedText.replace(reverseRegex, item.term);
      }
    });
    
    return processedText;
  };

  // Auto-detect language when text changes
  useEffect(() => {
    if (sourceText.trim()) {
      const detectedLang = detectLanguage(sourceText);
      
      // Only switch languages if we detect a different language
      if (detectedLang !== sourceLanguage) {
        setSourceLanguage(detectedLang);
        setTargetLanguage(detectedLang === 'english' ? 'hindi' : 'english');
        
        // Show a friendly notification about auto-detection
        const langName = detectedLang === 'english' ? 'English' : 'Hindi';
        setAutoDetectNotice(`✨ Auto-detected ${langName} text! Switched languages for you.`);
        
        // Clear the notification after 3 seconds
        setTimeout(() => {
          setAutoDetectNotice('');
        }, 3000);
      }
    }
  }, [sourceText]);

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError('Oops! You need to type something first.');
      return;
    }
    
    setError(null);
    
    // Set a flag in localStorage to control AI usage
    if (isAIAvailable) {
      localStorage.setItem('useAITranslation', usingAI.toString());
    }
    setIsTranslating(true);
    setCopySuccess('');
    
    try {
      // Call the translation service with auto-detected language
      const result = await translateText(sourceText, sourceLanguage, targetLanguage);
      
      // Apply glossary terms to the translation
      const processedResult = applyGlossary(result);
      
      setTranslatedText(processedResult);
      
      // Add to translation history
      const historyItem = {
        id: Date.now(),
        sourceText,
        translatedText: processedResult,
        sourceLanguage,
        targetLanguage,
        timestamp: new Date().toISOString(),
        usedAI: usingAI && isAIAvailable
      };
      
      // Save to local history for component state
      setTranslationHistory(prev => [historyItem, ...prev.slice(0, 9)]); // Keep last 10 items
      
      // Save to persistent history if user is logged in and has enabled history saving
      if (user && user.preferences?.saveHistory) {
        saveToHistory(historyItem);
      }
    } catch (err) {
      setError('Something went wrong with the translation. Mind giving it another shot?');
      console.error('Translation error:', err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
    setCopySuccess('');
  };
  
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    } catch (err) {
      setCopySuccess('Failed to copy!');
      console.error('Copy failed:', err);
    }
  };
  
  const getWordCount = (text) => {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  };
  
  const getCharCount = (text) => {
    return text.length;
  };
  
  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };
  
  const useHistoryItem = (item) => {
    setSourceLanguage(item.sourceLanguage);
    setTargetLanguage(item.targetLanguage);
    setSourceText(item.sourceText);
    setTranslatedText(item.translatedText);
    setShowHistory(false);
  };

  return (
    <div className="translator-container">
      <div className="language-selector">
        <select 
          value={sourceLanguage} 
          onChange={(e) => setSourceLanguage(e.target.value)}
        >
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
        
        <button 
          onClick={handleSwapLanguages} 
          className="swap-button"
          title="Swap languages"
        >
          ↔️
        </button>
        
        <select 
          value={targetLanguage} 
          onChange={(e) => setTargetLanguage(e.target.value)}
        >
          <option value="hindi">Hindi</option>
          <option value="english">English</option>
        </select>
      </div>

      <div className="text-areas">
        <div className="text-box">
          <div className="text-box-header">
            <label htmlFor="source-text">Enter text:</label>
            <div className="text-stats">
              {sourceText && (
                <span>
                  {getWordCount(sourceText)} words | {getCharCount(sourceText)} characters
                </span>
              )}
            </div>
          </div>
          <textarea 
            id="source-text"
            value={sourceText} 
            onChange={(e) => setSourceText(e.target.value)}
            placeholder={sourceLanguage === 'english' ? 'Type your English text here...' : 'यहां अपना हिंदी टेक्स्ट लिखें...'}
          />
        </div>
        
        <div className="text-box">
          <div className="text-box-header">
            <label htmlFor="translated-text">Translation:</label>
            <div className="text-actions">
              {translatedText && (
                <>
                  <span className="text-stats">
                    {getWordCount(translatedText)} words | {getCharCount(translatedText)} characters
                  </span>
                  <button 
                    onClick={() => copyToClipboard(translatedText)}
                    className="copy-button"
                    title="Copy to clipboard"
                  >
                    {copySuccess || 'Copy'}
                  </button>
                </>
              )}
            </div>
          </div>
          <textarea 
            id="translated-text"
            value={translatedText} 
            readOnly 
            placeholder={targetLanguage === 'english' ? 'Your English translation will magically appear here...' : 'आपका हिंदी अनुवाद जादुई रूप से यहां दिखाई देगा...'}
          />
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}
      {autoDetectNotice && <p className="auto-detect-notice">{autoDetectNotice}</p>}
      
      <div className="button-group">
        {isAIAvailable && (
          <div className="ai-toggle">
            <label>
              <input
                type="checkbox"
                checked={usingAI}
                onChange={(e) => setUsingAI(e.target.checked)}
              />
              Use AI Translation
            </label>
            {usingAI && <span className="ai-badge">AI Powered</span>}
          </div>
        )}
        <button 
          className="translate-button" 
          onClick={handleTranslate} 
          disabled={isTranslating || !sourceText.trim()}
        >
          {isTranslating ? 'Working on it...' : 'Submit'}
        </button>
        
        <button 
          className="history-button" 
          onClick={toggleHistory}
          title="View translation history"
        >
          {showHistory ? 'Hide History' : 'Show History'}
        </button>
      </div>
      
      {showHistory && (
        <div className="translation-history">
          <h3>Translation History</h3>
          {translationHistory.length === 0 ? (
            <p>No translation history yet.</p>
          ) : (
            <ul className="history-list">
              {translationHistory.map((item) => (
                <li key={item.id} className="history-item">
                  <div className="history-content">
                    <div className="history-text">
                      <strong>{item.sourceLanguage === 'english' ? 'English' : 'Hindi'}:</strong> {item.sourceText.length > 30 ? `${item.sourceText.substring(0, 30)}...` : item.sourceText}
                    </div>
                    <div className="history-text">
                      <strong>{item.targetLanguage === 'english' ? 'English' : 'Hindi'}:</strong> {item.translatedText.length > 30 ? `${item.translatedText.substring(0, 30)}...` : item.translatedText}
                    </div>
                    <div className="history-meta">
                      <span className="history-time">{item.timestamp}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => useHistoryItem(item)}
                    className="use-history-button"
                  >
                    Use
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default Translator;