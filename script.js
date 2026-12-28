const form = document.querySelector('.contact-form');
const button = form?.querySelector('button[type="submit"]');

form?.addEventListener('submit', () => {
    button.disabled = true;
    button.textContent = 'Inatuma...';
});

// Rudisha kitufe mtumiaji akirudi nyuma kwenye ukurasa
window.addEventListener('pageshow', () => {
    if (!button) return;
    button.disabled = false;
    button.textContent = 'Tuma Ujumbe';
});

const footer = document.querySelector('.footer p');
if (footer) footer.textContent = `© ${new Date().getFullYear()} ROBEMA MFUMO. Haki zote zimehifadhiwa.`;
