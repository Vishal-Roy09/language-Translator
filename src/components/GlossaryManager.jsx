import React, { useState } from 'react';

function GlossaryManager({ glossary, addGlossaryItem, removeGlossaryItem }) {
  const [term, setTerm] = useState('');
  const [translation, setTranslation] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!term.trim() || !translation.trim()) {
      setError('Both term and translation are required');
      return;
    }
    
    // Check for duplicates
    const isDuplicate = glossary.some(item => 
      item.term.toLowerCase() === term.toLowerCase()
    );
    
    if (isDuplicate) {
      setError('This term already exists in the glossary');
      return;
    }
    
    // Add the new glossary item
    addGlossaryItem({ term: term.trim(), translation: translation.trim() });
    
    // Reset form
    setTerm('');
    setTranslation('');
    setError(null);
  };

  return (
    <div className="glossary-container">
      <h2>Glossary Manager</h2>
      
      <form onSubmit={handleSubmit} className="glossary-form">
        <div className="form-group">
          <label htmlFor="term">Term (English):</label>
          <input
            type="text"
            id="term"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Enter term"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="translation">Translation (Hindi):</label>
          <input
            type="text"
            id="translation"
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            placeholder="Enter translation"
          />
        </div>
        
        {error && <p className="error-message">{error}</p>}
        
        <button type="submit" className="add-button">
          Add to Glossary
        </button>
      </form>
      
      <div className="glossary-list">
        <h3>Current Glossary Terms</h3>
        
        {glossary.length === 0 ? (
          <p className="empty-message">No glossary terms added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Term (English)</th>
                <th>Translation (Hindi)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {glossary.map((item, index) => (
                <tr key={index}>
                  <td>{item.term}</td>
                  <td>{item.translation}</td>
                  <td>
                    <button 
                      onClick={() => removeGlossaryItem(index)}
                      className="remove-button"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default GlossaryManager;