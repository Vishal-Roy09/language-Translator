/**
 * AI-Powered Translation Service
 * 
 * This service uses translation APIs to provide more realistic and accurate translations
 * between English and Hindi languages.
 */

// Translation API endpoints
const LIBRE_TRANSLATE_API = 'https://libretranslate.de/translate';
const GOOGLE_TRANSLATE_API = 'https://translation.googleapis.com/language/translate/v2';

// You would need to add your API key for Google Translate
// const GOOGLE_API_KEY = 'YOUR_API_KEY'; // Uncomment and add your key when ready

/**
 * Translates text using LibreTranslate's AI translation service
 * 
 * @param {string} text - The text to translate
 * @param {string} from - Source language ('english' or 'hindi')
 * @param {string} to - Target language ('english' or 'hindi')
 * @returns {Promise<string>} - The translated text
 */
export const translateWithAI = async (text, from, to) => {
  try {
    // Convert our internal language codes to standard language codes
    const fromLang = from === 'english' ? 'en' : 'hi';
    const toLang = to === 'english' ? 'en' : 'hi';
    
    // First try LibreTranslate API
    try {
      const response = await fetch(LIBRE_TRANSLATE_API, {
        method: 'POST',
        body: JSON.stringify({
          q: text,
          source: fromLang,
          target: toLang,
          format: 'text'
        }),
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        return data.translatedText;
      }
    } catch (libreError) {
      console.log('LibreTranslate error, trying alternative API:', libreError);
    }
    
    // If LibreTranslate fails, use a CORS-friendly alternative
    // Using a dictionary-based approach with our expanded dictionary
    console.log('Using dictionary-based translation as fallback');
    
    // Instead of trying another API that might have CORS issues,
    // we'll throw an error to trigger the dictionary fallback
    throw new Error('Translation APIs unavailable, using dictionary fallback');
  } catch (error) {
    console.error('All translation APIs failed:', error);
    throw new Error('Translation services are currently unavailable. Falling back to dictionary translation.');
  }
};

/**
 * Checks if the AI translation service is available
 * 
 * @returns {Promise<boolean>} - True if the service is available
 */
export const isAITranslationAvailable = async () => {
  try {
    const response = await fetch('https://libretranslate.de/languages');
    if (response.ok) {
      console.log('LibreTranslate service is available');
      return true;
    }
  } catch (error) {
    console.log('LibreTranslate service unavailable');
  }
  
  // If we reach here, no translation service is available
  console.log('Using dictionary-based translation only');
  return false;
};