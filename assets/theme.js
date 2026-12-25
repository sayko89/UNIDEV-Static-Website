// Light / dark switch. Without a saved choice the page follows the system setting.
// Loaded in <head> so a saved theme applies before the first paint.
(function () {
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');

    // Storage can be blocked by the browser; the switch still works for the current page.
    function load() {
        try { return localStorage.getItem('theme'); } catch { return null; }
    }
    function save(theme) {
        try { localStorage.setItem('theme', theme); } catch { /* not remembered */ }
    }

    // The stylesheet shows the button only when this class is set. Setting it here, before
    // the first paint, keeps the header from growing after the page is visible.
    root.classList.add('js');

    const saved = load();
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

    const current = () => root.dataset.theme || (system.matches ? 'dark' : 'light');

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.querySelector('.theme');

        // The button names the theme it switches to.
        function label() {
            const dark = current() === 'dark';
            button.textContent = dark ? button.dataset.light : button.dataset.dark;
        }

        button.addEventListener('click', () => {
            root.dataset.theme = current() === 'dark' ? 'light' : 'dark';
            save(root.dataset.theme);
            label();
        });
        system.addEventListener('change', label);

        label();
    });
})();
