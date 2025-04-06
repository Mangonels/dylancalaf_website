document.addEventListener('DOMContentLoaded', function() {
    // Select all toggle buttons
    const toggleButtons = document.querySelectorAll('.section-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the target content ID from the data-target attribute
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            // Toggle visibility
            if (targetContent.style.display === 'none' || targetContent.style.display === '') {
                targetContent.style.display = 'block';
                this.setAttribute('aria-expanded', 'true');
            } else {
                targetContent.style.display = 'none';
                this.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Optionally, hide all sections by default (adjust based on your preference)
    const allContents = document.querySelectorAll('.section-content');
    allContents.forEach(content => {
        if (content.style.display !== 'block') {
            content.style.display = 'none';
        }
    });
});