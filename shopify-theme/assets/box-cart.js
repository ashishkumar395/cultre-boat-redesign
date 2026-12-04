// Removes all lines of a box at once. Delegated, so it survives cart re-renders.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-remove-box]');
  if (!button) return;
  button.disabled = true;

  const updates = {};
  button.dataset.removeBox
    .split(',')
    .filter(Boolean)
    .forEach((key) => (updates[key] = 0));

  const response = await fetch(`${window.Shopify?.routes?.root || '/'}cart/update.js`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ updates }),
  });
  if (response.ok) window.location.reload();
  else button.disabled = false;
});
