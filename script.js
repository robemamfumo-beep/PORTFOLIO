// 1. Kushughulikia fomu ya mawasiliano
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Inatuma...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });
            if (!response.ok) throw new Error('FormSubmit haikukubali ujumbe.');
            alert('Asante! Ujumbe wako umetumwa kikamilifu.');
            contactForm.reset();
        } catch (error) {
            alert('Samahani, ujumbe haukutumwa. Tafadhali jaribu tena au wasiliana nasi kwa email.');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

// 2. Kuweka mwaka wa sasa kiotomatiki kwenye Footer
const footerText = document.querySelector('.footer p');
const currentYear = new Date().getFullYear();

if (footerText) {
    footerText.innerHTML = `&copy; ${currentYear} Jina Lako. Haki zote zimehifadhiwa.`;
}
