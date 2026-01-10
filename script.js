
/* Sidebar interactions */
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menu-btn');
const backdrop = document.getElementById('backdrop');

function toggleSidebar(forceOpen = null){
  const open = forceOpen !== null ? forceOpen : !sidebar.classList.contains('open');
  if(open){
    sidebar.classList.add('open');
    backdrop.classList.add('show');
  }else{
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  }
}

menuBtn.addEventListener('click', () => toggleSidebar());
backdrop.addEventListener('click', () => toggleSidebar(false));

/* Product galleries (click to expand/collapse) */
document.querySelectorAll('.product').forEach(card => {
  card.addEventListener('click', () => {
    const gal = card.querySelector('.gallery');
    if(!gal) return;
    const isOpen = gal.style.display === 'flex';
    gal.style.display = isOpen ? 'none' : 'flex';
  });
});

/* Order form handling */
const form = document.getElementById('orderForm');
const waBtn = document.getElementById('wa-btn');

// Set your WhatsApp number here (international format without +)
const WHATSAPP_NUMBER = '221779913729';

function buildWhatsAppLink(){
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const model = document.getElementById('model').value.trim();
  const size = document.getElementById('size').value.trim();
  const qty = document.getElementById('qty').value.trim() || '1';
  const address = document.getElementById('address').value.trim();
  const notes = document.getElementById('notes').value.trim();
  const msg = `Bonjour, je souhaite commander:%0A- Modèle: ${model}%0A- Pointure: ${size}%0A- Quantité: ${qty}%0A- Nom: ${name}%0A- Téléphone: ${phone}%0A- Adresse: ${address}%0A- Notes: ${notes}%0A%0APaiement à la réception.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  waBtn.setAttribute('href', url);
}

// Update WA link on input changes
['name','phone','model','size','qty','address','notes'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', buildWhatsAppLink);
});
buildWhatsAppLink();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // In a real app you'd send to your backend here
  alert('Votre commande a été envoyée. Paiement à la réception !');
});

// Close sidebar with ESC
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') toggleSidebar(false);
});
