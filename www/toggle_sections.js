document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.section-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (targetContent) {
                if (targetContent.classList.contains('open')) {
                    targetContent.classList.remove('open');
                    this.setAttribute('aria-expanded', 'false');
                } else {
                    targetContent.classList.add('open');
                    this.setAttribute('aria-expanded', 'true');
                }
            }
        });
    });
});