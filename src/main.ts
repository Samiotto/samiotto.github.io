import './style.css';

(() => {
    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll<HTMLElement>('[role="tabpanel"]'));

    const activate = (tab: HTMLButtonElement) => {
        tabs.forEach((t) => {
            const isActive = t === tab;
            t.setAttribute('aria-selected', String(isActive));
        });
        panels.forEach((panel) => {
            panel.hidden = panel.id !== tab.getAttribute('aria-controls');
        });
    };

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => activate(tab));
        tab.addEventListener('keydown', (event: KeyboardEvent) => {
            const currentIndex = tabs.indexOf(tab);
            const dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
            if (dir !== 0) {
                event.preventDefault();
                const next = tabs[(currentIndex + dir + tabs.length) % tabs.length];
                next.focus();
                activate(next);
            }
        });
    });

    if (tabs.length) {
        activate(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    }
})();
