

export function buildAchaiNav() {
    
    const navStyles = document.createElement('style');
    navStyles.innerHTML = `
        .Achai-nav {
            position: sticky; top: 0; z-index: 1000; width: 100%;
            background-color: color-mix(in srgb, var(--bg-main) 35%, transparent);
            backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
            border-bottom: 1px solid var(--border-color);
            transition: background-color 0.3s ease, border-color 0.3s ease;
        }

        .Achai-nav-content {
            max-width: 1200px; margin: 0 auto; padding: 1rem 20px; height:1.5rem;
            display: flex; justify-content: space-between; align-items: center;
        }

        /* Target the user's Logo (first item) */
        .Achai-nav-logo {
            display: flex; align-items: center; cursor: pointer;
            color: var(--accent); font-weight: 800; text-decoration: none;
            font-family: system-ui, sans-serif; font-size: 1.5rem;
        }

        /* Desktop Links Container */
        .Achai-nav-links { display: flex; align-items: center; gap: 2rem; }

        /* Style user's custom <a> and <button> tags inside the nav */
        .Achai-nav-links a, .Achai-nav-links button {
            background: none; border: none; padding: 0; cursor: pointer;
            color: var(--text-main); font-family: system-ui, sans-serif;
            font-weight: 500; font-size: 1rem; text-decoration: none;
            transition: color 0.2s ease;
        }
        
        .Achai-nav-links a:hover, .Achai-nav-links button:hover { color: var(--accent); }

        /* Exception: If they explicitly use the Achai-btn class, keep its styling */
        .Achai-nav-links .Achai-btn {
            background-color: var(--accent); color: #121212;
            padding: 8px 16px; border-radius: 5px;
        }
        .Achai-nav-links .Achai-btn:hover { background-color: #fce79c !important; color: #121212; }

        /* Hamburger Icon */
        .Achai-hamburger {
            display: none; flex-direction: column; gap: 5px; cursor: pointer;
            background: none; border: none; padding: 5px;
        }
        .Achai-hamburger span {
            display: block; width: 25px; height: 2px;
            background-color: var(--text-main); border-radius: 3px;
        }

        /* Mobile Menu */
        .Achai-mobile-menu {
            display: none; flex-direction: column;
            background-color: var(--bg-card); border-bottom: 1px solid var(--border-color);
            padding: 1rem 20px; position: absolute; top: 100%; left: 0; width: 100%; box-sizing: border-box;
        }
        .Achai-mobile-menu.is-open { display: flex; }

        .Achai-mobile-menu a, .Achai-mobile-menu button {
            display: block; width: 100%; text-align: left; background: none; border: none;
            color: var(--text-main); text-decoration: none; padding: 1rem 0;
            font-family: system-ui, sans-serif; font-weight: 500; font-size: 1rem;
            border-bottom: 1px solid var(--border-color); cursor: pointer;
        }
        .Achai-mobile-menu .Achai-btn {
            background-color: var(--accent); color: #121212; text-align: center; border: none;
        }

        @media (max-width: 768px) {
            .Achai-nav-links { display: none; }
            .Achai-hamburger { display: flex; }
        }
    `;
    document.head.appendChild(navStyles);

    
    document.querySelectorAll('.Achai-nav').forEach(navContainer => {
        
        if (navContainer.querySelector('.Achai-nav-content')) return;

        
        const userElements = Array.from(navContainer.children);
        if (userElements.length === 0) return; 

        
        const userLogo = userElements[0];
        const userLinks = userElements.slice(1);

        
        navContainer.innerHTML = '';

        
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'Achai-nav-content';

        
        userLogo.classList.add('Achai-nav-logo'); 
        contentWrapper.appendChild(userLogo);

        
        const desktopLinks = document.createElement('div');
        desktopLinks.className = 'Achai-nav-links';
        userLinks.forEach(link => {
            desktopLinks.appendChild(link.cloneNode(true)); 
        });
        contentWrapper.appendChild(desktopLinks);

        
        const hamburger = document.createElement('button');
        hamburger.className = 'Achai-hamburger';
        hamburger.innerHTML = '<span></span><span></span><span></span>';
        contentWrapper.appendChild(hamburger);

        
        navContainer.appendChild(contentWrapper);

        
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'Achai-mobile-menu';
        userLinks.forEach(link => {
            mobileMenu.appendChild(link.cloneNode(true)); 
        });
        navContainer.appendChild(mobileMenu);

        
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('is-open');
        });
    });
}