import React, { useState } from 'react';
import Translator from './components/Translator';
import GlossaryManager from './components/GlossaryManager';
import Login from './components/Login';
import UserProfile from './components/UserProfile';
import TranslationHistory from './components/TranslationHistory';
import LiveDictionary from './components/LiveDictionary';
import { UserProvider, useUser } from './contexts/UserContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('translator');
  const [glossary, setGlossary] = useState([]);
  const { user, isAuthenticated } = useUser();

  const addGlossaryItem = (item) => {
    setGlossary([...glossary, item]);
  };

  const removeGlossaryItem = (index) => {
    const updatedGlossary = [...glossary];
    updatedGlossary.splice(index, 1);
    setGlossary(updatedGlossary);
  };

  // If not authenticated, show login screen
  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="app-container">
      <header>
        <div className="header-content">
          <h1>Language Translator</h1>
          {user && (
            <div className="user-welcome">
              Welcome, {user.name}
            </div>
          )}
        </div>
        <nav>
          <button 
            className={activeTab === 'translator' ? 'active' : ''}
            onClick={() => setActiveTab('translator')}
          >
            Translator
          </button>
          <button 
            className={activeTab === 'glossary' ? 'active' : ''}
            onClick={() => setActiveTab('glossary')}
          >
            Glossary
          </button>
          <button 
            className={activeTab === 'dictionary' ? 'active' : ''}
            onClick={() => setActiveTab('dictionary')}
          >
            Live Dictionary
          </button>
          <button 
            className={activeTab === 'history' ? 'active' : ''}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
          <button 
            className={activeTab === 'profile' ? 'active' : ''}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
        </nav>
      </header>

      <main>
        {activeTab === 'translator' && <Translator glossary={glossary} />}
        {activeTab === 'glossary' && (
          <GlossaryManager
            glossary={glossary}
            onAddItem={addGlossaryItem}
            onRemoveItem={removeGlossaryItem}
          />
        )}
        {activeTab === 'dictionary' && <LiveDictionary />}
        {activeTab === 'history' && <TranslationHistory />}
        {activeTab === 'profile' && <UserProfile />}
      </main>

      <footer>
        <p>© 2023 Language Translator</p>
      </footer>
    </div>
  );
}

// Wrap the app with the UserProvider for authentication context
function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;