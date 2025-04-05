document.addEventListener('DOMContentLoaded', () => {
    const sectionToggles = document.querySelectorAll('.section-toggle');
    const sectionContents = document.querySelectorAll('.section-content');
    const navButtons = document.querySelectorAll('#section-nav a');

    // Initially hide all section contents
    sectionContents.forEach(content => {
        content.style.display = 'none';
    });

    // Show the Solo Projects section by default
    const soloProjectsContent = document.getElementById('solo-projects-content');
    if (soloProjectsContent) {
        soloProjectsContent.style.display = 'block';
        const soloProjectsToggle = document.querySelector('[data-target="solo-projects-content"]');
        if (soloProjectsToggle) {
            soloProjectsToggle.setAttribute('aria-expanded', 'true'); // Update aria-expanded
        }
    }

    sectionToggles.forEach(toggle => {
        const targetId = toggle.dataset.target;
        const targetContent = document.getElementById(targetId);
        if (targetContent) {
            toggle.setAttribute('aria-controls', targetId);
            toggle.addEventListener('click', () => {
                targetContent.style.display = targetContent.style.display === 'none' ? 'block' : 'none';
                toggle.setAttribute('aria-expanded', targetContent.style.display === 'block' ? 'true' : 'false');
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
                        const correspondingToggle = document.querySelector(`[data-target="${contentToShowId}"]`);
                        if (correspondingToggle) {
                            correspondingToggle.setAttribute('aria-expanded', 'true');
                        }
                    }
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});