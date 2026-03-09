const WHATSAPP_NUMBER = '393517429085';

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-nav');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const modal = document.getElementById('productModal');
const buyButtons = document.querySelectorAll('.buy-btn');
const modalProductName = document.getElementById('modalProductName');
const modalProductPrice = document.getElementById('modalProductPrice');
const buyForm = document.getElementById('buyForm');

const buyerSize = document.getElementById('buyerSize');
const buyerColor = document.getElementById('buyerColor');

const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const checkoutModal = document.getElementById('checkoutModal');
const checkoutSummary = document.getElementById('checkoutSummary');
const checkoutForm = document.getElementById('checkoutForm');
const orderName = document.getElementById('orderName');
const orderEmail = document.getElementById('orderEmail');
const orderAddress = document.getElementById('orderAddress');
const orderNotes = document.getElementById('orderNotes');

let currentProduct = null;
let cart = [];

function openModal(productName, productPrice) {
  currentProduct = {
    name: productName,
    price: Number(productPrice)
  };

  if (modalProductName) modalProductName.textContent = productName;
  if (modalProductPrice) modalProductPrice.textContent = productPrice;

  if (buyerSize) buyerSize.value = '';
  if (buyerColor) buyerColor.value = '';

  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function openCheckoutModal() {
  if (!cart.length) {
    alert('Il carrello è vuoto.');
    return;
  }

  renderCheckoutSummary();

  if (checkoutModal) {
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCheckoutModal() {
  if (!checkoutModal) return;
  checkoutModal.classList.remove('open');
  document.body.style.overflow = '';
}

buyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    openModal(button.dataset.product, button.dataset.price);
  });
});

if (modal) {
  modal.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.dataset.close === 'true') {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
    closeModal();
  }

  if (e.key === 'Escape' && checkoutModal && checkoutModal.classList.contains('open')) {
    closeCheckoutModal();
  }
});

if (buyForm) {
  buyForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!currentProduct) return;
    if (!buyerSize || !buyerColor) return;

    const item = {
      name: currentProduct.name,
      price: currentProduct.price,
      size: buyerSize.value,
      color: buyerColor.value
    };

    cart.push(item);
    renderCart();
    closeModal();

    if (cartPanel) {
      cartPanel.classList.add('open');
    }
  });
}

function renderCart() {
  if (cartCount) cartCount.textContent = cart.length;

  if (!cart.length) {
    if (cartItems) {
      cartItems.innerHTML = '<p class="cart-empty">Il carrello è vuoto.</p>';
    }
    if (cartTotal) {
      cartTotal.textContent = '0';
    }
    return;
  }

  if (cartItems) {
    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>Taglia: ${item.size}</p>
        <p>Colore: ${item.color}</p>
        <p>Prezzo: €${item.price}</p>
      </div>
    `).join('');
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cartTotal) {
    cartTotal.textContent = total;
  }
}

function renderCheckoutSummary() {
  if (!checkoutSummary) return;

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  checkoutSummary.innerHTML = `
    ${cart.map((item) => `
      <div class="checkout-summary-item">
        <h4>${item.name}</h4>
        <p>Taglia: ${item.size}</p>
        <p>Colore: ${item.color}</p>
        <p>Prezzo: €${item.price}</p>
      </div>
    `).join('')}
    <div class="checkout-summary-item">
      <h4>Totale ordine</h4>
      <p>€${total}</p>
    </div>
  `;
}

if (cartToggle && cartPanel) {
  cartToggle.addEventListener('click', () => {
    cartPanel.classList.toggle('open');
  });
}

if (cartClose && cartPanel) {
  cartClose.addEventListener('click', () => {
    cartPanel.classList.remove('open');
  });
}

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', openCheckoutModal);
}

if (checkoutModal) {
  checkoutModal.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.dataset.checkoutClose === 'true') {
      closeCheckoutModal();
    }
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!cart.length) {
      alert('Il carrello è vuoto.');
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const fullName = orderName ? orderName.value.trim() : '';
    const email = orderEmail ? orderEmail.value.trim() : '';
    const address = orderAddress ? orderAddress.value.trim() : '';
    const notes = orderNotes ? orderNotes.value.trim() : '';

    const orderLines = cart.map((item, index) => {
      return [
        `${index + 1}. ${item.name}`,
        `Taglia: ${item.size}`,
        `Colore: ${item.color}`,
        `Prezzo: €${item.price}`
      ].join('\\n');
    }).join('\\n\\n');

    const message = [
      'Ciao, vorrei effettuare questo ordine da AUREA Atelier:',
      '',
      orderLines,
      '',
      `Totale ordine: €${total}`,
      '',
      'Dati cliente:',
      `Nome e cognome: ${fullName}`,
      `Email: ${email}`,
      `Indirizzo: ${address}`,
      `Note: ${notes || 'Nessuna nota'}`
    ].join('\\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappUrl;
  });
}

renderCart();