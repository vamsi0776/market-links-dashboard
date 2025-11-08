import React, { useState } from 'react';
import marketsData from './market_links.json';

function App() {
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [theme, setTheme] = useState({ background: '#ffffff', text: '#000000' });

  const handleThemeChange = (e) => {
    const { name, value } = e.target;
    setTheme(prev => ({ ...prev, [name]: value }));
  };

  const handleEditLink = (index, newDesc, newUrl) => {
    const updated = [...marketsData[selectedMarket]];
    updated[index] = { description: newDesc, url: newUrl };
    marketsData[selectedMarket] = updated;
    setSelectedMarket(selectedMarket);
  };

  const handleAddLink = () => {
    marketsData[selectedMarket].push({ description: "New Link", url: "https://" });
    setSelectedMarket(selectedMarket);
  };

  const handleDeleteLink = (index) => {
    marketsData[selectedMarket].splice(index, 1);
    setSelectedMarket(selectedMarket);
  };

  return (
    <div style={{ backgroundColor: theme.background, color: theme.text, minHeight: '100vh', padding: '20px' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>Market Link Dashboard</h1>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Theme Settings</h3>
        <label style={{ marginRight: '10px' }}>Background Color:
          <input type="color" name="background" value={theme.background} onChange={handleThemeChange} style={{ marginLeft: '5px' }} />
        </label>
        <label>Text Color:
          <input type="color" name="text" value={theme.text} onChange={handleThemeChange} style={{ marginLeft: '5px' }} />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Select Market</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {Object.keys(marketsData).map(market => (
            <button
              key={market}
              onClick={() => setSelectedMarket(market)}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                minWidth: '120px',
                height: '40px'
              }}
            >
              {market}
            </button>
          ))}
        </div>
      </div>

      {selectedMarket && (
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>{selectedMarket} Links</h2>
          <button
            onClick={handleAddLink}
            style={{
              marginBottom: '10px',
              padding: '8px 16px',
              backgroundColor: '#28a745',
              color: '#fff',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Add New Link
          </button>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {marketsData[selectedMarket].map((link, index) => (
              <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <input
                  type="text"
                  value={link.description}
                  onChange={(e) => handleEditLink(index, e.target.value, link.url)}
                  style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ccc', width: '30%' }}
                />
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => handleEditLink(index, link.description, e.target.value)}
                  style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ccc', width: '60%' }}
                />
                <button
                  onClick={() => handleDeleteLink(index)}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
