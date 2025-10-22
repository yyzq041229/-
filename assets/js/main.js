const filterButtons = document.querySelectorAll('.filter-button');
const resourceCards = document.querySelectorAll('.resource-card');
const searchInput = document.querySelector('#search');
const yearSpan = document.querySelector('#year');

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove('is-active'));
    button.classList.add('is-active');

    resourceCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.style.display = shouldShow ? 'block' : 'none';
      card.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
    });
  });
});

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();

    resourceCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const match = text.includes(query);
      card.style.display = match ? 'block' : 'none';
      card.setAttribute('aria-hidden', match ? 'false' : 'true');
    });
  });
}

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const message = document.createElement('p');
    message.className = 'subscription-message';
    message.textContent = `感谢订阅，确认邮件已发送至 ${emailInput.value}。`;
    newsletterForm.reset();
    const existingMessage = newsletterForm.parentElement.querySelector('.subscription-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    newsletterForm.parentElement.appendChild(message);
  });
}

const searchForm = document.querySelector('.search-form');
if (searchForm) {
  searchForm.addEventListener('submit', (event) => event.preventDefault());
}
