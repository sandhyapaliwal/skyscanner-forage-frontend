import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App" style={{ padding: '20px', textAlign: 'center' }}>
      <header className="App-header">
        <h1>Flight Schedule</h1>

        {/* Calendar box */}
        <div
          style={{
            border: '2px solid #ccc',
            borderRadius: '8px',
            padding: '16px',
            marginTop: '24px',
            background: '#ffffff',
            maxWidth: '320px',
            marginLeft: 'auto',
            marginRight: 'auto',
            color: '#000',
          }}
        >
          <div
            style={{
              fontWeight: 'bold',
              marginBottom: '10px',
              textAlign: 'center',
            }}
          >
            November 2025
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '4px',
              fontSize: '14px',
            }}
          >
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div
                key={day}
                style={{ textAlign: 'center', fontWeight: 'bold' }}
              >
                {day}
              </div>
            ))}

            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                style={{
                  textAlign: 'center',
                  padding: '4px 0',
                  borderRadius: '4px',
                  background: '#f0f0f0',
                }}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <button
          style={{
            marginTop: '20px',
            background: '#007bff',
            color: '#ffffff',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          Continue
        </button>
      </header>
    </div>
  );
}

export default App;
