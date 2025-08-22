// Year stamp
document.getElementById('year').textContent = new Date().getFullYear();

// Modal
const modal = document.getElementById('modal');
document.getElementById('openModal').addEventListener('click', ()=> modal.showModal());
document.getElementById('closeModal').addEventListener('click', ()=> modal.close());

// Contact form (front-end demo)
const form = document.getElementById('contactForm');
const msg  = document.getElementById('msg');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = new FormData(form).get('email');
  const ok = /^\S+@\S+\.\S+$/.test(email);
  msg.textContent = ok ? 'Thanks! We will contact you soon.' : 'Please enter a valid email.';
  if(ok) form.reset();
});
