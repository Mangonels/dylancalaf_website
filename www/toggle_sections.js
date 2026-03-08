document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        const header = section.querySelector('h2');
        const toggleButton = section.querySelector('.section-toggle');

        if (!header || !toggleButton) return;

        const targetId = toggleButton.getAttribute('data-target');
        const targetContent = document.getElementById(targetId);

        if (!targetContent) return;

        // Function to toggle section
        function toggleSection() {
            if (targetContent.classList.contains('open')) {
                // Close the section instantly
                targetContent.classList.remove('open');
                targetContent.style.display = 'none';
                toggleButton.setAttribute('aria-expanded', 'false');
            } else {
                // Open the section with fade-in
                targetContent.style.display = 'block';
                setTimeout(() => {
                    targetContent.classList.add('open');
                }, 10); // Small delay to ensure display takes effect before fade
                toggleButton.setAttribute('aria-expanded', 'true');
            }
        }

        // Make both header and toggle button clickable
        header.addEventListener('click', toggleSection);
        toggleButton.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent double-triggering if button is inside header area
            toggleSection();
        });

        // Add pointer cursor to header
        header.style.cursor = 'pointer';
    });
});