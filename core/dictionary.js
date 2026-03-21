
export const chaiDictionary = {
//   // Imagine having to write this without Regex...
// const dictionary = {
//     'chai-p-1': { padding: '1px' },
//     'chai-p-2': { padding: '2px' },
//     'chai-p-3': { padding: '3px' },}

  'Achai-body': { 
        backgroundColor: 'var(--bg-main)', 
        color: 'var(--text-main)', 
        minHeight: '100vh',
        fontFamily: 'system-ui, sans-serif',
        margin: '0',
        transition: 'background-color 0.3s ease, color 0.3s ease'                // Removes default browser margins
    },
    'Achai-container': {
        maxWidth: '1200px',         
        margin: '0 auto',           
        padding: '0 20px',          
        boxSizing: 'border-box'
    },
  'Achai-card': { 
        backgroundColor: 'var(--bg-card)', 
        margin:'1.8rem',
        padding: '1.5rem', 
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.15)',
        width: '320px', 
        maxWidth: '100%', 
        minHeight: '380px',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        transition: 'all 0.3s ease',
        border: '1px solid transparent',
        overflow: 'hidden'             
    },
  
  "Achai-h1": {
    color: "#D4AF37",
    fontSize: "2.5rem",
    fontWeight: "800",
    margin: "0 0 1rem 0",
    letterSpacing: "0.05em",
  },
  "Achai-btn": {
    backgroundColor: 'var(--accent)', 
        color: '#121212', 
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'all 0.2s ease',
  },
  "Achai-cursor": {
  cursor: 'url(paw.png), auto',
},
  "Achai-animationPop": {
    animation: "chaiPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both",
  },
  "Achai-animationGlow": {
    animation: "chaiShine 2s infinite linear",
  },
  "Achai-animationDisco": {
    animation: "chaiDisco 3s infinite alternate",
  },
  'Achai-animationShine': {}
};
