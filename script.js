// 1. Kushughulikia fomu ya mawasiliano
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Inatuma...';
        // Tuma POST ya kawaida kwa FormSubmit. JavaScript fetch huweza kupata 405/CORS.
        // Usionyeshe mafanikio hapa; FormSubmit itashughulikia POST na redirect.
        contactForm.submit();
    });
}

// 2. Kuweka mwaka wa sasa kiotomatiki kwenye Footer
const footerText = document.querySelector('.footer p');
const currentYear = new Date().getFullYear();

if (footerText) {
    footerText.innerHTML = `&copy; ${currentYear} Jina Lako. Haki zote zimehifadhiwa.`;
}
