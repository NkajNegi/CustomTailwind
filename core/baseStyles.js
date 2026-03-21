// core/baseStyles.js
export function injectChaiBaseStyles() {
  const styleElement = document.createElement("style");
  styleElement.innerHTML = `
        
        :root {
            --bg-main: #121212;
            --bg-card: #2d2d2d;
            --bg-input: #1e1e1e;
            --text-main: #f5f5f5;
            --text-muted: #aaaaaa;
            --accent: #D4AF37;      
            --border-color: #444444;
        }

        body.Achai-lightmode {
            --bg-main: #e8e8e8;     
            --bg-card: #ffffff;
            --bg-input: #f5f5f5;
            --text-main: #222222;
            --text-muted: #555555;
            --accent: #D4AF37;      
            --border-color: #cccccc;
        }
            /* ========================================== */
        /* SWEEPING SHINE EFFECT                      */
        /* ========================================== */
        /* 1. Ensure the container hides the overflow so the shine doesn't spill out */
        .Achai-animationShine {
            position: relative;
            overflow: hidden !important; 
        }

        /* 2. Create the invisible light beam */
        .Achai-animationShine::before {
            content: "";
            position: absolute;
            top: 0;
            left: -150%; /* Start way off to the left */
            width: 50%;  /* Width of the light beam */
            height: 100%;
            /* A glassy white gradient */
            background: linear-gradient(
                to right,
                rgba(255, 255, 255, 0) 0%,
                rgba(255, 255, 255, 0.15) 50%,
                rgba(255, 255, 255, 0) 100%
            );
            transform: skewX(-25deg); /* Angle it like a realistic reflection */
            z-index: 2;
            pointer-events: none; /* Ensures the shine doesn't block clicking on buttons inside the card */
            transition: none; /* Snaps back instantly when hover ends */
        }

        /* 3. Slide the beam across on hover */
        .Achai-animationShine:hover::before {
            left: 200%; /* Move it all the way to the right */
            transition: left 0.7s ease-in-out; /* The speed of the shine */
        }

        
        .Achai-btn:hover { background-color: #fce79c !important; transform: translateY(-2px); }
        .Achai-btn:active { transform: translateY(1px); }
        
        .Achai-card img {
            width: calc(100% + 3rem);
            margin: -1.5rem -1.5rem 1rem -1.5rem;
            height: 200px;
            object-fit: cover; 
            border-top-left-radius: 12px;
            border-top-right-radius: 12px;
        }

        .Achai-card h3 {
            color: var(--text-main);
            margin: 0 0 0.5rem 0;
            font-family: system-ui, sans-serif;
            font-size: 1.25rem;
        }

        .Achai-card p {
            color: var(--text-muted);
            font-size: 0.95rem;
            line-height: 1.5;
            flex-grow: 1; 
            margin: 0 0 1.5rem 0;
        }
        .Achai-card:hover { transform: translateY(-8px); box-shadow: 0 12px 24px rgba(0,0,0,0.6); border-color: var(--accent); }
        .Achai-input:focus { border-color: var(--accent) !important; box-shadow: 0 0 8px rgba(212, 175, 55, 0.3); }
        .Achai-form::-webkit-scrollbar { width: 8px; }
        .Achai-form::-webkit-scrollbar-track { background: var(--bg-input); border-radius: 8px; }
        .Achai-form::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 8px; }
        
        @keyframes chaiPop { 0% { transform: scale(0.9); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes chaiShine { 0% { filter: brightness(100%); } 50% { filter: brightness(150%) drop-shadow(0 0 10px var(--accent)); } 100% { filter: brightness(100%); } }
        @keyframes chaiDisco { 0% { color: #ff0000; } 25% { color: #00ff00; } 50% { color: #0000ff; } 75% { color: #ff00ff; } 100% { color: #ffff00; } }

        /* ========================================== */
        /* CUSTOM ORANGE TOGGLE SWITCH (From Image)   */
        /* ========================================== */
        .Achai-theme-switch {
            display: flex;
            align-items: center;
            gap: 12px;
            font-family: system-ui, sans-serif;
            color: var(--text-main);
            font-size: 1.1rem;
            font-weight: 500;
        }
        .Achai-switch-wrapper {
            position: relative;
            display: inline-block;
            width: 54px;
            height: 30px;
        }
        .Achai-switch-wrapper input {
            opacity: 0; width: 0; height: 0;
        }
        .Achai-slider {
            position: absolute; cursor: pointer;
            top: 0; left: 0; right: 0; bottom: 0;
            background-color: #555; /* Grey when Light Mode is ON */
            transition: .4s;
            border-radius: 34px;
        }
        .Achai-slider:before {
            position: absolute; content: "";
            height: 22px; width: 22px;
            left: 4px; bottom: 4px;
            background-color: white;
            transition: .4s;
            border-radius: 50%;
        }
        /* When checked (Dark Mode ON), make it Orange */
        .Achai-switch-wrapper input:checked + .Achai-slider {
            background-color: #ea580c; 
        }
        .Achai-switch-wrapper input:checked + .Achai-slider:before {
            transform: translateX(24px);
        }
    `;
  document.head.appendChild(styleElement);
}
