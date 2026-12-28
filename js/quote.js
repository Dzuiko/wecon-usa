(function () {
  'use strict';

  const storageKey = 'wecon-quote-list';
  const count = document.getElementById('quote-count');
  const quoteLink = count.parentElement;
  const barError = document.getElementById('quote-bar-error');
  const addButton = document.querySelector('[data-quote-add]');
  const addStatus = document.getElementById('quote-add-status');
  const app = document.getElementById('quote-app');
  const status = document.getElementById('quote-status');
  const itemsContainer = document.getElementById('quote-items');
  const empty = document.getElementById('quote-empty');
  const form = document.getElementById('quote-form');
  let submitting = false;

  function readItems() {
    const stored = localStorage.getItem(storageKey);
    if (stored === null) return [];
    const items = JSON.parse(stored);
    if (!Array.isArray(items) || !items.every(function (item) {
      return item && typeof item.sku === 'string' && item.sku &&
        typeof item.title === 'string' && item.title &&
        typeof item.price === 'string' && item.price &&
        Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 9999;
    })) {
      throw new Error('Invalid quote list data');
    }
    return items;
  }

  function saveItems(items) {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }

  function showStorageError() {
    count.textContent = '(?)';
    quoteLink.classList.remove('has-items');
    if (barError) barError.hidden = false;
    const message = 'Unable to access your quote list. Please check your browser storage settings or contact us.';
    if (status) status.textContent = message;
    if (addStatus) addStatus.textContent = message;
    if (form) form.hidden = true;
    if (empty) empty.hidden = true;
  }

  function render() {
    let items;
    try {
      items = readItems();
    } catch (error) {
      showStorageError();
      return;
    }

    count.textContent = '(' + items.reduce(function (total, item) {
      return total + item.quantity;
    }, 0) + ')';
    quoteLink.classList.toggle('has-items', items.length > 0);
    if (barError) barError.hidden = true;
    if (!app) return;

    itemsContainer.replaceChildren();
    empty.hidden = items.length > 0;
    form.hidden = items.length === 0;
    items.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'quote-item';
      const details = document.createElement('div');
      details.className = 'quote-item-details';
      const title = document.createElement('strong');
      title.textContent = item.title;
      const description = document.createElement('div');
      const sku = document.createElement('span');
      sku.className = 'sku-inline';
      sku.textContent = 'SKU: ' + item.sku;
      description.append(sku, ' · $' + item.price + ' each');
      details.append(title, description);
      const label = document.createElement('label');
      label.textContent = 'Quantity ';
      const quantity = document.createElement('input');
      quantity.type = 'number';
      quantity.min = '1';
      quantity.max = '9999';
      quantity.step = '1';
      quantity.value = item.quantity;
      quantity.disabled = submitting;
      quantity.setAttribute('aria-label', 'Quantity for ' + item.sku);
      quantity.addEventListener('change', function () {
        const value = Number(quantity.value);
        if (!quantity.value || !Number.isInteger(value) || value < 1 || value > 9999) {
          quantity.value = item.quantity;
          status.textContent = 'Enter a whole number between 1 and 9999.';
          return;
        }
        try {
          const current = readItems();
          const found = current.find(function (entry) { return entry.sku === item.sku; });
          if (found) {
            found.quantity = value;
            saveItems(current);
          }
          status.textContent = '';
          render();
        } catch (error) {
          showStorageError();
        }
      });
      label.appendChild(quantity);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.disabled = submitting;
      remove.setAttribute('aria-label', 'Remove ' + item.sku);
      remove.addEventListener('click', function () {
        try {
          saveItems(readItems().filter(function (entry) { return entry.sku !== item.sku; }));
          status.textContent = '';
          render();
        } catch (error) {
          showStorageError();
        }
      });
      row.append(details, label, remove);
      itemsContainer.appendChild(row);
    });
  }

  if (addButton) {
    addButton.addEventListener('click', function () {
      try {
        const items = readItems();
        const sku = addButton.dataset.sku;
        const title = addButton.dataset.title;
        const price = addButton.dataset.price;
        if (!sku || !title || !price) {
          addStatus.textContent = 'Product details are missing. Please contact us.';
          return;
        }
        const existing = items.find(function (item) { return item.sku === sku; });
        if (existing) {
          if (existing.quantity >= 9999) {
            addStatus.textContent = 'The maximum quantity per item is 9999.';
            return;
          }
          existing.quantity += 1;
          existing.title = title;
          existing.price = price;
        } else {
          items.push({ sku: sku, title: title, price: price, quantity: 1 });
        }
        saveItems(items);
        addStatus.textContent = 'Added to your quote list.';
        render();
      } catch (error) {
        showStorageError();
      }
    });
  }

  if (app) {
    app.hidden = false;
    const shippingFields = document.getElementById('shipping-fields');
    function updateDelivery() {
      const pickup = form.elements.delivery.value === 'Local pickup';
      shippingFields.hidden = pickup;
      shippingFields.disabled = pickup;
    }
    form.addEventListener('change', updateDelivery);
    updateDelivery();

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (submitting) return;
      let items;
      try {
        items = readItems();
      } catch (error) {
        showStorageError();
        return;
      }
      if (!items.length) {
        status.textContent = 'Add a product to your quote list first.';
        render();
        return;
      }
      const data = new FormData(form);
      const lines = [
        'Invoice request',
        '',
        'Products:',
        ...items.map(function (item) {
          return item.title + ' | SKU: ' + item.sku + ' | Quantity: ' + item.quantity + ' | Listed price: $' + item.price + ' each';
        }),
        '',
        'Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'Phone: ' + data.get('phone'),
        'Company: ' + (data.get('company') || 'Not provided'),
        'Delivery: ' + data.get('delivery')
      ];
      if (data.get('delivery') === 'Shipping') {
        lines.push(
          'Address: ' + data.get('address'),
          'Address line 2: ' + (data.get('address2') || 'Not provided'),
          'City: ' + data.get('city'),
          'State / province: ' + data.get('state'),
          'ZIP / postal code: ' + data.get('postal'),
          'Country: ' + data.get('country'),
          'Shipping preference: ' + (data.get('shipping_preference') || 'Not provided')
        );
      }
      lines.push('Notes: ' + (data.get('notes') || 'Not provided'));
      submitting = true;
      form.querySelector('button[type="submit"]').disabled = true;
      status.textContent = 'Sending your request…';
      render();
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: lines.join('\n') })
        });
        if (!response.ok) throw new Error('Formspree returned ' + response.status);
        try {
          if (JSON.stringify(readItems()) === JSON.stringify(items)) {
            localStorage.removeItem(storageKey);
          }
          form.reset();
          updateDelivery();
          status.textContent = 'Your invoice request was sent. We will contact you to confirm the details.';
        } catch (error) {
          status.textContent = 'Your request was sent, but the quote list could not be cleared. Please check it before sending again.';
        }
      } catch (error) {
        status.textContent = 'Could not confirm that your request was sent. Your list is saved; please try again or contact us.';
      } finally {
        submitting = false;
        form.querySelector('button[type="submit"]').disabled = false;
        render();
      }
    });
  }

  window.addEventListener('storage', function (event) {
    if (event.key === storageKey || event.key === null) render();
  });
  render();
}());
