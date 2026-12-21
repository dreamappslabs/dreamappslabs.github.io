/* Light / dark mode for every page.
   Load in <head> (not deferred) so the right theme is set before the page paints.
   Uses the saved choice, else the device setting. Adds the toggle button:
   binds to #themeToggle if the page has one, else puts one in the site header
   (blog) or in the top-right corner. */
(function () {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    var theme = (saved === 'light' || saved === 'dark') ? saved
        : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    root.setAttribute('data-theme', theme);

    var ICONS =
        '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
        '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

    function toggle() {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
    }

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('themeToggle');
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'themeToggle';
            btn.className = 'theme-toggle';
            btn.setAttribute('aria-label', 'Switch between light and dark mode');
            btn.title = 'Light / dark mode';
            btn.innerHTML = ICONS;
            var header = document.querySelector('header.site-header');
            if (header) {
                var cta = header.querySelector('.header-btn');
                header.insertBefore(btn, cta);
            } else {
                btn.classList.add('theme-toggle-floating');
                document.body.appendChild(btn);
            }
        }
        btn.addEventListener('click', toggle);
    });
})();
