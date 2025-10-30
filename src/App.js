import React, { useState } from 'react';
import UseReducerCart from './components/useReducer';
import PropTypeExamples from './components/PropType';

function App() {
  const [activeTab, setActiveTab] = useState('proptypes');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ 
        backgroundColor: '#fff', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '15px 20px',
          display: 'flex',
          gap: '10px'
        }}>
          <button
            onClick={() => setActiveTab('proptypes')}
            style={{
              padding: '10px 20px',
              border: 'none',
              backgroundColor: activeTab === 'proptypes' ? '#007bff' : '#e9ecef',
              color: activeTab === 'proptypes' ? 'white' : '#495057',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: activeTab === 'proptypes' ? 'bold' : 'normal'
            }}
          >
            PropTypes
          </button>
          <button
            onClick={() => setActiveTab('cart')}
            style={{
              padding: '10px 20px',
              border: 'none',
              backgroundColor: activeTab === 'cart' ? '#007bff' : '#e9ecef',
              color: activeTab === 'cart' ? 'white' : '#495057',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: activeTab === 'cart' ? 'bold' : 'normal'
            }}
          >
            Кошик (useReducer)
          </button>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {activeTab === 'proptypes' && <PropTypeExamples />}
        {activeTab === 'cart' && <UseReducerCart />}
      </div>
    </div>
  );
}

export default App;