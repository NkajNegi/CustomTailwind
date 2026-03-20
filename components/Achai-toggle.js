// components/Achai-toggle.js

export function buildAchaiToggle() {
    document.querySelectorAll('.Achai-theme-switch').forEach(container => {
        if (container.children.length === 0) {
            
            // 1. Inject the HTML for the switch
            container.innerHTML = `
                <label class="Achai-switch-wrapper">
                    <input type="checkbox" class="achai-theme-checkbox" checked>
                    <span class="Achai-slider"></span>
                </label>
                <span class="Achai-switch-label">Dark mode: ON</span>
            `;

            const checkbox = container.querySelector('.achai-theme-checkbox');
            const labelText = container.querySelector('.Achai-switch-label');

            // 2. The Engine listens for clicks automatically!
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    document.body.classList.remove('Achai-lightmode');
                    labelText.innerText = "Dark mode: ON";
                } else {
                    document.body.classList.add('Achai-lightmode');
                    labelText.innerText = "Dark mode: OFF";
                }
            });
        }
    });
}