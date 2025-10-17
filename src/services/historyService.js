/**
 * Translation History Service
 * 
 * This service manages the storage and retrieval of translation history
 * for enterprise users of the Language Translator.
 */

import { getCurrentUser } from './authService';

// Local storage key for translation history
const HISTORY_STORAGE_KEY = 'language_translation_history';

/**
 * Get translation history for the current user
 * 
 * @returns {Array} - Array of translation history items
 */
export const getTranslationHistory = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  try {
    // In a real enterprise app, this would fetch from a backend API
    const historyData = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!historyData) return [];
    
    const allHistory = JSON.parse(historyData);
    
    // Filter history for current user
    return allHistory.filter(item => item.userId === user.id) || [];
  } catch (error) {
    console.error('Error retrieving translation history:', error);
    return [];
  }
};

/**
 * Save a translation to history
 * 
 * @param {Object} translationData - The translation data to save
 * @param {string} translationData.sourceText - Original text
 * @param {string} translationData.translatedText - Translated text
 * @param {string} translationData.sourceLanguage - Source language
 * @param {string} translationData.targetLanguage - Target language
 * @param {boolean} translationData.usedAI - Whether AI was used for translation
 * @returns {boolean} - Success status
 */
export const saveToHistory = (translationData) => {
  const user = getCurrentUser();
  if (!user || !user.preferences.saveHistory) return false;
  
  try {
    // Get existing history
    const historyData = localStorage.getItem(HISTORY_STORAGE_KEY);
    const allHistory = historyData ? JSON.parse(historyData) : [];
    
    // Create history item with user ID
    const historyItem = {
      id: Date.now(),
      userId: user.id,
      timestamp: new Date().toISOString(),
      ...translationData
    };
    
    // Add to history (newest first)
    allHistory.unshift(historyItem);
    
    // Limit history size (keep last 100 items per user)
    const userHistory = allHistory.filter(item => item.userId === user.id);
    if (userHistory.length > 100) {
      const idsToKeep = userHistory.slice(0, 100).map(item => item.id);
      const otherUsersHistory = allHistory.filter(item => item.userId !== user.id);
      const trimmedHistory = [
        ...otherUsersHistory,
        ...allHistory.filter(item => item.userId === user.id && idsToKeep.includes(item.id))
      ];
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(trimmedHistory));
    } else {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(allHistory));
    }
    
    return true;
  } catch (error) {
    console.error('Error saving translation history:', error);
    return false;
  }
};

/**
 * Clear translation history for the current user
 * 
 * @returns {boolean} - Success status
 */
export const clearHistory = () => {
  const user = getCurrentUser();
  if (!user) return false;
  
  try {
    const historyData = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!historyData) return true;
    
    const allHistory = JSON.parse(historyData);
    
    // Keep only other users' history
    const filteredHistory = allHistory.filter(item => item.userId !== user.id);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(filteredHistory));
    
    return true;
  } catch (error) {
    console.error('Error clearing translation history:', error);
    return false;
  }
};

/**
 * Delete a specific history item
 * 
 * @param {number} itemId - ID of the history item to delete
 * @returns {boolean} - Success status
 */
export const deleteHistoryItem = (itemId) => {
  const user = getCurrentUser();
  if (!user) return false;
  
  try {
    const historyData = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!historyData) return false;
    
    const allHistory = JSON.parse(historyData);
    
    // Remove the specific item (only if it belongs to the current user)
    const filteredHistory = allHistory.filter(
      item => !(item.id === itemId && item.userId === user.id)
    );
    
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(filteredHistory));
    
    return true;
  } catch (error) {
    console.error('Error deleting history item:', error);
    return false;
  }
};