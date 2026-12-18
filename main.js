const contactForm = document.querySelector('#contact-form');
const formNotice = document.querySelector('#form-notice');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formNotice.textContent = 'Terima kasih. Ini adalah demo tugas; pesan Anda belum dikirim ke sekolah.';
  formNotice.classList.add('success');
  contactForm.reset();
});
