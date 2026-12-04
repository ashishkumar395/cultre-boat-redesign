// "Build your box": pick exactly N products, then add them all in one request.
if (!customElements.get('box-builder')) {
  customElements.define(
    'box-builder',
    class BoxBuilder extends HTMLElement {
      connectedCallback() {
        this.size = Number(this.dataset.size);
        this.inputs = Array.from(this.querySelectorAll('input[type="checkbox"]'));
        this.button = this.querySelector('.byb__add');
        if (!this.button) return;
        this.addEventListener('change', () => this.update());
        this.button.addEventListener('click', () => this.addBox());
        // Coming back with the browser's back button should not leave the button stuck
        window.addEventListener('pageshow', () => {
          this.busy = false;
          this.update();
        });
        this.update();
      }

      selected() {
        return this.inputs.filter((input) => input.checked);
      }

      update() {
        const picked = this.selected();
        const full = picked.length >= this.size;

        this.inputs.forEach((input) => {
          const soldOut = input.hasAttribute('data-sold-out');
          input.disabled = soldOut || (full && !input.checked);
          if (!soldOut) {
            input.closest('label').querySelector('.byb__state').textContent = input.checked ? 'In your box' : 'Add to box';
          }
        });

        this.querySelector('.byb__count').textContent = `${picked.length} of ${this.size} selected`;
        const total = picked.reduce((sum, input) => sum + Number(input.dataset.price), 0);
        this.querySelector('.byb__total').textContent = picked.length
          ? `Total: ${new Intl.NumberFormat(undefined, { style: 'currency', currency: this.dataset.currency }).format(total / 100)}`
          : '';
        this.button.disabled = this.busy || picked.length !== this.size;
      }

      async addBox() {
        const picked = this.selected();
        if (this.busy || picked.length !== this.size) return;

        this.busy = true;
        this.update();
        const error = this.querySelector('.byb__error');
        error.textContent = '';

        // The shared id is what lets the cart show these three lines as one box.
        // Properties starting with "_" are hidden from shoppers.
        const boxId = String(Date.now());
        const properties = { _box_id: boxId, Box: `Tea box #${boxId.slice(-4)}` };

        try {
          const response = await fetch(this.dataset.addUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              items: picked.map((input) => ({ id: Number(input.value), quantity: 1, properties })),
            }),
          });
          if (!response.ok) {
            const body = await response.json().catch(() => ({}));
            throw new Error(body.description || 'Could not add the box. Please try again.');
          }
          window.location.href = this.dataset.cartUrl;
        } catch (err) {
          error.textContent = err.message;
          this.busy = false;
          this.update();
        }
      }
    }
  );
}
