// components/Achai-form.js

export function buildAchaiForms() {
    
    const formStyles = document.createElement('style');
    formStyles.innerHTML = `
        /* The Main Form Container */
        .Achai-form {
            background-color: #1e1e1e;
            border: 1px solid #D4AF37;
            padding: 2rem;
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            width: 100%;

            /* --- CRITICAL FIX --- */
            max-width: 80%;  /* The form now expands to 80% of its container's width */
            /* --- END FIX --- */

            margin: 0 auto;           // Keeps the wider form perfectly centered
            max-height: 80vh;
            overflow-y: auto;
            box-sizing: border-box;
        }

        /* Target headers ONLY inside the form */
        .Achai-form h2 {
            color: #D4AF37;
            font-size: 1.8rem;
            text-align: center;
            margin: 0 0 1rem 0;
            font-family: system-ui, sans-serif;
        }

        /* Target labels ONLY inside the form */
        .Achai-form label {
            color: #aaaaaa;
            font-size: 0.9rem;
            margin-bottom: -0.5rem;
            font-family: system-ui, sans-serif;
        }

        /* Target inputs ONLY inside the form */
        .Achai-form input {
            background-color: #2d2d2d;
            color: #f5f5f5;
            border: 1px solid #444;
            padding: 12px;
            border-radius: 6px;
            outline: none;
            font-family: inherit;
            font-size: 1rem;
            transition: all 0.2s ease;
        }

        /* Input Focus Effect */
        .Achai-form input:focus {
            border-color: #D4AF37;
            box-shadow: 0 0 8px rgba(212, 175, 55, 0.3);
        }

        /* Custom Golden Scrollbar */
        .Achai-form::-webkit-scrollbar { width: 8px; }
        .Achai-form::-webkit-scrollbar-track { background: #1e1e1e; border-radius: 8px; }
        .Achai-form::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 8px; }
    `;
    document.head.appendChild(formStyles);

    
    document.querySelectorAll('.Achai-form').forEach(formContainer => {
        if (formContainer.children.length === 0) {
            // Your clean HTML structure remains the same
            formContainer.innerHTML = `
                <h2>Join Chai</h2>
                
                <label>First Name *</label>
                <input type="text" required>
                
                <label>Last Name *</label>
                <input type="text" required>
                
                <label>Age *</label>
                <input type="number" required>
                
                <label>Email *</label>
                <input type="email" required>
                
                <label>Phone Number (Optional)</label>
                <input type="number">
                
                <button type="button" class="Achai-btn" style="margin-top: 10px;">Submit</button>
            `;
        }
    });
}