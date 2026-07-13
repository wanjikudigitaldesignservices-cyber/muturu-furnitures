document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            if (mainNav.style.display === 'block') {
                mainNav.style.display = 'none';
            } else {
                mainNav.style.display = 'block';
            }
        });
    }

    // Handle view mode toggles (List/Grid)
    const viewModes = document.querySelectorAll('.view-modes i');
    const productGrid = document.querySelector('.product-grid');

    if (viewModes.length > 0 && productGrid) {
        viewModes.forEach(icon => {
            icon.addEventListener('click', (e) => {
                // Remove active class from all
                viewModes.forEach(i => {
                    i.classList.remove('active');
                    i.style.color = '#ccc';
                });
                
                // Add active to clicked
                e.target.classList.add('active');
                e.target.style.color = ''; // Reset to default active color

                if (e.target.classList.contains('fa-list')) {
                    // Switch to list view
                    productGrid.style.gridTemplateColumns = '1fr';
                    // We'd add more complex CSS classes here for a true list view
                } else {
                    // Switch to grid view
                    productGrid.style.gridTemplateColumns = '';
                }
            });
        });
    }
});
