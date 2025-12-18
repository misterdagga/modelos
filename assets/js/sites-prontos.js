document.addEventListener('DOMContentLoaded', function() {
    
    // --- Sticky FAB Logic ---
    const fabMain = document.getElementById('sp-fab-main');
    const fabContainer = document.querySelector('.sp-fab-container');
    const scrollTopBtn = document.getElementById('sp-scroll-top');
    const whatsappBtn = document.getElementById('sp-whatsapp-btn');

    if (fabMain) {
        fabMain.addEventListener('click', function() {
            fabContainer.classList.toggle('active');
            const icon = fabMain.querySelector('i');
            if (fabContainer.classList.contains('active')) {
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-plus');
            }
        });
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- WhatsApp Intercept Logic ---
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Collect form data
            const formData = new FormData(form);
            let message = "*Novo Contato via Site*\n\n";
            
            for (let [key, value] of formData.entries()) {
                // Formatting key to be readable
                const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
                if (value.trim() !== "") {
                    message += `*${label}:* ${value}\n`;
                }
            }

            // Phone Number - Sites Prontos Default
            const phoneNumber = "5561994122545";
            
            // Encode message
            const encodedMessage = encodeURIComponent(message);
            
            // Redirect
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
        });
    });

});
