document.addEventListener('DOMContentLoaded', () => {
    const sectionToggles = document.querySelectorAll('.section-toggle');
    const sectionContents = document.querySelectorAll('.section-content');
    const navButtons = document.querySelectorAll('#section-nav a');

    sectionToggles.forEach(toggle => {
        const targetId = toggle.dataset.target;
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
            targetContent.style.display = 'none'; // Initial hide in JS
            toggle.setAttribute('aria-controls', targetId); // Add aria-controls
            toggle.addEventListener('click', () => {
                targetContent.style.display = targetContent.style.display === 'none' ? 'block' : 'none';
            });
        }
    });

    navButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const targetId = button.getAttribute('href');
            if (targetId.startsWith('#')) {
                event.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    sectionContents.forEach(content => {
                        content.style.display = 'none';
                    });
                    const contentToShowId = targetId + '-content';
                    const contentToShow = document.getElementById(contentToShowId);
                    if (contentToShow) {
                        contentToShow.style.display = 'block';
                    }
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});