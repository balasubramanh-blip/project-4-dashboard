const appTitleEl = document.getElementById('app-title');
const envBadgeEl = document.getElementById('env-badge');
const itemsGrid = document.getElementById('items-grid');
const loaderEl = document.getElementById('loader');
const errorBanner = document.getElementById('error-banner');
const itemForm = document.getElementById('item-form');
const submitBtn = document.getElementById('submit-btn');

function showError(message) {
  errorBanner.textContent = message;
  errorBanner.classList.remove('hidden');
}

function clearError() {
  errorBanner.textContent = '';
  errorBanner.classList.add('hidden');
}

async function loadConfig() {
  try {
    const res = await fetch('/api/config');
    if (!res.ok) throw new Error('Failed to load app configuration.');
    const config = await res.json();

    appTitleEl.textContent = config.appTitle;
    envBadgeEl.textContent = config.environment;
    document.title = config.appTitle;
  } catch (err) {
    appTitleEl.textContent = 'Project 4 Dashboard';
    console.error('Config load error:', err);
  }
}

async function fetchItems() {
  loaderEl.classList.remove('hidden');
  clearError();

  try {
    const response = await fetch('/api/items');
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const result = await response.json();
    renderItems(result.data);
  } catch (error) {
    showError(`Unable to load dashboard items: ${error.message}`);
  } finally {
    loaderEl.classList.add('hidden');
  }
}

function renderItems(items) {
  itemsGrid.innerHTML = '';

  if (!items || items.length === 0) {
    itemsGrid.innerHTML = '<p>No items found. Add one above!</p>';
    return;
  }

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card item-card';
    card.innerHTML = `
      <h3>${escapeHTML(item.title)}</h3>
      <div class="item-meta">
        <span><strong>Category:</strong> ${escapeHTML(item.category)}</span>
        <span><strong>Status:</strong> ${escapeHTML(item.status)}</span>
      </div>
    `;
    itemsGrid.appendChild(card);
  });
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

itemForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearError();

  const title = document.getElementById('title').value;
  const category = document.getElementById('category').value;
  const status = document.getElementById('status').value;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Adding...';

  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category, status })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Failed to add item.');
    }

    itemForm.reset();
    await fetchItems();
  } catch (error) {
    showError(error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Add Item';
  }
});

document.addEventListener('DOMContentLoaded', () => {
  loadConfig();
  fetchItems();
});
