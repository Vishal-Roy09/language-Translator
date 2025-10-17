/**
 * Enterprise Authentication Service
 * 
 * This service handles user authentication, session management, and user profiles
 * for enterprise deployments of the Language Translator.
 */

// Simulated user database for demo purposes
// In a real enterprise environment, this would connect to a backend API
const USERS_DB = [
  {
    id: 1,
    username: 'demo_user',
    password: 'password123', // In a real app, this would be hashed
    name: 'Demo User',
    role: 'user',
    organization: 'Language Inc.',
    preferences: {
      defaultSourceLanguage: 'english',
      defaultTargetLanguage: 'hindi',
      useAI: true,
      saveHistory: true
    }
  },
  {
    id: 2,
    username: 'admin_user',
    password: 'admin123', // In a real app, this would be hashed
    name: 'Admin User',
    role: 'admin',
    organization: 'Language Inc.',
    preferences: {
      defaultSourceLanguage: 'hindi',
      defaultTargetLanguage: 'english',
      useAI: true,
      saveHistory: true
    }
  }
];

/**
 * Authenticate a user with username and password
 * 
 * @param {string} username - The user's username
 * @param {string} password - The user's password
 * @returns {Promise<Object|null>} - The user object if authentication is successful, null otherwise
 */
export const loginUser = async (username, password) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Find user in our simulated database
  const user = USERS_DB.find(u => 
    u.username === username && u.password === password
  );
  
  if (user) {
    // Create a sanitized user object (without password)
    const { password, ...userWithoutPassword } = user;
    
    // Store user in session storage (in a real app, you'd use secure cookies or tokens)
    sessionStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    
    return userWithoutPassword;
  }
  
  return null;
};

/**
 * Log out the current user
 */
export const logoutUser = () => {
  sessionStorage.removeItem('currentUser');
};

/**
 * Get the current logged in user
 * 
 * @returns {Object|null} - The current user object or null if not logged in
 */
export const getCurrentUser = () => {
  const userJson = sessionStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
};

/**
 * Check if the current user is authenticated
 * 
 * @returns {boolean} - True if the user is authenticated
 */
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

/**
 * Check if the current user has admin privileges
 * 
 * @returns {boolean} - True if the user is an admin
 */
export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};

/**
 * Update user preferences
 * 
 * @param {Object} preferences - The user preferences to update
 * @returns {Object} - The updated user object
 */
export const updateUserPreferences = (preferences) => {
  const user = getCurrentUser();
  
  if (!user) return null;
  
  const updatedUser = {
    ...user,
    preferences: {
      ...user.preferences,
      ...preferences
    }
  };
  
  sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
  return updatedUser;
};