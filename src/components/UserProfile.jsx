import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';

/**
 * User Profile component for displaying and managing user information
 * 
 * @returns {JSX.Element} - User profile component
 */
function UserProfile() {
  const { user, updatePreferences, logout } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState(user?.preferences || {});

  /**
   * Handle saving updated preferences
   */
  const handleSavePreferences = () => {
    updatePreferences(preferences);
    setIsEditing(false);
  };

  /**
   * Handle preference change
   * 
   * @param {string} key - Preference key
   * @param {any} value - New preference value
   */
  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  if (!user) return null;

  return (
    <div className="user-profile-container">
      <div className="user-profile-header">
        <h2>Your Profile</h2>
        <button onClick={logout} className="logout-button">
          Sign Out
        </button>
      </div>

      <div className="user-info-section">
        <div className="user-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="user-details">
          <h3>{user.name}</h3>
          <p className="user-role">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</p>
          <p className="user-organization">{user.organization}</p>
        </div>
      </div>

      <div className="user-preferences-section">
        <div className="section-header">
          <h3>Preferences</h3>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="edit-button"
            >
              Edit
            </button>
          ) : (
            <div className="edit-actions">
              <button 
                onClick={handleSavePreferences}
                className="save-button"
              >
                Save
              </button>
              <button 
                onClick={() => {
                  setPreferences(user.preferences);
                  setIsEditing(false);
                }}
                className="cancel-button"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="preferences-form">
          <div className="preference-item">
            <label>Default Source Language:</label>
            {isEditing ? (
              <select 
                value={preferences.defaultSourceLanguage} 
                onChange={(e) => handlePreferenceChange('defaultSourceLanguage', e.target.value)}
              >
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
              </select>
            ) : (
              <span>{preferences.defaultSourceLanguage === 'english' ? 'English' : 'Hindi'}</span>
            )}
          </div>

          <div className="preference-item">
            <label>Default Target Language:</label>
            {isEditing ? (
              <select 
                value={preferences.defaultTargetLanguage} 
                onChange={(e) => handlePreferenceChange('defaultTargetLanguage', e.target.value)}
              >
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
              </select>
            ) : (
              <span>{preferences.defaultTargetLanguage === 'english' ? 'English' : 'Hindi'}</span>
            )}
          </div>

          <div className="preference-item">
            <label>Use AI Translation:</label>
            {isEditing ? (
              <input 
                type="checkbox" 
                checked={preferences.useAI} 
                onChange={(e) => handlePreferenceChange('useAI', e.target.checked)}
              />
            ) : (
              <span>{preferences.useAI ? 'Enabled' : 'Disabled'}</span>
            )}
          </div>

          <div className="preference-item">
            <label>Save Translation History:</label>
            {isEditing ? (
              <input 
                type="checkbox" 
                checked={preferences.saveHistory} 
                onChange={(e) => handlePreferenceChange('saveHistory', e.target.checked)}
              />
            ) : (
              <span>{preferences.saveHistory ? 'Enabled' : 'Disabled'}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;