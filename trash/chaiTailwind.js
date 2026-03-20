
const chaiDictionary = {

  "Achai-body": {
    backgroundColor: "#121212", 
    color: "#f5f5f5", 
    maxWidth: "1200px", 
    margin: "0 auto", 
    minHeight: "100vh",
    fontFamily: "system-ui, sans-serif",
  },
  'Achai-card': { 
        backgroundColor: '#2d2d2d',
        padding: '1.5rem',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
        width: '320px',
        maxWidth: '100%',
        display: 'inline-block',
        margin: '1rem',
        verticalAlign: 'top',
        boxSizing: 'border-box',
        transition: 'all 0.3s ease',
        border: '1px solid transparent'
    },
  "Achai-form": {
    backgroundColor: "#1e1e1e",
    border: "1px solid #D4AF37",
    padding: "2rem",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },

  "Achai-h1": {
    color: "#D4AF37",
    fontSize: "2.5rem",
    fontWeight: "800",
    margin: "0 0 1rem 0",
    letterSpacing: "0.05em",
  },
  "Achai-btn": {
    backgroundColor: "#D4AF37",
    color: "#121212",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.2s ease",
  },
  "Achai-cursor": {
    cursor: 'url("/assets/spaceship.png"), auto',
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
};

function injectChaiBaseStyles() {

  const styleElement = document.createElement("style");


  styleElement.innerHTML = `
        /* Hover & Click for the Button */
        .Achai-btn:hover {
            background-color: #fce79c !important; /* Lighter gold */
            transform: translateY(-2px);
        }
        .Achai-btn:active {
            transform: translateY(1px); /* Click effect */
        }
        .Achai-card:hover {
            transform: translateY(-8px); /* Lifts the card up */
            box-shadow: 0 12px 24px rgba(0,0,0,0.6); /* Makes the shadow deeper */
            border-color: #D4AF37; /* Adds your Chai dark golden theme border */
        }

        /* Animation Keyframes */
        @keyframes chaiPop {
            0% { transform: scale(0.9); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }

        @keyframes chaiShine {
            0% { filter: brightness(100%); }
            50% { filter: brightness(150%) drop-shadow(0 0 10px #D4AF37); }
            100% { filter: brightness(100%); }
        }

        @keyframes chaiDisco {
            0% { color: #ff0000; }
            25% { color: #00ff00; }
            50% { color: #0000ff; }
            75% { color: #ff00ff; }
            100% { color: #ffff00; }
        }
    `;


  document.head.appendChild(styleElement);

  console.log(" Chai base styles injected!");
}


function runChaiTailwind() {
  injectChaiBaseStyles();

  const allElements = document.querySelectorAll("*");

  allElements.forEach((element) => {

    if (element.className) {
      const classes = element.className.split(" ");


      classes.forEach((className) => {
  
        if (chaiDictionary[className]) {

          const stylesToApply = chaiDictionary[className];

          for (let cssProperty in stylesToApply) {
            element.style[cssProperty] = stylesToApply[cssProperty];
          }
        }
      });
    }
  });
  console.log("🍵 ChaiTailwind engine finished running!");
}


runChaiTailwind();
