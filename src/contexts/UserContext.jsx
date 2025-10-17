import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCurrentUser, loginUser, logoutUser, updateUserPreferences } from '../services/authService';

// Create the context
const UserContext = createContext();

/**
 * UserProvider component that wraps the application and provides user authentication state
 * 
 * @param {Object} props - Component props
 * @returns {JSX.Element} - Provider component
 */
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing user session on mount
  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const currentUser = getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error('Error checking user session:', err);
        setError('Session verification failed');
      } finally {
        setLoading(false);
      }
    };

    checkUserSession();
  }, []);

  /**
   * Handle user login
   * 
   * @param {string} username - User's username
   * @param {string} password - User's password
   * @returns {Promise<Object|null>} - The user object or null if login failed
   */
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const loggedInUser = await loginUser(username, password);
      
      if (loggedInUser) {
        setUser(loggedInUser);
        return loggedInUser;
      } else {
        setError('Invalid username or password');
        return null;
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle user logout
   */
  const logout = () => {
    logoutUser();
    setUser(null);
  };

  /**
   * Update user preferences
   * 
   * @param {Object} preferences - New preferences to save
   */
  const updatePreferences = (preferences) => {
    if (!user) return;
    
    const updatedUser = updateUserPreferences(preferences);
    setUser(updatedUser);
  };

  // Create the context value object with user state and functions
  const contextValue = {
    user,
    loading,
    error,
    login,
    logout,
    updatePreferences,
    isAuthenticated: !!user
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

/**
 * Custom hook to use the user context
 * 
 * @returns {Object} - The user context value
 */
export const useUser = () => {
  const context = useContext(UserContext);
  
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  
  return context;
};

export default UserContext;