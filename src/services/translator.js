/**
 * Language Translator - The friendly bridge between English and Hindi
 * 
 * This enhanced translator handles complete sentences, phrases, and individual words
 * between English and Hindi languages.
 */

// Our expanded dictionary for more comprehensive translations
const dictionary = {
  english_to_hindi: {
    // Basic greetings and common phrases
    'hello': 'नमस्ते',
    'welcome': 'स्वागत है',
    'thank you': 'धन्यवाद',
    'good morning': 'सुप्रभात',
    'good afternoon': 'शुभ दोपहर',
    'good evening': 'शुभ संध्या',
    'goodbye': 'अलविदा',
    'yes': 'हां',
    'no': 'नहीं',
    'please': 'कृपया',
    'sorry': 'क्षमा करें',
    
    // Common verbs
    'is': 'है',
    'am': 'हूँ',
    'are': 'हैं',
    'was': 'था',
    'were': 'थे',
    'will': 'होगा',
    'go': 'जाओ',
    'come': 'आओ',
    'eat': 'खाओ',
    'drink': 'पियो',
    'sleep': 'सोओ',
    'speak': 'बोलो',
    'read': 'पढ़ो',
    'write': 'लिखो',
    'listen': 'सुनो',
    'understand': 'समझो',
    'know': 'जानो',
    'think': 'सोचो',
    'like': 'पसंद',
    'love': 'प्यार',
    'want': 'चाहते',
    'need': 'जरूरत',
    'have': 'है',
    'do': 'करो',
    'can': 'सकते',
    
    // Pronouns
    'i': 'मैं',
    'you': 'तुम',
    'he': 'वह',
    'she': 'वह',
    'it': 'यह',
    'we': 'हम',
    'they': 'वे',
    'my': 'मेरा',
    'your': 'तुम्हारा',
    'his': 'उसका',
    'her': 'उसकी',
    'our': 'हमारा',
    'their': 'उनका',
    
    // Question words
    'what': 'क्या',
    'where': 'कहाँ',
    'when': 'कब',
    'why': 'क्यों',
    'how': 'कैसे',
    'who': 'कौन',
    'which': 'कौन सा',
    
    // Common nouns
    'time': 'समय',
    'day': 'दिन',
    'today': 'आज',
    'tomorrow': 'कल',
    'yesterday': 'कल',
    'week': 'सप्ताह',
    'month': 'महीना',
    'year': 'साल',
    'water': 'पानी',
    'food': 'खाना',
    'house': 'घर',
    'car': 'कार',
    'book': 'किताब',
    'phone': 'फोन',
    'computer': 'कंप्यूटर',
    'friend': 'दोस्त',
    'family': 'परिवार',
    'mother': 'माँ',
    'father': 'पिता',
    'brother': 'भाई',
    'sister': 'बहन',
    'son': 'बेटा',
    'daughter': 'बेटी',
    
    // Adjectives
    'good': 'अच्छा',
    'bad': 'बुरा',
    'big': 'बड़ा',
    'small': 'छोटा',
    'hot': 'गरम',
    'cold': 'ठंडा',
    'new': 'नया',
    'old': 'पुराना',
    'happy': 'खुश',
    'sad': 'दुखी',
    'beautiful': 'सुंदर',
    'ugly': 'बदसूरत',
    'easy': 'आसान',
    'difficult': 'मुश्किल',
    'expensive': 'महंगा',
    'cheap': 'सस्ता',
    'wonderful': 'अद्भुत',
    'black': 'काला',
    
    // Common phrases
    'how are you': 'आप कैसे हैं',
    'i am fine': 'मैं ठीक हूँ',
    'what is your name': 'आपका नाम क्या है',
    'my name is': 'मेरा नाम है',
    'nice to meet you': 'आपसे मिलकर अच्छा लगा',
    'see you later': 'फिर मिलेंगे',
    'i love you': 'मैं तुमसे प्यार करता हूँ',
    'i miss you': 'मुझे तुम्हारी याद आती है',
    'happy birthday': 'जन्मदिन मुबारक',
    'congratulations': 'बधाई हो',
  },
  
  hindi_to_english: {
    // Basic greetings and common phrases
    'नमस्ते': 'hello',
    'स्वागत है': 'welcome',
    'धन्यवाद': 'thank you',
    'सुप्रभात': 'good morning',
    'शुभ दोपहर': 'good afternoon',
    'शुभ संध्या': 'good evening',
    'अलविदा': 'goodbye',
    'हां': 'yes',
    'नहीं': 'no',
    'कृपया': 'please',
    'क्षमा करें': 'sorry',
    
    // Common verbs
    'है': 'is',
    'हूँ': 'am',
    'हैं': 'are',
    'था': 'was',
    'थे': 'were',
    'होगा': 'will',
    'जाओ': 'go',
    'आओ': 'come',
    'खाओ': 'eat',
    'पियो': 'drink',
    'सोओ': 'sleep',
    'बोलो': 'speak',
    'पढ़ो': 'read',
    'लिखो': 'write',
    'सुनो': 'listen',
    'समझो': 'understand',
    'जानो': 'know',
    'सोचो': 'think',
    'पसंद': 'like',
    'प्यार': 'love',
    'चाहते': 'want',
    'जरूरत': 'need',
    'करो': 'do',
    'सकते': 'can',
    
    // Pronouns
    'मैं': 'i',
    'तुम': 'you',
    'वह': 'he/she',
    'यह': 'it',
    'हम': 'we',
    'वे': 'they',
    'मेरा': 'my',
    'तुम्हारा': 'your',
    'उसका': 'his',
    'उसकी': 'her',
    'हमारा': 'our',
    'उनका': 'their',
    
    // Question words
    'क्या': 'what',
    'कहाँ': 'where',
    'कब': 'when',
    'क्यों': 'why',
    'कैसे': 'how',
    'कौन': 'who',
    'कौन सा': 'which',
    
    // Common nouns
    'समय': 'time',
    'दिन': 'day',
    'आज': 'today',
    'कल': 'tomorrow/yesterday',
    'सप्ताह': 'week',
    'महीना': 'month',
    'अद्भुत': 'wonderful',
    'काला': 'black',
    'साल': 'year',
    'पानी': 'water',
    'खाना': 'food',
    'घर': 'house',
    'कार': 'car',
    'किताब': 'book',
    'फोन': 'phone',
    'कंप्यूटर': 'computer',
    'दोस्त': 'friend',
    'परिवार': 'family',
    'माँ': 'mother',
    'पिता': 'father',
    'भाई': 'brother',
    'बहन': 'sister',
    'बेटा': 'son',
    'बेटी': 'daughter',
    
    // Adjectives
    'अच्छा': 'good',
    'बुरा': 'bad',
    'बड़ा': 'big',
    'छोटा': 'small',
    'गरम': 'hot',
    'ठंडा': 'cold',
    'नया': 'new',
    'पुराना': 'old',
    'खुश': 'happy',
    'दुखी': 'sad',
    'सुंदर': 'beautiful',
    'बदसूरत': 'ugly',
    'आसान': 'easy',
    'मुश्किल': 'difficult',
    'महंगा': 'expensive',
    'सस्ता': 'cheap',
    
    // Common phrases
    'आप कैसे हैं': 'how are you',
    'मैं ठीक हूँ': 'i am fine',
    'आपका नाम क्या है': 'what is your name',
    'मेरा नाम है': 'my name is',
    'आपसे मिलकर अच्छा लगा': 'nice to meet you',
    'फिर मिलेंगे': 'see you later',
    'मैं तुमसे प्यार करता हूँ': 'i love you',
    'मुझे तुम्हारी याद आती है': 'i miss you',
    'जन्मदिन मुबारक': 'happy birthday',
    'बधाई हो': 'congratulations',
  }
};

