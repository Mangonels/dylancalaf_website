document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.section-toggle');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                if (targetContent.classList.contains('open')) {
                    // Close the section instantly
                    targetContent.classList.remove('open');
                    targetContent.style.display = 'none';
                    this.setAttribute('aria-expanded', 'false');
                } else {
                    // Open the section with fade-in
                    targetContent.style.display = 'block';
                    setTimeout(() => {
                        targetContent.classList.add('open');
                    }, 10); // Small delay to ensure display takes effect before fade
                    this.setAttribute('aria-expanded', 'true');
                }
            }
        });
    });
});