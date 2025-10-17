import React, { useState, useEffect } from 'react';
import { getTranslationHistory, deleteHistoryItem, clearHistory } from '../services/historyService';
import { useUser } from '../contexts/UserContext';

/**
 * Translation History component for displaying and managing user's translation history
 * 
 * @returns {JSX.Element} - Translation history component
 */
function TranslationHistory() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useUser();

  // Load translation history on component mount
  useEffect(() => {
    if (user?.preferences?.saveHistory) {
      loadHistory();
    } else {
      setHistory([]);
      setIsLoading(false);
    }
  }, [user]);

  /**
   * Load translation history from the history service
   */
  const loadHistory = () => {
    setIsLoading(true);
    const userHistory = getTranslationHistory();
    setHistory(userHistory);
    setIsLoading(false);
  };

  /**
   * Handle deleting a history item
   * 
   * @param {number} id - ID of the history item to delete
   */
  const handleDeleteItem = (id) => {
    if (deleteHistoryItem(id)) {
      setHistory(prev => prev.filter(item => item.id !== id));
    }
  };

  /**
   * Handle clearing all history
   */
  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all your translation history?')) {
      if (clearHistory()) {
        setHistory([]);
      }
    }
  };

  /**
   * Format date for display
   * 
   * @param {string} dateString - ISO date string
   * @returns {string} - Formatted date string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Filter history based on search term
  const filteredHistory = history.filter(item => 
    item.sourceText.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.translatedText.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user?.preferences?.saveHistory) {
    return (
      <div className="history-container">
        <div className="history-header">
          <h2>Translation History</h2>
        </div>
        <div className="history-disabled-message">
          <p>Translation history is currently disabled in your preferences.</p>
          <p>You can enable it in your profile settings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h2>Translation History</h2>
        <div className="history-actions">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          {history.length > 0 && (
            <button 
              onClick={handleClearHistory}
              className="clear-history-button"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="loading-message">Loading history...</div>
      ) : filteredHistory.length === 0 ? (
        <div className="empty-history-message">
          {searchTerm ? 'No matching translations found.' : 'Your translation history is empty.'}
        </div>
      ) : (
        <div className="history-list">
          {filteredHistory.map(item => (
            <div key={item.id} className="history-item">
              <div className="history-item-header">
                <span className="history-timestamp">{formatDate(item.timestamp)}</span>
                <div className="history-languages">
                  <span>{item.sourceLanguage === 'english' ? 'English' : 'Hindi'}</span>
                  <span className="arrow">→</span>
                  <span>{item.targetLanguage === 'english' ? 'English' : 'Hindi'}</span>
                </div>
                {item.usedAI && <span className="ai-badge">AI</span>}
                <button 
                  onClick={() => handleDeleteItem(item.id)}
                  className="delete-button"
                  title="Delete this item"
                >
                  ×
                </button>
              </div>
              <div className="translation-content">
                <div className="source-text">{item.sourceText}</div>
                <div className="translated-text">{item.translatedText}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TranslationHistory;