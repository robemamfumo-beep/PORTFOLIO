// 1. Kushughulikia fomu ya mawasiliano
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function(event) {
    // Inazuia ukurasa usijifresh
    event.preventDefault();

    // Inachukua jina aliloliandika mtumiaji
    const name = contactForm.querySelector('input[name="name"]').value;

    // Inatoa ujumbe wa shukrani
    alert('Asante ' + name + '! Ujumbe wako umepokelewa. Nitakujibu hivi karibuni.');

    // Inasafisha fomu (inafuta maandishi)
    contactForm.reset();
});

// 2. Kuweka mwaka wa sasa kiotomatiki kwenye Footer
const footerText = document.querySelector('.footer p');
const currentYear = new Date().getFullYear();

if (footerText) {
    footerText.innerHTML = `&copy; ${currentYear} Jina Lako. Haki zote zimehifadhiwa.`;
}