// Import the AI translation service
import { translateWithAI, isAITranslationAvailable } from './aiTranslator';

/**
 * The main translation function that works its magic between English and Hindi
 * 
 * This is the function you'll call from your app when you need to translate text.
 * It handles the language direction and any errors that might pop up along the way.
 * Now enhanced with AI-powered translation for more realistic results!
 * 
 * @param {string} textToTranslate - The text you want to translate
 * @param {string} fromLanguage - Starting language ('english' or 'hindi')
 * @param {string} toLanguage - Target language ('english' or 'hindi')
 * @returns {Promise<string>} - Your beautifully translated text
 */
export const translateText = async (textToTranslate, fromLanguage, toLanguage) => {
  try {
    // Check if user wants to use AI translation
    const useAI = localStorage.getItem('useAITranslation') !== 'false';
    
    // First try to use AI translation for more realistic results if enabled
    if (useAI) {
      try {
        const aiTranslationAvailable = await isAITranslationAvailable();
        if (aiTranslationAvailable) {
          console.log('Using AI translation service');
          return await translateWithAI(textToTranslate, fromLanguage, toLanguage);
        }
      } catch (aiError) {
        console.log('AI translation unavailable, falling back to dictionary', aiError);
        // Continue with dictionary translation
      }
    } else {
      console.log('AI translation disabled by user preference');
    }
    
    // Let's figure out which direction we're translating
    if (fromLanguage === 'english' && toLanguage === 'hindi') {
      // English → Hindi: Namaste! 🙏
      return translateWithAdvancedAlgorithm(textToTranslate, 'english_to_hindi');
    } else if (fromLanguage === 'hindi' && toLanguage === 'english') {
      // Hindi → English: Hello! 👋
      return translateWithAdvancedAlgorithm(textToTranslate, 'hindi_to_english');
    } else {
      // Oops! We don't support this language pair yet
      console.log('Unsupported language combination requested');
      return textToTranslate; // Return the original text unchanged
    }
  } catch (oops) {
    // Uh-oh! Something went wrong with our translation
    console.error('Whoops! Our translator is having a bad day:', oops);
    // Let the caller know what happened with a friendly error message
    throw new Error('Translation got lost in translation 😅 Please try again!');
  }
};

/**
 * Our smart translation algorithm that handles complete sentences, phrases, and individual words
 * 
 * This is where the real magic happens! We try different approaches in order:
 * 1. Look for exact matches of the entire text
 * 2. Try to find and replace common phrases
 * 3. Fall back to word-by-word translation with punctuation preserved
 * 
 * @param {string} text - The text you want to translate
 * @param {string} direction - Which way we're going ('english_to_hindi' or 'hindi_to_english')
 * @returns {string} - Your freshly translated text
 */
export const translateWithAdvancedAlgorithm = (text, direction) => {
  // Grab our translation dictionary based on direction
  const translationDict = dictionary[direction];
  
  // First attempt: Check if the entire text matches a known phrase
  // This gives the most natural translations for common expressions
  const lowerText = text.toLowerCase().trim();
  if (translationDict[lowerText]) {
    return translationDict[lowerText]; // Perfect match! Return it directly
  }
  
  // Second attempt: Look for multi-word phrases within the text
  // We'll try to match longer phrases first for better results
  const multiWordPhrases = Object.keys(translationDict)
    .filter(key => key.includes(' ')) // Only grab phrases with spaces
    .sort((a, b) => b.length - a.length); // Longest phrases first
  
  let processedText = lowerText;
  
  // Try replacing any matching phrases we find
  for (const phrase of multiWordPhrases) {
    if (processedText.includes(phrase)) {
      // Use word boundaries in our regex to avoid partial word matches
      const regex = new RegExp(`\\b${phrase}\\b`, 'gi');
      processedText = processedText.replace(regex, translationDict[phrase]);
    }
  }
  
  // If we found and replaced some phrases, we're done! Return the result
  if (processedText !== lowerText) {
    return processedText;
  }
  
  // Final attempt: Go word by word for anything we couldn't match as a phrase
  // First, let's split the text into individual words
  const words = text.split(/\s+/);
  
  // Now we'll translate each word while keeping punctuation intact
  const translatedWords = words.map(word => {
    // Carefully extract any punctuation marks at the start or end of the word
    // This regex separates "Hello!" into ["", "Hello", "!"] parts
    const punctuationMatch = word.match(/^([^\w\s]*)(.*?)([^\w\s]*)$/);
    
    if (punctuationMatch) {
      // Break the word into its parts: punctuation + actual word + punctuation
      const [, leadingPunct, actualWord, trailingPunct] = punctuationMatch;
      const lowerWord = actualWord.toLowerCase();
      
      // Look up the translation (or keep original if not found)
      const translatedWord = translationDict[lowerWord] || actualWord;
      
      // Was the first letter capitalized? Let's keep that style
      const preserveCase = actualWord.charAt(0) === actualWord.charAt(0).toUpperCase();
      
      // Put everything back together: leading punctuation + translated word + trailing punctuation
      return leadingPunct + 
             (preserveCase && translatedWord.length > 0 ? 
              translatedWord.charAt(0).toUpperCase() + translatedWord.slice(1) : 
              translatedWord) + 
             trailingPunct;
    }
    
    // Simple case: no punctuation, just translate the word directly
    const lowerWord = word.toLowerCase();
    return translationDict[lowerWord] || word; // Use original if no translation found
  });
  
  // Stitch all the translated words back together into a complete sentence
  return translatedWords.join(' ');
};

/**
 * A handy little helper that checks if text contains Hindi characters
 * 
 * This is useful when we need to auto-detect what language the user is typing in.
 * It looks for characters in the Hindi Unicode range to make a smart guess.
 * 
 * @param {string} text - The text to examine for Hindi characters
 * @returns {boolean} - True if we found Hindi characters, false otherwise
 */
export const containsHindiCharacters = (text) => {
  // The magic Unicode range that covers Hindi characters (Devanagari script)
  const hindiRegex = /[\u0900-\u097F]/;
  
  // Check if our text has any Hindi characters
  return hindiRegex.test(text);
};

/**
 * Smart language detector - tries to guess if text is English or Hindi
 * 
 * This clever function looks at your text and makes an educated guess about
 * which language you're using. Great for auto-switching the interface!
 * 
 * @param {string} text - The mysterious text we need to identify
 * @returns {string} - Either 'hindi' or 'english' based on our best guess
 */
export const detectLanguage = (text) => {
  // No text? Let's default to English
  if (!text || text.trim() === '') {
    return 'english';
  }
  
  // If we find any Hindi characters, it's probably Hindi!
  if (containsHindiCharacters(text)) {
    return 'hindi';
  }
  
  // Otherwise, we'll assume it's English
  return 'english';
};